#!/usr/bin/env node

/* eslint-disable no-console, no-await-in-loop */

import { createHash } from 'node:crypto';
import { readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { buildSearchDocument, TABLE_CONFIG } from '../tools/source-flow-debugger/retrieval.js';
import {
  encodeFloat32Vector,
  readStoredEmbeddingDimensions,
} from '../tools/source-flow-debugger/sqlite-store.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ENDPOINT = 'https://integrate.api.nvidia.com/v1/embeddings';
const DEFAULT_MODEL = 'nvidia/nemotron-3-embed-1b';
const DEFAULT_DATABASE_PATH = path.resolve(
  __dirname,
  '..',
  'outputs/godot-rag-sqlite/godot-rag.sqlite3',
);
const DEFAULT_MANIFEST_PATH = path.resolve(
  __dirname,
  '..',
  'outputs/godot-rag-sqlite/manifest.json',
);
const databasePath = path.resolve(
  String(process.env.HYBRID_RETRIEVAL_SQLITE_PATH ?? DEFAULT_DATABASE_PATH).trim(),
);
const manifestPath = path.resolve(
  String(process.env.HYBRID_RETRIEVAL_SQLITE_MANIFEST_PATH ?? DEFAULT_MANIFEST_PATH).trim(),
);
const apiKey = String(
  process.env.HYBRID_RETRIEVAL_API_KEY ?? process.env.NVIDIA_API_KEY ?? '',
).trim();
const endpoint = String(process.env.HYBRID_RETRIEVAL_EMBEDDING_ENDPOINT ?? DEFAULT_ENDPOINT).trim();
const model = String(process.env.HYBRID_RETRIEVAL_EMBEDDING_MODEL ?? DEFAULT_MODEL).trim();
const batchSize = normalizeBatchSize(process.env.HYBRID_RETRIEVAL_EMBEDDING_BATCH_SIZE);
const indexPageSize = normalizeIndexPageSize(process.env.HYBRID_RETRIEVAL_INDEX_PAGE_SIZE);
const requestAttempts = normalizeRequestAttempts(
  process.env.HYBRID_RETRIEVAL_EMBEDDING_REQUEST_ATTEMPTS,
);
const configuredDimensions = normalizeEmbeddingDimensions(
  process.env.HYBRID_RETRIEVAL_EMBEDDING_DIMENSIONS,
);
let indexDimensions = configuredDimensions;
const RETRYABLE_STATUSES = new Set([429, 502, 503, 504]);

if (!apiKey) {
  throw new Error('HYBRID_RETRIEVAL_API_KEY or NVIDIA_API_KEY is required');
}

const database = new DatabaseSync(databasePath);
try {
  assertSchema(database);
  for (const [table, config] of Object.entries(TABLE_CONFIG)) {
    await indexTable(database, table, config);
  }
} finally {
  database.close();
}
await refreshManifest();

async function indexTable(databaseHandle, table, config) {
  const sourceRowCount = Number(
    databaseHandle
      .prepare(
        `SELECT COUNT(*) AS count
         FROM ${config.tableName} AS records
         JOIN record_provenance AS provenance
           ON provenance.table_name = ?
          AND provenance.record_id = records.${config.idColumn}
          AND provenance.verification_status = 'verified'`,
      )
      .get(table).count,
  );
  const pageStatement = databaseHandle.prepare(
    `SELECT records.${config.idColumn} AS record_id, records.raw_json,
              embeddings.dimensions AS existing_dimensions,
              embeddings.content_sha256 AS existing_content_sha256
       FROM ${config.tableName} AS records
       JOIN record_provenance AS provenance
         ON provenance.table_name = ?
        AND provenance.record_id = records.${config.idColumn}
        AND provenance.verification_status = 'verified'
       LEFT JOIN record_embeddings AS embeddings
         ON embeddings.table_name = provenance.table_name
        AND embeddings.embedding_model = ?
        AND embeddings.record_id = records.${config.idColumn}
       WHERE records.${config.idColumn} > ?
       ORDER BY records.${config.idColumn}
       LIMIT ?`,
  );
  const upsert = databaseHandle.prepare(
    `INSERT INTO record_embeddings (
       table_name, record_id, embedding_model, dimensions,
       content_sha256, vector, indexed_at
     ) VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
     ON CONFLICT(table_name, record_id, embedding_model) DO UPDATE SET
       dimensions = excluded.dimensions,
       content_sha256 = excluded.content_sha256,
       vector = excluded.vector,
       indexed_at = CURRENT_TIMESTAMP`,
  );

  if (indexDimensions === null) {
    indexDimensions = readStoredEmbeddingDimensions(databaseHandle, table, model);
  }

  let lastRecordId = '';
  let checkedCount = 0;
  let indexedCount = 0;
  while (true) {
    const rows = pageStatement.all(table, model, lastRecordId, indexPageSize);
    if (rows.length === 0) {
      break;
    }
    const pending = rows
      .map((row) => ({
        ...row,
        contentSha256: sha256Text(row.raw_json),
        document: buildSearchDocument(table, JSON.parse(row.raw_json)),
      }))
      .filter(
        (row) =>
          row.existing_content_sha256 !== row.contentSha256 ||
          row.existing_dimensions === null ||
          (indexDimensions !== null && Number(row.existing_dimensions) !== indexDimensions),
      );

    for (let offset = 0; offset < pending.length; offset += batchSize) {
      const batch = pending.slice(offset, offset + batchSize);
      const vectors = await requestEmbeddings(batch.map((row) => row.document.text));
      if (vectors.length !== batch.length) {
        throw new Error(
          `${table}: provider returned ${vectors.length} vectors for ${batch.length} inputs`,
        );
      }
      if (indexDimensions === null) {
        indexDimensions = vectors[0]?.length ?? null;
      }
      for (const vector of vectors) {
        if (vector.length !== indexDimensions) {
          throw new Error(
            `${table}: provider returned ${vector.length} dimensions; expected ${indexDimensions}`,
          );
        }
      }

      databaseHandle.exec('BEGIN IMMEDIATE');
      try {
        batch.forEach((row, index) => {
          upsert.run(
            table,
            row.record_id,
            model,
            vectors[index].length,
            row.contentSha256,
            encodeFloat32Vector(vectors[index]),
          );
        });
        databaseHandle.exec('COMMIT');
      } catch (error) {
        databaseHandle.exec('ROLLBACK');
        throw error;
      }
      indexedCount += batch.length;
    }
    checkedCount += rows.length;
    lastRecordId = String(rows.at(-1).record_id);
    console.log(
      `${table}: ${checkedCount}/${sourceRowCount} source row(s) checked; ${indexedCount} updated`,
    );
  }

  databaseHandle
    .prepare(
      `DELETE FROM record_embeddings
       WHERE table_name = ? AND embedding_model = ?
         AND record_id NOT IN (
           SELECT records.${config.idColumn}
           FROM ${config.tableName} AS records
           JOIN record_provenance AS provenance
             ON provenance.table_name = ?
            AND provenance.record_id = records.${config.idColumn}
            AND provenance.verification_status = 'verified'
         )`,
    )
    .run(table, model, table);
  console.log(`${table}: ${indexedCount} row(s) updated; ${checkedCount} source row(s) checked.`);
}

async function requestEmbeddings(inputs) {
  let lastError;
  for (let attempt = 1; attempt <= requestAttempts; attempt += 1) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          input: inputs,
          input_type: 'passage',
          encoding_format: 'float',
          truncate: 'END',
        }),
        signal: AbortSignal.timeout(120_000),
      });
      const rawResponse = await response.text();
      if (!response.ok) {
        const error = new Error(
          `embedding request failed with ${response.status}: ${rawResponse.slice(0, 2_000)}`,
        );
        error.retryable = RETRYABLE_STATUSES.has(response.status);
        error.retryAfterMs = parseRetryAfter(response.headers.get('retry-after'));
        throw error;
      }
      const payload = JSON.parse(rawResponse);
      if (!Array.isArray(payload.data)) {
        throw new Error('embedding response did not contain data');
      }
      return [...payload.data]
        .sort((left, right) => Number(left.index ?? 0) - Number(right.index ?? 0))
        .map((item) => {
          if (!Array.isArray(item.embedding) || item.embedding.length === 0) {
            throw new Error('embedding response contained an empty vector');
          }
          return item.embedding;
        });
    } catch (error) {
      lastError = error;
      const retryable =
        error.retryable === true ||
        error.name === 'AbortError' ||
        error.name === 'TimeoutError' ||
        error instanceof TypeError;
      if (!retryable || attempt === requestAttempts) {
        throw error;
      }
      const waitMs = Math.max(error.retryAfterMs ?? 0, attempt * 2_000);
      console.log(`embedding request retry ${attempt}/${requestAttempts - 1} in ${waitMs} ms`);
      await delay(waitMs);
    }
  }
  throw lastError;
}

