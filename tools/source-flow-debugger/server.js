#!/usr/bin/env node

/* eslint-disable no-console */

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { analyzeSourceFlow, SAMPLE_INPUT } from './flow.js';
import {
  applyRerankResponse,
  buildLexicalWebsearchQuery,
  buildSearchDocument,
  candidateToJsonLine,
  mergeCandidateLists,
  parseEmbeddingVector,
  rankBm25,
  TABLE_CONFIG,
} from './retrieval.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, 'public');
const port = Number(process.env.PORT ?? 8510);
const host = process.env.HOST ?? '127.0.0.1';
const MAX_DB_RESULTS = 20;
const F_STRATEGY_CANDIDATE_LIMIT = 80;
const MAX_LEXICAL_PREFILTER_RESULTS = 500;
const EMBEDDING_DIMENSIONS = 1024;
const DEFAULT_EMBEDDING_ENDPOINT = 'https://integrate.api.nvidia.com/v1/embeddings';
const DEFAULT_EMBEDDING_MODEL = 'nvidia/nemotron-3-embed-1b';
const DEFAULT_RERANK_ENDPOINT =
  'https://ai.api.nvidia.com/v1/retrieval/nvidia/llama-nemotron-rerank-1b-v2/reranking';
const DEFAULT_RERANK_MODEL = 'nvidia/llama-nemotron-rerank-1b-v2';
const REQUEST_TIMEOUT_MS = 120_000;
const PROVIDER_REQUEST_ATTEMPTS = 3;
const RETRYABLE_PROVIDER_STATUSES = new Set([429, 502, 503, 504]);

const contentTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
]);

class HttpError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

const server = createServer(async (request, response) => {
  try {
    if (request.method === 'GET' && request.url === '/api/sample') {
      sendJson(response, { sourceText: SAMPLE_INPUT });
      return;
    }

    if (request.method === 'GET' && request.url === '/api/config') {
      sendJson(response, getPublicConfig());
      return;
    }

    if (request.method === 'POST' && request.url === '/api/analyze') {
      const body = await readJsonBody(request);
      const result = analyzeSourceFlow({
        sourceText: body.sourceText ?? '',
        userPrompt: body.userPrompt ?? '',
      });
      sendJson(response, result);
      return;
    }

    if (request.method === 'POST' && request.url === '/api/retrieve') {
      const body = await readJsonBody(request);
      const result = await retrieveJsonl(body);
      sendJson(response, result);
      return;
    }

    if (request.method === 'POST' && request.url === '/api/retrieve-f') {
      const body = await readJsonBody(request);
      const result = await retrieveWithFStrategy(body);
      sendJson(response, result);
      return;
    }

    if (request.method === 'POST' && request.url === '/api/validate-retrieval') {
      const body = await readJsonBody(request);
      const result = await validateRetrievalWithQwen(body);
      sendJson(response, result);
      return;
    }

    if (request.method === 'GET' || request.method === 'HEAD') {
      await serveStatic(request, response);
      return;
    }

    sendJson(response, { error: 'method not allowed' }, 405);
  } catch (error) {
    sendJson(response, { error: error.message }, error.statusCode ?? 500);
  }
});

server.listen(port, host, () => {
  console.log(`Source flow debugger: http://${host}:${port}`);
});

