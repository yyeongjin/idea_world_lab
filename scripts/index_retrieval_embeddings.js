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
const RETRYABLE_STATUSES = new Set([429, 502, 503, 504]);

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
  const result = await client.query(
    `
      select to_jsonb(row_data) - 'embedding' - 'search_tsv' as record
      from ${config.relation} as row_data
      where row_data.embedding is null
        or row_data.embedding_model is distinct from $1
      order by row_data.${config.idColumn}
    `,
    [model],
  );
  console.log(`${table}: ${result.rowCount} row(s) need embeddings.`);

  for (let offset = 0; offset < result.rows.length; offset += batchSize) {
    const batch = result.rows.slice(offset, offset + batchSize);
    const documents = batch.map((row) => buildSearchDocument(table, row.record));
    const vectors = await requestEmbeddings(documents.map((document) => document.text));
    if (vectors.length !== documents.length) {
      throw new Error(
        `${table}: provider returned ${vectors.length} vectors for ${documents.length} inputs`,
      );
    }

    await client.query('begin');
    try {
      for (const [index, document] of documents.entries()) {
        await client.query(
          `
            update ${config.relation}
            set embedding = $1::vector,
                embedding_model = $2
            where ${config.idColumn} = $3
          `,
          [`[${vectors[index].join(',')}]`, model, document.id],
        );
      }
      await client.query('commit');
    } catch (error) {
      await client.query('rollback');
      throw error;
    }

    console.log(
      `${table}: indexed ${Math.min(offset + batch.length, result.rows.length)}/${result.rows.length}`,
    );
  }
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

function parseRetryAfter(value) {
  const seconds = Number(value);
  return Number.isFinite(seconds) && seconds > 0 ? seconds * 1_000 : 0;
}

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
