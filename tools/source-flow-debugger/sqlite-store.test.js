import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import {
  clearEmbeddingCandidateCache,
  decodeFloat32Vector,
  encodeFloat32Vector,
  loadEmbeddingCandidates,
  loadTableDocuments,
  readEmbeddingIndexStatus,
  readStoredEmbeddingDimensions,
} from './sqlite-store.js';

test('loads lexical candidates from SQLite FTS5', () => {
  const database = createTestDatabase();
  try {
    const result = loadTableDocuments(
      database,
      'docs_chunks',
      'Input.is_action_pressed move_left',
      20,
    );

    assert.equal(result.error, undefined);
    assert.equal(result.documents.length, 1);
    assert.equal(result.documents[0].id, 'direct');
    assert.equal(result.documents[0].provenance.verificationStatus, 'verified');
  } finally {
    database.close();
  }
});

test('keeps an exact path anchor outside the broad prefilter result', () => {
  const database = createTestDatabase();
  try {
    const broadRecord = {
      chunk_id: 'broad',
      heading: 'Application configuration',
      content: 'application config name tags icon features',
      code_blocks: [],
      language_tags: [],
      godot_version_tags: [],
      api_symbols: [],
      metadata: {},
    };
    const directRecord = {
      ...broadRecord,
      chunk_id: 'project-settings',
      heading: 'Manually editing project.godot',
      content: 'The project.godot file stores project settings.',
    };
    insertDocsChunk(database, broadRecord);
    insertDocsChunk(database, directRecord);

    const result = loadTableDocuments(
      database,
      'docs_chunks',
      'hexagonal_map/project.godot\napplication config name tags icon features',
      1,
    );

    assert.ok(result.documents.some((document) => document.id === 'project-settings'));
  } finally {
    database.close();
  }
});

test('ranks matches from every lexical anchor query', () => {
  const database = createTestDatabase();
  try {
    const directRecord = {
      chunk_id: 'hexagonal-map',
      heading: 'Hexagonal map',
      content: 'Hexagonal map project example.',
      code_blocks: [],
      language_tags: [],
      godot_version_tags: [],
      api_symbols: [],
      metadata: {},
    };
    insertDocsChunk(database, directRecord);

    const result = loadTableDocuments(
      database,
      'docs_chunks',
      'demo/project.godot hexagonal_map',
      20,
    );
    const directDocument = result.documents.find((document) => document.id === 'hexagonal-map');

    assert.ok(directDocument);
    assert.ok(Number.isFinite(directDocument.lexicalAnchorRank));
    assert.ok(directDocument.lexicalAnchorRank > 20);
  } finally {
    database.close();
  }
});

test('excludes records whose source provenance is not verified', () => {
  const database = createTestDatabase();
  try {
    database
      .prepare(
        `UPDATE record_provenance
         SET verification_status = 'sha256_mismatch'
         WHERE table_name = 'docs_chunks' AND record_id = 'direct'`,
      )
      .run();

    const result = loadTableDocuments(
      database,
      'docs_chunks',
      'Input.is_action_pressed move_left',
      20,
    );

    assert.equal(result.error, undefined);
    assert.deepEqual(result.documents, []);
  } finally {
    database.close();
  }
});