async function serveStatic(request, response) {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const pathname = url.pathname === '/' ? '/index.html' : url.pathname;
  let decodedPathname = '';
  try {
    decodedPathname = decodeURIComponent(pathname);
  } catch {
    sendJson(response, { error: 'not found' }, 404);
    return;
  }
  if (decodedPathname.includes('\0')) {
    sendJson(response, { error: 'not found' }, 404);
    return;
  }
  const filePath = path.resolve(publicDir, `.${decodedPathname}`);
  const relativePath = path.relative(publicDir, filePath);

  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    sendJson(response, { error: 'not found' }, 404);
    return;
  }

  try {
    const content = await readFile(filePath);
    response.writeHead(200, {
      'content-type': contentTypes.get(path.extname(filePath)) ?? 'application/octet-stream',
      'cache-control': 'no-store',
    });
    response.end(request.method === 'HEAD' ? undefined : content);
  } catch {
    sendJson(response, { error: 'not found' }, 404);
  }
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let data = '';
    let finished = false;
    const limit = 5_000_000;

    const finish = (callback, value) => {
      if (finished) {
        return;
      }
      finished = true;
      request.off('data', onData);
      request.off('end', onEnd);
      request.off('error', onError);
      callback(value);
    };

    const onData = (chunk) => {
      if (finished) {
        return;
      }
      data += chunk;
      if (data.length > limit) {
        data = '';
        request.pause();
        const error = new HttpError('request body too large', 413);
        finish(reject, error);
        request.on('error', () => {});
        request.resume();
      }
    };

    const onEnd = () => {
      if (finished) {
        return;
      }
      try {
        finish(resolve, data ? JSON.parse(data) : {});
      } catch {
        finish(reject, new HttpError('invalid JSON body', 400));
      }
    };

    const onError = (error) => {
      finish(reject, error);
    };

    request.setEncoding('utf8');
    request.on('data', onData);
    request.on('end', onEnd);
    request.on('error', onError);
  });
}

async function retrieveJsonl(body) {
  const databaseUrl = normalizeDatabaseUrl(body.databaseUrl);
  const chunkText = String(body.chunkText ?? '');
  const tables = normalizeTables(body.tables);
  const limit = normalizeLimit(body.limit);

  if (!chunkText.trim()) {
    throw new HttpError('chunkText is required', 400);
  }

  return withPostgresClient(databaseUrl, async (client) => {
    const tableResults = [];
    for (const table of tables) {
      const loaded = await loadTableDocuments(
        client,
        table,
        chunkText,
        Math.min(MAX_LEXICAL_PREFILTER_RESULTS, Math.max(100, limit * 20)),
      );
      tableResults.push({
        table,
        error: loaded.error,
        rows: rankBm25(chunkText, loaded.documents, { limit }).map((candidate) => ({
          score: candidate.bm25Score,
          matchedTerms: candidate.matchedTerms,
          record: candidate.record,
        })),
      });
    }
    const jsonl = tableResults
      .flatMap((tableResult) =>
        tableResult.rows.map((row) =>
          JSON.stringify({
            table: tableResult.table,
            score: row.score,
            payload: row.record,
          }),
        ),
      )
      .join('\n');

    return {
      tables,
      limit,
      resultCount: tableResults.reduce((count, tableResult) => count + tableResult.rows.length, 0),
      results: tableResults,
      jsonl,
    };
  });
}

