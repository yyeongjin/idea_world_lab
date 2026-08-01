const TOKEN_PATTERN = /[\p{L}\p{N}_.$:/-]+/gu;

export const TABLE_CONFIG = Object.freeze({
  docs_chunks: Object.freeze({
    tableName: 'docs_chunks',
    ftsTable: 'docs_chunks_fts',
    idColumn: 'chunk_id',
    searchFields: Object.freeze([
      'source_url',
      'source_file',
      'doc_type',
      'symbol',
      'section_path',
      'heading',
      'content',
      'code_blocks',
      'language_tags',
      'godot_version_tags',
      'api_symbols',
      'metadata',
    ]),
  }),
  api_mapping: Object.freeze({
    tableName: 'api_mapping',
    ftsTable: 'api_mapping_fts',
    idColumn: 'mapping_id',
    searchFields: Object.freeze([
      'source_api',
      'target_api',
      'change_type',
      'godot_from',
      'godot_to',
      'confidence',
      'evidence_chunk_ids',
      'match_terms',
      'notes',
    ]),
  }),
  label_prototypes: Object.freeze({
    tableName: 'label_prototypes',
    ftsTable: 'label_prototypes_fts',
    idColumn: 'prototype_id',
    searchFields: Object.freeze([
      'label',
      'task_type',
      'input_pattern',
      'expected_finding',
      'recommended_action',
      'evidence_mapping_ids',
      'evidence_chunk_ids',
      'severity',
      'validator_rules',
    ]),
  }),
});

export function sanitizeRecord(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) {
    return {};
  }
  const cleanRecord = { ...record };
  delete cleanRecord.embedding;
  delete cleanRecord.search_tsv;
  return cleanRecord;
}

export function buildSearchDocument(table, record) {
  const config = TABLE_CONFIG[table];
  if (!config) {
    throw new Error(`unsupported table: ${table}`);
  }
  const cleanRecord = sanitizeRecord(record);
  const id = String(cleanRecord[config.idColumn] ?? '');
  const text = config.searchFields
    .map((field) => valueToText(cleanRecord[field]))
    .filter(Boolean)
    .join('\n');

  return {
    key: `${table}:${id}`,
    table,
    id,
    text,
    record: cleanRecord,
  };
}

export function tokenizeCodeText(value) {
  const input = String(value ?? '').normalize('NFKC');
  const matches = input.match(TOKEN_PATTERN) ?? [];
  const tokens = [];

  for (const match of matches) {
    const normalized = match.toLocaleLowerCase('en-US');
    tokens.push(normalized);

    const camelExpanded = match.replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, '$1 $2');
    for (const part of camelExpanded.split(/[_.:/-]+|\s+/u)) {
      const normalizedPart = part.toLocaleLowerCase('en-US');
      if (normalizedPart && normalizedPart !== normalized) {
        tokens.push(normalizedPart);
      }
    }
  }

  return tokens;
}

export function buildLexicalWebsearchQuery(value, { limit = 64 } = {}) {
  const terms = [];
  const seen = new Set();

  for (const match of String(value ?? '')
    .normalize('NFKC')
    .match(TOKEN_PATTERN) ?? []) {
    const phraseParts = match
      .split(/[_.:/-]+/u)
      .map((part) => part.toLocaleLowerCase('en-US'))
      .filter(Boolean);
    if (phraseParts.length < 2) {
      continue;
    }
    const phrase = phraseParts.join(' ');
    if (seen.has(phrase)) {
      continue;
    }
    seen.add(phrase);
    terms.push(`"${phrase}"`);
    if (terms.length >= limit) {
      return terms.join(' OR ');
    }
  }

  for (const token of tokenizeCodeText(value)) {
    if (!/^[\p{L}\p{N}_]+$/u.test(token) || seen.has(token)) {
      continue;
    }
    seen.add(token);
    terms.push(`"${token}"`);
    if (terms.length >= limit) {
      break;
    }
  }
  return terms.join(' OR ');
}

