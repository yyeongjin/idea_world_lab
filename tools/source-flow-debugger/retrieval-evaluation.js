import { createHash } from 'node:crypto';

export const RETRIEVAL_EVALUATION_CUTOFFS = [5, 10, 80];

export function buildEvaluationChunkId({ sourceFile, chunkKind, chunkText }) {
  const identity = [sourceFile, chunkKind, chunkText]
    .map((value) => String(value ?? ''))
    .join('\0');
  return `sha256:${createHash('sha256').update(identity).digest('hex')}`;
}

export function normalizeQrels(input) {
  if (input === null || input === undefined || input === '') {
    return null;
  }
  const qrels = typeof input === 'string' ? JSON.parse(input) : input;
  if (!qrels || typeof qrels !== 'object' || Array.isArray(qrels)) {
    throw new Error('qrels must be a JSON object');
  }
  if (Number(qrels.schemaVersion) !== 1) {
    throw new Error('qrels.schemaVersion must be 1');
  }
  if (!Array.isArray(qrels.queries)) {
    throw new Error('qrels.queries must be an array');
  }

  const seenChunkIds = new Set();
  const queries = qrels.queries.map((query, queryIndex) => {
    if (!query || typeof query !== 'object' || Array.isArray(query)) {
      throw new Error(`qrels.queries[${queryIndex}] must be an object`);
    }
    const chunkId = String(query.chunkId ?? '').trim();
    if (!chunkId) {
      throw new Error(`qrels.queries[${queryIndex}].chunkId is required`);
    }
    if (seenChunkIds.has(chunkId)) {
      throw new Error(`duplicate qrels chunkId: ${chunkId}`);
    }
    seenChunkIds.add(chunkId);

    const judgmentStatus = String(query.judgmentStatus ?? '').trim();
    if (!['complete', 'partial'].includes(judgmentStatus)) {
      throw new Error(`qrels.queries[${queryIndex}].judgmentStatus must be complete or partial`);
    }
    if (!Array.isArray(query.judgments)) {
      throw new Error(`qrels.queries[${queryIndex}].judgments must be an array`);
    }

    const seenDocumentKeys = new Set();
    const judgments = query.judgments.map((judgment, judgmentIndex) => {
      const documentKey = String(judgment?.documentKey ?? '').trim();
      if (!documentKey) {
        throw new Error(
          `qrels.queries[${queryIndex}].judgments[${judgmentIndex}].documentKey is required`,
        );
      }
      if (seenDocumentKeys.has(documentKey)) {
        throw new Error(`duplicate qrels documentKey for ${chunkId}: ${documentKey}`);
      }
      seenDocumentKeys.add(documentKey);
      const unjudged = judgment.relevance === null || judgment.relevance === undefined;
      const relevance = unjudged ? null : Number(judgment.relevance);
      if (
        (!unjudged && (!Number.isInteger(relevance) || relevance < 0 || relevance > 3)) ||
        (unjudged && judgmentStatus === 'complete')
      ) {
        throw new Error(
          `qrels relevance for ${chunkId}/${documentKey} must be an integer from 0 to 3; complete queries cannot contain null`,
        );
      }
      return {
        documentKey,
        relevance,
        ...(judgment.note ? { note: String(judgment.note) } : {}),
      };
    });

    return {
      chunkId,
      judgmentStatus,
      sourceFile: String(query.sourceFile ?? ''),
      lineRange: String(query.lineRange ?? ''),
      chunkKind: String(query.chunkKind ?? ''),
      judgments,
    };
  });

  return {
    schemaVersion: 1,
    dataset: qrels.dataset && typeof qrels.dataset === 'object' ? qrels.dataset : {},
    queries,
  };
}

export function evaluateRetrievalRun(
  chunkReports,
  qrelsInput,
  cutoffs = RETRIEVAL_EVALUATION_CUTOFFS,
) {
  const qrels = normalizeQrels(qrelsInput);
  if (!qrels) {
    return {
      status: 'not_run',
      reason: 'qrels were not supplied',
      metricsDefinition: metricDefinitions(cutoffs),
    };
  }

  const normalizedCutoffs = normalizeCutoffs(cutoffs);
  const reportsByChunkId = new Map(chunkReports.map((report) => [report.chunkId, report]));
  const completeQueries = qrels.queries.filter((query) => query.judgmentStatus === 'complete');
  const partialQueries = qrels.queries.filter((query) => query.judgmentStatus === 'partial');
  const matchedQueries = completeQueries.filter((query) => reportsByChunkId.has(query.chunkId));
  const unmatchedQrelChunkIds = completeQueries
    .filter((query) => !reportsByChunkId.has(query.chunkId))
    .map((query) => query.chunkId);
  const stageNames = ['bm25', 'embedding', 'union', 'reranker'];
  const stages = Object.fromEntries(
    stageNames.map((stageName) => [
      stageName,
      evaluateStage(stageName, matchedQueries, reportsByChunkId, normalizedCutoffs),
    ]),
  );

  return {
    status: matchedQueries.length > 0 ? 'completed' : 'not_evaluable',
    dataset: qrels.dataset,
    suppliedQueries: qrels.queries.length,
    completeQueries: completeQueries.length,
    partialQueriesExcluded: partialQueries.length,
    evaluatedQueries: matchedQueries.length,
    unmatchedQrelChunkIds,
    unjudgedRunChunkIds: chunkReports
      .filter((report) => !qrels.queries.some((query) => query.chunkId === report.chunkId))
      .map((report) => report.chunkId),
    metricsDefinition: metricDefinitions(normalizedCutoffs),
    stages,
  };
}

