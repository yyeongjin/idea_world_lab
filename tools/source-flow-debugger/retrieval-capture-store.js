import { createReadStream } from 'node:fs';
import { access, appendFile, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import { createGunzip } from 'node:zlib';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_CAPTURE_DIRECTORY = path.resolve(
  __dirname,
  '../..',
  'outputs/source-flow-reports/2026-08-11-bucket-retrieval',
);
const MAX_PAGE_RECORDS = 50;
const MAX_CAPTURE_RECORD_CACHES = 16;
const captureRecordCaches = new Map();

export class RetrievalCaptureError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

export function resolveRetrievalCaptureDirectory() {
  return path.resolve(process.env.SOURCE_FLOW_CAPTURE_DIRECTORY || DEFAULT_CAPTURE_DIRECTORY);
}

export async function readRetrievalCaptureSummary(options = {}) {
  const captureDirectory = resolveCaptureDirectory(options.captureDirectory);
  const manifest = await readManifest(captureDirectory);
  const repositories = await Promise.all(
    Object.values(manifest.repositories ?? {}).map(async (repository) => {
      const outputFile = String(repository.outputFile);
      const outputPath = resolveOutputPath(captureDirectory, outputFile);
      const manualAdditions = await countManualSearchAdditions(
        manualOutputPathFor(captureDirectory, outputFile),
      );
      return {
        repository: String(repository.repository),
        outputFile,
        status: String(repository.status ?? 'unknown'),
        chunkCount: Number(repository.searchedChunks ?? 0) + manualAdditions,
        discoveredChunks: Number(repository.discoveredChunks ?? 0),
        failedChunks: Number(repository.failedChunks ?? 0),
        available: await isReadable(outputPath),
      };
    }),
  );
  return {
    stateStorage: 'local',
    schemaVersion: Number(manifest.schemaVersion ?? 1),
    captureDate: String(manifest.captureDate ?? ''),
    status: String(manifest.status ?? 'unknown'),
    bucketId: String(manifest.bucketId ?? ''),
    queryPolicy: String(manifest.queryPolicy ?? ''),
    validation: manifest.validation ?? null,
    stages: Array.isArray(manifest.stages) ? manifest.stages : [],
    dataset: manifest.dataset ?? null,
    repositories,
    chunkCount: repositories.reduce((total, repository) => total + repository.chunkCount, 0),
  };
}

export function retrievalStateForBucketPath(summary, directoryPath) {
  const normalizedPath = String(directoryPath ?? '').replace(/\/+$/u, '');
  if (!normalizedPath || summary?.stateStorage !== 'local') {
    return null;
  }
  const repositories = Array.isArray(summary.repositories) ? summary.repositories : [];
  const exactRepository = repositories.find(
    (repository) => repository.repository === normalizedPath,
  );
  const containingRepository = exactRepository
    ? null
    : repositories.find((repository) =>
        normalizedPath.startsWith(`${repository.repository}/`),
      );
  const matchedRepositories = exactRepository
    ? [exactRepository]
    : containingRepository
      ? [containingRepository]
      : repositories.filter((repository) =>
          repository.repository.startsWith(`${normalizedPath}/`),
        );
  if (matchedRepositories.length === 0) {
    return null;
  }
  const completed = matchedRepositories.every(
    (repository) => repository.status === 'completed' && repository.available,
  );
  return {
    match: exactRepository ? 'exact' : containingRepository ? 'subtree' : 'descendant',
    repository: exactRepository?.repository ?? containingRepository?.repository ?? null,
    sourcePrefix: containingRepository ? normalizedPath : null,
    status: completed ? 'completed' : 'incomplete',
    repositoryCount: matchedRepositories.length,
    searchedChunks: matchedRepositories.reduce(
      (total, repository) => total + repository.chunkCount,
      0,
    ),
    discoveredChunks: matchedRepositories.reduce(
      (total, repository) => total + repository.discoveredChunks,
      0,
    ),
    failedChunks: matchedRepositories.reduce(
      (total, repository) => total + repository.failedChunks,
      0,
    ),
    validationStatus: String(summary.validation?.status ?? 'not_run'),
  };
}

export async function readRetrievalCaptureRecord({ repository, index }, options = {}) {
  const captureDirectory = resolveCaptureDirectory(options.captureDirectory);
  const manifest = await readManifest(captureDirectory);
  const repositoryState = manifest.repositories?.[repository];
  if (!repositoryState) {
    throw new RetrievalCaptureError('unknown saved retrieval repository', 404);
  }
  const normalizedIndex = Number(index);
  const chunkCount = Number(repositoryState.searchedChunks ?? 0);
  if (!Number.isInteger(normalizedIndex) || normalizedIndex < 0 || normalizedIndex >= chunkCount) {
    throw new RetrievalCaptureError(`index must be between 0 and ${Math.max(0, chunkCount - 1)}`);
  }

  const outputPath = resolveOutputPath(captureDirectory, repositoryState.outputFile);
  await ensureReadable(outputPath);
  for await (const line of readJsonLines(outputPath)) {
    if (line.index === normalizedIndex) {
      let record;
      try {
        record = JSON.parse(line.text);
      } catch {
        throw new RetrievalCaptureError(
          `saved retrieval record ${normalizedIndex} is invalid`,
          500,
        );
      }
      return {
        repository,
        index: normalizedIndex,
        chunkCount,
        record,
      };
    }
  }
  throw new RetrievalCaptureError(`saved retrieval record ${normalizedIndex} is missing`, 500);
}

export async function readRetrievalCapturePage(
  { repository, sourcePrefix = '', offset = 0, limit = 20 },
  options = {},
) {
  const captureDirectory = resolveCaptureDirectory(options.captureDirectory);
  const manifest = await readManifest(captureDirectory);
  const repositoryState = manifest.repositories?.[repository];
  if (!repositoryState) {
    throw new RetrievalCaptureError('unknown saved retrieval repository', 404);
  }
  const normalizedOffset = normalizePageInteger(offset, 'offset', 0, Number.MAX_SAFE_INTEGER);
  const normalizedLimit = normalizePageInteger(limit, 'limit', 1, MAX_PAGE_RECORDS);
  const normalizedSourcePrefix = normalizeCaptureSourcePrefix(repository, sourcePrefix);
  const searchedChunkCount =
    Number(repositoryState.searchedChunks ?? 0) +
    (await countManualSearchAdditions(
      manualOutputPathFor(captureDirectory, repositoryState.outputFile),
    ));
  const discoveredChunkCount = Math.max(
    searchedChunkCount,
    Number(repositoryState.discoveredChunks ?? 0),
  );
  const inventoryPath = await resolveOptionalOutputPath(
    captureDirectory,
    repositoryState.inventoryFile,
  );
  if (normalizedSourcePrefix) {
    return readFilteredRetrievalCapturePage({
      repository,
      sourcePrefix: normalizedSourcePrefix,
      inventoryPath,
      outputPath: resolveOutputPath(captureDirectory, repositoryState.outputFile),
      manualOutputPath: manualOutputPathFor(captureDirectory, repositoryState.outputFile),
      offset: normalizedOffset,
      limit: normalizedLimit,
    });
  }
  const chunkCount = inventoryPath ? discoveredChunkCount : searchedChunkCount;
  if (normalizedOffset > chunkCount) {
    throw new RetrievalCaptureError(`offset must be between 0 and ${chunkCount}`);
  }
  const outputPath = resolveOutputPath(captureDirectory, repositoryState.outputFile);
  await ensureReadable(outputPath);
  const pagePath = inventoryPath ?? outputPath;
  const pageRecords = [];
  for await (const line of readJsonLines(pagePath)) {
    if (line.index < normalizedOffset) {
      continue;
    }
    if (pageRecords.length >= normalizedLimit) {
      break;
    }
    try {
      pageRecords.push(JSON.parse(line.text));
    } catch {
      throw new RetrievalCaptureError(`saved retrieval record ${line.index} is invalid`, 500);
    }
  }
  const manualOutputPath = manualOutputPathFor(captureDirectory, repositoryState.outputFile);
  const records = inventoryPath
    ? mergeInventoryWithSavedRecords(
        pageRecords,
        await readCaptureRecordMap(outputPath, manualOutputPath),
      )
    : mergeSavedRecordsWithManualOverrides(
        pageRecords,
        await readCaptureRecordMap(null, manualOutputPath),
      );
  const nextOffset = normalizedOffset + records.length;
  return {
    repository,
    offset: normalizedOffset,
    nextOffset,
    complete: nextOffset >= chunkCount,
    chunkCount,
    searchedChunkCount,
    pendingChunkCount: Math.max(
      0,
      discoveredChunkCount - searchedChunkCount - Number(repositoryState.failedChunks ?? 0),
    ),
    failedChunkCount: Number(repositoryState.failedChunks ?? 0),
    summary: {
      fileCount: Number(repositoryState.listedFiles ?? repositoryState.includedFiles ?? 0),
      includedFileCount: Number(repositoryState.includedFiles ?? 0),
      excludedFileCount: Array.isArray(repositoryState.excludedFiles)
        ? repositoryState.excludedFiles.length
        : 0,
      chunkCount,
      astChunkCount: null,
      directChunkCount: null,
      retrieverInputCount: chunkCount,
    },
    records,
  };
}

export async function readRetrievalCapturePathPage(
  { directoryPath, offset = 0, limit = 20 },
  options = {},
) {
  const captureDirectory = resolveCaptureDirectory(options.captureDirectory);
  const manifest = await readManifest(captureDirectory);
  const normalizedDirectoryPath = String(directoryPath ?? '').replace(/\/+$/u, '');
  if (!normalizedDirectoryPath) {
    throw new RetrievalCaptureError('directoryPath is required');
  }
  const normalizedOffset = normalizePageInteger(offset, 'offset', 0, Number.MAX_SAFE_INTEGER);
  const normalizedLimit = normalizePageInteger(limit, 'limit', 1, MAX_PAGE_RECORDS);
  const repositoryStates = Object.values(manifest.repositories ?? {}).filter((repositoryState) => {
    const repository = String(repositoryState.repository ?? '');
    return (
      repository === normalizedDirectoryPath ||
      repository.startsWith(`${normalizedDirectoryPath}/`) ||
      normalizedDirectoryPath.startsWith(`${repository}/`)
    );
  });
  if (repositoryStates.length === 0) {
    throw new RetrievalCaptureError('no saved retrieval state below this directory', 404);
  }

  const containingRepository = repositoryStates.find((repositoryState) =>
    normalizedDirectoryPath.startsWith(`${repositoryState.repository}/`),
  );
  if (!containingRepository) {
    return readParentRetrievalCapturePage({
      captureDirectory,
      directoryPath: normalizedDirectoryPath,
      repositoryStates,
      offset: normalizedOffset,
      limit: normalizedLimit,
    });
  }

  const allRecords = [];
  for (const repositoryState of repositoryStates) {
    const repository = String(repositoryState.repository);
    const sourcePrefix = normalizedDirectoryPath.startsWith(`${repository}/`)
      ? normalizedDirectoryPath
      : '';
    // Repository captures are independent append-only streams and retain manifest order.
    // eslint-disable-next-line no-await-in-loop
    const records = await readAllRepositoryDisplayRecords(captureDirectory, repositoryState);
    allRecords.push(
      ...records
        .filter((record) => !sourcePrefix || captureRecordMatchesSourcePrefix(record, sourcePrefix))
        .map((record) => ({ ...record, repository: record.repository || repository })),
    );
  }
  if (normalizedOffset > allRecords.length) {
    throw new RetrievalCaptureError(`offset must be between 0 and ${allRecords.length}`);
  }
  const records = allRecords.slice(normalizedOffset, normalizedOffset + normalizedLimit);
  const nextOffset = normalizedOffset + records.length;
  const searchedChunkCount = allRecords.filter((record) => record.retrieval).length;
  const sourceFiles = new Set(allRecords.map((record) => record.sourceFile).filter(Boolean));
  return {
    directoryPath: normalizedDirectoryPath,
    offset: normalizedOffset,
    nextOffset,
    complete: nextOffset >= allRecords.length,
    chunkCount: allRecords.length,
    searchedChunkCount,
    pendingChunkCount: allRecords.length - searchedChunkCount,
    failedChunkCount: repositoryStates.reduce(
      (total, repositoryState) => total + Number(repositoryState.failedChunks ?? 0),
      0,
    ),
    summary: {
      fileCount: sourceFiles.size,
      includedFileCount: sourceFiles.size,
      excludedFileCount: 0,
      chunkCount: allRecords.length,
      astChunkCount: null,
      directChunkCount: null,
      retrieverInputCount: allRecords.length,
    },
    records,
  };
}

async function readParentRetrievalCapturePage({
  captureDirectory,
  directoryPath,
  repositoryStates,
  offset,
  limit,
}) {
  const metadataPages = await Promise.all(
    repositoryStates.map((repositoryState) =>
      readRetrievalCapturePage(
        { repository: repositoryState.repository, offset: 0, limit: 1 },
        { captureDirectory },
      ),
    ),
  );
  const chunkCount = metadataPages.reduce((total, page) => total + page.chunkCount, 0);
  if (offset > chunkCount) {
    throw new RetrievalCaptureError(`offset must be between 0 and ${chunkCount}`);
  }

  const records = [];
  let remainingOffset = offset;
  let remainingLimit = limit;
  for (let index = 0; index < metadataPages.length && remainingLimit > 0; index += 1) {
    const metadata = metadataPages[index];
    if (remainingOffset >= metadata.chunkCount) {
      remainingOffset -= metadata.chunkCount;
      continue;
    }
    const repository = String(repositoryStates[index].repository);
    // Each repository is paged independently so a parent directory can render immediately.
    // eslint-disable-next-line no-await-in-loop
    const page = await readRetrievalCapturePage(
      {
        repository,
        offset: remainingOffset,
        limit: Math.min(remainingLimit, MAX_PAGE_RECORDS),
      },
      { captureDirectory },
    );
    records.push(
      ...page.records.map((record) => ({ ...record, repository: record.repository || repository })),
    );
    remainingLimit -= page.records.length;
    remainingOffset = 0;
  }

  const nextOffset = offset + records.length;
  return {
    directoryPath,
    offset,
    nextOffset,
    complete: nextOffset >= chunkCount,
    chunkCount,
    searchedChunkCount: metadataPages.reduce(
      (total, page) => total + page.searchedChunkCount,
      0,
    ),
    pendingChunkCount: metadataPages.reduce(
      (total, page) => total + page.pendingChunkCount,
      0,
    ),
    failedChunkCount: metadataPages.reduce(
      (total, page) => total + page.failedChunkCount,
      0,
    ),
    summary: {
      fileCount: metadataPages.reduce((total, page) => total + page.summary.fileCount, 0),
      includedFileCount: metadataPages.reduce(
        (total, page) => total + page.summary.includedFileCount,
        0,
      ),
      excludedFileCount: metadataPages.reduce(
        (total, page) => total + page.summary.excludedFileCount,
        0,
      ),
      chunkCount,
      astChunkCount: null,
      directChunkCount: null,
      retrieverInputCount: chunkCount,
    },
    records,
  };
}

export async function saveRetrievalCaptureRecord({ repository, record }, options = {}) {
  const captureDirectory = resolveCaptureDirectory(options.captureDirectory);
  const manifest = await readManifest(captureDirectory);
  const repositoryState = manifest.repositories?.[repository];
  if (!repositoryState) {
    throw new RetrievalCaptureError('unknown saved retrieval repository', 404);
  }
  const outputPath = resolveOutputPath(captureDirectory, repositoryState.outputFile);
  const manualOutputPath = manualOutputPathFor(captureDirectory, repositoryState.outputFile);
  const existingRecord = (await readCaptureRecordMap(outputPath, manualOutputPath)).get(
    String(record?.chunkId ?? '').trim(),
  );
  const normalizedRecord = normalizeSavedRecord(repository, record, {
    manualSearchAdded: existingRecord?.manualSearchAdded === true || !existingRecord,
  });
  await appendFile(manualOutputPath, `${JSON.stringify(normalizedRecord)}\n`, 'utf8');
  captureRecordCaches.clear();
  return {
    repository,
    chunkId: normalizedRecord.chunkId,
    retrievalSaved: true,
    validationSaved: Boolean(normalizedRecord.validation),
  };
}

function normalizeSavedRecord(repository, record, { manualSearchAdded }) {
  const chunkId = String(record?.chunkId ?? '').trim();
  const chunkText = String(record?.chunkText ?? '');
  const retrieval = record?.retrieval;
  if (!/^[a-f0-9]{64}$/u.test(chunkId)) {
    throw new RetrievalCaptureError('chunkId must be a SHA-256 hex digest');
  }
  if (!chunkText.trim()) {
    throw new RetrievalCaptureError('chunkText is required');
  }
  if (!retrieval || typeof retrieval !== 'object') {
    throw new RetrievalCaptureError('retrieval state is required');
  }
  if (!String(retrieval.retrievalJsonl ?? '').trim()) {
    throw new RetrievalCaptureError('retrieval JSONL is required');
  }
  return {
    schemaVersion: 1,
    capturedAt: new Date().toISOString(),
    repository,
    chunkId,
    sourceFile: String(record.sourceFile ?? ''),
    lineRange: String(record.lineRange ?? ''),
    chunkKind: String(record.chunkKind ?? ''),
    chunkSource: String(record.chunkSource ?? ''),
    chunkText,
    retrieverInput: { chunkText },
    retrieval,
    manualSearchAdded,
    ...(record.validation && typeof record.validation === 'object'
      ? { validation: record.validation }
      : {}),
  };
}

async function countManualSearchAdditions(manualOutputPath) {
  const records = await readCaptureRecordMap(null, manualOutputPath);
  return [...records.values()].filter((record) => record.manualSearchAdded === true).length;
}

async function readFilteredRetrievalCapturePage({
  repository,
  sourcePrefix,
  inventoryPath,
  outputPath,
  manualOutputPath,
  offset,
  limit,
}) {
  const orderedRecords = await readDisplayRecords({
    outputPath,
    manualOutputPath,
    inventoryPath,
  });
  const filteredRecords = orderedRecords.filter((record) =>
    captureRecordMatchesSourcePrefix(record, sourcePrefix),
  );
  if (offset > filteredRecords.length) {
    throw new RetrievalCaptureError(`offset must be between 0 and ${filteredRecords.length}`);
  }
  const records = filteredRecords.slice(offset, offset + limit);
  const nextOffset = offset + records.length;
  const searchedChunkCount = filteredRecords.filter((record) => record.retrieval).length;
  const sourceFiles = new Set(filteredRecords.map((record) => record.sourceFile).filter(Boolean));
  return {
    repository,
    sourcePrefix,
    offset,
    nextOffset,
    complete: nextOffset >= filteredRecords.length,
    chunkCount: filteredRecords.length,
    searchedChunkCount,
    pendingChunkCount: filteredRecords.length - searchedChunkCount,
    failedChunkCount: 0,
    summary: {
      fileCount: sourceFiles.size,
      includedFileCount: sourceFiles.size,
      excludedFileCount: 0,
      chunkCount: filteredRecords.length,
      astChunkCount: null,
      directChunkCount: null,
      retrieverInputCount: filteredRecords.length,
    },
    records,
  };
}

async function readAllRepositoryDisplayRecords(captureDirectory, repositoryState) {
  const outputPath = resolveOutputPath(captureDirectory, repositoryState.outputFile);
  return readDisplayRecords({
    outputPath,
    manualOutputPath: manualOutputPathFor(captureDirectory, repositoryState.outputFile),
    inventoryPath: await resolveOptionalOutputPath(
      captureDirectory,
      repositoryState.inventoryFile,
    ),
  });
}

async function readDisplayRecords({ outputPath, manualOutputPath, inventoryPath }) {
  await ensureReadable(outputPath);
  const savedRecords = await readCaptureRecordMap(outputPath, manualOutputPath);
  return inventoryPath
    ? mergeInventoryWithSavedRecords(
        [...(await readCaptureRecordMap(inventoryPath, null)).values()],
        savedRecords,
      )
    : [...savedRecords.values()].map((record) => ({ ...record, state: 'searched' }));
}

function normalizeCaptureSourcePrefix(repository, sourcePrefix) {
  const normalized = String(sourcePrefix ?? '').replace(/\/+$/u, '');
  if (!normalized || normalized === repository) {
    return '';
  }
  if (!normalized.startsWith(`${repository}/`)) {
    throw new RetrievalCaptureError('sourcePrefix must be inside the saved repository');
  }
  return normalized;
}

function captureRecordMatchesSourcePrefix(record, sourcePrefix) {
  const sourceFile = String(record.sourceFile ?? '').replace(/\/+$/u, '');
  return sourceFile === sourcePrefix || sourceFile.startsWith(`${sourcePrefix}/`);
}

function mergeInventoryWithSavedRecords(inventoryRecords, savedRecords) {
  return inventoryRecords.map((inventoryRecord) => {
    const savedRecord = savedRecords.get(String(inventoryRecord.chunkId ?? ''));
    return {
      ...inventoryRecord,
      ...(savedRecord
        ? {
            retrieval: savedRecord.retrieval,
            ...(savedRecord.validation ? { validation: savedRecord.validation } : {}),
          }
        : { retrieval: null }),
      state: savedRecord?.retrieval ? 'searched' : 'not_started',
    };
  });
}

function mergeSavedRecordsWithManualOverrides(records, manualRecords) {
  return records.map((record) => {
    const override = manualRecords.get(String(record.chunkId ?? ''));
    return {
      ...(override ?? record),
      state: 'searched',
    };
  });
}

async function readCaptureRecordMap(outputPath, manualOutputPath) {
  const paths = [outputPath, manualOutputPath].filter(Boolean);
  const signature = (
    await Promise.all(
      paths.map(async (filePath) => {
        try {
          const metadata = await stat(filePath);
          return `${filePath}:${metadata.size}:${metadata.mtimeMs}`;
        } catch (error) {
          if (error.code === 'ENOENT') {
            return `${filePath}:missing`;
          }
          throw error;
        }
      }),
    )
  ).join('|');
  if (captureRecordCaches.has(signature)) {
    const records = captureRecordCaches.get(signature);
    captureRecordCaches.delete(signature);
    captureRecordCaches.set(signature, records);
    return records;
  }
  const records = new Map();
  for (const filePath of paths) {
    // Capture files are ordered append-only streams and must be merged in sequence.
    // eslint-disable-next-line no-await-in-loop
    if (!(await isReadable(filePath))) {
      continue;
    }
    // eslint-disable-next-line no-await-in-loop
    for await (const line of readJsonLines(filePath)) {
      try {
        const record = JSON.parse(line.text);
        if (record.chunkId) {
          records.set(String(record.chunkId), record);
        }
      } catch {
        throw new RetrievalCaptureError(`saved retrieval record ${line.index} is invalid`, 500);
      }
    }
  }
  captureRecordCaches.set(signature, records);
  while (captureRecordCaches.size > MAX_CAPTURE_RECORD_CACHES) {
    captureRecordCaches.delete(captureRecordCaches.keys().next().value);
  }
  return records;
}

async function resolveOptionalOutputPath(captureDirectory, outputFile) {
  if (!outputFile) {
    return null;
  }
  const outputPath = resolveOutputPath(captureDirectory, outputFile);
  return (await isReadable(outputPath)) ? outputPath : null;
}

function manualOutputPathFor(captureDirectory, outputFile) {
  const fileName = String(outputFile ?? '')
    .replace(/\.gz$/u, '')
    .replace(/\.retrieval\.jsonl$/u, '.manual.jsonl');
  return resolveOutputPath(captureDirectory, fileName);
}

function resolveCaptureDirectory(captureDirectory) {
  return path.resolve(captureDirectory || resolveRetrievalCaptureDirectory());
}

async function readManifest(captureDirectory) {
  const manifestPath = path.join(captureDirectory, 'manifest.json');
  let manifest;
  try {
    manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new RetrievalCaptureError('saved retrieval capture is unavailable', 404);
    }
    if (error instanceof SyntaxError) {
      throw new RetrievalCaptureError('saved retrieval manifest is invalid', 500);
    }
    throw error;
  }
  if (!manifest || typeof manifest.repositories !== 'object') {
    throw new RetrievalCaptureError('saved retrieval manifest has no repositories', 500);
  }
  return manifest;
}

