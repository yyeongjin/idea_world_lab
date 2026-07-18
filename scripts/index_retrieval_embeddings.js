#!/usr/bin/env node

/* eslint-disable no-console */

import process from 'node:process';
import pg from 'pg';
import { buildSearchDocument, TABLE_CONFIG } from '../tools/source-flow-debugger/retrieval.js';

const DEFAULT_ENDPOINT = 'https://integrate.api.nvidia.com/v1/embeddings';
const DEFAULT_MODEL = 'nvidia/nemotron-3-embed-1b';
const databaseUrl = String(process.env.DATABASE_URL ?? '').trim();
const apiKey = String(process.env.F_STRATEGY_API_KEY ?? process.env.NVIDIA_API_KEY ?? '').trim();
const endpoint = String(process.env.F_STRATEGY_EMBEDDING_ENDPOINT ?? DEFAULT_ENDPOINT).trim();
const model = String(process.env.F_STRATEGY_EMBEDDING_MODEL ?? DEFAULT_MODEL).trim();
const batchSize = normalizeBatchSize(process.env.F_STRATEGY_EMBEDDING_BATCH_SIZE);
const requestAttempts = normalizeRequestAttempts(process.env.F_STRATEGY_EMBEDDING_REQUEST_ATTEMPTS);
const embeddingDimensions = normalizeEmbeddingDimensions(
  process.env.F_STRATEGY_EMBEDDING_DIMENSIONS,
);
const RETRYABLE_STATUSES = new Set([429, 502, 503, 504]);
const MAX_STALE_PASSES = 5;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is required');
}
if (!apiKey) {
  throw new Error('F_STRATEGY_API_KEY or NVIDIA_API_KEY is required');
}

const client = new pg.Client({
  connectionString: databaseUrl,
  query_timeout: 60_000,
  statement_timeout: 60_000,
});

try {
  await client.connect();
  for (const [table, config] of Object.entries(TABLE_CONFIG)) {
    await indexTable(table, config);
  }
} finally {
  await client.end();
}

async function indexTable(table, config) {
  let indexedCount = 0;
  for (let pass = 1; pass <= MAX_STALE_PASSES; pass += 1) {
    let cursor = '';
    let scannedCount = 0;
    let staleCount = 0;

    while (true) {
      const result = await client.query(
        `
          select
            to_jsonb(row_data) - 'embedding' - 'embedding_model' - 'search_tsv' as record,
            row_data.${config.idColumn}::text as page_key,
            md5(
              (
                to_jsonb(row_data) - 'embedding' - 'embedding_model' - 'search_tsv'
              )::text
            ) as content_fingerprint
          from ${config.relation} as row_data
          where (
            row_data.embedding is null
            or row_data.embedding_model is distinct from $1
          )
            and row_data.${config.idColumn}::text > $2
          order by row_data.${config.idColumn}::text
          limit $3
        `,
        [model, cursor, batchSize],
      );
      if (result.rowCount === 0) {
        break;
      }

      const documents = result.rows.map((row) => buildSearchDocument(table, row.record));
      const vectors = await requestEmbeddings(documents.map((document) => document.text));
      if (vectors.length !== documents.length) {
        throw new Error(
          `${table}: provider returned ${vectors.length} vectors for ${documents.length} inputs`,
        );
      }
      for (const vector of vectors) {
        if (vector.length !== embeddingDimensions) {
          throw new Error(
            `${table}: provider returned ${vector.length} dimensions; expected ${embeddingDimensions}`,
          );
        }
      }

      await client.query('begin');
      try {
        for (const [index, document] of documents.entries()) {
          const updateResult = await client.query(
            `
              update ${config.relation} as row_data
              set embedding = $1::vector,
                  embedding_model = $2
              where row_data.${config.idColumn} = $3
                and md5(
                  (
                    to_jsonb(row_data) - 'embedding' - 'embedding_model' - 'search_tsv'
                  )::text
                ) = $4
            `,
            [
              `[${vectors[index].join(',')}]`,
              model,
              document.id,
              result.rows[index].content_fingerprint,
            ],
          );
          if (updateResult.rowCount === 0) {
            staleCount += 1;
          } else {
            indexedCount += 1;
          }
        }
        await client.query('commit');
      } catch (error) {
        await client.query('rollback');
        throw error;
      }

      scannedCount += result.rowCount;
      cursor = result.rows.at(-1).page_key;
      console.log(
        `${table}: pass ${pass} processed ${scannedCount} row(s), indexed ${indexedCount}, stale ${staleCount}`,
      );
    }

    if (staleCount === 0) {
      console.log(`${table}: indexing complete; ${indexedCount} row(s) updated.`);
      return;
    }
    console.log(`${table}: retrying ${staleCount} row(s) changed during embedding requests.`);
  }

  throw new Error(`${table}: rows kept changing during ${MAX_STALE_PASSES} indexing passes`);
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

function normalizeBatchSize(value) {
  const parsed = Number(value ?? 16);
  if (!Number.isFinite(parsed)) {
    return 16;
  }
  return Math.min(64, Math.max(1, Math.trunc(parsed)));
}

function normalizeRequestAttempts(value) {
  const parsed = Number(value ?? 3);
  if (!Number.isFinite(parsed)) {
    return 3;
  }
  return Math.min(10, Math.max(1, Math.trunc(parsed)));
}

function normalizeEmbeddingDimensions(value) {
  const parsed = Number(value ?? 1024);
  if (!Number.isFinite(parsed)) {
    return 1024;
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
