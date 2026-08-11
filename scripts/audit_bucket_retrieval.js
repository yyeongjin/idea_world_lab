#!/usr/bin/env node

import { createReadStream } from 'node:fs';
import { open, readFile, stat, writeFile } from 'node:fs/promises';
import { createGunzip } from 'node:zlib';
import path from 'node:path';
import process from 'node:process';
import { createInterface } from 'node:readline';

const DEFAULT_OUTPUT_DIRECTORY = 'outputs/source-flow-reports/2026-08-11-bucket-retrieval';
const REQUIRED_RETRIEVAL_STAGES = ['bm25', 'embedding', 'union', 'reranker'];

const outputDirectory = path.resolve(
  process.argv[2] || process.env.SOURCE_FLOW_CAPTURE_DIRECTORY || DEFAULT_OUTPUT_DIRECTORY,
);
const manifestPath = path.join(outputDirectory, 'manifest.json');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const seenChunkIds = new Set();
const checks = {
  invalidJson: 0,
  duplicateChunkIds: 0,
  blankChunks: 0,
  pastedSources: 0,
  incompleteRetrieval: 0,
  degradedRetrieval: 0,
  wrongRetrievalStage: 0,
  incompleteStages: 0,
  validatorNotSkipped: 0,
  unexpectedValidationState: 0,
  resultCountMismatch: 0,
  invalidEmbeddedJsonl: 0,
  repositoryRowCountMismatch: 0,
};
const resultCountDistribution = {};
const repositories = [];

for (const [repository, repositoryState] of Object.entries(manifest.repositories ?? {})) {
  const outputPath = path.join(outputDirectory, repositoryState.outputFile);
  const repositoryAudit = {
    repository,
    outputFile: repositoryState.outputFile,
    expectedRows: repositoryState.discoveredChunks,
    rows: 0,
  };

  // Each compressed repository must be audited to completion before the next one.
  // eslint-disable-next-line no-await-in-loop
  for await (const line of readJsonlLines(outputPath)) {
    if (!line.trim()) {
      continue;
    }
    repositoryAudit.rows += 1;

    let row;
    try {
      row = JSON.parse(line);
    } catch {
      checks.invalidJson += 1;
      continue;
    }

    const chunkKey = `${row.repository}\0${row.chunkId}`;
    if (seenChunkIds.has(chunkKey)) {
      checks.duplicateChunkIds += 1;
    }
    seenChunkIds.add(chunkKey);
    if (!String(row.chunkText ?? '').trim()) {
      checks.blankChunks += 1;
    }
    if (String(row.sourceFile ?? '').startsWith('pasted://')) {
      checks.pastedSources += 1;
    }

    const retrieval = row.retrieval ?? {};
    if (retrieval.retrievalComplete !== true) {
      checks.incompleteRetrieval += 1;
    }
    if (retrieval.degraded === true) {
      checks.degradedRetrieval += 1;
    }
    if (retrieval.retrievalStage !== 'reranker') {
      checks.wrongRetrievalStage += 1;
    }

    for (const stageName of REQUIRED_RETRIEVAL_STAGES) {
      if (retrieval.stages?.[stageName]?.status !== 'completed') {
        checks.incompleteStages += 1;
      }
    }

    if (
      retrieval.stages?.validator?.status !== 'skipped' ||
      retrieval.stages?.validator?.reason !== 'retrieval-only request'
    ) {
      checks.validatorNotSkipped += 1;
    }
    if (retrieval.validationSkipped !== true || retrieval.validationComplete !== false) {
      checks.unexpectedValidationState += 1;
    }

    const resultCount = Number(retrieval.retrievalResultCount ?? -1);
    const results = Array.isArray(retrieval.retrievalResults) ? retrieval.retrievalResults : [];
    const embeddedLines = String(retrieval.retrievalJsonl ?? '')
      .split('\n')
      .filter(Boolean);
    resultCountDistribution[resultCount] = (resultCountDistribution[resultCount] ?? 0) + 1;
    if (resultCount !== results.length || resultCount !== embeddedLines.length) {
      checks.resultCountMismatch += 1;
    }
    for (const embeddedLine of embeddedLines) {
      try {
        JSON.parse(embeddedLine);
      } catch {
        checks.invalidEmbeddedJsonl += 1;
      }
    }
  }

  if (repositoryAudit.rows !== repositoryAudit.expectedRows) {
    checks.repositoryRowCountMismatch += 1;
  }
  repositories.push(repositoryAudit);
}

