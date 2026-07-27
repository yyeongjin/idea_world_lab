import { DatabaseSync } from 'node:sqlite';
import {
  buildLexicalAnchorQueries,
  buildLexicalWebsearchQuery,
  buildSearchDocument,
  cosineSimilarity,
  TABLE_CONFIG,
  tokenizeCodeText,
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
    const statement = database.prepare(
      `SELECT ${tableConfig.idColumn} AS record_id
       FROM ${tableConfig.ftsTable}
       JOIN record_provenance AS provenance
         ON provenance.table_name = ?
        AND provenance.record_id = ${tableConfig.ftsTable}.${tableConfig.idColumn}
        AND provenance.verification_status = 'verified'
       WHERE ${tableConfig.ftsTable} MATCH ?
       ORDER BY bm25(${tableConfig.ftsTable}), ${tableConfig.idColumn}
       LIMIT ?`,
    );
    const matchesById = new Map();
    const collectMatches = (query, limit, anchorOffset = null) => {
      for (const [index, row] of statement.all(table, query, limit).entries()) {
        const recordId = String(row.record_id);
        const lexicalAnchorRank = anchorOffset === null ? null : anchorOffset + index + 1;
        const existing = matchesById.get(recordId);
        if (!existing) {
          matchesById.set(recordId, {
            ...row,
            lexicalAnchorMatches:
              lexicalAnchorRank === null ? [] : [{ query, rank: lexicalAnchorRank }],
          });
        } else if (lexicalAnchorRank !== null) {
          existing.lexicalAnchorMatches.push({
            query,
            rank: lexicalAnchorRank,
          });
        }
      }
    };
    collectMatches(lexicalQuery, prefilterLimit);
    const anchorLimit = Math.min(24, prefilterLimit);
    for (const [index, anchorQuery] of buildLexicalAnchorQueries(chunkText).entries()) {
      collectMatches(anchorQuery, anchorLimit, index * anchorLimit);
    }
    const matches = [...matchesById.values()];
    if (matches.length === 0) {
      return { table, documents: [] };
    }

    const placeholders = matches.map(() => '?').join(', ');
    const records = database
      .prepare(
        `SELECT records.${tableConfig.idColumn} AS record_id, records.raw_json,
                provenance.source_file, provenance.source_url, provenance.source_host,
                provenance.declared_sha256, provenance.archive_sha256,
                provenance.verification_status
         FROM ${tableConfig.tableName} AS records
         JOIN record_provenance AS provenance
           ON provenance.table_name = ?
          AND provenance.record_id = records.${tableConfig.idColumn}
          AND provenance.verification_status = 'verified'
         WHERE records.${tableConfig.idColumn} IN (${placeholders})`,
      )
      .all(table, ...matches.map((row) => row.record_id));
    const matchOrder = new Map(matches.map((row, index) => [String(row.record_id), index]));
    const documents = records
      .map((row) => {
        const record = JSON.parse(row.raw_json);
        const match = matchesById.get(String(row.record_id));
        const lexicalAnchor = match?.lexicalAnchorMatches
          .filter(({ query }) => recordTitleMatchesAnchor(record, query))
          .sort((left, right) => left.rank - right.rank)[0];
        return {
          ...buildSearchDocument(table, record),
          lexicalAnchorRank: lexicalAnchor?.rank ?? null,
          provenance: provenanceFromRow(row),
        };
      })
      .sort((left, right) => matchOrder.get(left.id) - matchOrder.get(right.id));
    return { table, documents: documents };
  } catch (error) {
    return { table, documents: [], error: error.message };
  }
}

function recordTitleMatchesAnchor(record, query) {
  const anchorTokens = tokenizeCodeText(query);
  if (anchorTokens.length < 2) {
    return false;
  }
  const titleTokens = new Set(
    tokenizeCodeText([record.heading, record.symbol, record.label].filter(Boolean).join(' ')),
  );
  return anchorTokens.every((token) => titleTokens.has(token));
}

