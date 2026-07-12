import fs from 'node:fs/promises';
import path from 'node:path';

const DOCS_ROOT = path.join(/*turbopackIgnore: true*/ process.cwd(), 'docs');
const CONTENT_TYPES = {
  '.gif': 'image/gif',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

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
    return new Response('Not found', { status: 404 });
  }

  try {
    const body = await fs.readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    return new Response(body, {
      headers: {
        'Cache-Control': 'public, max-age=31536000, immutable',
        'Content-Type': CONTENT_TYPES[ext] || 'application/octet-stream',
      },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