const retrievalFiles = await Promise.all(
  repositories.map(async ({ outputFile }) => {
    const filePath = path.join(outputDirectory, outputFile);
    const fileStats = await stat(filePath);
    return {
      outputFile,
      compressedBytes: fileStats.size,
      uncompressedBytes: outputFile.endsWith('.gz')
        ? await readGzipUncompressedSize(filePath, fileStats.size)
        : fileStats.size,
    };
  }),
);
const totalRows = repositories.reduce((sum, repository) => sum + repository.rows, 0);
const expectedRows = repositories.reduce(
  (sum, repository) => sum + Number(repository.expectedRows || 0),
  0,
);
const passed =
  manifest.status === 'completed' &&
  totalRows === expectedRows &&
  Object.values(checks).every((count) => count === 0);
const summary = {
  schemaVersion: 1,
  auditedAt: new Date().toISOString(),
  status: passed ? 'passed' : 'failed',
  capture: {
    status: manifest.status,
    startedAt: manifest.startedAt,
    finishedAt: manifest.finishedAt,
    repositoryCount: repositories.length,
    expectedRows,
    rows: totalRows,
    failedChunks: Object.values(manifest.repositories ?? {}).reduce(
      (sum, repository) => sum + Number(repository.failedChunks || 0),
      0,
    ),
  },
  validation: {
    qwenCalled: false,
    requiredRetrievalStages: REQUIRED_RETRIEVAL_STAGES,
    resultCountDistribution,
    checks,
  },
  storage: {
    format: 'JSONL',
    compression: manifest.storage?.compression ?? null,
    compressedBytes: retrievalFiles.reduce((sum, file) => sum + file.compressedBytes, 0),
    uncompressedBytes: retrievalFiles.reduce((sum, file) => sum + file.uncompressedBytes, 0),
    files: retrievalFiles,
  },
  cpu: {
    main: await readCpuSummary(path.join(outputDirectory, 'cpu-samples.jsonl')),
    parallelExperiment: await readCpuSummary(
      path.join(outputDirectory, 'cpu-parallel-experiment.jsonl'),
      { optional: true },
    ),
  },
  repositories,
};

await writeFile(
  path.join(outputDirectory, 'audit-summary.json'),
  `${JSON.stringify(summary, null, 2)}\n`,
);
process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
if (!passed) {
  process.exitCode = 1;
}

async function* readJsonlLines(filePath) {
  const fileStream = createReadStream(filePath);
  const input = filePath.endsWith('.gz') ? fileStream.pipe(createGunzip()) : fileStream;
  const lines = createInterface({ input, crlfDelay: Infinity });
  for await (const line of lines) {
    yield line;
  }
}

async function readCpuSummary(filePath, { optional = false } = {}) {
  let rows = 0;
  const serverCpu = [];
  const serverRss = [];
  const runnerCpu = [];
  const runnerRss = [];
  let firstTimestamp = null;
  let lastTimestamp = null;

  try {
    for await (const line of readJsonlLines(filePath)) {
      if (!line.trim()) {
        continue;
      }
      const sample = JSON.parse(line);
      rows += 1;
      firstTimestamp ??= sample.timestamp;
      lastTimestamp = sample.timestamp;
      serverCpu.push(Number(sample.serverCpuPercent || 0));
      serverRss.push(Number(sample.serverRssKb || 0));
      runnerCpu.push(Number(sample.runnerCpuPercent || 0));
      runnerRss.push(Number(sample.runnerRssKb || 0));
    }
  } catch (error) {
    if (optional && error.code === 'ENOENT') {
      return null;
    }
    throw error;
  }

  return {
    samples: rows,
    firstTimestamp,
    lastTimestamp,
    serverCpuPercent: summarizeNumbers(serverCpu),
    serverRssMb: summarizeNumbers(serverRss.map((value) => value / 1024)),
    runnerCpuPercent: summarizeNumbers(runnerCpu),
    runnerRssMb: summarizeNumbers(runnerRss.map((value) => value / 1024)),
  };
}

function summarizeNumbers(values) {
  if (values.length === 0) {
    return null;
  }
  const sorted = [...values].sort((left, right) => left - right);
  return {
    average: values.reduce((sum, value) => sum + value, 0) / values.length,
    median: percentile(sorted, 0.5),
    p95: percentile(sorted, 0.95),
    max: sorted.at(-1),
  };
}

function percentile(sorted, ratio) {
  return sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * ratio))];
}

async function readGzipUncompressedSize(filePath, fileSize) {
  const handle = await open(filePath, 'r');
  try {
    const trailer = Buffer.alloc(4);
    await handle.read(trailer, 0, trailer.length, fileSize - trailer.length);
    return trailer.readUInt32LE(0);
  } finally {
    await handle.close();
  }
}
