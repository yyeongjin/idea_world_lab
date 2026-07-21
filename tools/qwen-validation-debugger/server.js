/* eslint-disable no-console */

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import {
  buildClassificationPrompt,
  buildCodePrompt,
  buildCodeVerificationPrompt,
  buildJsonlPrompt,
  buildQwenRequestPayload,
  buildVerificationPrompt,
  assertResponseMatchesSchema,
  CLASSIFICATION_RESPONSE_SCHEMA,
  CODE_RESPONSE_SCHEMA,
  extractJsonObject,
  expectedAnswerForSlot,
  expectedAnswerForVerification,
  getDeterministicVerificationAnswer,
  getContrastItemTitle,
  getStableSeed,
  hasSourceLineComments,
  JSONL_RESPONSE_SCHEMAS,
  makeSampleItems,
  normalizeClassification,
  normalizeGeneratedCode,
  normalizeYesNo,
  TABLE_DEFINITIONS,
  TABLE_ORDER,
  validateGeneratedJsonlEvidence,
} from './core.js';
import { validateGodotSource } from './godot-validator.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, 'public');
const port = Number(process.env.PORT ?? 8520);
const host = process.env.HOST ?? '127.0.0.1';
const qwenTimeoutMs = Number(process.env.QWEN_TIMEOUT_MS ?? 180_000);
const verboseValidation = process.env.VALIDATION_DEBUG_VERBOSE === '1';
const jsonlGenerationAttempts = 5;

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
      const rawResponse = await callQwen(body, prompt, {
        responseSchema: CLASSIFICATION_RESPONSE_SCHEMA,
      });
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
      const syntaxScope = readRequiredString(body, 'syntaxScope');
      const targetVersion = readRequiredString(body, 'targetVersion');
      const referenceCode = readOptionalString(body, 'referenceCode');
      const itemTitle = readRequiredString(body, 'itemTitle');
      const generationRound = Number(body.generationRound ?? 1);
      if (!Number.isSafeInteger(generationRound) || generationRound < 1) {
        throw new HttpError('generationRound must be a positive integer', 400);
      }
      if (!['common', 'separate'].includes(syntaxScope)) {
        throw new HttpError('syntaxScope must be common or separate', 400);
      }
      if (!['common', 'godot3', 'godot4'].includes(targetVersion)) {
        throw new HttpError('targetVersion must be common, godot3, or godot4', 400);
      }
      if (
        (syntaxScope === 'common' && targetVersion !== 'common') ||
        (syntaxScope === 'separate' && targetVersion === 'common')
      ) {
        throw new HttpError('targetVersion does not match syntaxScope', 400);
      }
      if (syntaxScope === 'separate' && targetVersion === 'godot4' && !referenceCode) {
        throw new HttpError('referenceCode is required for separate Godot 4 generation', 400);
      }
      let rejectedCode = '';
      let rejectionDiagnostic = readOptionalString(body, 'previousDiagnostic');

      for (let attempt = 1; attempt <= jsonlGenerationAttempts; attempt += 1) {
        const prompt = buildCodePrompt({
          itemTitle,
          syntaxScope,
          targetVersion,
          referenceCode,
          rejectedCode,
          rejectionDiagnostic,
        });
        // Transport retries are owned by callQwen. The outer loop only retries
        // responses that arrived but failed semantic validation.
        // eslint-disable-next-line no-await-in-loop
        const rawResponse = await callQwen(body, prompt, {
          temperature: 0.2,
          responseSchema: CODE_RESPONSE_SCHEMA,
          seed: getStableSeed(
            itemTitle,
            syntaxScope,
            targetVersion,
            String(generationRound),
            String(attempt),
          ),
        });
        let code;
        try {
          code = normalizeGeneratedCode(extractJsonObject(rawResponse));
        } catch (error) {
          rejectionDiagnostic = `model response failed validation: ${error.message}`;
          if (verboseValidation) {
            console.warn(
              `[code-generation attempt=${attempt} target=${targetVersion}] ${rejectionDiagnostic}\n${rawResponse}`,
            );
          }
          continue;
        }
        const responseMatchesRequest =
          code.godotVersion === targetVersion && code.syntaxScope === syntaxScope;
        let engineValidation;
        if (!responseMatchesRequest) {
          engineValidation = {
            valid: false,
            diagnostic: 'response godot_version or syntax_scope did not match the request',
          };
        } else if (hasSourceLineComments(code.sourceCode)) {
          engineValidation = {
            valid: false,
            diagnostic: 'source_code contains explanatory line comments',
          };
        } else {
          // Each retry validates the code generated immediately above.
          // eslint-disable-next-line no-await-in-loop
          engineValidation = await validateGodotSource({
            targetVersion,
            sourceCode: code.sourceCode,
          });
        }
        const verificationPrompt = buildCodeVerificationPrompt({
          itemTitle,
          syntaxScope,
          targetVersion,
          sourceCode: code.sourceCode,
          referenceCode,
        });
        const verificationRawResponse = engineValidation.valid
          ? // Each retry validates the code generated immediately above.
            // eslint-disable-next-line no-await-in-loop
            await callQwen(body, verificationPrompt, {
              maxTokens: 8,
              grammar: 'root ::= "예" | "아니오"',
            })
          : '아니오';

        if (normalizeYesNo(verificationRawResponse) === '예') {
          sendJson(response, { prompt, rawResponse, code });
          return;
        }
        if (verboseValidation) {
          console.warn(
            `[code-validation attempt=${attempt} target=${targetVersion}] ${
              engineValidation.valid
                ? 'independent yes/no gate rejected the source_code'
                : engineValidation.diagnostic
            }\n${code.sourceCode}`,
          );
        }
        rejectedCode = code.sourceCode;
        rejectionDiagnostic = engineValidation.valid
          ? 'the independent yes/no code gate rejected the source_code'
          : engineValidation.diagnostic;
      }

      const generationError = new HttpError(
        `generated code failed validation after 3 attempts: ${rejectionDiagnostic}`,
        422,
      );
      generationError.code =
        targetVersion === 'common' ? 'COMMON_CODE_NOT_PORTABLE' : 'CODE_VALIDATION_FAILED';
      throw generationError;
    }

    if (request.method === 'POST' && request.url === '/api/generate-jsonl') {
      const body = await readJsonBody(request);
      const tableName = readTableName(body);
      const expectation = readExpectation(body);
      const itemTitle = readRequiredString(body, 'itemTitle');
      const versionKey = readRequiredString(body, 'versionKey');
      if (!['common', 'godot3', 'godot4', 'migration'].includes(versionKey)) {
        throw new HttpError('versionKey must be common, godot3, godot4, or migration', 400);
      }
      const sourceCode = readRequiredString(body, 'sourceCode');
      const targetCode = readOptionalString(body, 'targetCode');
      if (
        tableName !== 'docs_chunks' &&
        expectation === 'positive' &&
        versionKey === 'migration' &&
        !targetCode
      ) {
        throw new HttpError('targetCode is required for positive migration JSONL generation', 400);
      }
      const prompt = buildJsonlPrompt({
        itemTitle,
        contrastItemTitle:
          expectation === 'negative' ||
          (tableName !== 'docs_chunks' &&
            expectation === 'positive' &&
            (versionKey === 'common' || versionKey === 'godot4'))
            ? getContrastItemTitle(itemTitle)
            : '',
        tableName,
        expectation,
        versionKey,
        versionLabel: readRequiredString(body, 'versionLabel'),
        sourceCode,
        targetCode,
      });
      let generationDiagnostic = '';
      for (let attempt = 1; attempt <= 3; attempt += 1) {
        const attemptPrompt = generationDiagnostic
          ? `${prompt}\n\n이전 생성 결과는 다음 이유로 거부됐다. 같은 오류를 고쳐 JSON 객체를 처음부터 다시 작성하라.\n${generationDiagnostic}`
          : prompt;
        // Transport retries are owned by callQwen. The outer loop only retries
        // responses that arrived but failed parsing, schema, or evidence checks.
        // eslint-disable-next-line no-await-in-loop
        const rawResponse = await callQwen(body, attemptPrompt, {
          temperature: 0.2,
          responseSchema: JSONL_RESPONSE_SCHEMAS[tableName],
          seed: 41 + attempt,
        });
        try {
          const parsed = extractJsonObject(rawResponse);
          assertResponseMatchesSchema(parsed, JSONL_RESPONSE_SCHEMAS[tableName]);
          const evidenceDiagnostic = validateGeneratedJsonlEvidence({
            tableName,
            expectation,
            versionKey,
            sourceCode,
            targetCode,
            jsonl: parsed,
          });
          if (evidenceDiagnostic) {
            throw new Error(evidenceDiagnostic);
          }
          sendJson(response, {
            prompt: attemptPrompt,
            rawResponse,
            jsonl: parsed,
            jsonlText: JSON.stringify(parsed),
            expectedAnswer: expectedAnswerForSlot({
              tableName,
              versionKey,
              expectation,
            }),
          });
          return;
        } catch (error) {
          generationDiagnostic = `JSONL generation failed: ${error.message}`;
          if (verboseValidation) {
            console.warn(
              `[jsonl-generation attempt=${attempt} table=${tableName} expectation=${expectation}] ${generationDiagnostic}\n${rawResponse}`,
            );
          }
        }
      }
      throw new HttpError(
        `JSONL generation failed after ${jsonlGenerationAttempts} attempts: ${generationDiagnostic}`,
        422,
      );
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
      const deterministicAnswer = getDeterministicVerificationAnswer({
        tableName,
        sourceVersionKey,
        targetVersionKey,
        sourceCode: readRequiredString(body, 'sourceCode'),
        jsonlText: readRequiredString(body, 'jsonlText'),
      });
      const rawResponse =
        deterministicAnswer ||
        (await callQwen(body, prompt, {
          maxTokens: 8,
          grammar: 'root ::= "예" | "아니오"',
        }));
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
    sendJson(
      response,
      {
        error: error.message,
        ...(error.code ? { code: error.code } : {}),
      },
      error.statusCode ?? 500,
    );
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

async function callQwen(
  body,
  prompt,
  { temperature = 0, maxTokens = 4096, responseSchema = null, grammar = '', seed = 42 } = {},
) {
  const endpoint = readEndpoint(body);
  const model = readRequiredString(body, 'qwenModel');
  const apiKey = String(body.qwenApiKey ?? '').trim();
  const requestBody = JSON.stringify(
    buildQwenRequestPayload({
      model,
      prompt,
      temperature,
      maxTokens,
      responseSchema,
      grammar,
      seed,
    }),
  );
  let lastError;

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), qwenTimeoutMs);
    try {
      // eslint-disable-next-line no-await-in-loop
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          ...(apiKey ? { authorization: `Bearer ${apiKey}` } : {}),
        },
        body: requestBody,
        signal: controller.signal,
      });
      // eslint-disable-next-line no-await-in-loop
      const text = await response.text();
      if (!response.ok) {
        const responseError = new HttpError(
          `Qwen request failed (${response.status}): ${text}`,
          502,
        );
        responseError.retryable = [429, 502, 503, 504].includes(response.status);
        throw responseError;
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
      lastError =
        error.name === 'AbortError' ? new HttpError('Qwen request timed out', 504) : error;
      const retryable =
        error.name === 'AbortError' || error.retryable === true || error instanceof TypeError;
      if (!retryable || attempt === 3) {
        throw lastError;
      }
      if (verboseValidation) {
        console.warn(`[qwen-request retry=${attempt}/2] ${lastError.message}`);
      }
      // eslint-disable-next-line no-await-in-loop
      await new Promise((resolve) => setTimeout(resolve, attempt * 1_000));
    } finally {
      clearTimeout(timeout);
    }
  }

  throw lastError;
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

function readOptionalString(body, fieldName) {
  return typeof body[fieldName] === 'string' ? body[fieldName].trim() : '';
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
