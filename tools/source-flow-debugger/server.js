#!/usr/bin/env node

/* eslint-disable no-console */

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { analyzeSourceFlow, SAMPLE_INPUT } from './flow.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, 'public');
const port = Number(process.env.PORT ?? 8510);
const host = process.env.HOST ?? '127.0.0.1';
const MAX_DB_RESULTS = 20;

const ragTables = new Map([
  ['docs_chunks', 'godot_rag.docs_chunks'],
  ['api_mapping', 'godot_rag.api_mapping'],
  ['label_prototypes', 'godot_rag.label_prototypes'],
]);

const contentTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
]);

class HttpError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

const server = createServer(async (request, response) => {
  try {
    if (request.method === 'GET' && request.url === '/api/sample') {
      sendJson(response, { sourceText: SAMPLE_INPUT });
      return;
    }

    if (request.method === 'POST' && request.url === '/api/analyze') {
      const body = await readJsonBody(request);
      const result = analyzeSourceFlow({
        sourceText: body.sourceText ?? '',
        userPrompt: body.userPrompt ?? '',
      });
      sendJson(response, result);
      return;
    }

    if (request.method === 'POST' && request.url === '/api/retrieve') {
      const body = await readJsonBody(request);
      const result = await retrieveJsonl(body);
      sendJson(response, result);
      return;
    }

    if (request.method === 'POST' && request.url === '/api/validate-retrieval') {
      const body = await readJsonBody(request);
      const result = await validateRetrievalWithQwen(body);
      sendJson(response, result);
      return;
    }

    if (request.method === 'GET' || request.method === 'HEAD') {
      await serveStatic(request, response);
      return;
    }

    sendJson(response, { error: 'method not allowed' }, 405);
  } catch (error) {
    sendJson(response, { error: error.message }, error.statusCode ?? 500);
  }
});

server.listen(port, host, () => {
  console.log(`Source flow debugger: http://${host}:${port}`);
});

async function serveStatic(request, response) {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const pathname = url.pathname === '/' ? '/index.html' : url.pathname;
  let decodedPathname = '';
  try {
    decodedPathname = decodeURIComponent(pathname);
  } catch {
    sendJson(response, { error: 'not found' }, 404);
    return;
  }
  if (decodedPathname.includes('\0')) {
    sendJson(response, { error: 'not found' }, 404);
    return;
  }
  const filePath = path.resolve(publicDir, `.${decodedPathname}`);
  const relativePath = path.relative(publicDir, filePath);

  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    sendJson(response, { error: 'not found' }, 404);
    return;
  }

  try {
    const content = await readFile(filePath);
    response.writeHead(200, {
      'content-type': contentTypes.get(path.extname(filePath)) ?? 'application/octet-stream',
      'cache-control': 'no-store',
    });
    response.end(request.method === 'HEAD' ? undefined : content);
  } catch {
    sendJson(response, { error: 'not found' }, 404);
  }
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let data = '';
    let finished = false;
    const limit = 5_000_000;

    const finish = (callback, value) => {
      if (finished) {
        return;
      }
      finished = true;
      request.off('data', onData);
      request.off('end', onEnd);
      request.off('error', onError);
      callback(value);
    };

    const onData = (chunk) => {
      if (finished) {
        return;
      }
      data += chunk;
      if (data.length > limit) {
        data = '';
        request.pause();
        const error = new HttpError('request body too large', 413);
        finish(reject, error);
        request.on('error', () => {});
        request.resume();
      }
    };

    const onEnd = () => {
      if (finished) {
        return;
      }
      try {
        finish(resolve, data ? JSON.parse(data) : {});
      } catch {
        finish(reject, new HttpError('invalid JSON body', 400));
      }
    };

    const onError = (error) => {
      finish(reject, error);
    };

    request.setEncoding('utf8');
    request.on('data', onData);
    request.on('end', onEnd);
    request.on('error', onError);
  });
}

async function retrieveJsonl(body) {
  const databaseUrl = String(body.databaseUrl ?? '').trim();
  const chunkText = String(body.chunkText ?? '');
  const tables = normalizeTables(body.tables);
  const limit = normalizeLimit(body.limit);

  if (!databaseUrl) {
    throw new HttpError('database endpoint is required', 400);
  }
  if (!chunkText.trim()) {
    throw new HttpError('chunkText is required', 400);
  }

  let client;
  try {
    const { Client } = await loadPostgresClient();
    client = new Client({
      connectionString: databaseUrl,
      connectionTimeoutMillis: 5_000,
      query_timeout: 10_000,
      statement_timeout: 10_000,
    });
    await client.connect();

    const tableResults = [];
    for (const table of tables) {
      tableResults.push(await searchTable(client, table, chunkText, limit));
    }
    const jsonl = tableResults
      .flatMap((tableResult) =>
        tableResult.rows.map((row) =>
          JSON.stringify({
            table: tableResult.table,
            score: row.score,
            payload: row.record,
          }),
        ),
      )
      .join('\n');

    return {
      tables,
      limit,
      resultCount: tableResults.reduce((count, tableResult) => count + tableResult.rows.length, 0),
      results: tableResults,
      jsonl,
    };
  } finally {
    if (client) {
      await client.end();
    }
  }
}