async function retrieveWithFStrategy(body) {
  const databaseUrl = normalizeDatabaseUrl(body.databaseUrl);
  const chunkText = String(body.chunkText ?? '');
  const userPrompt = String(body.userPrompt ?? '');
  const tables = normalizeTables(body.tables);
  const finalLimit = normalizeLimit(body.limit);
  const config = resolveFStrategyConfig(body);

  if (!chunkText.trim()) {
    throw new HttpError('chunkText is required', 400);
  }

  return withPostgresClient(databaseUrl, async (client) => {
    const tableLoads = await Promise.all(
      tables.map((table) =>
        loadTableDocuments(client, table, chunkText, MAX_LEXICAL_PREFILTER_RESULTS),
      ),
    );
    const documents = tableLoads.flatMap((result) => result.documents);
    const tableErrors = tableLoads
      .filter((result) => result.error)
      .map((result) => ({ table: result.table, error: result.error }));
    const bm25Candidates = rankBm25(chunkText, documents, {
      limit: F_STRATEGY_CANDIDATE_LIMIT,
    });

    const embeddingStage = await runEmbeddingStage({
      client,
      tables,
      chunkText,
      config,
    });
    const unionCandidates = mergeCandidateLists(bm25Candidates, embeddingStage.candidates, {
      limit: F_STRATEGY_CANDIDATE_LIMIT * 2,
    });
    const rerankerStage = await runRerankerStage({
      chunkText,
      candidates: unionCandidates,
      finalLimit,
      config,
    });
    const candidatesForValidation =
      rerankerStage.status === 'completed' ? rerankerStage.candidates : [];
    const validatorStage = await runValidatorStage({
      userPrompt,
      chunkText,
      candidates: candidatesForValidation,
      config,
    });
    const finalCandidates = validatorStage.decisions.length
      ? validatorStage.acceptedCandidates
      : [];

    return {
      strategy: 'F',
      complete:
        embeddingStage.status === 'completed' &&
        rerankerStage.status === 'completed' &&
        validatorStage.status === 'completed',
      tables,
      tableErrors,
      input: {
        chunkText,
        candidateLimit: F_STRATEGY_CANDIDATE_LIMIT,
        finalLimit,
      },
      stages: {
        bm25: {
          status: 'completed',
          implementation: 'Okapi BM25 over indexed PostgreSQL lexical prefilter',
          count: bm25Candidates.length,
          candidates: bm25Candidates.map(presentCandidate),
        },
        embedding: {
          ...embeddingStage,
          candidates: embeddingStage.candidates.map(presentCandidate),
        },
        union: {
          status: 'completed',
          method: 'reciprocal rank fusion',
          count: unionCandidates.length,
          candidates: unionCandidates.map(presentCandidate),
        },
        reranker: {
          ...rerankerStage,
          candidates: rerankerStage.candidates.map(presentCandidate),
        },
        validator: {
          ...validatorStage,
          acceptedCandidates: validatorStage.acceptedCandidates.map(presentCandidate),
          rejectedCandidates: validatorStage.rejectedCandidates.map(presentCandidate),
        },
      },
      resultCount: finalCandidates.length,
      results: finalCandidates.map(presentCandidate),
      jsonl: finalCandidates.map(candidateToJsonLine).join('\n'),
    };
  });
}

async function loadPostgresClient() {
  const pg = await import('pg');
  return pg.default ?? pg;
}

async function withPostgresClient(databaseUrl, callback) {
  let client;
  try {
    const { Client } = await loadPostgresClient();
    client = new Client({
      connectionString: databaseUrl,
      connectionTimeoutMillis: 5_000,
      query_timeout: 30_000,
      statement_timeout: 30_000,
    });
    await client.connect();
    return await callback(client);
  } finally {
    if (client) {
      await client.end();
    }
  }
}

async function loadTableDocuments(client, table, chunkText, prefilterLimit) {
  const tableConfig = TABLE_CONFIG[table];
  const tableName = tableConfig.relation;
  const tableCheck = await client.query('select to_regclass($1) as table_name', [tableName]);
  if (!tableCheck.rows[0].table_name) {
    return {
      table,
      documents: [],
      error: `${tableName} does not exist`,
    };
  }
  const [schemaName, relationName] = tableName.split('.');
  const hasSearchVector = await tableHasColumn(
    client,
    schemaName,
    relationName,
    'search_tsv',
  );
  if (!hasSearchVector) {
    return {
      table,
      documents: [],
      error: `${tableName}.search_tsv does not exist; run the F strategy migration`,
    };
  }
  const lexicalQuery = buildLexicalWebsearchQuery(chunkText);
  if (!lexicalQuery) {
    return { table, documents: [] };
  }
  const result = await client.query(
    `
      with lexical_query as (
        select websearch_to_tsquery('simple', $1) as value
      )
      select
        to_jsonb(row_data) - 'embedding' - 'search_tsv' as record
      from ${tableName} as row_data
      cross join lexical_query
      where row_data.search_tsv @@ lexical_query.value
      order by
        ts_rank_cd(row_data.search_tsv, lexical_query.value) desc,
        row_data.${tableConfig.idColumn}
      limit $2
    `,
    [lexicalQuery, prefilterLimit],
  );

  return {
    table,
    documents: result.rows.map((row) => buildSearchDocument(table, row.record)),
  };
}