function resolveOutputPath(captureDirectory, outputFile) {
  const fileName = path.basename(String(outputFile ?? ''));
  if (!fileName || fileName !== outputFile) {
    throw new RetrievalCaptureError('saved retrieval output path is invalid', 500);
  }
  const outputPath = path.resolve(captureDirectory, fileName);
  if (path.dirname(outputPath) !== captureDirectory) {
    throw new RetrievalCaptureError('saved retrieval output path escapes capture directory', 500);
  }
  return outputPath;
}

async function ensureReadable(filePath) {
  try {
    await access(filePath);
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new RetrievalCaptureError('saved retrieval output is unavailable', 404);
    }
    throw error;
  }
}

async function isReadable(filePath) {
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

function normalizePageInteger(value, name, minimum, maximum) {
  const number = Number(value);
  if (!Number.isInteger(number) || number < minimum || number > maximum) {
    throw new RetrievalCaptureError(`${name} must be between ${minimum} and ${maximum}`);
  }
  return number;
}

async function* readJsonLines(filePath) {
  const fileStream = createReadStream(filePath);
  const input = filePath.endsWith('.gz') ? fileStream.pipe(createGunzip()) : fileStream;
  const lines = createInterface({ input, crlfDelay: Infinity });
  let index = 0;
  for await (const line of lines) {
    if (line) {
      yield { index, text: line };
      index += 1;
    }
  }
}