export function buildLexicalAnchorQueries(value, { limit = 24 } = {}) {
  const queries = [];
  const seen = new Set();

  for (const match of String(value ?? '')
    .normalize('NFKC')
    .match(TOKEN_PATTERN) ?? []) {
    const matchParts = match
      .split(/[_.:/-]+/u)
      .map((part) => part.toLocaleLowerCase('en-US'))
      .filter(Boolean);
    if (matchParts.length === 2) {
      const query = `"${matchParts.join(' ')}"`;
      if (!seen.has(query)) {
        seen.add(query);
        queries.push(query);
        if (queries.length >= limit) {
          return queries;
        }
      }
    }
    for (const segment of match.split('/').reverse()) {
      const parts = segment
        .split(/[_.:-]+/u)
        .map((part) => part.toLocaleLowerCase('en-US'))
        .filter(Boolean);
      if (parts.length < 2) {
        continue;
      }
      const query = `"${parts.join(' ')}"`;
      if (seen.has(query)) {
        continue;
      }
      seen.add(query);
      queries.push(query);
      if (queries.length >= limit) {
        return queries;
      }
    }
  }

  return queries;
}

export function rankBm25(
  query,
  documents,
  { limit = 80, k1 = 1.2, b = 0.75, boostText = '' } = {},
) {
  const queryTerms = [...new Set(tokenizeCodeText(query))];
  const identityQueryTokens = new Set(structuredAtomicTokens(query));
  const boostedTerms = new Set(
    tokenizeCodeText(boostText).filter((token) => /[.$:/-]/u.test(token)),
  );
  if (queryTerms.length === 0 || documents.length === 0) {
    return [];
  }

  const preparedDocuments = documents.map((document) => {
    const tokens = tokenizeCodeText(document.text);
    const termFrequency = new Map();
    for (const token of tokens) {
      termFrequency.set(token, (termFrequency.get(token) ?? 0) + 1);
    }
    return { document, tokens, termFrequency };
  });
  const averageLength =
    preparedDocuments.reduce((total, item) => total + item.tokens.length, 0) /
    preparedDocuments.length;
  const documentFrequency = new Map(
    queryTerms.map((term) => [
      term,
      preparedDocuments.reduce((count, item) => count + Number(item.termFrequency.has(term)), 0),
    ]),
  );

  const sortedCandidates = preparedDocuments
    .map(({ document, tokens, termFrequency }) => {
      let score = 0;
      const matchedTerms = [];

      for (const term of queryTerms) {
        const frequency = termFrequency.get(term) ?? 0;
        if (frequency === 0) {
          continue;
        }
        const frequencyAcrossDocuments = documentFrequency.get(term) ?? 0;
        const inverseDocumentFrequency = Math.log(
          1 +
            (preparedDocuments.length - frequencyAcrossDocuments + 0.5) /
              (frequencyAcrossDocuments + 0.5),
        );
        const lengthNormalization = 1 - b + b * (tokens.length / Math.max(averageLength, 1));
        const termWeight = boostedTerms.has(term) ? 6 : 1;
        score +=
          termWeight *
          inverseDocumentFrequency *
          ((frequency * (k1 + 1)) / (frequency + k1 * lengthNormalization));
        matchedTerms.push(term);
      }

      return {
        ...document,
        bm25Score: score,
        matchedTerms,
        matchedIdentityTerms: findExactIdentityMatches(query, document, identityQueryTokens),
      };
    })
    .filter((candidate) => candidate.bm25Score > 0)
    .sort((left, right) => right.bm25Score - left.bm25Score || left.key.localeCompare(right.key));
  const identityCandidates = sortedCandidates
    .filter((candidate) => candidate.matchedIdentityTerms.length > 0)
    .sort(
      (left, right) =>
        right.matchedIdentityTerms.length - left.matchedIdentityTerms.length ||
        right.bm25Score - left.bm25Score ||
        left.key.localeCompare(right.key),
    );
  const anchorCandidates = [];
  const seenAnchorKeys = new Set();
  const orderedAnchorCandidates = [
    ...identityCandidates,
    ...sortedCandidates
      .filter((candidate) => Number.isFinite(candidate.lexicalAnchorRank))
      .sort(
        (left, right) =>
          left.lexicalAnchorRank - right.lexicalAnchorRank ||
          right.bm25Score - left.bm25Score ||
          left.key.localeCompare(right.key),
      ),
  ];
  for (const candidate of orderedAnchorCandidates) {
    if (seenAnchorKeys.has(candidate.key)) {
      continue;
    }
    seenAnchorKeys.add(candidate.key);
    anchorCandidates.push(candidate);
    if (anchorCandidates.length >= Math.min(3, limit)) {
      break;
    }
  }
  const anchorKeys = new Set(anchorCandidates.map((candidate) => candidate.key));

  return [
    ...anchorCandidates,
    ...sortedCandidates.filter((candidate) => !anchorKeys.has(candidate.key)),
  ]
    .slice(0, limit)
    .map((candidate, index) => ({
      ...candidate,
      bm25Rank: index + 1,
    }));
}