async function runEmbeddingStage({ client, tables, chunkText, config }) {
  if (!config.apiKey) {
    return emptyStage(
      'skipped',
      'NVIDIA API key is not configured for query embedding',
      config.embeddingModel,
    );
  }

  try {
    const eligibleTables = [];
    const diagnostics = [];
    for (const table of tables) {
      const tableConfig = TABLE_CONFIG[table];
      const [schemaName, relationName] = tableConfig.relation.split('.');
      const hasEmbedding = await tableHasColumn(client, schemaName, relationName, 'embedding');
      const hasEmbeddingModel = await tableHasColumn(
        client,
        schemaName,
        relationName,
        'embedding_model',
      );
      if (!hasEmbedding || !hasEmbeddingModel) {
        diagnostics.push({
          table,
          status: 'skipped',
          reason: 'run the F strategy database migration first',
        });
        continue;
      }
      eligibleTables.push(table);
    }

    if (eligibleTables.length === 0) {
      return {
        ...emptyStage(
          'skipped',
          'no selected table has the F strategy embedding columns',
          config.embeddingModel,
        ),
        diagnostics,
      };
    }

    const payload = await requestJson(config.embeddingEndpoint, {
      headers: authorizationHeaders(config.apiKey),
      body: {
        model: config.embeddingModel,
        input: [chunkText],
        input_type: 'query',
        encoding_format: 'float',
        truncate: 'END',
      },
    });
    const vector = parseEmbeddingVector(payload);
    if (vector.length !== EMBEDDING_DIMENSIONS) {
      throw new Error(
        `embedding response used ${vector.length} dimensions; database index expects ${EMBEDDING_DIMENSIONS}`,
      );
    }
    const vectorLiteral = `[${vector.join(',')}]`;
    const candidates = [];

    for (const table of eligibleTables) {
      const tableConfig = TABLE_CONFIG[table];
      const result = await client.query(
        `
          select
            to_jsonb(row_data) - 'embedding' - 'search_tsv' as record,
            1 - (
              row_data.embedding::vector(1024) <=> $1::vector(1024)
            ) as score
          from ${tableConfig.relation} as row_data
          where row_data.embedding is not null
            and row_data.embedding_model = $2
          order by row_data.embedding::vector(1024) <=> $1::vector(1024)
          limit $3
        `,
        [vectorLiteral, config.embeddingModel, F_STRATEGY_CANDIDATE_LIMIT],
      );
      diagnostics.push({ table, status: 'completed', count: result.rowCount });
      candidates.push(
        ...result.rows.map((row) => ({
          ...buildSearchDocument(table, row.record),
          embeddingScore: Number(row.score),
        })),
      );
    }

    const rankedCandidates = candidates
      .sort(
        (left, right) =>
          right.embeddingScore - left.embeddingScore || left.key.localeCompare(right.key),
      )
      .slice(0, F_STRATEGY_CANDIDATE_LIMIT)
      .map((candidate, index) => ({
        ...candidate,
        embeddingRank: index + 1,
      }));

    if (rankedCandidates.length === 0) {
      return {
        ...emptyStage(
          'skipped',
          `no embeddings indexed with model ${config.embeddingModel}`,
          config.embeddingModel,
        ),
        diagnostics,
      };
    }

    return {
      status: 'completed',
      model: config.embeddingModel,
      vectorDimensions: vector.length,
      count: rankedCandidates.length,
      diagnostics,
      candidates: rankedCandidates,
    };
  } catch (error) {
    return {
      ...emptyStage('failed', error.message, config.embeddingModel),
      errorType: error.name,
    };
  }
}