export function buildJudgmentPool(chunkReports, qrelsInput = null) {
  const qrels = normalizeQrels(qrelsInput);
  const queryByChunkId = new Map((qrels?.queries ?? []).map((query) => [query.chunkId, query]));

  return {
    schemaVersion: 1,
    dataset: qrels?.dataset ?? {},
    instructions: {
      judgmentStatus: 'Set complete only after every pooled candidate was judged.',
      relevance: {
        0: 'unrelated or misleading',
        1: 'background context',
        2: 'direct supporting evidence',
        3: 'decisive version-specific evidence',
      },
    },
    queries: chunkReports.map((report) => {
      const existing = queryByChunkId.get(report.chunkId);
      const existingByDocumentKey = new Map(
        (existing?.judgments ?? []).map((judgment) => [judgment.documentKey, judgment]),
      );
      const candidatesByKey = new Map(
        poolStageCandidates(report.stages).map((candidate) => [candidate.key, candidate]),
      );
      const documentKeys = new Set([...candidatesByKey.keys(), ...existingByDocumentKey.keys()]);
      const judgments = [...documentKeys].map((documentKey) => {
        const candidate = candidatesByKey.get(documentKey);
        const prior = existingByDocumentKey.get(documentKey);
        return {
          documentKey,
          relevance: prior?.relevance ?? null,
          table: candidate?.table ?? null,
          id: candidate?.id ?? null,
          title: candidate?.document?.title ?? candidate?.id ?? documentKey,
          excerpt: candidate?.document?.excerpt ?? '',
          stageRanks: candidate?.stageRanks ?? {},
          ...(prior?.note ? { note: prior.note } : {}),
        };
      });
      return {
        chunkId: report.chunkId,
        judgmentStatus: existing?.judgmentStatus ?? 'partial',
        sourceFile: report.sourceFile,
        lineRange: report.lineRange,
        chunkKind: report.chunkKind,
        chunkText: report.chunkText,
        judgments,
      };
    }),
  };
}

