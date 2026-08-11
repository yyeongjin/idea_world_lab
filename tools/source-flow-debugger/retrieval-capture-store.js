import { createReadStream } from 'node:fs';
import { access, readFile } from 'node:fs/promises';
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
      return {
        repository: String(repository.repository),
        outputFile,
        status: String(repository.status ?? 'unknown'),
        chunkCount: Number(repository.searchedChunks ?? 0),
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
  const matchedRepositories = exactRepository
    ? [exactRepository]
    : repositories.filter((repository) => repository.repository.startsWith(`${normalizedPath}/`));
  if (matchedRepositories.length === 0) {
    return null;
  }
  const completed = matchedRepositories.every(
    (repository) => repository.status === 'completed' && repository.available,
  );
  return {
    match: exactRepository ? 'exact' : 'descendant',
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
  { repository, offset = 0, limit = 20 },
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
  const chunkCount = Number(repositoryState.searchedChunks ?? 0);
  if (normalizedOffset > chunkCount) {
    throw new RetrievalCaptureError(`offset must be between 0 and ${chunkCount}`);
  }
  const outputPath = resolveOutputPath(captureDirectory, repositoryState.outputFile);
  await ensureReadable(outputPath);
  const records = [];
  for await (const line of readJsonLines(outputPath)) {
    if (line.index < normalizedOffset) {
      continue;
    }
    if (records.length >= normalizedLimit) {
      break;
    }
    try {
      records.push(JSON.parse(line.text));
    } catch {
      throw new RetrievalCaptureError(`saved retrieval record ${line.index} is invalid`, 500);
    }
  }
  const nextOffset = normalizedOffset + records.length;
  return {
    repository,
    offset: normalizedOffset,
    nextOffset,
    complete: nextOffset >= chunkCount,
    chunkCount,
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