async function runRerankerStage({ chunkText, candidates, finalLimit, config }) {
  if (candidates.length === 0) {
    return emptyStage('skipped', 'candidate union is empty', config.rerankModel);
  }
  if (!config.apiKey) {
    return emptyStage(
      'skipped',
      'NVIDIA API key is not configured for reranking',
      config.rerankModel,
    );
  }

  try {
    const payload = await requestJson(config.rerankEndpoint, {
      headers: authorizationHeaders(config.apiKey),
      body: {
        model: config.rerankModel,
        query: { text: chunkText },
        passages: candidates.map((candidate) => ({ text: candidate.text })),
        truncate: 'END',
      },
    });
    const rankedCandidates = applyRerankResponse(candidates, payload, {
      limit: finalLimit,
    });
    return {
      status: 'completed',
      model: config.rerankModel,
      count: rankedCandidates.length,
      usage: payload.usage ?? null,
      candidates: rankedCandidates,
    };
  } catch (error) {
    return {
      ...emptyStage('failed', error.message, config.rerankModel),
      errorType: error.name,
    };
  }
}

async function runValidatorStage({ userPrompt, chunkText, candidates, config }) {
  if (candidates.length === 0) {
    return emptyValidatorStage('skipped', 'reranker produced no candidates');
  }
  if (!config.validatorEndpoint || !config.validatorModel) {
    return emptyValidatorStage('skipped', 'Qwen validator endpoint and model are not configured');
  }

  const decisions = [];
  for (const [index, candidate] of candidates.entries()) {
    try {
      const response = await requestDirectEvidenceDecision({
        endpoint: config.validatorEndpoint,
        model: config.validatorModel,
        apiKey: config.validatorApiKey,
        userPrompt,
        chunkText,
        candidate,
      });
      const answer = normalizeYesNoAnswer(response.content);
      decisions.push({
        line: index + 1,
        table: candidate.table,
        id: candidate.id,
        answer,
        accepted: answer === '예',
        formatValid: answer !== null,
        rawResponse: response.content,
      });
    } catch (error) {
      decisions.push({
        line: index + 1,
        table: candidate.table,
        id: candidate.id,
        answer: null,
        accepted: false,
        formatValid: false,
        error: error.message,
      });
    }
  }

  const acceptedLineSet = new Set(
    decisions.filter((decision) => decision.accepted).map((decision) => decision.line),
  );
  const acceptedCandidates = candidates.filter((_, index) => acceptedLineSet.has(index + 1));
  const rejectedCandidates = candidates.filter((_, index) => !acceptedLineSet.has(index + 1));
  const invalidDecisionCount = decisions.filter((decision) => !decision.formatValid).length;

  return {
    status: invalidDecisionCount === 0 ? 'completed' : 'completed_with_errors',
    model: config.validatorModel,
    count: decisions.length,
    acceptedCount: acceptedCandidates.length,
    rejectedCount: rejectedCandidates.length,
    invalidDecisionCount,
    decisions,
    acceptedCandidates,
    rejectedCandidates,
  };
}

function emptyStage(status, reason, model) {
  return {
    status,
    reason,
    model,
    count: 0,
    candidates: [],
  };
}

function emptyValidatorStage(status, reason) {
  return {
    status,
    reason,
    decisions: [],
    acceptedCandidates: [],
    rejectedCandidates: [],
  };
}

function presentCandidate(candidate) {
  return {
    key: candidate.key,
    table: candidate.table,
    id: candidate.id,
    sources: candidate.sources ?? [],
    ranks: {
      bm25: candidate.bm25Rank ?? null,
      embedding: candidate.embeddingRank ?? null,
      union: candidate.unionRank ?? null,
      reranker: candidate.rerankRank ?? null,
    },
    scores: {
      bm25: candidate.bm25Score ?? null,
      embedding: candidate.embeddingScore ?? null,
      fusion: candidate.fusionScore ?? null,
      reranker: candidate.rerankScore ?? null,
    },
    matchedTerms: candidate.matchedTerms ?? [],
    record: candidate.record,
  };
}

