/* eslint-disable no-console */

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import {
  buildClassificationPrompt,
  buildCodePrompt,
  buildJsonlPrompt,
  buildVerificationPrompt,
  extractJsonObject,
  expectedAnswerForSlot,
  expectedAnswerForVerification,
  makeSampleItems,
  normalizeClassification,
  normalizeGeneratedCode,
  normalizeYesNo,
  TABLE_DEFINITIONS,
  TABLE_ORDER,
} from './core.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, 'public');
const port = Number(process.env.PORT ?? 8520);
const host = process.env.HOST ?? '127.0.0.1';
const qwenTimeoutMs = Number(process.env.QWEN_TIMEOUT_MS ?? 180_000);

const contentTypes = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
]);

class HttpError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}

const server = createServer(async (request, response) => {
  try {
    if (request.method === 'GET' && request.url === '/api/sample-items') {
      sendJson(response, {
        items: makeSampleItems(),
        tables: TABLE_ORDER.map((name) => ({ name, ...TABLE_DEFINITIONS[name] })),
      });
      return;
    }

    if (request.method === 'POST' && request.url === '/api/classify-item') {
      const body = await readJsonBody(request);
      const prompt = buildClassificationPrompt({
        itemTitle: readRequiredString(body, 'itemTitle'),
      });
      const rawResponse = await callQwen(body, prompt);
      const parsed = extractJsonObject(rawResponse);
      sendJson(response, {
        prompt,
        rawResponse,
        classification: normalizeClassification(parsed),
      });
      return;
    }

    if (request.method === 'POST' && request.url === '/api/generate-code') {
      const body = await readJsonBody(request);
      const prompt = buildCodePrompt({
        itemTitle: readRequiredString(body, 'itemTitle'),
        syntaxScope: readRequiredString(body, 'syntaxScope'),
        targetVersion: readRequiredString(body, 'targetVersion'),
      });
      const rawResponse = await callQwen(body, prompt);
      const parsed = extractJsonObject(rawResponse);
      sendJson(response, {
        prompt,
        rawResponse,
        code: normalizeGeneratedCode(parsed),
      });
      return;
    }

    if (request.method === 'POST' && request.url === '/api/generate-jsonl') {
      const body = await readJsonBody(request);
      const tableName = readTableName(body);
      const expectation = readExpectation(body);
      const prompt = buildJsonlPrompt({
        itemTitle: readRequiredString(body, 'itemTitle'),
        tableName,
        expectation,
        versionKey: readRequiredString(body, 'versionKey'),
        versionLabel: readRequiredString(body, 'versionLabel'),
        sourceCode: readRequiredString(body, 'sourceCode'),
        targetCode: typeof body.targetCode === 'string' ? body.targetCode : '',
      });
      const rawResponse = await callQwen(body, prompt);
      const parsed = extractJsonObject(rawResponse);
      sendJson(response, {
        prompt,
        rawResponse,
        jsonl: parsed,
        jsonlText: JSON.stringify(parsed),
        expectedAnswer: expectedAnswerForSlot({
          tableName,
          versionKey: readRequiredString(body, 'versionKey'),
          expectation,
        }),
      });
      return;
    }

    if (request.method === 'POST' && request.url === '/api/verify-jsonl') {
      const body = await readJsonBody(request);
      const expectation = readExpectation(body);
      const tableName = readTableName(body);
      const sourceVersionKey = readRequiredString(body, 'sourceVersionKey');
      const targetVersionKey = readRequiredString(body, 'targetVersionKey');
      const prompt = buildVerificationPrompt({
        tableName,
        sourceVersionKey,
        targetVersionKey,
        sourceCode: readRequiredString(body, 'sourceCode'),
        jsonlText: readRequiredString(body, 'jsonlText'),
      });
      const rawResponse = await callQwen(body, prompt);
      const answer = normalizeYesNo(rawResponse);
      const expectedAnswer = expectedAnswerForVerification({
        tableName,
        sourceVersionKey,
        targetVersionKey,
        expectation,
      });
      sendJson(response, {
        prompt,
        rawResponse,
        sourceVersionKey,
        targetVersionKey,
        answer,
        expectedAnswer,
        passed: answer ? answer === expectedAnswer : false,
      });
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
  console.log(`Qwen validation debugger: http://${host}:${port}`);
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

  const normalizedPathname = path.normalize(decodedPathname).replace(/^(\.\.(\/|\\|$))+/, '');
  const filePath = path.resolve(publicDir, `.${normalizedPathname}`);
  const relativePath = path.relative(publicDir, filePath);
  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    sendJson(response, { error: 'not found' }, 404);
    return;
  }

  try {
    const content = await readFile(filePath);
    response.writeHead(200, {
      'cache-control': 'no-store',
      'content-type': contentTypes.get(path.extname(filePath)) ?? 'text/plain; charset=utf-8',
    });
    response.end(request.method === 'HEAD' ? undefined : content);
  } catch {
    sendJson(response, { error: 'not found' }, 404);
  }
}

async function callQwen(body, prompt) {
  const endpoint = readEndpoint(body);
  const model = readRequiredString(body, 'qwenModel');
  const apiKey = String(body.qwenApiKey ?? '').trim();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), qwenTimeoutMs);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        ...(apiKey ? { authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0,
      }),
      signal: controller.signal,
    });
    const text = await response.text();
    if (!response.ok) {
      throw new HttpError(`Qwen request failed (${response.status}): ${text}`, 502);
    }

    let payload;
    try {
      payload = text ? JSON.parse(text) : {};
    } catch {
      throw new HttpError(`Qwen response was not OpenAI-compatible JSON: ${text}`, 502);
    }

    const content =
      payload.choices?.[0]?.message?.content ?? payload.choices?.[0]?.text ?? payload.content;
    if (typeof content !== 'string') {
      throw new HttpError(
        `Qwen response did not include text content: ${JSON.stringify(payload)}`,
        502,
      );
    }
    return content;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new HttpError('Qwen request timed out', 504);
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let data = '';
    let finished = false;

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

function sendJson(response, payload, statusCode = 200) {
  response.writeHead(statusCode, {
    'cache-control': 'no-store',
    'content-type': 'application/json; charset=utf-8',
  });
  response.end(JSON.stringify(payload));
}

function readRequiredString(body, fieldName) {
  const value = String(body[fieldName] ?? '').trim();
  if (!value) {
    throw new HttpError(`${fieldName} is required`, 400);
  }
  return value;
}

function readEndpoint(body) {
  const endpoint = readRequiredString(body, 'qwenEndpoint');
  let parsed;
  try {
    parsed = new URL(endpoint);
  } catch {
    throw new HttpError('qwenEndpoint must be a valid URL', 400);
  }
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    throw new HttpError('qwenEndpoint must use http or https', 400);
  }
  return parsed.toString();
}

function readTableName(body) {
  const tableName = readRequiredString(body, 'tableName');
  if (!TABLE_DEFINITIONS[tableName]) {
    throw new HttpError(`unsupported tableName: ${tableName}`, 400);
  }
  return tableName;
}

function readExpectation(body) {
  const expectation = readRequiredString(body, 'expectation');
  if (!['positive', 'negative'].includes(expectation)) {
    throw new HttpError('expectation must be positive or negative', 400);
  }
  return expectation;
}
