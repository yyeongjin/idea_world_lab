import { spawn } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BRIDGE_PATH = path.join(__dirname, 'hf-bucket-source.py');
const DEFAULT_TIMEOUT_MS = 120_000;
const MAX_OUTPUT_BYTES = 8_000_000;
const BUCKET_ID_PATTERN =
  /^[A-Za-z0-9](?:[A-Za-z0-9._-]*[A-Za-z0-9])?\/[A-Za-z0-9](?:[A-Za-z0-9._-]*[A-Za-z0-9])?$/u;

export class BucketSourceError extends Error {
  constructor(message, statusCode = 502) {
    super(message);
    this.statusCode = statusCode;
  }
}

export function validateBucketId(value) {
  const bucketId = String(value ?? '').trim();
  if (!BUCKET_ID_PATTERN.test(bucketId)) {
    throw new BucketSourceError('bucketId must use the namespace/name format', 400);
  }
  return bucketId;
}

export function normalizeBucketPrefix(value) {
  const prefix = String(value ?? '')
    .trim()
    .replaceAll('\\', '/');
  if (!prefix) {
    return '';
  }
  validateRelativePath(prefix);
  return prefix;
}

export function normalizeBucketPaths(values) {
  if (!Array.isArray(values) || values.length === 0) {
    throw new BucketSourceError('select at least one bucket file', 400);
  }
  return [...new Set(values.map((value) => validateRelativePath(String(value ?? ''))))];
}

export async function listBucketFiles({ bucketId, prefix = '', token = '' }) {
  return runBucketBridge({
    action: 'list',
    bucketId: validateBucketId(bucketId),
    prefix: normalizeBucketPrefix(prefix),
    token: String(token ?? '').trim(),
  });
}

export async function browseBucketDirectory({ bucketId, prefix = '', token = '' }) {
  return runBucketBridge({
    action: 'browse',
    bucketId: validateBucketId(bucketId),
    prefix: normalizeBucketPrefix(prefix),
    token: String(token ?? '').trim(),
  });
}

export async function loadBucketSource({ bucketId, paths, token = '' }) {
  return runBucketBridge({
    action: 'load',
    bucketId: validateBucketId(bucketId),
    paths: normalizeBucketPaths(paths),
    token: String(token ?? '').trim(),
  });
}

export function parseBridgeOutput(output, secret = '') {
  let payload;
  try {
    payload = JSON.parse(output);
  } catch {
    throw new BucketSourceError('Hugging Face bucket bridge returned invalid JSON');
  }
  if (payload?.ok === true) {
    return payload.result;
  }
  throw new BucketSourceError(
    redactSecret(payload?.error || 'Hugging Face bucket request failed', secret),
    Number(payload?.statusCode) || 502,
  );
}

function runBucketBridge(payload, options = {}) {
  const pythonCommand = options.pythonCommand ?? process.env.SOURCE_FLOW_PYTHON ?? 'python3';
  const bridgePath = options.bridgePath ?? BRIDGE_PATH;
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  return new Promise((resolve, reject) => {
    const child = spawn(pythonCommand, [bridgePath], {
      cwd: path.resolve(__dirname, '../..'),
      env: process.env,
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    let stdout = '';
    let stderr = '';
    let settled = false;
    const finish = (callback, value) => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timeout);
      callback(value);
    };
    const timeout = setTimeout(() => {
      child.kill('SIGTERM');
      finish(reject, new BucketSourceError('Hugging Face bucket request timed out', 504));
    }, timeoutMs);

    child.stdout.setEncoding('utf8');
    child.stderr.setEncoding('utf8');
    child.stdout.on('data', (chunk) => {
      stdout += chunk;
      if (Buffer.byteLength(stdout) > MAX_OUTPUT_BYTES) {
        child.kill('SIGTERM');
        finish(reject, new BucketSourceError('Hugging Face bucket response is too large', 413));
      }
    });
    child.stderr.on('data', (chunk) => {
      stderr = `${stderr}${chunk}`.slice(-8_000);
    });
    child.on('error', (error) => {
      finish(
        reject,
        new BucketSourceError(
          redactSecret(
            `Unable to start Hugging Face bucket bridge: ${error.message}`,
            payload.token,
          ),
        ),
      );
    });
    child.on('close', () => {
      try {
        finish(resolve, parseBridgeOutput(stdout, payload.token));
      } catch (error) {
        const detail = stdout.trim() ? error.message : stderr.trim() || error.message;
        finish(
          reject,
          new BucketSourceError(redactSecret(detail, payload.token), error.statusCode),
        );
      }
    });
    child.stdin.end(JSON.stringify(payload));
  });
}

function validateRelativePath(value) {
  const normalized = value.trim().replaceAll('\\', '/');
  const segments = normalized.split('/');
  if (
    !normalized ||
    normalized.startsWith('/') ||
    normalized.includes('\0') ||
    segments.some((segment) => !segment || segment === '.' || segment === '..')
  ) {
    throw new BucketSourceError('bucket file path must be a safe relative path', 400);
  }
  return normalized;
}

function redactSecret(message, secret) {
  const text = String(message ?? '');
  return secret ? text.split(secret).join('[redacted]') : text;
}