async function requestJson(endpoint, { headers = {}, body }) {
  let lastError;
  for (let attempt = 1; attempt <= PROVIDER_REQUEST_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          ...headers,
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      const rawResponse = await response.text();
      if (!response.ok) {
        const error = new HttpError(
          `provider request failed with ${response.status}: ${rawResponse.slice(0, 2_000)}`,
          502,
        );
        error.retryable = RETRYABLE_PROVIDER_STATUSES.has(response.status);
        error.retryAfterMs = parseRetryAfter(response.headers.get('retry-after'));
        throw error;
      }
      try {
        return JSON.parse(rawResponse);
      } catch {
        throw new HttpError('provider returned a non-JSON response', 502);
      }
    } catch (error) {
      lastError = error;
      const retryable =
        error.retryable === true ||
        error.name === 'AbortError' ||
        error.name === 'TimeoutError' ||
        error instanceof TypeError;
      if (!retryable || attempt === PROVIDER_REQUEST_ATTEMPTS) {
        throw error;
      }
      await delay(Math.max(error.retryAfterMs ?? 0, attempt * 1_000));
    }
  }
  throw lastError;
}

function authorizationHeaders(apiKey) {
  return apiKey ? { authorization: `Bearer ${apiKey}` } : {};
}

async function tableHasColumn(client, schemaName, tableName, columnName) {
  const result = await client.query(
    `
      select 1
      from information_schema.columns
      where table_schema = $1
        and table_name = $2
        and column_name = $3
      limit 1
    `,
    [schemaName, tableName, columnName],
  );
  return result.rowCount > 0;
}

async function validateRetrievalWithQwen(body) {
  const qwenEndpoint = String(
    body.qwenEndpoint ?? process.env.F_STRATEGY_VALIDATOR_ENDPOINT ?? '',
  ).trim();
  const qwenModel = String(body.qwenModel ?? process.env.F_STRATEGY_VALIDATOR_MODEL ?? '').trim();
  const qwenApiKey = String(
    body.qwenApiKey ?? process.env.F_STRATEGY_VALIDATOR_API_KEY ?? process.env.QWEN_API_KEY ?? '',
  ).trim();
  const userPrompt = String(body.userPrompt ?? '');
  const chunkText = String(body.chunkText ?? '');
  const retrievedJsonl = String(body.retrievedJsonl ?? '');

  if (!qwenEndpoint) {
    throw new HttpError('Qwen endpoint is required', 400);
  }
  if (!qwenModel) {
    throw new HttpError('Qwen model is required', 400);
  }
  if (!chunkText.trim()) {
    throw new HttpError('chunkText is required', 400);
  }
  if (!retrievedJsonl.trim()) {
    throw new HttpError('retrieved JSONL is required', 400);
  }

  return requestQwenValidation({
    endpoint: qwenEndpoint,
    model: qwenModel,
    apiKey: qwenApiKey,
    userPrompt,
    chunkText,
    retrievedJsonl,
  });
}

async function requestQwenValidation({
  endpoint,
  model,
  apiKey,
  userPrompt,
  chunkText,
  retrievedJsonl,
}) {
  const messages = [
    {
      role: 'system',
      content:
        '당신은 코드 RAG의 직접 근거 검증기입니다. 일반 지식이나 추측을 사용하지 말고 SOURCE_CODE와 각 JSONL payload 안에서 확인되는 직접 근거만 판정하세요. docs_chunks는 현재 코드 동작을 직접 설명하는 근거일 때만 채택합니다. api_mapping과 label_prototypes는 현재 코드에 실제로 나타난 이전 패턴과 지금 적용해야 할 변경 근거가 함께 있을 때만 채택합니다. 대상 또는 변경 후 표현만 비슷한 후보는 거절합니다. 반드시 JSON 객체만 반환하세요.',
    },
    {
      role: 'user',
      content: [
        'USER_PROMPT:',
        userPrompt || '(비어 있음)',
        '',
        'SOURCE_CODE:',
        chunkText,
        '',
        'RERANKED_JSONL:',
        retrievedJsonl,
        '',
        '각 줄은 1부터 시작합니다. 채택하거나 거절한 줄 번호와 payload에서 확인한 직접 근거를 반환하세요.',
        'OUTPUT_SCHEMA:',
        '{"accepted_jsonl_lines": number[], "rejected_jsonl_lines": number[], "evidence_by_line": {"1": string[]}, "reason": string}',
      ].join('\n'),
    },
  ];

  const responseJson = await requestJson(endpoint, {
    headers: authorizationHeaders(apiKey),
    body: {
      model,
      messages,
      temperature: 0,
      seed: 42,
      chat_template_kwargs: { enable_thinking: false },
    },
  });
  const content = readCompletionContent(responseJson);
  if (typeof content !== 'string' || !content.trim()) {
    throw new HttpError('Qwen response did not contain message content', 502);
  }

  return {
    requestPreview: {
      model,
      messages,
    },
    content,
    responseJson,
  };
}

