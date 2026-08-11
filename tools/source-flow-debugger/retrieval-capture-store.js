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
  const repositories = Object.values(manifest.repositories ?? {}).map((repository) => ({
    repository: String(repository.repository),
    outputFile: String(repository.outputFile),
    status: String(repository.status ?? 'unknown'),
    chunkCount: Number(repository.searchedChunks ?? 0),
    failedChunks: Number(repository.failedChunks ?? 0),
  }));
  return {
    captureDirectory,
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
  let currentIndex = 0;
  for await (const line of readJsonLines(outputPath)) {
    if (currentIndex === normalizedIndex) {
      let record;
      try {
        record = JSON.parse(line);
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
    currentIndex += 1;
  }
  throw new RetrievalCaptureError(`saved retrieval record ${normalizedIndex} is missing`, 500);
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

async function* readJsonLines(filePath) {
  const fileStream = createReadStream(filePath);
  const input = filePath.endsWith('.gz') ? fileStream.pipe(createGunzip()) : fileStream;
  const lines = createInterface({ input, crlfDelay: Infinity });
  for await (const line of lines) {
    if (line) {
      yield line;
    }
  }
}
