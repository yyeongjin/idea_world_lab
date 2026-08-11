#!/usr/bin/env node

/* eslint-disable no-console */

import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { statSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { analyzeSourceFlow, SAMPLE_INPUT } from './flow.js';
import { browseBucketDirectory, listBucketFiles, loadBucketSource } from './hf-bucket-source.js';
import {
  applyRerankResponse,
  buildEvidenceMatchHints,
  buildSearchDocument,
  candidateToJsonLine,
  hasDirectStructuredEvidence,
  isAcceptedVersionClassification,
  isRejectedVersionClassification,
  isRelatedEvidenceClassification,
  mergeCandidateLists,
  normalizeVersionClassification,
  parseEmbeddingVector,
  prioritizeExactIdentityCandidates,
  preserveTopLexicalCandidates,
  rankBm25,
  summarizeVersionClassifications,
  TABLE_CONFIG,
  tokenizeCodeText,
} from './retrieval.js';
import {
  clearEmbeddingCandidateCache,
  loadEmbeddingCandidates,
  loadTableDocuments,
  readDatasetSummary,
  readEmbeddingIndexStatus,
  withSqliteDatabase,
} from './sqlite-store.js';
import {
  buildEvaluationChunkId,
  buildJudgmentPool,
  evaluateRetrievalRun,
  normalizeQrels,
} from './retrieval-evaluation.js';
import {
  readBucketDirectoryState,
  readLastBucketLocation,
  rememberBucketLocation,
  saveBucketDirectoryState,
} from './source-directory-state.js';
import {
  readRetrievalCapturePage,
  readRetrievalCapturePathPage,
  readRetrievalCaptureSummary,
  retrievalStateForBucketPath,
  saveRetrievalCaptureRecord,
} from './retrieval-capture-store.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, 'public');
const DEFAULT_DATABASE_PATH = path.resolve(
  __dirname,
  '../..',
  'outputs/godot-rag-sqlite/godot-rag.sqlite3',
);
const EMBEDDING_INDEX_SCRIPT = path.resolve(
  __dirname,
  '../../scripts/index_retrieval_embeddings.js',
);
const port = Number(process.env.PORT ?? 8510);
const host = process.env.HOST ?? '127.0.0.1';
const MAX_DB_RESULTS = 20;
const HYBRID_RETRIEVAL_CANDIDATE_LIMIT = 80;
const MAX_LEXICAL_PREFILTER_RESULTS = 500;
const DEFAULT_EMBEDDING_ENDPOINT = 'https://integrate.api.nvidia.com/v1/embeddings';
const DEFAULT_EMBEDDING_MODEL = 'nvidia/nemotron-3-embed-1b';
const DEFAULT_RERANK_ENDPOINT =
  'https://ai.api.nvidia.com/v1/retrieval/nvidia/llama-nemotron-rerank-1b-v2/reranking';
const DEFAULT_RERANK_MODEL = 'nvidia/llama-nemotron-rerank-1b-v2';
const REQUEST_TIMEOUT_MS = 120_000;
const SOURCE_AUDIT_MAX_CHUNKS = 200;
const SOURCE_AUDIT_DEFAULT_DEADLINE_MS = 30 * 60_000;
const SOURCE_AUDIT_MAX_DEADLINE_MS = 60 * 60_000;
const PROVIDER_REQUEST_ATTEMPTS = 3;
const RETRYABLE_PROVIDER_STATUSES = new Set([429, 502, 503, 504]);
let embeddingIndexJob = {
  status: 'idle',
  startedAt: null,
  finishedAt: null,
  exitCode: null,
  output: [],
};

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
      sendJson(response, await getPublicConfig());
      return;
    }

    if (request.method === 'GET' && request.url === '/api/embedding-index') {
      sendJson(response, publicEmbeddingIndexJob());
      return;
    }

    if (request.method === 'POST' && request.url === '/api/retrieval-capture/repository') {
      const body = await readJsonBody(request);
      const result = await readRetrievalCapturePage({
        repository: body.repository,
        sourcePrefix: body.sourcePrefix,
        offset: body.offset,
        limit: body.limit,
      });
      sendJson(response, result);
      return;
    }

    if (request.method === 'POST' && request.url === '/api/retrieval-capture/path') {
      const body = await readJsonBody(request);
      const result = await readRetrievalCapturePathPage({
        directoryPath: body.directoryPath,
        offset: body.offset,
        limit: body.limit,
      });
      sendJson(response, result);
      return;
    }

    if (request.method === 'POST' && request.url === '/api/retrieval-capture/record') {
      const body = await readJsonBody(request);
      sendJson(response, await saveRetrievalCaptureRecord(body));
      return;
    }

    if (request.method === 'POST' && request.url === '/api/embedding-index') {
      const body = await readJsonBody(request);
      sendJson(response, startEmbeddingIndex(body), 202);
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

    if (request.method === 'POST' && request.url === '/api/source-bucket/files') {
      const body = await readJsonBody(request);
      const result = await listBucketFiles({
        bucketId: firstNonEmpty(body.bucketId, process.env.SOURCE_FLOW_HF_BUCKET_ID),
        prefix: body.prefix,
        token: body.token,
      });
      sendJson(response, result);
      return;
    }

    if (request.method === 'POST' && request.url === '/api/source-bucket/browse') {
      const body = await readJsonBody(request);
      const bucketId = firstNonEmpty(body.bucketId, process.env.SOURCE_FLOW_HF_BUCKET_ID);
      const result = await browseBucketDirectory({
        bucketId,
        prefix: body.prefix,
        token: body.token,
      });
      if (body.rememberLocation !== false) {
        rememberBucketLocation(result.bucketId, result.prefix);
      }
      const bucketState = readBucketDirectoryState(result.bucketId);
      const localRetrievalSummary = await readLocalRetrievalSummary(result.bucketId);
      const stateByPath = new Map(
        bucketState.directories.map((directory) => [directory.directoryPath, directory]),
      );
      sendJson(response, {
        ...result,
        currentDirectory: {
          ...directoryStateForPath(result.prefix, stateByPath),
          localRetrieval: retrievalStateForBucketPath(localRetrievalSummary, result.prefix),
        },
        directories: result.directories.map((directory) => ({
          ...directory,
          ...directoryStateForPath(directory.path, stateByPath),
          localRetrieval: retrievalStateForBucketPath(localRetrievalSummary, directory.path),
        })),
        selectedDirectory: bucketState.selectedDirectory,
        selectedDirectoryStatus:
          bucketState.directories.find((directory) => directory.selected)?.status ?? null,
        localRetrievalSummary: localRetrievalSummary
          ? {
              repositoryCount: localRetrievalSummary.repositories.length,
              searchedChunks: localRetrievalSummary.chunkCount,
              validationStatus: String(localRetrievalSummary.validation?.status ?? 'not_run'),
            }
          : null,
      });
      return;
    }

    if (request.method === 'POST' && request.url === '/api/source-bucket/directory-state') {
      const body = await readJsonBody(request);
      const result = saveBucketDirectoryState({
        bucketId: firstNonEmpty(body.bucketId, process.env.SOURCE_FLOW_HF_BUCKET_ID),
        directoryPath: body.directoryPath,
        status: body.status,
        selected: body.selected,
      });
      sendJson(response, result);
      return;
    }

    if (request.method === 'POST' && request.url === '/api/source-bucket/source') {
      const body = await readJsonBody(request);
      const result = await loadBucketSource({
        bucketId: firstNonEmpty(body.bucketId, process.env.SOURCE_FLOW_HF_BUCKET_ID),
        paths: body.paths,
        token: body.token,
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

    if (request.method === 'POST' && request.url === '/api/retrieve-hybrid') {
      const body = await readJsonBody(request);
      const result = await retrieveWithHybridRetrieval(body);
      sendJson(response, result);
      return;
    }

    if (request.method === 'POST' && request.url === '/api/search-question') {
      const body = await readJsonBody(request);
      const result = await searchQuestion(body);
      sendJson(response, result);
      return;
    }

    if (request.method === 'POST' && request.url === '/api/e2e/source') {
      const body = await readJsonBody(request);
      const result = await runSourceE2E(body);
      sendJson(response, result);
      return;
    }

    if (request.method === 'POST' && request.url === '/api/e2e/retrieval') {
      const body = await readJsonBody(request);
      const controller = new AbortController();
      const abortOnDisconnect = () => {
        if (!response.writableEnded) {
          controller.abort();
        }
      };
      response.once('close', abortOnDisconnect);
      try {
        const result = await runSourceRetrievalAudit(body, { signal: controller.signal });
        if (!response.destroyed) {
          sendJson(response, result);
        }
      } finally {
        response.off('close', abortOnDisconnect);
      }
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
    if (!response.destroyed && !response.writableEnded) {
      sendJson(response, { error: error.message }, error.statusCode ?? 500);
    }
  }
});

server.listen(port, host, () => {
  console.log(`Source flow debugger: http://${host}:${port}`);
});

function startEmbeddingIndex(body) {
  if (embeddingIndexJob.status === 'running') {
    throw new HttpError('embedding index job is already running', 409);
  }
  const settings = resolveHybridRetrievalSettings(body);
  const apiKey = firstNonEmpty(
    settings.apiKey,
    process.env.HYBRID_RETRIEVAL_API_KEY,
    process.env.NVIDIA_API_KEY,
  );
  if (!apiKey) {
    throw new HttpError('NVIDIA API key is required to build the embedding index', 400);
  }
  const embeddingEndpoint = firstNonEmpty(
    settings.embeddingEndpoint,
    process.env.HYBRID_RETRIEVAL_EMBEDDING_ENDPOINT,
    DEFAULT_EMBEDDING_ENDPOINT,
  );
  const embeddingModel = firstNonEmpty(
    settings.embeddingModel,
    process.env.HYBRID_RETRIEVAL_EMBEDDING_MODEL,
    DEFAULT_EMBEDDING_MODEL,
  );
  embeddingIndexJob = {
    status: 'running',
    startedAt: new Date().toISOString(),
    finishedAt: null,
    exitCode: null,
    output: [],
  };
  const child = spawn(process.execPath, [EMBEDDING_INDEX_SCRIPT], {
    cwd: path.resolve(__dirname, '../..'),
    env: {
      ...process.env,
      HYBRID_RETRIEVAL_API_KEY: apiKey,
      HYBRID_RETRIEVAL_EMBEDDING_ENDPOINT: embeddingEndpoint,
      HYBRID_RETRIEVAL_EMBEDDING_MODEL: embeddingModel,
      HYBRID_RETRIEVAL_SQLITE_PATH: resolveDatabasePath(),
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  child.stdout.on('data', (chunk) => appendEmbeddingIndexOutput(chunk));
  child.stderr.on('data', (chunk) => appendEmbeddingIndexOutput(chunk));
  child.on('error', (error) => {
    appendEmbeddingIndexOutput(error.message);
    embeddingIndexJob = {
      ...embeddingIndexJob,
      status: 'failed',
      finishedAt: new Date().toISOString(),
    };
  });
  child.on('exit', (exitCode) => {
    if (exitCode === 0) {
      clearEmbeddingCandidateCache(resolveDatabasePath());
    }
    embeddingIndexJob = {
      ...embeddingIndexJob,
      status: exitCode === 0 ? 'completed' : 'failed',
      finishedAt: new Date().toISOString(),
      exitCode,
    };
  });
  return publicEmbeddingIndexJob();
}

function appendEmbeddingIndexOutput(chunk) {
  const lines = String(chunk)
    .split(/\r?\n/u)
    .map((line) => line.trim())
    .filter(Boolean);
  embeddingIndexJob.output = [...embeddingIndexJob.output, ...lines].slice(-80);
}

function publicEmbeddingIndexJob() {
  return {
    status: embeddingIndexJob.status,
    startedAt: embeddingIndexJob.startedAt,
    finishedAt: embeddingIndexJob.finishedAt,
    exitCode: embeddingIndexJob.exitCode,
    output: [...embeddingIndexJob.output],
  };
}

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
  const databasePath = resolveDatabasePath();
  const chunkText = String(body.chunkText ?? '');
  const sourceFile = String(body.sourceFile ?? '').trim();
  const chunkKind = String(body.chunkKind ?? '').trim();
  const lineRange = String(body.lineRange ?? '').trim();
  const tables = normalizeTables(body.tables);
  const limit = normalizeLimit(body.limit);

  if (!chunkText.trim()) {
    throw new HttpError('chunkText is required', 400);
  }

  const retrievalQuery = [sourceFile, chunkKind, chunkText].filter(Boolean).join('\n');

  return withSqliteDatabase(databasePath, async (database) => {
    const tableResults = [];
    for (const table of tables) {
      const loaded = loadTableDocuments(
        database,
        table,
        retrievalQuery,
        MAX_LEXICAL_PREFILTER_RESULTS,
      );
      tableResults.push({
        table,
        error: loaded.error,
        rows: rankBm25(retrievalQuery, loaded.documents, {
          limit: HYBRID_RETRIEVAL_CANDIDATE_LIMIT,
          boostText: sourceFile,
        })
          .filter((candidate) => hasDirectStructuredEvidence(retrievalQuery, candidate))
          .slice(0, limit)
          .map((candidate) => ({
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
      input: {
        chunkText,
        retrievalQuery,
        sourceFile,
        chunkKind,
        lineRange,
      },
      resultCount: tableResults.reduce((count, tableResult) => count + tableResult.rows.length, 0),
      results: tableResults,
      jsonl,
    };
  });
}

async function searchQuestion(body) {
  const question = String(body.question ?? '').trim();
  if (!question) {
    throw new HttpError('question is required', 400);
  }
  return retrieveWithHybridRetrieval(
    {
      ...body,
      chunkText: question,
      tables:
        Array.isArray(body.tables) && body.tables.length > 0
          ? body.tables
          : Object.keys(TABLE_CONFIG),
    },
    { mode: 'question' },
  );
}

async function runSourceE2E(body) {
  const sourceText = String(body.sourceText ?? '');
  if (!sourceText.trim()) {
    throw new HttpError('expanded source is required', 400);
  }
  const analysis = analyzeSourceFlow({ sourceText });
  if (analysis.chunks.length === 0) {
    throw new HttpError('expanded Godot source produced no chunks', 400);
  }
  const config = resolveHybridRetrievalConfig(body);
  const chunkReports = [];

  for (const chunk of analysis.chunks) {
    const chunkText = chunk.retrieverInput.chunkText;
    const retrieval = await retrieveWithHybridRetrieval(
      {
        ...body,
        tables: ['docs_chunks', 'api_mapping', 'label_prototypes'],
        chunkText,
        sourceFile: chunk.sourceFile,
        chunkKind: chunk.chunkKind,
        lineRange: chunk.lineRange,
      },
      { mode: 'code' },
    );
    const negative = await selectNegativeControl(chunkText);
    const negativeValidation = await runValidatorStage({
      chunkText,
      candidates: [negative],
      config,
      mode: 'code',
    });
    const negativeDecision = negativeValidation.decisions[0] ?? null;
    const criteria = {
      relevantEvidenceReturned:
        retrieval.complete &&
        retrieval.stages.validator.decisions.some(
          (decision) =>
            decision.formatValid && isRelatedEvidenceClassification(decision.classification),
        ),
      jsonlJudgmentsValid:
        retrieval.stages.validator.count > 0 &&
        retrieval.stages.validator.invalidDecisionCount === 0,
      unrelatedJsonlRejected:
        negativeDecision?.formatValid === true &&
        isRejectedVersionClassification(negativeDecision.classification),
    };
    chunkReports.push({
      sourceFile: chunk.sourceFile,
      lineRange: chunk.lineRange,
      chunkText,
      criteria,
      negativeControl: {
        key: negative.key,
        sourceUrl: negative.provenance?.sourceUrl ?? null,
        decision: negativeDecision,
      },
      retrieval,
    });
  }

  const criteria = {
    allChunksReturnedEvidence: chunkReports.every(
      (report) => report.criteria.relevantEvidenceReturned,
    ),
    allQwenJudgmentsValid: chunkReports.every((report) => report.criteria.jsonlJudgmentsValid),
    allUnrelatedJsonlRejected: chunkReports.every(
      (report) => report.criteria.unrelatedJsonlRejected,
    ),
  };
  return {
    complete: Object.values(criteria).every(Boolean),
    analysis: analysis.summary,
    criteria,
    chunks: chunkReports,
  };
}

async function runSourceRetrievalAudit(body, { signal } = {}) {
  const sourceText = String(body.sourceText ?? '');
  if (!sourceText.trim()) {
    throw new HttpError('expanded source is required', 400);
  }
  const analysis = analyzeSourceFlow({ sourceText });
  if (analysis.chunks.length === 0) {
    throw new HttpError('expanded Godot source produced no chunks', 400);
  }
  let qrels = null;
  try {
    qrels = normalizeQrels(body.qrels);
  } catch (error) {
    throw new HttpError(`invalid qrels: ${error.message}`, 400);
  }

  const maxChunks = normalizeBoundedInteger(
    body.maxChunks,
    SOURCE_AUDIT_MAX_CHUNKS,
    SOURCE_AUDIT_MAX_CHUNKS,
  );
  const deadlineMs = normalizeBoundedInteger(
    body.deadlineMs,
    SOURCE_AUDIT_DEFAULT_DEADLINE_MS,
    SOURCE_AUDIT_MAX_DEADLINE_MS,
  );
  const startedAt = Date.now();
  const chunksToProcess = analysis.chunks.slice(0, maxChunks);
  let truncated = chunksToProcess.length < analysis.chunks.length;
  let truncationReason = truncated ? 'max_chunks' : null;
  const chunkReports = [];
  for (const chunk of chunksToProcess) {
    if (signal?.aborted) {
      truncated = true;
      truncationReason = 'client_abort';
      break;
    }
    if (Date.now() - startedAt >= deadlineMs) {
      truncated = true;
      truncationReason = 'deadline';
      break;
    }
    // Keep provider calls sequential so a source audit does not create a request burst.
    // eslint-disable-next-line no-await-in-loop
    const retrieval = await retrieveWithHybridRetrieval(
      {
        ...body,
        tables: ['docs_chunks', 'api_mapping', 'label_prototypes'],
        chunkText: chunk.retrieverInput.chunkText,
        sourceFile: chunk.sourceFile,
        chunkKind: chunk.chunkKind,
        lineRange: chunk.lineRange,
        skipValidation: true,
      },
      { mode: 'code', signal },
    );
    chunkReports.push({
      chunkId: buildEvaluationChunkId({
        sourceFile: chunk.sourceFile,
        chunkKind: chunk.chunkKind,
        chunkText: chunk.retrieverInput.chunkText,
      }),
      sourceFile: chunk.sourceFile,
      lineRange: chunk.lineRange,
      chunkKind: chunk.chunkKind,
      chunkText: chunk.retrieverInput.chunkText,
      retrievalComplete: retrieval.retrievalComplete,
      degraded: retrieval.degraded,
      skippedStages: retrieval.skippedStages,
      failedStages: retrieval.failedStages,
      resultCount: retrieval.retrievalResultCount,
      stages: {
        bm25: summarizeRetrievalStage(retrieval.stages.bm25),
        embedding: summarizeRetrievalStage(retrieval.stages.embedding),
        union: summarizeRetrievalStage(retrieval.stages.union),
        reranker: summarizeRetrievalStage(retrieval.stages.reranker),
      },
      results: retrieval.retrievalResults,
    });
  }

  const stageNames = ['bm25', 'embedding', 'union', 'reranker'];
  const stageSummary = Object.fromEntries(
    stageNames.map((stageName) => {
      const reports = chunkReports.map((report) => report.stages[stageName]);
      return [
        stageName,
        {
          completedChunks: reports.filter((stage) => stage.status === 'completed').length,
          failedChunks: reports.filter((stage) => stage.status === 'failed').length,
          skippedChunks: reports.filter((stage) => stage.status === 'skipped').length,
          returnedCandidates: reports.reduce((total, stage) => total + stage.count, 0),
        },
      ];
    }),
  );
  const sqliteAudits = await auditRetrievalResultsAgainstSqlite(chunkReports);
  for (const report of chunkReports) {
    report.results = report.results.map((result) => ({
      ...result,
      sqliteAudit: sqliteAudits.byKey[result.key],
    }));
  }
  const evaluation = evaluateRetrievalRun(chunkReports, qrels);
  const judgmentPool = buildJudgmentPool(chunkReports, qrels);

  return {
    complete:
      !truncated &&
      chunkReports.length === analysis.chunks.length &&
      chunkReports.every((report) => report.retrievalComplete),
    degraded: chunkReports.some((report) => report.degraded),
    skippedStages: stageNames.filter((stageName) => stageSummary[stageName].skippedChunks > 0),
    failedStages: stageNames.filter((stageName) => stageSummary[stageName].failedChunks > 0),
    analysis: analysis.summary,
    audit: {
      totalChunks: analysis.chunks.length,
      processedChunks: chunkReports.length,
      maxChunks,
      deadlineMs,
      elapsedMs: Date.now() - startedAt,
      truncated,
      truncationReason,
    },
    queryPolicy: 'chunkText only',
    validation: {
      status: 'not_run',
      reason: 'retrieval-only audit',
    },
    stages: stageSummary,
    sqliteAudit: sqliteAudits.summary,
    evaluation,
    judgmentPool,
    chunks: chunkReports,
  };
}

async function auditRetrievalResultsAgainstSqlite(chunkReports) {
  const uniqueResults = new Map();
  let returnedCandidateOccurrences = 0;
  for (const report of chunkReports) {
    for (const result of report.results) {
      returnedCandidateOccurrences += 1;
      uniqueResults.set(result.key, result);
    }
  }

  return withSqliteDatabase(resolveDatabasePath(), async (database) => {
    const statements = new Map();
    const byKey = {};
    for (const result of uniqueResults.values()) {
      const tableConfig = TABLE_CONFIG[result.table];
      if (!tableConfig) {
        byKey[result.key] = {
          exists: false,
          provenanceVerified: false,
          rawJsonMatches: false,
          error: 'unsupported_table',
        };
        continue;
      }
      let statement = statements.get(result.table);
      if (!statement) {
        statement = database.prepare(
          `SELECT records.raw_json, provenance.verification_status
             FROM ${tableConfig.tableName} AS records
             LEFT JOIN record_provenance AS provenance
               ON provenance.table_name = ?
              AND provenance.record_id = records.${tableConfig.idColumn}
            WHERE records.${tableConfig.idColumn} = ?`,
        );
        statements.set(result.table, statement);
      }
      const row = statement.get(result.table, result.id);
      let storedRecord = null;
      let auditError = null;
      if (row) {
        try {
          storedRecord = buildSearchDocument(result.table, JSON.parse(row.raw_json)).record;
        } catch {
          auditError = 'malformed_raw_json';
        }
      }
      byKey[result.key] = {
        exists: Boolean(row),
        provenanceVerified: row?.verification_status === 'verified',
        rawJsonMatches:
          storedRecord !== null &&
          JSON.stringify(storedRecord) === JSON.stringify(result.record ?? {}),
        ...(auditError ? { error: auditError } : {}),
      };
    }

    const audits = Object.values(byKey);
    return {
      byKey,
      summary: {
        returnedCandidateOccurrences,
        uniqueCandidates: audits.length,
        missingCandidates: audits.filter((audit) => !audit.exists).length,
        unverifiedCandidates: audits.filter((audit) => !audit.provenanceVerified).length,
        rawJsonMismatches: audits.filter((audit) => !audit.rawJsonMatches).length,
      },
    };
  });
}

function summarizeRetrievalStage(stage) {
  return {
    status: stage.status,
    count: stage.count ?? stage.candidates?.length ?? 0,
    reason: stage.reason ?? null,
    model: stage.model ?? null,
    candidates: (stage.candidates ?? []).map((candidate) => ({
      key: candidate.key,
      table: candidate.table,
      id: candidate.id,
      ranks: candidate.ranks ?? {},
      scores: candidate.scores ?? {},
      document: candidate.document ?? null,
    })),
  };
}

async function selectNegativeControl(chunkText) {
  const queryTokens = new Set(tokenizeCodeText(chunkText));
  const candidates = await withSqliteDatabase(resolveDatabasePath(), async (database) =>
    database
      .prepare(
        `SELECT records.chunk_id AS record_id, records.raw_json,
                  provenance.source_file, provenance.source_url, provenance.source_host,
                  provenance.declared_sha256, provenance.archive_sha256,
                  provenance.verification_status
           FROM docs_chunks AS records
           JOIN record_provenance AS provenance
             ON provenance.table_name = 'docs_chunks'
            AND provenance.record_id = records.chunk_id
            AND provenance.verification_status = 'verified'
           ORDER BY random()
           LIMIT 120`,
      )
      .all()
      .map(databaseRowToCandidate),
  );
  return candidates.sort((left, right) => {
    return tokenOverlap(queryTokens, left.text) - tokenOverlap(queryTokens, right.text);
  })[0];
}

function databaseRowToCandidate(row) {
  const record = JSON.parse(row.raw_json);
  return {
    ...buildSearchDocument('docs_chunks', record),
    provenance: {
      sourceFile: row.source_file,
      sourceUrl: row.source_url,
      sourceHost: row.source_host,
      declaredSha256: row.declared_sha256,
      archiveSha256: row.archive_sha256,
      verificationStatus: row.verification_status,
    },
  };
}

function tokenOverlap(queryTokens, candidateText) {
  const candidateTokens = new Set(tokenizeCodeText(candidateText));
  let overlap = 0;
  for (const token of candidateTokens) {
    overlap += Number(queryTokens.has(token));
  }
  return overlap / Math.max(1, Math.min(queryTokens.size, candidateTokens.size));
}

async function retrieveWithHybridRetrieval(body, { mode = 'code', signal } = {}) {
  const databasePath = resolveDatabasePath();
  const chunkText = String(body.chunkText ?? '');
  const sourceFile = String(body.sourceFile ?? '').trim();
  const chunkKind = String(body.chunkKind ?? '').trim();
  const lineRange = String(body.lineRange ?? '').trim();
  const tables = normalizeTables(body.tables);
  const finalLimit = normalizeLimit(body.limit);
  const config = resolveHybridRetrievalConfig(body);
  const skipValidation = body.skipValidation === true;

  if (!chunkText.trim()) {
    throw new HttpError('chunkText is required', 400);
  }

  const retrievalQuery = chunkText;

  return withSqliteDatabase(databasePath, async (database) => {
    const tableLoads = await Promise.all(
      tables.map((table) =>
        loadTableDocuments(database, table, retrievalQuery, MAX_LEXICAL_PREFILTER_RESULTS),
      ),
    );
    const documents = tableLoads.flatMap((result) => result.documents);
    const tableErrors = tableLoads
      .filter((result) => result.error)
      .map((result) => ({ table: result.table, error: result.error }));
    const bm25Candidates = rankBm25(retrievalQuery, documents, {
      limit: HYBRID_RETRIEVAL_CANDIDATE_LIMIT * 2,
    })
      .filter((candidate) => hasDirectStructuredEvidence(retrievalQuery, candidate))
      .slice(0, HYBRID_RETRIEVAL_CANDIDATE_LIMIT)
      .map((candidate, index) => ({
        ...candidate,
        bm25Rank: index + 1,
      }));

    const embeddingStage = await runEmbeddingStage({
      database,
      databaseCacheKey: databasePath,
      databaseCacheVersion: databaseSnapshotVersion(databasePath),
      tables,
      chunkText: retrievalQuery,
      config,
      signal,
    });
    const embeddingCandidates = embeddingStage.candidates.filter((candidate) =>
      hasDirectStructuredEvidence(retrievalQuery, candidate),
    );
    const unionCandidates = mergeCandidateLists(bm25Candidates, embeddingCandidates, {
      limit: HYBRID_RETRIEVAL_CANDIDATE_LIMIT * 2,
    });
    const rerankerStage = await runRerankerStage({
      chunkText: retrievalQuery,
      candidates: unionCandidates,
      bm25Candidates,
      finalLimit,
      config,
      signal,
    });
    const retrievalStage =
      rerankerStage.status === 'completed'
        ? 'reranker'
        : unionCandidates.length > 0
          ? 'union'
          : 'bm25';
    const retrievalCandidates =
      retrievalStage === 'reranker'
        ? rerankerStage.candidates
        : retrievalStage === 'union'
          ? unionCandidates.slice(0, finalLimit)
          : bm25Candidates.slice(0, finalLimit);
    const candidatesForValidation =
      rerankerStage.status === 'completed' ? rerankerStage.candidates : [];
    const validatorStage = skipValidation
      ? emptyValidatorStage('skipped', 'retrieval-only request')
      : await runValidatorStage({
          chunkText,
          candidates: candidatesForValidation,
          config,
          mode,
          signal,
        });
    const finalCandidates = validatorStage.decisions.length
      ? validatorStage.acceptedCandidates
      : [];
    const versionEvidence = summarizeVersionClassifications(validatorStage.decisions);
    const retrievalStages = {
      embedding: embeddingStage,
      reranker: rerankerStage,
    };
    const skippedStages = Object.entries(retrievalStages)
      .filter(([, stage]) => stage.status === 'skipped')
      .map(([stageName]) => stageName);
    const failedStages = Object.entries(retrievalStages)
      .filter(([, stage]) => stage.status === 'failed')
      .map(([stageName]) => stageName);
    const retrievalComplete = tableLoads.some((result) => !result.error);
    const degraded =
      tableErrors.length > 0 ||
      skippedStages.length > 0 ||
      failedStages.length > 0 ||
      retrievalStage !== 'reranker';
    const validationComplete = validatorStage.status === 'completed';
    const validationSkipped = skipValidation;

    return {
      strategy: 'hybrid-retrieval',
      complete: retrievalComplete && (validationComplete || validationSkipped),
      retrievalComplete,
      retrievalStage,
      degraded,
      skippedStages,
      failedStages,
      validationComplete,
      validationSkipped,
      tables,
      tableErrors,
      input: {
        mode,
        query: chunkText,
        chunkText,
        retrievalQuery,
        sourceFile,
        chunkKind,
        lineRange,
        candidateLimit: HYBRID_RETRIEVAL_CANDIDATE_LIMIT,
        finalLimit,
      },
      stages: {
        bm25: {
          status: 'completed',
          implementation: 'Okapi BM25 over the committed SQLite FTS5 lexical prefilter',
          count: bm25Candidates.length,
          candidates: bm25Candidates.map(presentCandidate),
        },
        embedding: {
          ...embeddingStage,
          count: embeddingCandidates.length,
          candidates: embeddingCandidates.map(presentCandidate),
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
      retrievalResultCount: retrievalCandidates.length,
      retrievalResults: retrievalCandidates.map(presentCandidate),
      retrievalJsonl: retrievalCandidates.map(candidateToJsonLine).join('\n'),
      resultCount: finalCandidates.length,
      results: finalCandidates.map(presentCandidate),
      versionEvidence,
      jsonl: finalCandidates.map(candidateToJsonLine).join('\n'),
    };
  });
}

async function runEmbeddingStage({
  database,
  databaseCacheKey,
  databaseCacheVersion,
  tables,
  chunkText,
  config,
  signal,
}) {
  const indexStatus = readEmbeddingIndexStatus(database, tables, config.embeddingModel);
  if (indexStatus.count === 0) {
    return emptyStage(
      'skipped',
      `no SQLite embeddings indexed with model ${config.embeddingModel}; run npm run source-flow:hybrid-index`,
      config.embeddingModel,
    );
  }
  if (!config.apiKey) {
    return emptyStage(
      'skipped',
      'NVIDIA API key is not configured for query embedding',
      config.embeddingModel,
    );
  }

  try {
    const payload = await requestJson(config.embeddingEndpoint, {
      headers: authorizationHeaders(config.apiKey),
      signal,
      body: {
        model: config.embeddingModel,
        input: [chunkText],
        input_type: 'query',
        encoding_format: 'float',
        truncate: 'END',
      },
    });
    const vector = parseEmbeddingVector(payload);
    if (
      indexStatus.minDimensions !== indexStatus.maxDimensions ||
      vector.length !== indexStatus.minDimensions
    ) {
      throw new Error(
        `embedding response used ${vector.length} dimensions; SQLite index expects ${indexStatus.minDimensions}`,
      );
    }
    const { candidates: rankedCandidates, diagnostics } = loadEmbeddingCandidates(
      database,
      tables,
      config.embeddingModel,
      vector,
      HYBRID_RETRIEVAL_CANDIDATE_LIMIT,
      {
        cacheKey: databaseCacheKey,
        cacheVersion: databaseCacheVersion,
      },
    );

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

function databaseSnapshotVersion(databasePath) {
  const stats = statSync(databasePath);
  return `${stats.size}:${stats.mtimeMs}`;
}

async function runRerankerStage({
  chunkText,
  candidates,
  bm25Candidates,
  finalLimit,
  config,
  signal,
}) {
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
      signal,
      body: {
        model: config.rerankModel,
        query: { text: chunkText },
        passages: candidates.map((candidate) => ({ text: candidate.text })),
        truncate: 'END',
      },
    });
    const rerankedCandidates = applyRerankResponse(candidates, payload, {
      limit: finalLimit,
    });
    const rankedCandidates = prioritizeExactIdentityCandidates(
      chunkText,
      preserveTopLexicalCandidates(rerankedCandidates, bm25Candidates, {
        limit: finalLimit,
      }),
      { limit: finalLimit },
    );
    return {
      status: 'completed',
      model: config.rerankModel,
      lexicalSafeguardApplied: rankedCandidates.some((candidate) => candidate.lexicalSafeguard),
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

async function runValidatorStage({ chunkText, candidates, config, mode, signal }) {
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
        chunkText,
        candidate,
        mode,
        signal,
      });
      const classification =
        mode === 'question'
          ? normalizeYesNoAnswer(response.content)
          : normalizeVersionClassification(response.content);
      decisions.push({
        line: index + 1,
        table: candidate.table,
        id: candidate.id,
        classification,
        answer: classification,
        accepted:
          mode === 'question'
            ? classification === '예'
            : isAcceptedVersionClassification(classification),
        formatValid: classification !== null,
        rawResponse: response.content,
      });
    } catch (error) {
      decisions.push({
        line: index + 1,
        table: candidate.table,
        id: candidate.id,
        classification: null,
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
    matchedIdentityTerms: candidate.matchedIdentityTerms ?? [],
    provenance: candidate.provenance ?? null,
    document: presentDocument(candidate),
    record: candidate.record,
  };
}

function presentDocument(candidate) {
  const record = candidate.record ?? {};
  const title = firstNonEmpty(
    record.heading,
    record.symbol,
    record.label,
    joinMappingTitle(record.source_api, record.target_api),
    record.section_path,
    record.source_file,
    candidate.id,
  );
  const excerpt = firstNonEmpty(
    record.content,
    record.notes,
    record.expected_finding,
    record.recommended_action,
    record.input_pattern,
  );
  return {
    title,
    excerpt: excerpt.length > 600 ? `${excerpt.slice(0, 597)}...` : excerpt,
    sourceUrl: firstNonEmpty(record.source_url, candidate.provenance?.sourceUrl),
    sourceFile: firstNonEmpty(record.source_file, candidate.provenance?.sourceFile),
  };
}

function joinMappingTitle(sourceApi, targetApi) {
  const source = String(sourceApi ?? '').trim();
  const target = String(targetApi ?? '').trim();
  if (source && target) {
    return `${source} -> ${target}`;
  }
  return source || target;
}

async function requestJson(endpoint, { headers = {}, body, signal }) {
  let lastError;
  for (let attempt = 1; attempt <= PROVIDER_REQUEST_ATTEMPTS; attempt += 1) {
    try {
      const requestSignal = signal
        ? AbortSignal.any([signal, AbortSignal.timeout(REQUEST_TIMEOUT_MS)])
        : AbortSignal.timeout(REQUEST_TIMEOUT_MS);
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          ...headers,
        },
        body: JSON.stringify(body),
        signal: requestSignal,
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
      if (signal?.aborted) {
        throw error;
      }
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

async function validateRetrievalWithQwen(body) {
  const qwenEndpoint = String(
    body.qwenEndpoint ?? process.env.HYBRID_RETRIEVAL_VALIDATOR_ENDPOINT ?? '',
  ).trim();
  const qwenModel = String(
    body.qwenModel ?? process.env.HYBRID_RETRIEVAL_VALIDATOR_MODEL ?? '',
  ).trim();
  const qwenApiKey = String(
    body.qwenApiKey ??
      process.env.HYBRID_RETRIEVAL_VALIDATOR_API_KEY ??
      process.env.QWEN_API_KEY ??
      '',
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
  const sourceTokens = [...new Set(tokenizeCodeText(chunkText))];
  const messages = [
    {
      role: 'system',
      content:
        '당신은 코드 RAG의 직접 근거 검증기입니다. 일반 지식이나 추측을 사용하지 말고 SOURCE_CODE와 각 JSONL payload 안에서 확인되는 직접 근거만 판정하세요. SOURCE_TOKEN_SET은 SOURCE_CODE에서 기계적으로 추출한 토큰이며 후보 payload의 필드나 api_symbols는 SOURCE_CODE가 아닙니다. 후보에만 있는 표현을 SOURCE_CODE에 있었다고 말하지 마세요. docs_chunks는 현재 코드에 명시된 구조, 호출, 값 또는 동작 흐름을 직접 설명하는 근거일 때만 채택합니다. 타입이나 기반 구조가 일치한다는 사실만으로 SOURCE_CODE에 나타나지 않은 멤버, 상태 또는 동작까지 확장해 채택하지 마세요. 타입 식별자만 공유하는 절차 또는 예제 문서는 그 문서의 중심 동작에 해당하는 호출, 값 또는 제어 흐름도 SOURCE_CODE에 함께 나타날 때만 채택합니다. SOURCE_CODE가 타입 또는 기반 구조 선언만 담고 있다면 중심 주제가 그 타입 자체의 정의인 문서만 채택하고, 그 타입을 사용하는 별도 절차나 예제 문서는 거절합니다. 각 채택 근거는 payload에만 있는 표현이 아니라 SOURCE_CODE와 SOURCE_TOKEN_SET에서도 확인되는 표현을 함께 지목해야 합니다. api_mapping과 label_prototypes는 현재 코드에 실제로 나타난 이전 패턴과 지금 적용해야 할 변경 근거가 함께 있을 때만 채택합니다. 대상 또는 변경 후 표현만 비슷한 후보는 거절합니다. 반드시 JSON 객체만 반환하세요.',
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
        'SOURCE_CODE_REPEAT:',
        chunkText,
        '',
        'SOURCE_TOKEN_SET:',
        JSON.stringify(sourceTokens),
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
  chunkText,
  candidate,
  mode,
  signal,
}) {
  if (mode === 'question') {
    return requestQuestionEvidenceDecision({
      endpoint,
      model,
      apiKey,
      question: chunkText,
      candidate,
      signal,
    });
  }
  const sourceTokens = [...new Set(tokenizeCodeText(chunkText))];
  const evidenceMatchHints = buildEvidenceMatchHints(chunkText, candidate);
  const tableRule = {
    docs_chunks:
      'hasAnyEvidenceMatch가 false면 관련 없음을 출력한다. 그 외에는 heading, symbol, content, code_blocks가 SOURCE_CODE의 실제 선언, 호출, 값 또는 동작 흐름을 직접 설명하는지 판정한다. primaryIdentityMatches는 heading 또는 symbol과 SOURCE_CODE의 구조화 식별자가 정확히 겹친 결과이므로, 값이 있으면 그 문서의 중심 대상을 직접 설명하는 근거로 취급한다. contentMatches 또는 codeBlockMatches가 있으면 해당 표현을 문서가 중심적으로 설명하는지 문맥을 확인한다. 직렬화된 표기와 자연어 설명의 표면이 달라도 payload가 SOURCE_CODE의 구조화된 키 또는 대상과 그 값이나 역할을 전체적으로 직접 설명하면 관련 근거로 취급한다. 단어 일부나 넓은 동작만 겹치는 것은 해당하지 않는다. apiSymbolMatches만 있거나 예제에서 우연히 사용된 표현은 직접 근거가 아니다. SOURCE_CODE에 없는 별도 절차나 동작이 중심인 문서는 관련 없음이다. 직접 관련성을 통과해도 doc_version과 godot_version_tags는 해당 문서가 수집된 버전일 뿐, SOURCE_CODE가 그 메이저 버전에만 속한다는 근거가 아니다. payload의 본문이 메이저 버전 사이의 도입, 제거, 변경 또는 비호환성을 직접 설명하고 SOURCE_CODE가 그 차이의 한쪽과 일치할 때만 Godot 3 또는 Godot 4를 출력한다. 직접 관련은 있지만 버전 배타성을 입증하지 못하면 근거 부족을 출력한다.',
    api_mapping:
      'hasAnyEvidenceMatch가 false면 관련 없음을 출력한다. sourceSideMatches가 있으면 godot_from, targetSideMatches가 있으면 godot_to의 메이저 버전을 출력한다. 양쪽이 모두 맞거나 matchTermMatches만 있어 어느 쪽인지 정할 수 없으면 근거 부족을 출력한다. 어느 쪽도 맞지 않거나 negative_patterns에만 해당하면 관련 없음을 출력한다.',
    label_prototypes:
      'hasAnyEvidenceMatch가 false면 관련 없음을 출력한다. input_pattern 또는 validator_rules의 근거가 SOURCE_CODE와 직접 맞을 때만 관련 근거로 본다. 직접 맞아도 JSONL만으로 메이저 버전을 정할 수 없으면 근거 부족을 출력하고, reject_when_seen_in_code에 해당하면 관련 없음을 출력한다.',
  }[candidate.table];
  const messages = [
    {
      role: 'system',
      content:
        '너는 JSONL 근거 기반 버전 판정기다. 반드시 직접 관련성 판정과 버전 판정을 순서대로 수행한다. EVIDENCE_MATCH_HINTS는 SOURCE_CODE와 JSONL 필드를 기계적으로 비교한 결과이며 모델 추론이 아니다. 먼저 SOURCE_CODE에 실제로 적힌 선언, 호출, 값 또는 동작 흐름을 JSONL 한 줄이 직접 설명하는지 확인한다. 후보 payload, api_symbols와 버전 필드는 SOURCE_CODE가 아니며, 버전 필드가 있다는 이유만으로 관련 근거가 되지 않는다. 식별자 하나나 넓은 주제만 겹치고 JSONL의 중심 절차가 SOURCE_CODE에 없으면 관련 없음을 출력한다. 직접 관련성을 통과한 근거만 버전 판정에 사용한다. 특히 문서의 버전 메타데이터는 수집 시점을 뜻할 뿐 코드의 버전 배타성을 뜻하지 않는다. JSONL payload가 메이저 버전 간 차이를 직접 설명하고 SOURCE_CODE가 그 차이의 한쪽과 일치할 때만 버전을 확정한다. 직접 관련은 있지만 버전 배타성을 입증하지 못하거나 충돌하면 근거 부족을 출력하며, 단순한 유사성은 근거 부족이 아니라 관련 없음이다. 모델의 사전 지식이나 추측을 사용하지 않는다. 답변은 Godot 3, Godot 4, 관련 없음, 근거 부족 중 하나만 출력한다.',
    },
    {
      role: 'user',
      content: [
        `TABLE: ${candidate.table}`,
        `TABLE_RULE: ${tableRule}`,
        '',
        'JSONL:',
        candidateToJsonLine(candidate),
        '',
        'SOURCE_CODE:',
        chunkText,
        '',
        'SOURCE_TOKEN_SET:',
        JSON.stringify(sourceTokens),
        '',
        'EVIDENCE_MATCH_HINTS:',
        JSON.stringify(evidenceMatchHints),
        '',
        'SOURCE_CODE_REPEAT:',
        chunkText,
        '',
        'JSONL에 적힌 직접 근거만 사용해 SOURCE_CODE의 메이저 버전을 판정하라.',
      ].join('\n'),
    },
  ];

  const responseJson = await requestJson(endpoint, {
    headers: authorizationHeaders(apiKey),
    signal,
    body: {
      model,
      messages,
      temperature: 0,
      max_tokens: 16,
      seed: 42,
      chat_template_kwargs: { enable_thinking: false },
      grammar: 'root ::= "Godot 3" | "Godot 4" | "관련 없음" | "근거 부족"',
    },
  });
  const content = readCompletionContent(responseJson);
  if (typeof content !== 'string' || !content.trim()) {
    throw new HttpError('Qwen response did not contain message content', 502);
  }
  return { content, responseJson };
}

async function requestQuestionEvidenceDecision({
  endpoint,
  model,
  apiKey,
  question,
  candidate,
  signal,
}) {
  const messages = [
    {
      role: 'system',
      content:
        '너는 검색 결과 근거 판정기다. 모델의 일반 지식이나 추측을 사용하지 말고, QUERY와 JSONL 한 줄 안에 적힌 내용만 비교한다. JSONL이 질문에 답하거나 질문을 조사하는 데 직접 필요한 근거를 포함하면 예, 단어만 겹치거나 주제만 넓게 비슷하면 아니오라고 판정한다. 답변은 반드시 예 또는 아니오 한 단어만 출력한다.',
    },
    {
      role: 'user',
      content: [
        'QUERY:',
        question,
        '',
        `TABLE: ${candidate.table}`,
        '',
        'JSONL:',
        candidateToJsonLine(candidate),
        '',
        '이 JSONL이 QUERY와 직접 관련된 문서 근거이면 예, 아니면 아니오.',
      ].join('\n'),
    },
  ];

  const responseJson = await requestJson(endpoint, {
    headers: authorizationHeaders(apiKey),
    signal,
    body: {
      model,
      messages,
      temperature: 0,
      max_tokens: 8,
      seed: 42,
      chat_template_kwargs: { enable_thinking: false },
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

function directoryStateForPath(directoryPath, stateByPath) {
  const saved = stateByPath.get(directoryPath);
  return {
    directoryPath,
    status: saved?.status ?? 'not_started',
    selected: saved?.selected ?? false,
    updatedAt: saved?.updatedAt ?? null,
  };
}

async function readLocalRetrievalSummary(bucketId) {
  try {
    const summary = await readRetrievalCaptureSummary();
    return summary.bucketId === bucketId ? summary : null;
  } catch (error) {
    if (error.statusCode !== 404) {
      console.error(`Local retrieval state unavailable: ${error.message}`);
    }
    return null;
  }
}

function resolveDatabasePath() {
  return path.resolve(
    firstNonEmpty(process.env.HYBRID_RETRIEVAL_SQLITE_PATH, DEFAULT_DATABASE_PATH),
  );
}

function normalizeLimit(value) {
  const limit = Number(value ?? 5);
  if (!Number.isFinite(limit)) {
    return 5;
  }
  return Math.min(MAX_DB_RESULTS, Math.max(1, Math.trunc(limit)));
}

function normalizeBoundedInteger(value, fallback, maximum) {
  const number = Number(value ?? fallback);
  if (!Number.isFinite(number)) {
    return fallback;
  }
  return Math.min(maximum, Math.max(1, Math.trunc(number)));
}

function resolveHybridRetrievalSettings(body) {
  return body.hybridRetrieval && typeof body.hybridRetrieval === 'object'
    ? body.hybridRetrieval
    : {};
}

function resolveHybridRetrievalConfig(body) {
  const settings = resolveHybridRetrievalSettings(body);
  return {
    apiKey: firstNonEmpty(
      settings.apiKey,
      process.env.HYBRID_RETRIEVAL_API_KEY,
      process.env.NVIDIA_API_KEY,
    ),
    embeddingEndpoint: firstNonEmpty(
      settings.embeddingEndpoint,
      process.env.HYBRID_RETRIEVAL_EMBEDDING_ENDPOINT,
      DEFAULT_EMBEDDING_ENDPOINT,
    ),
    embeddingModel: firstNonEmpty(
      settings.embeddingModel,
      process.env.HYBRID_RETRIEVAL_EMBEDDING_MODEL,
      DEFAULT_EMBEDDING_MODEL,
    ),
    rerankEndpoint: firstNonEmpty(
      settings.rerankEndpoint,
      process.env.HYBRID_RETRIEVAL_RERANK_ENDPOINT,
      DEFAULT_RERANK_ENDPOINT,
    ),
    rerankModel: firstNonEmpty(
      settings.rerankModel,
      process.env.HYBRID_RETRIEVAL_RERANK_MODEL,
      DEFAULT_RERANK_MODEL,
    ),
    validatorEndpoint: firstNonEmpty(
      body.qwenEndpoint,
      settings.validatorEndpoint,
      process.env.HYBRID_RETRIEVAL_VALIDATOR_ENDPOINT,
    ),
    validatorModel: firstNonEmpty(
      body.qwenModel,
      settings.validatorModel,
      process.env.HYBRID_RETRIEVAL_VALIDATOR_MODEL,
    ),
    validatorApiKey: firstNonEmpty(
      body.qwenApiKey,
      settings.validatorApiKey,
      process.env.HYBRID_RETRIEVAL_VALIDATOR_API_KEY,
      process.env.QWEN_API_KEY,
    ),
  };
}

async function getPublicConfig() {
  const databasePath = resolveDatabasePath();
  let dataset = { available: false };
  try {
    dataset = {
      available: true,
      ...(await withSqliteDatabase(databasePath, async (database) => readDatasetSummary(database))),
    };
  } catch (error) {
    console.error(`SQLite dataset summary unavailable: ${error.message}`);
  }
  const lastBucketLocation = readLastBucketLocation();
  const configuredBucketId = firstNonEmpty(
    process.env.SOURCE_FLOW_HF_BUCKET_ID,
    lastBucketLocation.bucketId,
  );
  const configuredBucketState = configuredBucketId
    ? readBucketDirectoryState(configuredBucketId)
    : null;
  const selectedDirectory = configuredBucketState?.selectedDirectory ?? '';
  const selectedDirectoryStatus =
    configuredBucketState?.directories.find((directory) => directory.selected)?.status ?? null;
  return {
    dataset: {
      file: path.basename(databasePath),
      ...dataset,
    },
    hybridRetrieval: {
      embeddingEndpoint: firstNonEmpty(
        process.env.HYBRID_RETRIEVAL_EMBEDDING_ENDPOINT,
        DEFAULT_EMBEDDING_ENDPOINT,
      ),
      embeddingModel: firstNonEmpty(
        process.env.HYBRID_RETRIEVAL_EMBEDDING_MODEL,
        DEFAULT_EMBEDDING_MODEL,
      ),
      rerankEndpoint: firstNonEmpty(
        process.env.HYBRID_RETRIEVAL_RERANK_ENDPOINT,
        DEFAULT_RERANK_ENDPOINT,
      ),
      rerankModel: firstNonEmpty(process.env.HYBRID_RETRIEVAL_RERANK_MODEL, DEFAULT_RERANK_MODEL),
      apiKeyConfigured: Boolean(
        firstNonEmpty(process.env.HYBRID_RETRIEVAL_API_KEY, process.env.NVIDIA_API_KEY),
      ),
      validatorEndpoint: firstNonEmpty(process.env.HYBRID_RETRIEVAL_VALIDATOR_ENDPOINT),
      validatorModel: firstNonEmpty(process.env.HYBRID_RETRIEVAL_VALIDATOR_MODEL),
      validatorApiKeyConfigured: Boolean(
        firstNonEmpty(process.env.HYBRID_RETRIEVAL_VALIDATOR_API_KEY, process.env.QWEN_API_KEY),
      ),
    },
    sourceBucket: {
      bucketId: configuredBucketId,
      lastPrefix:
        configuredBucketId === lastBucketLocation.bucketId ? lastBucketLocation.prefix : '',
      selectedDirectory,
      selectedDirectoryStatus,
      tokenConfigured: Boolean(firstNonEmpty(process.env.HF_TOKEN)),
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