export function loadEmbeddingCandidates(database, tables, model, queryVector, limit) {
  const candidates = [];
  const diagnostics = [];

  for (const table of tables) {
    const tableConfig = TABLE_CONFIG[table];
    if (!tableConfig) {
      throw new Error(`unsupported table: ${table}`);
    }
    const counts = database
      .prepare(
        `SELECT COUNT(*) AS total_count,
                SUM(CASE WHEN dimensions = ? THEN 1 ELSE 0 END) AS compatible_count
         FROM record_embeddings AS embeddings
         JOIN record_provenance AS provenance
           ON provenance.table_name = embeddings.table_name
          AND provenance.record_id = embeddings.record_id
          AND provenance.verification_status = 'verified'
         WHERE embeddings.table_name = ? AND embeddings.embedding_model = ?`,
      )
      .get(queryVector.length, table, model);
    const rows = database
      .prepare(
        `SELECT embeddings.record_id, embeddings.vector, records.raw_json,
                provenance.source_file, provenance.source_url, provenance.source_host,
                provenance.declared_sha256, provenance.archive_sha256,
                provenance.verification_status
         FROM record_embeddings AS embeddings
         JOIN ${tableConfig.tableName} AS records
           ON records.${tableConfig.idColumn} = embeddings.record_id
         JOIN record_provenance AS provenance
           ON provenance.table_name = embeddings.table_name
          AND provenance.record_id = embeddings.record_id
          AND provenance.verification_status = 'verified'
         WHERE embeddings.table_name = ? AND embeddings.embedding_model = ?
           AND embeddings.dimensions = ?
         ORDER BY embeddings.record_id`,
      )
      .iterate(table, model, queryVector.length);
    let compatibleCount = 0;
    for (const row of rows) {
      compatibleCount += 1;
      const document = buildSearchDocument(table, JSON.parse(row.raw_json));
      insertRankedCandidate(
        candidates,
        {
          ...document,
          provenance: provenanceFromRow(row),
          embeddingScore: cosineSimilarity(queryVector, decodeFloat32Vector(row.vector)),
        },
        limit,
      );
    }
    const totalCount = Number(counts.total_count);
    diagnostics.push({
      table,
      status: compatibleCount === 0 ? 'skipped' : 'completed',
      count: compatibleCount,
      incompatibleCount: totalCount - compatibleCount,
    });
  }

  return {
    diagnostics,
    candidates: candidates
      .slice(0, limit)
      .map((candidate, index) => ({ ...candidate, embeddingRank: index + 1 })),
  };
}

function insertRankedCandidate(candidates, candidate, limit) {
  const insertionIndex = candidates.findIndex(
    (existing) => compareEmbeddingCandidates(candidate, existing) < 0,
  );
  if (insertionIndex === -1) {
    candidates.push(candidate);
  } else {
    candidates.splice(insertionIndex, 0, candidate);
  }
  if (candidates.length > limit) {
    candidates.pop();
  }
}

function compareEmbeddingCandidates(left, right) {
  return right.embeddingScore - left.embeddingScore || left.key.localeCompare(right.key);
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

export function readStoredEmbeddingDimensions(database, table, model) {
  const row = database
    .prepare(
      `SELECT dimensions, COUNT(*) AS row_count
       FROM record_embeddings
       WHERE table_name = ? AND embedding_model = ?
       GROUP BY dimensions
       ORDER BY row_count DESC, dimensions DESC
       LIMIT 1`,
    )
    .get(table, model);
  return row ? Number(row.dimensions) : null;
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

function provenanceFromRow(row) {
  return {
    sourceFile: row.source_file,
    sourceUrl: row.source_url,
    sourceHost: row.source_host,
    declaredSha256: row.declared_sha256,
    archiveSha256: row.archive_sha256,
    verificationStatus: row.verification_status,
  };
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
