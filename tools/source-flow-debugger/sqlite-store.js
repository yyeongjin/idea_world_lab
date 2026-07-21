import { DatabaseSync } from 'node:sqlite';
import {
  buildLexicalWebsearchQuery,
  buildSearchDocument,
  cosineSimilarity,
  TABLE_CONFIG,
} from './retrieval.js';

export async function withSqliteDatabase(databasePath, callback, { readOnly = true } = {}) {
  const database = new DatabaseSync(databasePath, { readOnly });
  try {
    assertSupportedSchema(database);
    return await callback(database);
  } finally {
    database.close();
  }
}

export function loadTableDocuments(database, table, chunkText, prefilterLimit) {
  const tableConfig = TABLE_CONFIG[table];
  if (!tableConfig) {
    throw new Error(`unsupported table: ${table}`);
  }
  const lexicalQuery = buildLexicalWebsearchQuery(chunkText);
  if (!lexicalQuery) {
    return { table, documents: [] };
  }

  try {
    const matches = database
      .prepare(
        `SELECT ${tableConfig.idColumn} AS record_id
         FROM ${tableConfig.ftsTable}
         WHERE ${tableConfig.ftsTable} MATCH ?
         ORDER BY bm25(${tableConfig.ftsTable}), ${tableConfig.idColumn}
         LIMIT ?`,
      )
      .all(lexicalQuery, prefilterLimit);
    if (matches.length === 0) {
      return { table, documents: [] };
    }

    const placeholders = matches.map(() => '?').join(', ');
    const records = database
      .prepare(
        `SELECT ${tableConfig.idColumn} AS record_id, raw_json
         FROM ${tableConfig.tableName}
         WHERE ${tableConfig.idColumn} IN (${placeholders})`,
      )
      .all(...matches.map((row) => row.record_id));
    const matchOrder = new Map(matches.map((row, index) => [String(row.record_id), index]));
    const documents = records
      .map((row) => buildSearchDocument(table, JSON.parse(row.raw_json)))
      .sort((left, right) => matchOrder.get(left.id) - matchOrder.get(right.id));
    return { table, documents: documents };
  } catch (error) {
    return { table, documents: [], error: error.message };
  }
}

export function loadEmbeddingCandidates(database, tables, model, queryVector, limit) {
  const candidates = [];
  const diagnostics = [];

  for (const table of tables) {
    const tableConfig = TABLE_CONFIG[table];
    const rows = database
      .prepare(
        `SELECT embeddings.record_id, embeddings.dimensions, embeddings.vector,
                records.raw_json
         FROM record_embeddings AS embeddings
         JOIN ${tableConfig.tableName} AS records
           ON records.${tableConfig.idColumn} = embeddings.record_id
         WHERE embeddings.table_name = ? AND embeddings.embedding_model = ?`,
      )
      .all(table, model);
    let incompatibleCount = 0;
    for (const row of rows) {
      if (Number(row.dimensions) !== queryVector.length) {
        incompatibleCount += 1;
        continue;
      }
      const document = buildSearchDocument(table, JSON.parse(row.raw_json));
      candidates.push({
        ...document,
        embeddingScore: cosineSimilarity(queryVector, decodeFloat32Vector(row.vector)),
      });
    }
    diagnostics.push({
      table,
      status: rows.length === 0 ? 'skipped' : 'completed',
      count: rows.length - incompatibleCount,
      incompatibleCount,
    });
  }

  return {
    diagnostics,
    candidates: candidates
      .sort(
        (left, right) =>
          right.embeddingScore - left.embeddingScore || left.key.localeCompare(right.key),
      )
      .slice(0, limit)
      .map((candidate, index) => ({ ...candidate, embeddingRank: index + 1 })),
  };
}

export function readEmbeddingIndexStatus(database, tables, model) {
  const placeholders = tables.map(() => '?').join(', ');
  const row = database
    .prepare(
      `SELECT COUNT(*) AS count, MIN(dimensions) AS min_dimensions,
              MAX(dimensions) AS max_dimensions
       FROM record_embeddings
       WHERE embedding_model = ? AND table_name IN (${placeholders})`,
    )
    .get(model, ...tables);
  return {
    count: Number(row.count),
    minDimensions: row.min_dimensions === null ? null : Number(row.min_dimensions),
    maxDimensions: row.max_dimensions === null ? null : Number(row.max_dimensions),
  };
}

export function readDatasetSummary(database) {
  const metadata = Object.fromEntries(
    database
      .prepare('SELECT key, value FROM dataset_meta ORDER BY key')
      .all()
      .map((row) => [row.key, row.value]),
  );
  const storedRows = Object.fromEntries(
    Object.entries(TABLE_CONFIG).map(([table, config]) => [
      table,
      Number(database.prepare(`SELECT COUNT(*) AS count FROM ${config.tableName}`).get().count),
    ]),
  );
  const embeddingRows = Number(
    database.prepare('SELECT COUNT(*) AS count FROM record_embeddings').get().count,
  );
  return {
    schemaVersion: Number(
      metadata.schema_version ?? database.prepare('PRAGMA user_version').get().user_version,
    ),
    datasetRevision: metadata.dataset_revision ?? '',
    storedRows,
    embeddingRows,
  };
}

export function encodeFloat32Vector(vector) {
  const buffer = Buffer.alloc(vector.length * 4);
  vector.forEach((value, index) => buffer.writeFloatLE(Number(value), index * 4));
  return buffer;
}

export function decodeFloat32Vector(value) {
  const buffer = Buffer.from(value);
  if (buffer.length === 0 || buffer.length % 4 !== 0) {
    throw new Error('stored embedding vector has an invalid byte length');
  }
  const vector = [];
  for (let offset = 0; offset < buffer.length; offset += 4) {
    vector.push(buffer.readFloatLE(offset));
  }
  return vector;
}

function assertSupportedSchema(database) {
  const version = Number(database.prepare('PRAGMA user_version').get().user_version);
  if (version < 2) {
    throw new Error('SQLite snapshot schema is outdated; rebuild godot-rag.sqlite3');
  }
  const embeddingTable = database
    .prepare(
      "SELECT 1 AS present FROM sqlite_master WHERE type = 'table' AND name = 'record_embeddings'",
    )
    .get();
  if (!embeddingTable) {
    throw new Error('SQLite snapshot is missing record_embeddings');
  }
}