export function findExactIdentityMatches(query, candidate, queryTokenSet) {
  const queryTokens = queryTokenSet ?? new Set(structuredAtomicTokens(query));
  const record = candidate.record ?? {};
  const identityText =
    candidate.table === 'api_mapping'
      ? [record.source_api, record.target_api]
      : candidate.table === 'label_prototypes'
        ? [record.label, record.input_pattern]
        : [record.heading, record.symbol];
  return [...new Set(structuredAtomicTokens(identityText.map(valueToText).join('\n')))].filter(
    (token) => queryTokens.has(token),
  );
}

export function buildEvidenceMatchHints(query, candidate) {
  const queryTokens = new Set(structuredAtomicTokens(query));
  const record = candidate.record ?? {};
  const matches = (...values) => {
    const evidenceTokens = structuredAtomicTokens(values.map(valueToText).join('\n')).flatMap(
      (token) => [token, ...token.split(/[.$:/-]+/u)],
    );
    return [...new Set(evidenceTokens)].filter((token) => queryTokens.has(token));
  };

  const common = {
    sourceStructuredTokens: [...queryTokens],
  };
  if (candidate.table === 'docs_chunks') {
    const primaryIdentityMatches = matches(record.heading, record.symbol);
    const contentMatches = matches(record.content);
    const codeBlockMatches = matches(record.code_blocks);
    const apiSymbolMatches = matches(record.api_symbols);
    return {
      ...common,
      hasAnyEvidenceMatch: [
        primaryIdentityMatches,
        contentMatches,
        codeBlockMatches,
        apiSymbolMatches,
      ].some((items) => items.length > 0),
      primaryIdentityMatches,
      contentMatches,
      codeBlockMatches,
      apiSymbolMatches,
    };
  }
  if (candidate.table === 'api_mapping') {
    const sourceSideMatches = matches(record.source_api);
    const targetSideMatches = matches(record.target_api);
    const matchTermMatches = matches(record.match_terms);
    return {
      ...common,
      hasAnyEvidenceMatch: [sourceSideMatches, targetSideMatches, matchTermMatches].some(
        (items) => items.length > 0,
      ),
      sourceSideMatches,
      targetSideMatches,
      matchTermMatches,
    };
  }
  if (candidate.table === 'label_prototypes') {
    const inputPatternMatches = matches(record.input_pattern);
    const requiredPatternMatches = matches(record.validator_rules?.required_when_seen_in_code);
    const rejectedPatternMatches = matches(record.validator_rules?.reject_when_seen_in_code);
    return {
      ...common,
      hasAnyEvidenceMatch: [inputPatternMatches, requiredPatternMatches, rejectedPatternMatches].some(
        (items) => items.length > 0,
      ),
      inputPatternMatches,
      requiredPatternMatches,
      rejectedPatternMatches,
    };
  }
  return { ...common, hasAnyEvidenceMatch: false };
}

function structuredAtomicTokens(value) {
  return (
    String(value ?? '')
      .normalize('NFKC')
      .match(TOKEN_PATTERN) ?? []
  )
    .filter(
      (token) =>
        token.length >= 4 &&
        /\p{L}/u.test(token) &&
        (/[_.$:/-]/u.test(token) || /\p{N}/u.test(token) || /\p{Ll}\p{Lu}/u.test(token)),
    )
    .map((token) => token.toLocaleLowerCase('en-US'));
}

