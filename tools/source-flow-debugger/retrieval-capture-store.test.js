import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { gzipSync } from 'node:zlib';
import {
  readRetrievalCaptureRecord,
  readRetrievalCaptureSummary,
  retrievalStateForBucketPath,
  RetrievalCaptureError,
} from './retrieval-capture-store.js';

async function withCapture(callback) {
  const captureDirectory = mkdtempSync(path.join(tmpdir(), 'source-flow-capture-'));
  const repository = 'repositories/owner/project/revision';
  const outputFile = 'owner__project.retrieval.jsonl.gz';
  const records = [
    { chunkId: 'first', chunkText: 'first chunk', retrieval: { retrievalJsonl: 'first' } },
    { chunkId: 'second', chunkText: 'second chunk', retrieval: { retrievalJsonl: 'second' } },
  ];
  writeFileSync(
    path.join(captureDirectory, 'manifest.json'),
    `${JSON.stringify({
      schemaVersion: 1,
      captureDate: '2026-08-11',
      status: 'completed',
      bucketId: 'owner/bucket',
      queryPolicy: 'chunkText only',
      validation: { status: 'not_run' },
      stages: ['bm25', 'embedding', 'union', 'reranker'],
      repositories: {
        [repository]: {
          repository,
          outputFile,
          status: 'completed',
          searchedChunks: records.length,
          failedChunks: 0,
        },
      },
    })}\n`,
  );
  writeFileSync(
    path.join(captureDirectory, outputFile),
    gzipSync(`${records.map((record) => JSON.stringify(record)).join('\n')}\n`),
  );
  try {
    return await callback({ captureDirectory, repository, records });
  } finally {
    rmSync(captureDirectory, { recursive: true, force: true });
  }
}

test('lists saved repositories and returns an exact compressed record', async () =>
  withCapture(async ({ captureDirectory, repository, records }) => {
    const summary = await readRetrievalCaptureSummary({ captureDirectory });
    assert.equal(summary.chunkCount, 2);
    assert.equal(summary.stateStorage, 'local');
    assert.equal(summary.captureDirectory, undefined);
    assert.equal(summary.repositories[0].repository, repository);
    assert.equal(summary.repositories[0].available, true);

    const result = await readRetrievalCaptureRecord({ repository, index: 1 }, { captureDirectory });
    assert.equal(result.index, 1);
    assert.deepEqual(result.record, records[1]);
  }));

test('maps local retrieval results onto exact and parent bucket paths', async () =>
  withCapture(async ({ captureDirectory, repository }) => {
    const summary = await readRetrievalCaptureSummary({ captureDirectory });
    assert.deepEqual(retrievalStateForBucketPath(summary, repository), {
      match: 'exact',
      status: 'completed',
      repositoryCount: 1,
      searchedChunks: 2,
      discoveredChunks: 0,
      failedChunks: 0,
      validationStatus: 'not_run',
    });
    assert.deepEqual(retrievalStateForBucketPath(summary, 'repositories/owner/project'), {
      match: 'descendant',
      status: 'completed',
      repositoryCount: 1,
      searchedChunks: 2,
      discoveredChunks: 0,
      failedChunks: 0,
      validationStatus: 'not_run',
    });
    assert.equal(retrievalStateForBucketPath(summary, 'repositories/unprocessed'), null);
  }));

test('rejects an out-of-range saved record index', async () =>
  withCapture(async ({ captureDirectory, repository }) => {
    await assert.rejects(
      () => readRetrievalCaptureRecord({ repository, index: 2 }, { captureDirectory }),
      RetrievalCaptureError,
    );
  }));