function evaluateStage(stageName, queries, reportsByChunkId, cutoffs) {
  const queryMetrics = queries.map((query) => {
    const report = reportsByChunkId.get(query.chunkId);
    const stage = report.stages?.[stageName] ?? {};
    const rankedKeys = (stage.candidates ?? []).map((candidate) => candidate.key);
    const relevanceByKey = new Map(
      query.judgments.map((judgment) => [judgment.documentKey, judgment.relevance]),
    );
    const unjudgedCandidateKeys = rankedKeys.filter((key) => !relevanceByKey.has(key));
    const relevantJudgments = query.judgments.filter((judgment) => judgment.relevance > 0);
    const hasEvidence = relevantJudgments.length > 0;
    const byCutoff = Object.fromEntries(
      cutoffs.map((cutoff) => {
        const keys = rankedKeys.slice(0, cutoff);
        const relevantRetrieved = keys.filter((key) => (relevanceByKey.get(key) ?? 0) > 0).length;
        const recall = hasEvidence ? relevantRetrieved / relevantJudgments.length : null;
        const precision = hasEvidence ? relevantRetrieved / cutoff : null;
        const reciprocalRank = reciprocalRankAt(rankedKeys, relevanceByKey, cutoff);
        const ndcg = ndcgAt(rankedKeys, relevanceByKey, cutoff);
        return [
          cutoff,
          {
            relevantRetrieved,
            recall,
            precision,
            reciprocalRank,
            ndcg,
          },
        ];
      }),
    );
    return {
      chunkId: query.chunkId,
      sourceFile: report.sourceFile,
      lineRange: report.lineRange,
      status: stage.status ?? 'missing',
      candidateCount: rankedKeys.length,
      relevantDocumentCount: relevantJudgments.length,
      noEvidence: !hasEvidence,
      falsePositive: !hasEvidence && rankedKeys.length > 0,
      fullyJudged: unjudgedCandidateKeys.length === 0,
      unjudgedCandidateKeys,
      byCutoff,
    };
  });

  const fullyJudgedQueries = queryMetrics.filter((query) => query.fullyJudged);
  const evidenceQueries = fullyJudgedQueries.filter((query) => !query.noEvidence);
  const noEvidenceQueries = fullyJudgedQueries.filter((query) => query.noEvidence);
  const completedQueries = queryMetrics.filter((query) => query.status === 'completed');
  const aggregateByCutoff = Object.fromEntries(
    cutoffs.map((cutoff) => [
      cutoff,
      {
        recall: average(evidenceQueries.map((query) => query.byCutoff[cutoff].recall)),
        precision: average(evidenceQueries.map((query) => query.byCutoff[cutoff].precision)),
        mrr: average(evidenceQueries.map((query) => query.byCutoff[cutoff].reciprocalRank)),
        ndcg: average(evidenceQueries.map((query) => query.byCutoff[cutoff].ndcg)),
      },
    ]),
  );

  return {
    evaluatedQueries: queryMetrics.length,
    fullyJudgedQueries: fullyJudgedQueries.length,
    queriesExcludedForUnjudgedCandidates: queryMetrics.length - fullyJudgedQueries.length,
    unjudgedCandidateOccurrences: queryMetrics.reduce(
      (total, query) => total + query.unjudgedCandidateKeys.length,
      0,
    ),
    completedQueries: completedQueries.length,
    evidenceQueries: evidenceQueries.length,
    noEvidenceQueries: noEvidenceQueries.length,
    noEvidenceFalsePositiveRate:
      noEvidenceQueries.length > 0
        ? noEvidenceQueries.filter((query) => query.falsePositive).length / noEvidenceQueries.length
        : null,
    metrics: aggregateByCutoff,
    queries: queryMetrics,
  };
}

function reciprocalRankAt(rankedKeys, relevanceByKey, cutoff) {
  const index = rankedKeys.slice(0, cutoff).findIndex((key) => (relevanceByKey.get(key) ?? 0) > 0);
  return index === -1 ? 0 : 1 / (index + 1);
}

function ndcgAt(rankedKeys, relevanceByKey, cutoff) {
  const gains = rankedKeys.slice(0, cutoff).map((key) => relevanceByKey.get(key) ?? 0);
  const idealGains = [...relevanceByKey.values()]
    .sort((left, right) => right - left)
    .slice(0, cutoff);
  const ideal = dcg(idealGains);
  return ideal === 0 ? null : dcg(gains) / ideal;
}

function dcg(relevances) {
  return relevances.reduce(
    (total, relevance, index) => total + (2 ** relevance - 1) / Math.log2(index + 2),
    0,
  );
}

function average(values) {
  const finiteValues = values.filter((value) => Number.isFinite(value));
  return finiteValues.length > 0
    ? finiteValues.reduce((total, value) => total + value, 0) / finiteValues.length
    : null;
}

function normalizeCutoffs(cutoffs) {
  const normalized = [...new Set(cutoffs.map(Number))]
    .filter((cutoff) => Number.isInteger(cutoff) && cutoff > 0)
    .sort((left, right) => left - right);
  if (normalized.length === 0) {
    throw new Error('at least one positive evaluation cutoff is required');
  }
  return normalized;
}

function metricDefinitions(cutoffs) {
  return {
    cutoffs,
    recall: 'share of known relevant documents retrieved within k',
    precision: 'share of retrieved documents within k that are known relevant',
    mrr: 'reciprocal rank of the first relevant document within k',
    ndcg: 'graded ranking quality using relevance levels 0 through 3',
    noEvidenceFalsePositiveRate: 'share of complete no-evidence queries that returned candidates',
  };
}

function poolStageCandidates(stages) {
  const byKey = new Map();
  for (const stageName of ['bm25', 'embedding', 'union', 'reranker']) {
    for (const [index, candidate] of (stages?.[stageName]?.candidates ?? []).entries()) {
      const existing = byKey.get(candidate.key) ?? {
        ...candidate,
        stageRanks: {},
      };
      existing.stageRanks[stageName] = index + 1;
      byKey.set(candidate.key, existing);
    }
  }
  return [...byKey.values()].sort((left, right) => {
    const leftRank = Math.min(...Object.values(left.stageRanks));
    const rightRank = Math.min(...Object.values(right.stageRanks));
    return leftRank - rightRank || left.key.localeCompare(right.key);
  });
}