async function loadPostgresClient() {
  const pg = await import('pg');
  return pg.default ?? pg;
}

async function searchTable(client, table, chunkText, limit) {
  const tableName = ragTables.get(table);
  const tableCheck = await client.query('select to_regclass($1) as table_name', [tableName]);
  if (!tableCheck.rows[0].table_name) {
    return {
      table,
      rows: [],
      error: `${tableName} does not exist`,
    };
  }
  const [schemaName, relationName] = tableName.split('.');
  const hasSearchTsv = await tableHasColumn(client, schemaName, relationName, 'search_tsv');
  const searchExpression = hasSearchTsv
    ? 'row_data.search_tsv'
    : "to_tsvector('simple', to_jsonb(row_data)::text)";

  const result = await client.query(
    `
      with query as (
        select plainto_tsquery('simple', $1) as q
      )
      select
        to_jsonb(row_data) as record,
        ts_rank_cd(${searchExpression}, query.q) as score
      from ${tableName} as row_data, query
      where query.q::text <> ''
        and ${searchExpression} @@ query.q
      order by score desc
      limit $2
    `,
    [chunkText, limit],
  );

  return {
    table,
    rows: result.rows.map((row) => ({
      score: row.score,
      record: row.record,
    })),
  };
}

async function tableHasColumn(client, schemaName, tableName, columnName) {
  const result = await client.query(
    `
      select 1
      from information_schema.columns
      where table_schema = $1
        and table_name = $2
        and column_name = $3
      limit 1
    `,
    [schemaName, tableName, columnName],
  );
  return result.rowCount > 0;
}

async function validateRetrievalWithQwen(body) {
  const qwenEndpoint = String(body.qwenEndpoint ?? '').trim();
  const qwenModel = String(body.qwenModel ?? '').trim();
  const qwenApiKey = String(body.qwenApiKey ?? '').trim();
  const userPrompt = String(body.userPrompt ?? '');
  const chunkText = String(body.chunkText ?? '');
  const retrievedJsonl = String(body.retrievedJsonl ?? '');

  if (!qwenEndpoint) {
    throw new HttpError('Qwen endpoint is required', 400);
  }
  if (!qwenModel) {
    throw new HttpError('Qwen model is required', 400);
  }
  if (!chunkText.trim()) {
    throw new HttpError('chunkText is required', 400);
  }
  if (!retrievedJsonl.trim()) {
    throw new HttpError('retrieved JSONL is required', 400);
  }

  const messages = [
    {
      role: 'system',
      content:
        '당신은 RAG 검색 결과 검증기입니다. 사용자 프롬프트, 코드 청크, Retriever가 반환한 JSONL 후보를 보고 JSONL 후보가 코드 청크와 관련 있는지 검증하세요. 반드시 JSON 객체만 반환하세요.',
    },
    {
      role: 'user',
      content: [
        '프롬프트:',
        userPrompt || '(비어 있음)',
        '',
        '청크 텍스트:',
        chunkText,
        '',
        'Retriever 검색 결과(JSONL):',
        retrievedJsonl,
        '',
        '반환 형식:',
        '{"relevant": boolean, "confidence": number, "accepted_jsonl_lines": number[], "rejected_jsonl_lines": number[], "reason": string, "missing_evidence": string[]}',
      ].join('\n'),
    },
  ];

  const headers = { 'content-type': 'application/json' };
  if (qwenApiKey) {
    headers.authorization = `Bearer ${qwenApiKey}`;
  }

  const qwenResponse = await fetch(qwenEndpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model: qwenModel,
      messages,
      temperature: 0,
    }),
  });
  const rawResponse = await qwenResponse.text();
  if (!qwenResponse.ok) {
    throw new HttpError(`Qwen request failed with ${qwenResponse.status}: ${rawResponse}`, 502);
  }

  let responseJson = null;
  let content = rawResponse;
  try {
    responseJson = JSON.parse(rawResponse);
    content = responseJson.choices?.[0]?.message?.content ?? rawResponse;
  } catch {
    responseJson = null;
  }

  return {
    requestPreview: {
      model: qwenModel,
      messages,
    },
    content,
    rawResponse,
    responseJson,
  };
}

function normalizeTables(tables) {
  if (!Array.isArray(tables) || tables.length === 0) {
    throw new HttpError('at least one table must be selected', 400);
  }
  const uniqueTables = [...new Set(tables.map((table) => String(table)))];
  const invalidTable = uniqueTables.find((table) => !ragTables.has(table));
  if (invalidTable) {
    throw new HttpError(`unsupported table: ${invalidTable}`, 400);
  }
  return uniqueTables;
}

function normalizeLimit(value) {
  const limit = Number(value ?? 5);
  if (!Number.isFinite(limit)) {
    return 5;
  }
  return Math.min(MAX_DB_RESULTS, Math.max(1, Math.trunc(limit)));
}

function sendJson(response, payload, statusCode = 200) {
  response.writeHead(statusCode, { 'content-type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload, null, 2));
}
