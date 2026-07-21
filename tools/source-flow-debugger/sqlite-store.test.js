import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import {
  decodeFloat32Vector,
  encodeFloat32Vector,
  loadEmbeddingCandidates,
  loadTableDocuments,
  readEmbeddingIndexStatus,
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
    const result = loadEmbeddingCandidates(database, ['docs_chunks'], 'test-model', vector, 10);
    assert.equal(result.candidates[0].id, 'direct');
    assert.equal(result.candidates[0].embeddingScore, 1);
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
  database
    .prepare(
      `INSERT INTO docs_chunks_fts (chunk_id, heading, content, symbol, api_symbols)
       VALUES (?, ?, ?, ?, ?)`,
    )
    .run(record.chunk_id, record.heading, record.content, '', JSON.stringify(record.api_symbols));
  return database;
}