async function refreshManifest() {
  const databaseHandle = new DatabaseSync(databasePath, { readOnly: true });
  let embeddingRows;
  let embeddingModels;
  try {
    embeddingRows = Number(
      databaseHandle.prepare('SELECT COUNT(*) AS count FROM record_embeddings').get().count,
    );
    embeddingModels = Object.fromEntries(
      databaseHandle
        .prepare(
          `SELECT embedding_model, COUNT(*) AS rows, MAX(dimensions) AS dimensions
           FROM record_embeddings GROUP BY embedding_model ORDER BY embedding_model`,
        )
        .all()
        .map((row) => [
          row.embedding_model,
          { rows: Number(row.rows), dimensions: Number(row.dimensions) },
        ]),
    );
  } finally {
    databaseHandle.close();
  }

  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  const fileStats = await stat(databasePath);
  manifest.schema_version = 2;
  manifest.embedding_index = { rows: embeddingRows, models: embeddingModels };
  manifest.sqlite = {
    ...manifest.sqlite,
    bytes: fileStats.size,
    sha256: sha256Bytes(await readFile(databasePath)),
  };
  await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
}

function assertSchema(databaseHandle) {
  const version = Number(databaseHandle.prepare('PRAGMA user_version').get().user_version);
  if (version < 2) {
    throw new Error('SQLite snapshot schema is outdated; rebuild godot-rag.sqlite3 first');
  }
}

