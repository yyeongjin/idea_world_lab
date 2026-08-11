import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { gzipSync } from 'node:zlib';
import {
  readRetrievalCaptureRecord,
  readRetrievalCapturePage,
  readRetrievalCapturePathPage,
  readRetrievalCaptureSummary,
  retrievalStateForBucketPath,
  RetrievalCaptureError,
  saveRetrievalCaptureRecord,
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

async function withMixedCapture(callback) {
  const captureDirectory = mkdtempSync(path.join(tmpdir(), 'source-flow-mixed-capture-'));
  const repository = 'repositories/owner/project/revision';
  const outputFile = 'owner__project.retrieval.jsonl.gz';
  const inventoryFile = 'owner__project.chunks.jsonl';
  const inventory = [
    {
      chunkId: 'a'.repeat(64),
      sourceFile: `${repository}/godot/addons/first.gd`,
      lineRange: 'L1',
      chunkKind: 'function',
      chunkSource: 'ast',
      chunkText: 'first chunk',
      retrieverInput: { chunkText: 'first chunk' },
    },
    {
      chunkId: 'b'.repeat(64),
      sourceFile: `${repository}/godot/addons/second.gd`,
      lineRange: 'L2',
      chunkKind: 'function',
      chunkSource: 'ast',
      chunkText: 'second chunk',
      retrieverInput: { chunkText: 'second chunk' },
    },
    {
      chunkId: 'c'.repeat(64),
      sourceFile: `${repository}/assets/third.gd`,
      lineRange: 'L3',
      chunkKind: 'function',
      chunkSource: 'ast',
      chunkText: 'third chunk',
      retrieverInput: { chunkText: 'third chunk' },
    },
  ];
  const saved = {
    ...inventory[0],
    retrieval: { retrievalJsonl: '{"saved":true}' },
  };
  writeFileSync(
    path.join(captureDirectory, 'manifest.json'),
    `${JSON.stringify({
      schemaVersion: 1,
      status: 'incomplete',
      repositories: {
        [repository]: {
          repository,
          outputFile,
          inventoryFile,
          status: 'incomplete',
          discoveredChunks: inventory.length,
          searchedChunks: 1,
          failedChunks: 0,
        },
      },
    })}\n`,
  );
  writeFileSync(
    path.join(captureDirectory, inventoryFile),
    `${inventory.map((record) => JSON.stringify(record)).join('\n')}\n`,
  );
  writeFileSync(path.join(captureDirectory, outputFile), gzipSync(`${JSON.stringify(saved)}\n`));
  try {
    return await callback({ captureDirectory, repository, inventory });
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
      repository,
      sourcePrefix: null,
      status: 'completed',
      repositoryCount: 1,
      searchedChunks: 2,
      discoveredChunks: 0,
      failedChunks: 0,
      validationStatus: 'not_run',
    });
    assert.deepEqual(retrievalStateForBucketPath(summary, 'repositories/owner/project'), {
      match: 'descendant',
      repository: null,
      sourcePrefix: null,
      status: 'completed',
      repositoryCount: 1,
      searchedChunks: 2,
      discoveredChunks: 0,
      failedChunks: 0,
      validationStatus: 'not_run',
    });
    assert.deepEqual(retrievalStateForBucketPath(summary, `${repository}/godot/addons`), {
      match: 'subtree',
      repository,
      sourcePrefix: `${repository}/godot/addons`,
      status: 'completed',
      repositoryCount: 1,
      searchedChunks: 2,
      discoveredChunks: 0,
      failedChunks: 0,
      validationStatus: 'not_run',
    });
    assert.equal(retrievalStateForBucketPath(summary, 'repositories/unprocessed'), null);
  }));

test('pages through saved chunk search state without rerunning retrieval', async () =>
  withCapture(async ({ captureDirectory, repository, records }) => {
    const firstPage = await readRetrievalCapturePage(
      { repository, offset: 0, limit: 1 },
      { captureDirectory },
    );
    assert.equal(firstPage.nextOffset, 1);
    assert.equal(firstPage.complete, false);
    assert.deepEqual(firstPage.records, [{ ...records[0], state: 'searched' }]);

    const secondPage = await readRetrievalCapturePage(
      { repository, offset: firstPage.nextOffset, limit: 1 },
      { captureDirectory },
    );
    assert.equal(secondPage.complete, true);
    assert.deepEqual(secondPage.records, [{ ...records[1], state: 'searched' }]);
  }));