async function requestDirectEvidenceDecision({
  endpoint,
  model,
  apiKey,
  userPrompt,
  chunkText,
  candidate,
}) {
  const tableRule = {
    docs_chunks:
      'content, code_blocks, api_symbols 중 하나 이상이 SOURCE_CODE의 실제 문자열/API/호출 패턴을 직접 설명해야 한다.',
    api_mapping:
      'source_api 또는 match_terms가 SOURCE_CODE에 실제로 있고, negative_patterns에 해당하지 않아야 한다. target_api만 비슷한 것은 근거가 아니다.',
    label_prototypes:
      'input_pattern, validator_rules.required_when_seen_in_code, validator_rules.before_code 중 하나가 SOURCE_CODE의 실제 호출 패턴과 직접 맞아야 하며 reject_when_seen_in_code에 해당하면 거절한다.',
  }[candidate.table];
  const messages = [
    {
      role: 'system',
      content:
        '너는 JSONL 근거 매칭 판정기다. 모델이 알고 있는 Godot 지식이나 넓은 주제 유사성을 사용하지 말고, SOURCE_CODE와 JSONL 한 줄 안에 적힌 직접 문자열/API/패턴만 비교한다. 답변은 반드시 예 또는 아니오 한 단어만 출력한다.',
    },
    {
      role: 'user',
      content: [
        'USER_PROMPT:',
        userPrompt || '(비어 있음)',
        '',
        `TABLE: ${candidate.table}`,
        `TABLE_RULE: ${tableRule}`,
        '',
        'JSONL:',
        candidateToJsonLine(candidate),
        '',
        'SOURCE_CODE:',
        chunkText,
        '',
        '이 JSONL이 SOURCE_CODE의 직접적인 설명 근거 또는 지금 적용해야 하는 변환 근거를 포함하면 예, 아니면 아니오.',
      ].join('\n'),
    },
  ];

  const responseJson = await requestJson(endpoint, {
    headers: authorizationHeaders(apiKey),
    body: {
      model,
      messages,
      temperature: 0,
      max_tokens: 8,
      seed: 42,
      chat_template_kwargs: { enable_thinking: false },
      grammar: 'root ::= "예" | "아니오"',
    },
  });
  const content = readCompletionContent(responseJson);
  if (typeof content !== 'string' || !content.trim()) {
    throw new HttpError('Qwen response did not contain message content', 502);
  }
  return { content, responseJson };
}