export function hasDirectStructuredEvidence(query, candidate) {
  if (candidate.table === 'docs_chunks') {
    return true;
  }

  const record = candidate.record ?? {};
  const evidenceValues =
    candidate.table === 'api_mapping'
      ? [record.source_api, record.target_api]
      : [
          record.input_pattern,
          record.validator_rules?.required_when_seen_in_code,
          record.validator_rules?.before_code,
        ];
  const queryTokens = new Set(tokenizeCodeText(query));
  const evidenceTokens = (
    evidenceValues.map(valueToText).join('\n').normalize('NFKC').match(TOKEN_PATTERN) ?? []
  ).map((token) => token.toLocaleLowerCase('en-US'));

  return evidenceTokens.some(
    (token) => (token.length >= 12 || /[._:/-]/u.test(token)) && queryTokens.has(token),
  );
}

export function mergeCandidateLists(
  bm25Candidates,
  embeddingCandidates,
  { limit = 160, rankConstant = 60 } = {},
) {
  const candidates = new Map();
  const merge = (candidate, source, rank) => {
    const existing = candidates.get(candidate.key) ?? {
      ...candidate,
      fusionScore: 0,
      sources: [],
    };
    candidates.set(candidate.key, {
      ...existing,
      ...candidate,
      fusionScore: existing.fusionScore + 1 / (rankConstant + rank),
      sources: [...new Set([...existing.sources, source])],
    });
  };

  bm25Candidates.forEach((candidate, index) => merge(candidate, 'bm25', index + 1));
  embeddingCandidates.forEach((candidate, index) => merge(candidate, 'embedding', index + 1));

  return [...candidates.values()]
    .sort(
      (left, right) => right.fusionScore - left.fusionScore || left.key.localeCompare(right.key),
    )
    .slice(0, limit)
    .map((candidate, index) => ({
      ...candidate,
      unionRank: index + 1,
    }));
}

export function parseEmbeddingVector(payload) {
  const vector = payload?.data?.[0]?.embedding;
  if (!Array.isArray(vector) || vector.length === 0) {
    throw new Error('embedding response did not contain data[0].embedding');
  }
  if (vector.some((value) => !Number.isFinite(value))) {
    throw new Error('embedding response contained a non-numeric value');
  }
  return vector;
}

export function cosineSimilarity(left, right) {
  if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length) {
    throw new Error('embedding vectors must have the same dimensions');
  }
  let dotProduct = 0;
  let leftMagnitude = 0;
  let rightMagnitude = 0;
  for (let index = 0; index < left.length; index += 1) {
    const leftValue = Number(left[index]);
    const rightValue = Number(right[index]);
    if (!Number.isFinite(leftValue) || !Number.isFinite(rightValue)) {
      throw new Error('embedding vectors must contain finite numbers');
    }
    dotProduct += leftValue * rightValue;
    leftMagnitude += leftValue * leftValue;
    rightMagnitude += rightValue * rightValue;
  }
  if (leftMagnitude === 0 || rightMagnitude === 0) {
    return 0;
  }
  return dotProduct / (Math.sqrt(leftMagnitude) * Math.sqrt(rightMagnitude));
}

export function applyRerankResponse(candidates, payload, { limit = 20 } = {}) {
  if (!Array.isArray(payload?.rankings)) {
    throw new Error('reranker response did not contain rankings');
  }

  const seen = new Set();
  return payload.rankings
    .map((ranking) => {
      const index = Number(ranking.index);
      if (!Number.isInteger(index) || index < 0 || index >= candidates.length) {
        throw new Error(`reranker response contained an invalid candidate index: ${ranking.index}`);
      }
      const candidate = candidates[index];
      if (seen.has(candidate.key)) {
        throw new Error(`reranker response contained a duplicate candidate index: ${index}`);
      }
      seen.add(candidate.key);
      const rerankScore = Number(ranking.logit ?? ranking.score ?? 0);
      if (!Number.isFinite(rerankScore)) {
        throw new Error(`reranker response contained a non-finite score at index ${index}`);
      }
      return {
        ...candidate,
        rerankScore,
      };
    })
    .slice(0, limit)
    .map((candidate, index) => ({
      ...candidate,
      rerankRank: index + 1,
    }));
}