test('stores Float32 vectors and ranks SQLite embedding rows by cosine similarity', () => {
  const database = createTestDatabase();
  try {
    const vector = [1, 0];
    database
      .prepare(
        `INSERT INTO record_embeddings
         (table_name, record_id, embedding_model, dimensions, content_sha256, vector)
         VALUES (?, ?, ?, ?, ?, ?)`,
      )
      .run('docs_chunks', 'direct', 'test-model', 2, 'content-hash', encodeFloat32Vector(vector));

    assert.deepEqual(decodeFloat32Vector(encodeFloat32Vector(vector)), vector);
    assert.deepEqual(readEmbeddingIndexStatus(database, ['docs_chunks'], 'test-model'), {
      count: 1,
      minDimensions: 2,
      maxDimensions: 2,
    });
    const incompatibleRecord = {
      chunk_id: 'incompatible',
      heading: 'Incompatible vector',
      content: 'This row uses a different vector dimension.',
      code_blocks: [],
      language_tags: [],
      godot_version_tags: [],
      api_symbols: [],
      metadata: {},
    };
    database
      .prepare('INSERT INTO docs_chunks (chunk_id, raw_json) VALUES (?, ?)')
      .run(incompatibleRecord.chunk_id, JSON.stringify(incompatibleRecord));
    insertVerifiedProvenance(database, incompatibleRecord.chunk_id);
    database
      .prepare(
        `INSERT INTO record_embeddings
         (table_name, record_id, embedding_model, dimensions, content_sha256, vector)
         VALUES (?, ?, ?, ?, ?, ?)`,
      )
      .run(
        'docs_chunks',
        incompatibleRecord.chunk_id,
        'test-model',
        3,
        'other-content-hash',
        encodeFloat32Vector([1, 0, 0]),
      );
    const orthogonalRecord = {
      ...incompatibleRecord,
      chunk_id: 'orthogonal',
      heading: 'Orthogonal vector',
    };
    database
      .prepare('INSERT INTO docs_chunks (chunk_id, raw_json) VALUES (?, ?)')
      .run(orthogonalRecord.chunk_id, JSON.stringify(orthogonalRecord));
    insertVerifiedProvenance(database, orthogonalRecord.chunk_id);
    database
      .prepare(
        `INSERT INTO record_embeddings
         (table_name, record_id, embedding_model, dimensions, content_sha256, vector)
         VALUES (?, ?, ?, ?, ?, ?)`,
      )
      .run(
        'docs_chunks',
        orthogonalRecord.chunk_id,
        'test-model',
        2,
        'orthogonal-content-hash',
        encodeFloat32Vector([0, 1]),
      );

    const result = loadEmbeddingCandidates(database, ['docs_chunks'], 'test-model', vector, 1);
    assert.equal(result.candidates.length, 1);
    assert.equal(result.candidates[0].id, 'direct');
    assert.equal(result.candidates[0].embeddingScore, 1);
    assert.deepEqual(result.diagnostics, [
      {
        table: 'docs_chunks',
        status: 'completed',
        count: 2,
        incompatibleCount: 1,
      },
    ]);
  } finally {
    database.close();
  }
});

test('reuses normalized embedding rows until the SQLite snapshot version changes', () => {
  const database = createTestDatabase();
  try {
    const secondRecord = {
      chunk_id: 'second',
      heading: 'Second vector',
      content: 'A second candidate.',
      code_blocks: [],
      language_tags: [],
      godot_version_tags: [],
      api_symbols: [],
      metadata: {},
    };
    insertDocsChunk(database, secondRecord);
    const insertEmbedding = database.prepare(
      `INSERT INTO record_embeddings
       (table_name, record_id, embedding_model, dimensions, content_sha256, vector)
       VALUES (?, ?, ?, ?, ?, ?)`,
    );
    insertEmbedding.run(
      'docs_chunks',
      'direct',
      'test-model',
      2,
      'direct-hash',
      encodeFloat32Vector([1, 0]),
    );
    insertEmbedding.run(
      'docs_chunks',
      'second',
      'test-model',
      2,
      'second-hash',
      encodeFloat32Vector([0, 1]),
    );

    const options = { cacheKey: 'test-database', cacheVersion: 'v1' };
    const first = loadEmbeddingCandidates(
      database,
      ['docs_chunks'],
      'test-model',
      [1, 0],
      1,
      options,
    );
    assert.equal(first.candidates[0].id, 'direct');

    database
      .prepare('UPDATE record_embeddings SET vector = ? WHERE record_id = ?')
      .run(encodeFloat32Vector([0, 1]), 'direct');
    database
      .prepare('UPDATE record_embeddings SET vector = ? WHERE record_id = ?')
      .run(encodeFloat32Vector([1, 0]), 'second');

    const cached = loadEmbeddingCandidates(
      database,
      ['docs_chunks'],
      'test-model',
      [1, 0],
      1,
      options,
    );
    assert.equal(cached.candidates[0].id, 'direct');

    const refreshed = loadEmbeddingCandidates(database, ['docs_chunks'], 'test-model', [1, 0], 1, {
      ...options,
      cacheVersion: 'v2',
    });
    assert.equal(refreshed.candidates[0].id, 'second');
  } finally {
    clearEmbeddingCandidateCache('test-database');
    database.close();
  }
});

