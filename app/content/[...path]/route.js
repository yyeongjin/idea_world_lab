import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROUTE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const CONTENT_ROOT = path.resolve(process.env.JOURNAL_CONTENT_ROOT || process.cwd());
const DOCS_ROOT = selectExistingRoot([
  path.join(/*turbopackIgnore: true*/ CONTENT_ROOT, 'docs'),
  path.join(ROUTE_ROOT, 'docs'),
]);
const CONTENT_TYPES = {
  '.gif': 'image/gif',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

function selectExistingRoot(candidates) {
  return candidates.find((candidate) => fsSync.existsSync(candidate)) || candidates[0];
}

function resolveContentPath(parts) {
  const [area, ...rest] = parts;
  if (area !== 'docs' || rest.length === 0) {
    return null;
  }

  const filePath = path.resolve(DOCS_ROOT, ...rest);
  const relative = path.relative(DOCS_ROOT, filePath);
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    return null;
  }

  return filePath;
}

export async function GET(_request, context) {
  const { path: parts = [] } = await context.params;
  const filePath = resolveContentPath(parts);

  if (!filePath) {
    return new Response('Not found: content path must stay under docs/', { status: 404 });
  }

  try {
    const body = await fs.readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const headers = {
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Content-Type': CONTENT_TYPES[ext] || 'application/octet-stream',
    };
    if (ext === '.md') {
      headers['X-Robots-Tag'] = 'noindex, follow';
    }
    return new Response(body, {
      headers,
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