function normalizeYesNoAnswer(content) {
  const answer = String(content ?? '')
    .trim()
    .replace(/^["'`]+|["'`.,!?\s]+$/gu, '');
  if (answer === '예' || answer === '아니오') {
    return answer;
  }
  return null;
}

function readCompletionContent(payload) {
  return payload?.choices?.[0]?.message?.content ?? payload?.choices?.[0]?.text ?? payload?.content;
}

function parseRetryAfter(value) {
  const seconds = Number(value);
  return Number.isFinite(seconds) && seconds > 0 ? seconds * 1_000 : 0;
}

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function normalizeTables(tables) {
  if (!Array.isArray(tables) || tables.length === 0) {
    throw new HttpError('at least one table must be selected', 400);
  }
  const uniqueTables = [...new Set(tables.map((table) => String(table)))];
  const invalidTable = uniqueTables.find((table) => !(table in TABLE_CONFIG));
  if (invalidTable) {
    throw new HttpError(`unsupported table: ${invalidTable}`, 400);
  }
  return uniqueTables;
}

function normalizeDatabaseUrl(value) {
  const databaseUrl = String(value ?? process.env.DATABASE_URL ?? '').trim();
  if (!databaseUrl) {
    throw new HttpError('database endpoint is required', 400);
  }
  return databaseUrl;
}

function normalizeLimit(value) {
  const limit = Number(value ?? 5);
  if (!Number.isFinite(limit)) {
    return 5;
  }
  return Math.min(MAX_DB_RESULTS, Math.max(1, Math.trunc(limit)));
}

function resolveFStrategyConfig(body) {
  const settings = body.fStrategy && typeof body.fStrategy === 'object' ? body.fStrategy : {};
  return {
    apiKey: firstNonEmpty(
      settings.apiKey,
      process.env.F_STRATEGY_API_KEY,
      process.env.NVIDIA_API_KEY,
    ),
    embeddingEndpoint: firstNonEmpty(
      settings.embeddingEndpoint,
      process.env.F_STRATEGY_EMBEDDING_ENDPOINT,
      DEFAULT_EMBEDDING_ENDPOINT,
    ),
    embeddingModel: firstNonEmpty(
      settings.embeddingModel,
      process.env.F_STRATEGY_EMBEDDING_MODEL,
      DEFAULT_EMBEDDING_MODEL,
    ),
    rerankEndpoint: firstNonEmpty(
      settings.rerankEndpoint,
      process.env.F_STRATEGY_RERANK_ENDPOINT,
      DEFAULT_RERANK_ENDPOINT,
    ),
    rerankModel: firstNonEmpty(
      settings.rerankModel,
      process.env.F_STRATEGY_RERANK_MODEL,
      DEFAULT_RERANK_MODEL,
    ),
    validatorEndpoint: firstNonEmpty(
      body.qwenEndpoint,
      settings.validatorEndpoint,
      process.env.F_STRATEGY_VALIDATOR_ENDPOINT,
    ),
    validatorModel: firstNonEmpty(
      body.qwenModel,
      settings.validatorModel,
      process.env.F_STRATEGY_VALIDATOR_MODEL,
    ),
    validatorApiKey: firstNonEmpty(
      body.qwenApiKey,
      settings.validatorApiKey,
      process.env.F_STRATEGY_VALIDATOR_API_KEY,
      process.env.QWEN_API_KEY,
    ),
  };
}

function getPublicConfig() {
  return {
    fStrategy: {
      embeddingEndpoint: firstNonEmpty(
        process.env.F_STRATEGY_EMBEDDING_ENDPOINT,
        DEFAULT_EMBEDDING_ENDPOINT,
      ),
      embeddingModel: firstNonEmpty(
        process.env.F_STRATEGY_EMBEDDING_MODEL,
        DEFAULT_EMBEDDING_MODEL,
      ),
      rerankEndpoint: firstNonEmpty(
        process.env.F_STRATEGY_RERANK_ENDPOINT,
        DEFAULT_RERANK_ENDPOINT,
      ),
      rerankModel: firstNonEmpty(process.env.F_STRATEGY_RERANK_MODEL, DEFAULT_RERANK_MODEL),
      apiKeyConfigured: Boolean(
        firstNonEmpty(process.env.F_STRATEGY_API_KEY, process.env.NVIDIA_API_KEY),
      ),
      validatorEndpoint: firstNonEmpty(process.env.F_STRATEGY_VALIDATOR_ENDPOINT),
      validatorModel: firstNonEmpty(process.env.F_STRATEGY_VALIDATOR_MODEL),
      validatorApiKeyConfigured: Boolean(
        firstNonEmpty(process.env.F_STRATEGY_VALIDATOR_API_KEY, process.env.QWEN_API_KEY),
      ),
    },
  };
}

function firstNonEmpty(...values) {
  for (const value of values) {
    const normalized = String(value ?? '').trim();
    if (normalized) {
      return normalized;
    }
  }
  return '';
}

function sendJson(response, payload, statusCode = 200) {
  response.writeHead(statusCode, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload, null, 2));
}
