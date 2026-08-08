import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildEvaluationChunkId,
  buildJudgmentPool,
  evaluateRetrievalRun,
  normalizeQrels,
} from './retrieval-evaluation.js';

const chunkId = buildEvaluationChunkId({
  sourceFile: 'player.gd',
  chunkKind: 'function',
  chunkText: 'func move():\n  pass',
});

const report = {
  chunkId,
  sourceFile: 'player.gd',
  lineRange: 'L001-L002',
  chunkKind: 'function',
  chunkText: 'func move():\n  pass',
  stages: {
    bm25: {
      status: 'completed',
      candidates: [candidate('noise'), candidate('direct'), candidate('background')],
    },
    embedding: {
      status: 'completed',
      candidates: [candidate('background'), candidate('direct')],
    },
    union: {
      status: 'completed',
      candidates: [candidate('direct'), candidate('background'), candidate('noise')],
    },
    reranker: {
      status: 'completed',
      candidates: [candidate('direct'), candidate('noise'), candidate('background')],
    },
  },
};

test('builds stable chunk IDs without line ranges', () => {
  assert.equal(
    chunkId,
    buildEvaluationChunkId({
      sourceFile: 'player.gd',
      lineRange: 'L100-L101',
      chunkKind: 'function',
      chunkText: 'func move():\n  pass',
    }),
  );
  assert.notEqual(
    chunkId,
    buildEvaluationChunkId({
      sourceFile: 'player.gd',
      chunkKind: 'function',
      chunkText: 'func stop():\n  pass',
    }),
  );
});

test('computes ranking metrics independently for every stage', () => {
  const evaluation = evaluateRetrievalRun(
    [report],
    qrelsFor([
      { documentKey: 'docs_chunks:direct', relevance: 3 },
      { documentKey: 'docs_chunks:background', relevance: 1 },
      { documentKey: 'docs_chunks:noise', relevance: 0 },
    ]),
  );

  assert.equal(evaluation.status, 'completed');
  assert.equal(evaluation.stages.bm25.metrics[5].recall, 1);
  assert.equal(evaluation.stages.bm25.metrics[5].mrr, 0.5);
  assert.equal(evaluation.stages.reranker.metrics[5].mrr, 1);
  assert.ok(evaluation.stages.reranker.metrics[5].ndcg > evaluation.stages.bm25.metrics[5].ndcg);
});

test('tracks false positives for complete no-evidence chunks', () => {
  const evaluation = evaluateRetrievalRun(
    [report],
    qrelsFor([
      { documentKey: 'docs_chunks:direct', relevance: 0 },
      { documentKey: 'docs_chunks:background', relevance: 0 },
      { documentKey: 'docs_chunks:noise', relevance: 0 },
    ]),
  );

  assert.equal(evaluation.stages.bm25.noEvidenceQueries, 1);
  assert.equal(evaluation.stages.bm25.noEvidenceFalsePositiveRate, 1);
});

test('excludes new unjudged candidates from aggregate metrics', () => {
  const evaluation = evaluateRetrievalRun(
    [report],
    qrelsFor([{ documentKey: 'docs_chunks:direct', relevance: 3 }]),
  );

  assert.equal(evaluation.stages.bm25.fullyJudgedQueries, 0);
  assert.equal(evaluation.stages.bm25.queriesExcludedForUnjudgedCandidates, 1);
  assert.equal(evaluation.stages.bm25.metrics[5].recall, null);
});

test('excludes partial judgments from aggregate metrics', () => {
  const qrels = qrelsFor([{ documentKey: 'docs_chunks:direct', relevance: 3 }]);
  qrels.queries[0].judgmentStatus = 'partial';
  const evaluation = evaluateRetrievalRun([report], qrels);

  assert.equal(evaluation.status, 'not_evaluable');
  assert.equal(evaluation.partialQueriesExcluded, 1);
  assert.equal(evaluation.evaluatedQueries, 0);
});

test('rejects malformed or duplicate qrels', () => {
  assert.throws(() => normalizeQrels({ schemaVersion: 2, queries: [] }), /schemaVersion/);
  assert.throws(
    () =>
      normalizeQrels({
        schemaVersion: 1,
        queries: [
          {
            chunkId,
            judgmentStatus: 'complete',
            judgments: [
              { documentKey: 'docs_chunks:direct', relevance: 3 },
              { documentKey: 'docs_chunks:direct', relevance: 2 },
            ],
          },
        ],
      }),
    /duplicate qrels documentKey/,
  );
});

test('builds a compact judgment pool with existing labels', () => {
  const pool = buildJudgmentPool(
    [report],
    qrelsFor([{ documentKey: 'docs_chunks:direct', relevance: 3 }]),
  );

  assert.equal(pool.queries[0].judgments.length, 3);
  assert.equal(
    pool.queries[0].judgments.find(
      (candidateItem) => candidateItem.documentKey === 'docs_chunks:direct',
    ).relevance,
    3,
  );
});

test('allows null relevance only while a query remains partial', () => {
  const pool = buildJudgmentPool([report]);

  assert.doesNotThrow(() => normalizeQrels(pool));
  pool.queries[0].judgmentStatus = 'complete';
  assert.throws(() => normalizeQrels(pool), /complete queries cannot contain null/);
});

function qrelsFor(judgments) {
  return {
    schemaVersion: 1,
    dataset: { id: 'fixture' },
    queries: [
      {
        chunkId,
        judgmentStatus: 'complete',
        sourceFile: 'player.gd',
        lineRange: 'L001-L002',
        chunkKind: 'function',
        judgments,
      },
    ],
  };
}

function candidate(id) {
  return {
    key: `docs_chunks:${id}`,
    table: 'docs_chunks',
    id,
    document: { title: id, excerpt: `${id} excerpt` },
  };
}
