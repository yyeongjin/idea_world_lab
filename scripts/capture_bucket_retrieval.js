#!/usr/bin/env node

import { createHash } from 'node:crypto';
import { once } from 'node:events';
import { createReadStream, createWriteStream } from 'node:fs';
import { access, appendFile, mkdir, readFile, readdir, rename, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { DatabaseSync } from 'node:sqlite';
import { createInterface } from 'node:readline';

const BASE_URL = process.env.SOURCE_FLOW_BASE_URL || 'http://127.0.0.1:8510';
const OUTPUT_DIRECTORY = path.resolve(
  process.env.SOURCE_FLOW_CAPTURE_DIRECTORY ||
    'outputs/source-flow-reports/2026-08-11-bucket-retrieval',
);
const STATE_DATABASE_PATH = path.resolve(
  process.env.SOURCE_FLOW_STATE_SQLITE_PATH ||
    path.join(homedir(), '.local/share/idea-world-lab/source-flow-debugger-state.sqlite3'),
);
const MAX_LOAD_FILES = 40;
const MAX_LOAD_BYTES = 3_000_000;
const CAPTURE_REVISION = 2;
const SEARCH_CONCURRENCY = Math.max(
  1,
  Math.min(8, Number(process.env.SOURCE_FLOW_SEARCH_CONCURRENCY) || 2),
);
const TABLES = ['docs_chunks', 'api_mapping', 'label_prototypes'];

if (process.argv.includes('--compact-existing')) {
  await compactExistingCaptures();
} else {
  await main();
}

async function main() {
  await mkdir(OUTPUT_DIRECTORY, { recursive: true });
  const config = await requestJson('/api/config');
  const bucketId = process.env.SOURCE_FLOW_HF_BUCKET_ID || config.sourceBucket?.bucketId;
  if (!bucketId) {
    throw new Error('no Hugging Face bucket is configured');
  }
  if (!config.hybridRetrieval?.apiKeyConfigured) {
    throw new Error('the 8510 server has no NVIDIA retrieval API key configured');
  }

  const repositories = selectRepositoryDirectories(readRepositoryDirectories(bucketId));
  if (repositories.length === 0) {
    throw new Error(`no saved repository revision directories found for ${bucketId}`);
  }

  const manifestPath = path.join(OUTPUT_DIRECTORY, 'manifest.json');
  const manifest = await readManifest(manifestPath, bucketId, config);
  manifest.captureRevision = CAPTURE_REVISION;
  manifest.status = 'running';
  manifest.startedAt ??= new Date().toISOString();
  manifest.updatedAt = new Date().toISOString();
  await writeJsonAtomic(manifestPath, manifest);

  for (const repository of repositories) {
    const existingState = manifest.repositories[repository];
    if (
      existingState?.status === 'completed' &&
      existingState.searchedChunks === existingState.discoveredChunks &&
      (existingState.captureRevision === CAPTURE_REVISION || !existingState.captureRevision)
    ) {
      existingState.captureRevision = CAPTURE_REVISION;
      await writeJsonAtomic(manifestPath, manifest);
      continue;
    }
    try {
      await captureRepository({ bucketId, repository, config, manifest, manifestPath });
    } catch (error) {
      const repositoryState = (manifest.repositories[repository] ??= { repository });
      repositoryState.status = 'incomplete';
      repositoryState.error = error.message;
      repositoryState.updatedAt = new Date().toISOString();
      await saveDirectoryStatus(bucketId, repository, 'incomplete');
      await writeJsonAtomic(manifestPath, manifest);
      process.stderr.write(`${repository}: ${error.message}\n`);
    }
  }

  manifest.status = Object.values(manifest.repositories).every(
    (repository) => repository.status === 'completed',
  )
    ? 'completed'
    : 'incomplete';
  manifest.finishedAt = new Date().toISOString();
  manifest.updatedAt = manifest.finishedAt;
  await writeJsonAtomic(manifestPath, manifest);
  process.stdout.write(`${JSON.stringify(summarizeManifest(manifest), null, 2)}\n`);
}

async function captureRepository({ bucketId, repository, config, manifest, manifestPath }) {
  const outputStem = repository.split('/').slice(1, 3).join('__');
  const outputPath = path.join(OUTPUT_DIRECTORY, `${outputStem}.retrieval.jsonl`);
  const inventoryPath = path.join(OUTPUT_DIRECTORY, `${outputStem}.chunks.jsonl`);
  const errorPath = path.join(OUTPUT_DIRECTORY, `${outputStem}.errors.jsonl`);
  const completedChunkIds = await readCompletedChunkIds(outputPath);
  const inventoryChunkIds = await readCompletedChunkIds(inventoryPath);
  const expectedChunkIds = new Set();
  const repositoryState = (manifest.repositories[repository] ??= {
    repository,
    outputFile: path.basename(outputPath),
    inventoryFile: path.basename(inventoryPath),
    errorFile: path.basename(errorPath),
    status: 'not_started',
    listedFiles: 0,
    loadableFiles: 0,
    includedFiles: 0,
    skippedFiles: [],
    excludedFiles: [],
    discoveredChunks: 0,
    searchedChunks: completedChunkIds.size,
    failedChunks: 0,
  });
  repositoryState.inventoryFile = path.basename(inventoryPath);
  repositoryState.status = 'incomplete';
  delete repositoryState.error;
  repositoryState.startedAt ??= new Date().toISOString();
  repositoryState.updatedAt = new Date().toISOString();
  await saveDirectoryStatus(bucketId, repository, 'incomplete');
  await writeJsonAtomic(manifestPath, manifest);

  const listing = await postJsonWithRetry('/api/source-bucket/files', {
    bucketId,
    prefix: repository,
  });
  if (listing.truncated) {
    throw new Error(`${repository} exceeded the bucket listing limit`);
  }
  const loadableFiles = listing.files.filter((file) => file.loadable);
  repositoryState.listedFiles = listing.fileCount;
  repositoryState.loadableFiles = loadableFiles.length;
  repositoryState.oversizedFiles = listing.files
    .filter((file) => !file.loadable)
    .map((file) => ({ path: file.path, size: file.size }));
  repositoryState.discoveredChunks = 0;
  repositoryState.includedFiles = 0;
  repositoryState.skippedFiles = [];
  repositoryState.excludedFiles = [];
  repositoryState.failedChunks = 0;

  const groups = groupFilesForLoading(loadableFiles);
  for (let groupIndex = 0; groupIndex < groups.length; groupIndex += 1) {
    const group = groups[groupIndex];
    const loaded = await postJsonWithRetry('/api/source-bucket/source', {
      bucketId,
      paths: group.map((file) => file.path),
    });
    repositoryState.includedFiles += loaded.included.length;
    repositoryState.skippedFiles.push(...loaded.skipped);

    const analysis = await postJson('/api/analyze', { sourceText: loaded.sourceText });
    for (const chunk of analysis.chunks) {
      const chunkId = buildChunkId(chunk);
      expectedChunkIds.add(chunkId);
      if (!inventoryChunkIds.has(chunkId)) {
        // Persist the untouched card state before retrieval so an interrupted run can be
        // reconstructed with searched and not-yet-searched chunks in their original order.
        // eslint-disable-next-line no-await-in-loop
        await appendJsonLine(inventoryPath, buildInventoryRecord({ repository, chunk, chunkId }));
        inventoryChunkIds.add(chunkId);
      }
    }
    repositoryState.discoveredChunks += analysis.chunks.length;
    repositoryState.excludedFiles.push(
      ...analysis.excludedFiles.map((file) => ({
        sourceFile: file.sourceFile,
        reason: file.excludeReason,
      })),
    );
    repositoryState.currentGroup = {
      index: groupIndex + 1,
      total: groups.length,
      files: group.length,
      chunks: analysis.chunks.length,
    };
    repositoryState.updatedAt = new Date().toISOString();
    await writeJsonAtomic(manifestPath, manifest);

    const pendingChunks = analysis.chunks.filter(
      (chunk) => !completedChunkIds.has(buildChunkId(chunk)),
    );
    for (let index = 0; index < pendingChunks.length; index += SEARCH_CONCURRENCY) {
      const chunkBatch = pendingChunks.slice(index, index + SEARCH_CONCURRENCY);
      // Keep concurrency deliberately small: provider waits overlap without recreating the
      // all-at-once local CPU spike that this capture is meant to avoid.
      // eslint-disable-next-line no-await-in-loop
      const captures = await Promise.all(
        chunkBatch.map((chunk) => retrieveChunk({ chunk, config })),
      );
      for (const capture of captures) {
        const { chunk, chunkId } = capture;
        if (capture.retrieval) {
          const { retrieval } = capture;
          const capturedAt = new Date().toISOString();
          // eslint-disable-next-line no-await-in-loop
          await appendJsonLine(outputPath, {
            schemaVersion: 1,
            capturedAt,
            bucketId,
            repository,
            chunkId,
            sourceFile: chunk.sourceFile,
            lineRange: chunk.lineRange,
            chunkKind: chunk.chunkKind,
            chunkText: chunk.retrieverInput.chunkText,
            retrieverInput: chunk.retrieverInput,
            retrieval: compactRetrieval(retrieval),
          });
          completedChunkIds.add(chunkId);
          repositoryState.searchedChunks = completedChunkIds.size;
          repositoryState.lastChunk = {
            chunkId,
            sourceFile: chunk.sourceFile,
            lineRange: chunk.lineRange,
            capturedAt,
            retrievalComplete: retrieval.retrievalComplete,
            retrievalStage: retrieval.retrievalStage,
            retrievalResultCount: retrieval.retrievalResultCount,
          };
        } else {
          repositoryState.failedChunks += 1;
          // eslint-disable-next-line no-await-in-loop
          await appendJsonLine(errorPath, {
            capturedAt: new Date().toISOString(),
            bucketId,
            repository,
            chunkId,
            sourceFile: chunk.sourceFile,
            lineRange: chunk.lineRange,
            chunkKind: chunk.chunkKind,
            error: capture.error,
          });
        }
      }
      repositoryState.updatedAt = new Date().toISOString();
      // eslint-disable-next-line no-await-in-loop
      await writeJsonAtomic(manifestPath, manifest);
    }
  }

  const retainedChunkIds = await retainExpectedCaptures(outputPath, expectedChunkIds);
  await retainExpectedCaptures(inventoryPath, expectedChunkIds);
  repositoryState.searchedChunks = retainedChunkIds.size;
  repositoryState.staleCapturesRemoved = completedChunkIds.size - retainedChunkIds.size;
  delete repositoryState.currentGroup;
  repositoryState.status =
    repositoryState.failedChunks === 0 &&
    repositoryState.searchedChunks >= repositoryState.discoveredChunks
      ? 'completed'
      : 'incomplete';
  repositoryState.finishedAt = new Date().toISOString();
  repositoryState.updatedAt = repositoryState.finishedAt;
  repositoryState.captureRevision = CAPTURE_REVISION;
  await saveDirectoryStatus(bucketId, repository, repositoryState.status);
  await writeJsonAtomic(manifestPath, manifest);
}

function buildInventoryRecord({ repository, chunk, chunkId }) {
  return {
    schemaVersion: 1,
    repository,
    chunkId,
    sourceFile: chunk.sourceFile,
    lineRange: chunk.lineRange,
    chunkKind: chunk.chunkKind,
    chunkSource: chunk.chunkSource,
    chunkText: chunk.retrieverInput.chunkText,
    retrieverInput: chunk.retrieverInput,
    llmPromptPreview: chunk.llmPromptPreview,
  };
}

async function retrieveChunk({ chunk, config }) {
  const chunkId = buildChunkId(chunk);
  try {
    const retrieval = await postJson('/api/retrieve-hybrid', {
      tables: TABLES,
      chunkText: chunk.retrieverInput.chunkText,
      sourceFile: chunk.sourceFile,
      chunkKind: chunk.chunkKind,
      lineRange: chunk.lineRange,
      skipValidation: true,
      hybridRetrieval: {
        embeddingEndpoint: config.hybridRetrieval.embeddingEndpoint,
        embeddingModel: config.hybridRetrieval.embeddingModel,
        rerankEndpoint: config.hybridRetrieval.rerankEndpoint,
        rerankModel: config.hybridRetrieval.rerankModel,
      },
    });
    return { chunk, chunkId, retrieval };
  } catch (error) {
    return { chunk, chunkId, error: error.message };
  }
}

function readRepositoryDirectories(bucketId) {
  const database = new DatabaseSync(STATE_DATABASE_PATH, { readOnly: true });
  try {
    return database
      .prepare(
        `SELECT directory_path
         FROM source_directory_state
         WHERE bucket_id = ?
         ORDER BY directory_path`,
      )
      .all(bucketId)
      .map((row) => String(row.directory_path))
      .filter((directory) => {
        const segments = directory.split('/');
        return segments.length === 4 && segments[0] === 'repositories';
      });
  } finally {
    database.close();
  }
}

function selectRepositoryDirectories(repositories) {
  const requested = String(process.env.SOURCE_FLOW_REPOSITORIES || '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
  if (requested.length === 0) {
    return repositories;
  }
  const available = new Set(repositories);
  const missing = requested.filter((repository) => !available.has(repository));
  if (missing.length > 0) {
    throw new Error(`unknown repository directories: ${missing.join(', ')}`);
  }
  return requested;
}

function groupFilesForLoading(files) {
  const groups = [];
  let current = [];
  let currentBytes = 0;
  for (const file of files) {
    if (
      current.length > 0 &&
      (current.length >= MAX_LOAD_FILES || currentBytes + file.size > MAX_LOAD_BYTES)
    ) {
      groups.push(current);
      current = [];
      currentBytes = 0;
    }
    current.push(file);
    currentBytes += file.size;
  }
  if (current.length > 0) {
    groups.push(current);
  }
  return groups;
}

async function saveDirectoryStatus(bucketId, directoryPath, status) {
  await postJson('/api/source-bucket/directory-state', {
    bucketId,
    directoryPath,
    status,
    selected: false,
  });
}

function buildChunkId(chunk) {
  return createHash('sha256')
    .update(
      [chunk.sourceFile, chunk.chunkKind, chunk.lineRange, chunk.retrieverInput.chunkText].join(
        '\0',
      ),
    )
    .digest('hex');
}

async function readCompletedChunkIds(outputPath) {
  const chunkIds = new Set();
  if (!(await fileExists(outputPath))) {
    return chunkIds;
  }
  for await (const line of readJsonLines(outputPath)) {
    const chunkId = JSON.parse(line).chunkId;
    if (chunkId) {
      chunkIds.add(chunkId);
    }
  }
  return chunkIds;
}

async function retainExpectedCaptures(outputPath, expectedChunkIds) {
  if (!(await fileExists(outputPath))) {
    return new Set();
  }
  const temporaryPath = `${outputPath}.tmp`;
  const output = createWriteStream(temporaryPath, { encoding: 'utf8' });
  const retainedIds = new Set();
  for await (const line of readJsonLines(outputPath)) {
    const record = JSON.parse(line);
    if (!expectedChunkIds.has(record.chunkId) || retainedIds.has(record.chunkId)) {
      continue;
    }
    await writeStreamLine(output, line);
    retainedIds.add(record.chunkId);
  }
  await closeWriteStream(output);
  await rename(temporaryPath, outputPath);
  return retainedIds;
}

function compactRetrieval(retrieval) {
  return {
    strategy: retrieval.strategy,
    complete: retrieval.complete,
    retrievalComplete: retrieval.retrievalComplete,
    retrievalStage: retrieval.retrievalStage,
    degraded: retrieval.degraded,
    skippedStages: retrieval.skippedStages,
    failedStages: retrieval.failedStages,
    validationComplete: retrieval.validationComplete,
    validationSkipped: retrieval.validationSkipped,
    tables: retrieval.tables,
    tableErrors: retrieval.tableErrors,
    input: retrieval.input,
    stages: Object.fromEntries(
      Object.entries(retrieval.stages ?? {}).map(([stageName, stage]) => [
        stageName,
        compactRetrievalStage(stage),
      ]),
    ),
    retrievalResultCount: retrieval.retrievalResultCount,
    retrievalResults: (retrieval.retrievalResults ?? []).map(compactCandidate),
    retrievalJsonl: retrieval.retrievalJsonl,
  };
}

function compactRetrievalStage(stage) {
  const { candidates = [], acceptedCandidates = [], rejectedCandidates = [], ...metadata } = stage;
  return {
    ...metadata,
    ...(candidates.length > 0 ? { candidates: candidates.map(compactCandidate) } : {}),
    ...(acceptedCandidates.length > 0
      ? { acceptedCandidates: acceptedCandidates.map(compactCandidate) }
      : {}),
    ...(rejectedCandidates.length > 0
      ? { rejectedCandidates: rejectedCandidates.map(compactCandidate) }
      : {}),
  };
}

function compactCandidate(candidate) {
  return {
    key: candidate.key,
    table: candidate.table,
    id: candidate.id,
    ranks: candidate.ranks,
    scores: candidate.scores,
  };
}

async function compactExistingCaptures() {
  await mkdir(OUTPUT_DIRECTORY, { recursive: true });
  const files = (await readdir(OUTPUT_DIRECTORY))
    .filter((name) => name.endsWith('.retrieval.jsonl'))
    .sort();
  for (const name of files) {
    const filePath = path.join(OUTPUT_DIRECTORY, name);
    const temporaryPath = `${filePath}.compact.tmp`;
    const output = createWriteStream(temporaryPath, { encoding: 'utf8' });
    let count = 0;
    for await (const line of readJsonLines(filePath)) {
      const record = JSON.parse(line);
      record.retrieval = compactRetrieval(record.retrieval);
      await writeStreamLine(output, JSON.stringify(record));
      count += 1;
    }
    await closeWriteStream(output);
    await rename(temporaryPath, filePath);
    process.stdout.write(`${name}: compacted ${count} capture(s)\n`);
  }
}

async function* readJsonLines(filePath) {
  const lines = createInterface({ input: createReadStream(filePath), crlfDelay: Infinity });
  for await (const line of lines) {
    if (line) {
      yield line;
    }
  }
}

async function writeStreamLine(stream, line) {
  if (!stream.write(`${line}\n`)) {
    await once(stream, 'drain');
  }
}

async function closeWriteStream(stream) {
  stream.end();
  await once(stream, 'finish');
}

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch (error) {
    if (error.code === 'ENOENT') {
      return false;
    }
    throw error;
  }
}

async function readManifest(manifestPath, bucketId, config) {
  try {
    return JSON.parse(await readFile(manifestPath, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw error;
    }
  }
  return {
    schemaVersion: 1,
    captureRevision: CAPTURE_REVISION,
    captureDate: '2026-08-11',
    status: 'not_started',
    bucketId,
    queryPolicy: 'chunkText only',
    validation: { status: 'not_run', reason: 'retrieval-only capture' },
    stages: ['bm25', 'embedding', 'union', 'reranker'],
    dataset: config.dataset,
    retrievalConfig: {
      embeddingEndpoint: config.hybridRetrieval.embeddingEndpoint,
      embeddingModel: config.hybridRetrieval.embeddingModel,
      rerankEndpoint: config.hybridRetrieval.rerankEndpoint,
      rerankModel: config.hybridRetrieval.rerankModel,
    },
    repositories: {},
  };
}

function summarizeManifest(manifest) {
  const repositories = Object.values(manifest.repositories);
  return {
    status: manifest.status,
    repositoryCount: repositories.length,
    completedRepositories: repositories.filter((repository) => repository.status === 'completed')
      .length,
    discoveredChunks: repositories.reduce(
      (total, repository) => total + repository.discoveredChunks,
      0,
    ),
    searchedChunks: repositories.reduce(
      (total, repository) => total + repository.searchedChunks,
      0,
    ),
    failedChunks: repositories.reduce((total, repository) => total + repository.failedChunks, 0),
    outputDirectory: OUTPUT_DIRECTORY,
  };
}

async function requestJson(url, options = {}) {
  const response = await fetch(`${BASE_URL}${url}`, options);
  const text = await response.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    throw new Error(`${url} returned non-JSON HTTP ${response.status}`);
  }
  if (!response.ok) {
    throw new Error(`${url} returned HTTP ${response.status}: ${payload.error || text}`);
  }
  return payload;
}

function postJson(url, body) {
  return requestJson(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
}

async function postJsonWithRetry(url, body, attempts = 3) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      // Bucket downloads are idempotent, so retrying cannot duplicate captured search rows.
      // eslint-disable-next-line no-await-in-loop
      return await postJson(url, body);
    } catch (error) {
      lastError = error;
      if (attempt < attempts) {
        // eslint-disable-next-line no-await-in-loop
        await new Promise((resolve) => setTimeout(resolve, attempt * 2_000));
      }
    }
  }
  throw lastError;
}

function appendJsonLine(filePath, value) {
  return appendFile(filePath, `${JSON.stringify(value)}\n`, 'utf8');
}

async function writeJsonAtomic(filePath, value) {
  await writeTextAtomic(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

async function writeTextAtomic(filePath, content) {
  const temporaryPath = `${filePath}.tmp`;
  await writeFile(temporaryPath, content, 'utf8');
  await rename(temporaryPath, filePath);
}