test('restores descendant repository cards while browsing a parent path', async () =>
  withCapture(async ({ captureDirectory, records }) => {
    const page = await readRetrievalCapturePathPage(
      { directoryPath: 'repositories', offset: 0, limit: 20 },
      { captureDirectory },
    );
    assert.equal(page.chunkCount, 2);
    assert.equal(page.searchedChunkCount, 2);
    assert.deepEqual(
      page.records.map((record) => record.chunkText),
      records.map((record) => record.chunkText),
    );
    assert.ok(page.records.every((record) => record.repository));
  }));

test('restores searched and untouched chunks in one ordered page', async () =>
  withMixedCapture(async ({ captureDirectory, repository }) => {
    const page = await readRetrievalCapturePage(
      { repository, offset: 0, limit: 3 },
      { captureDirectory },
    );
    assert.equal(page.chunkCount, 3);
    assert.equal(page.searchedChunkCount, 1);
    assert.equal(page.pendingChunkCount, 2);
    assert.deepEqual(
      page.records.map((record) => ({ chunkId: record.chunkId, state: record.state })),
      [
        { chunkId: 'a'.repeat(64), state: 'searched' },
        { chunkId: 'b'.repeat(64), state: 'not_started' },
        { chunkId: 'c'.repeat(64), state: 'not_started' },
      ],
    );
    assert.equal(page.records[0].retrieval.retrievalJsonl, '{"saved":true}');
    assert.equal(page.records[1].retrieval, null);
  }));

test('filters restored cards to a browsed repository subdirectory', async () =>
  withMixedCapture(async ({ captureDirectory, repository }) => {
    const sourcePrefix = `${repository}/godot/addons`;
    const page = await readRetrievalCapturePage(
      { repository, sourcePrefix, offset: 0, limit: 20 },
      { captureDirectory },
    );
    assert.equal(page.sourcePrefix, sourcePrefix);
    assert.equal(page.chunkCount, 2);
    assert.equal(page.searchedChunkCount, 1);
    assert.equal(page.pendingChunkCount, 1);
    assert.deepEqual(
      page.records.map((record) => record.sourceFile),
      [`${sourcePrefix}/first.gd`, `${sourcePrefix}/second.gd`],
    );
  }));

test('filters path restoration to the browsed repository subdirectory', async () =>
  withMixedCapture(async ({ captureDirectory, repository }) => {
    const directoryPath = `${repository}/godot/addons`;
    const page = await readRetrievalCapturePathPage(
      { directoryPath, offset: 0, limit: 20 },
      { captureDirectory },
    );
    assert.equal(page.chunkCount, 2);
    assert.equal(page.searchedChunkCount, 1);
    assert.ok(page.records.every((record) => record.sourceFile.startsWith(directoryPath)));
  }));

test('persists a newly searched chunk and its Qwen response as a local override', async () =>
  withMixedCapture(async ({ captureDirectory, repository, inventory }) => {
    const validation = {
      content: '판정과 근거',
      requestPreview: { model: 'test-model', messages: [] },
    };
    await saveRetrievalCaptureRecord(
      {
        repository,
        record: {
          ...inventory[1],
          retrieval: { retrievalJsonl: '{"new":true}' },
          validation,
        },
      },
      { captureDirectory },
    );
    const page = await readRetrievalCapturePage(
      { repository, offset: 0, limit: 3 },
      { captureDirectory },
    );
    assert.equal(page.searchedChunkCount, 2);
    assert.equal(page.pendingChunkCount, 1);
    assert.equal(page.records[1].state, 'searched');
    assert.equal(page.records[1].retrieval.retrievalJsonl, '{"new":true}');
    assert.deepEqual(page.records[1].validation, validation);
    const summary = await readRetrievalCaptureSummary({ captureDirectory });
    assert.equal(summary.repositories[0].chunkCount, 2);
  }));

test('rejects an out-of-range saved record index', async () =>
  withCapture(async ({ captureDirectory, repository }) => {
    await assert.rejects(
      () => readRetrievalCaptureRecord({ repository, index: 2 }, { captureDirectory }),
      RetrievalCaptureError,
    );
  }));