export function preserveTopLexicalCandidates(
  rerankedCandidates,
  bm25Candidates,
  { limit = 20, minimum = 3 } = {},
) {
  const boundedLimit = Math.max(1, Number(limit) || 1);
  const selected = rerankedCandidates.slice(0, boundedLimit);
  const lexicalCandidates = bm25Candidates.slice(
    0,
    Math.min(boundedLimit, Math.max(1, Number(minimum) || 1)),
  );
  const protectedKeys = new Set(lexicalCandidates.map((candidate) => candidate.key));

  for (const candidate of lexicalCandidates) {
    if (selected.some((selectedCandidate) => selectedCandidate.key === candidate.key)) {
      continue;
    }
    if (selected.length < boundedLimit) {
      selected.push({
        ...candidate,
        lexicalSafeguard: true,
      });
      continue;
    }
    const replacementIndex = selected.findLastIndex(
      (selectedCandidate) => !protectedKeys.has(selectedCandidate.key),
    );
    if (replacementIndex !== -1) {
      selected.splice(replacementIndex, 1, {
        ...candidate,
        lexicalSafeguard: true,
      });
    }
  }

  return selected.map((candidate, index) => ({
    ...candidate,
    rerankRank: index + 1,
  }));
}

export function prioritizeExactIdentityCandidates(query, candidates, { limit = 20 } = {}) {
  return candidates
    .map((candidate) => ({
      ...candidate,
      matchedIdentityTerms: findExactIdentityMatches(query, candidate),
    }))
    .sort(
      (left, right) =>
        right.matchedIdentityTerms.length - left.matchedIdentityTerms.length ||
        (left.rerankRank ?? Number.MAX_SAFE_INTEGER) -
          (right.rerankRank ?? Number.MAX_SAFE_INTEGER),
    )
    .slice(0, Math.max(1, Number(limit) || 1))
    .map((candidate, index) => ({
      ...candidate,
      rerankRank: index + 1,
    }));
}

export function normalizeVersionClassification(content) {
  const classification = String(content ?? '')
    .trim()
    .replace(/^["'`]+|["'`.,!?\s]+$/gu, '');
  if (
    classification === 'Godot 3' ||
    classification === 'Godot 4' ||
    classification === '관련 없음' ||
    classification === '근거 부족'
  ) {
    return classification;
  }
  return null;
}

export function isAcceptedVersionClassification(classification) {
  return classification === 'Godot 3' || classification === 'Godot 4';
}

export function isRelatedEvidenceClassification(classification) {
  return isAcceptedVersionClassification(classification) || classification === '근거 부족';
}

export function isRejectedVersionClassification(classification) {
  return classification === '관련 없음' || classification === '근거 부족';
}

export function summarizeVersionClassifications(decisions) {
  const validDecisions = decisions.filter((decision) => decision.formatValid);
  const versionLabels = new Set(
    validDecisions
      .map((decision) => decision.classification)
      .filter((classification) => classification === 'Godot 3' || classification === 'Godot 4'),
  );
  const hasInsufficientEvidence = validDecisions.some(
    (decision) => decision.classification === '근거 부족',
  );

  let classification = '관련 없음';
  if (versionLabels.size === 1) {
    classification = [...versionLabels][0];
  } else if (versionLabels.size > 1 || hasInsufficientEvidence) {
    classification = '근거 부족';
  }

  return {
    classification,
    versionLabels: [...versionLabels].sort(),
    evidence: validDecisions
      .filter((decision) => decision.classification !== '관련 없음')
      .map((decision) => ({
        line: decision.line,
        table: decision.table,
        id: decision.id,
        classification: decision.classification,
      })),
  };
}

export function candidateToJsonLine(candidate) {
  return JSON.stringify({
    table: candidate.table,
    id: candidate.id,
    scores: {
      bm25: candidate.bm25Score ?? null,
      embedding: candidate.embeddingScore ?? null,
      fusion: candidate.fusionScore ?? null,
      reranker: candidate.rerankScore ?? null,
    },
    provenance: candidate.provenance ?? null,
    payload: candidate.record,
  });
}

export function parseValidatorContent(content) {
  const stripped = String(content ?? '')
    .trim()
    .replace(/^```(?:json)?\s*/iu, '')
    .replace(/\s*```$/u, '');
  const parsed = JSON.parse(stripped);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('validator response must be a JSON object');
  }
  return parsed;
}

function valueToText(value) {
  if (value === null || value === undefined) {
    return '';
  }
  if (typeof value === 'string') {
    return value;
  }
  return JSON.stringify(value);
}