function sha256Text(value) {
  return sha256Bytes(Buffer.from(value, 'utf8'));
}

function sha256Bytes(value) {
  return createHash('sha256').update(value).digest('hex');
}

function normalizeBatchSize(value) {
  const parsed = Number(value ?? 16);
  return Number.isFinite(parsed) ? Math.min(64, Math.max(1, Math.trunc(parsed))) : 16;
}

function normalizeIndexPageSize(value) {
  const parsed = Number(value ?? 512);
  return Number.isFinite(parsed) ? Math.min(5_000, Math.max(32, Math.trunc(parsed))) : 512;
}

function normalizeRequestAttempts(value) {
  const parsed = Number(value ?? 3);
  return Number.isFinite(parsed) ? Math.min(10, Math.max(1, Math.trunc(parsed))) : 3;
}

function normalizeEmbeddingDimensions(value) {
  if (value === undefined || String(value).trim() === '') {
    return null;
  }
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) {
    throw new Error('HYBRID_RETRIEVAL_EMBEDDING_DIMENSIONS must be a finite number');
  }
  return Math.min(16_384, Math.max(1, Math.trunc(parsed)));
}

function parseRetryAfter(value) {
  const seconds = Number(value);
  return Number.isFinite(seconds) && seconds > 0 ? seconds * 1_000 : 0;
}

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