test('reads the dominant stored dimension for an embedding model', () => {
  const database = createTestDatabase();
  try {
    for (const [recordId, dimensions] of [
      ['direct', 2048],
      ['second', 2048],
      ['legacy', 1024],
    ]) {
      database
        .prepare(
          `INSERT INTO record_embeddings
           (table_name, record_id, embedding_model, dimensions, content_sha256, vector)
           VALUES (?, ?, ?, ?, ?, ?)`,
        )
        .run(
          'docs_chunks',
          recordId,
          'test-model',
          dimensions,
          `${recordId}-hash`,
          encodeFloat32Vector(Array(dimensions).fill(0)),
        );
    }

    assert.equal(readStoredEmbeddingDimensions(database, 'docs_chunks', 'test-model'), 2048);
    assert.equal(readStoredEmbeddingDimensions(database, 'api_mapping', 'test-model'), null);
  } finally {
    database.close();
  }
});

function createTestDatabase() {
  const database = new DatabaseSync(':memory:');
  database.exec(`
    CREATE TABLE docs_chunks (chunk_id TEXT PRIMARY KEY, raw_json TEXT NOT NULL);
    CREATE TABLE api_mapping (mapping_id TEXT PRIMARY KEY, raw_json TEXT NOT NULL);
    CREATE TABLE label_prototypes (prototype_id TEXT PRIMARY KEY, raw_json TEXT NOT NULL);
    CREATE TABLE record_provenance (
      table_name TEXT NOT NULL,
      record_id TEXT NOT NULL,
      source_file TEXT,
      source_url TEXT,
      source_host TEXT,
      declared_sha256 TEXT,
      archive_sha256 TEXT,
      verification_status TEXT NOT NULL,
      PRIMARY KEY (table_name, record_id)
    );
    CREATE TABLE record_embeddings (
      table_name TEXT NOT NULL,
      record_id TEXT NOT NULL,
      embedding_model TEXT NOT NULL,
      dimensions INTEGER NOT NULL,
      content_sha256 TEXT NOT NULL,
      vector BLOB NOT NULL,
      indexed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (table_name, record_id, embedding_model)
    );
    CREATE VIRTUAL TABLE docs_chunks_fts USING fts5(
      chunk_id UNINDEXED, heading, content, symbol, api_symbols, tokenize = 'unicode61'
    );
  `);
  const record = {
    chunk_id: 'direct',
    heading: 'Input action',
    content: 'Input.is_action_pressed checks move_left.',
    code_blocks: [],
    language_tags: [],
    godot_version_tags: [],
    api_symbols: ['Input.is_action_pressed'],
    metadata: {},
  };
  database
    .prepare('INSERT INTO docs_chunks (chunk_id, raw_json) VALUES (?, ?)')
    .run(record.chunk_id, JSON.stringify(record));
  insertVerifiedProvenance(database, record.chunk_id);
  database
    .prepare(
      `INSERT INTO docs_chunks_fts (chunk_id, heading, content, symbol, api_symbols)
       VALUES (?, ?, ?, ?, ?)`,
    )
    .run(record.chunk_id, record.heading, record.content, '', JSON.stringify(record.api_symbols));
  return database;
}

function insertVerifiedProvenance(database, recordId) {
  database
    .prepare(
      `INSERT INTO record_provenance (
         table_name, record_id, source_file, source_url, source_host,
         declared_sha256, archive_sha256, verification_status
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      'docs_chunks',
      recordId,
      `pages/${recordId}.md`,
      `https://docs.example.test/${recordId}`,
      'docs.example.test',
      'source-hash',
      'source-hash',
      'verified',
    );
}

function insertDocsChunk(database, record) {
  database
    .prepare('INSERT INTO docs_chunks (chunk_id, raw_json) VALUES (?, ?)')
    .run(record.chunk_id, JSON.stringify(record));
  insertVerifiedProvenance(database, record.chunk_id);
  database
    .prepare(
      `INSERT INTO docs_chunks_fts (chunk_id, heading, content, symbol, api_symbols)
       VALUES (?, ?, ?, ?, ?)`,
    )
    .run(
      record.chunk_id,
      record.heading,
      record.content,
      record.symbol ?? '',
      JSON.stringify(record.api_symbols),
    );
}
