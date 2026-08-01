import assert from 'node:assert/strict';
import test from 'node:test';
import { GET as getContent } from '../app/content/[...path]/route.js';
import { GET as getLlmsFull } from '../app/llms-full.txt/route.js';
import { GET as getLlmsIndex } from '../app/llms.txt/route.js';

test('keeps LLM discovery documents available without indexing them as search pages', () => {
  for (const response of [getLlmsIndex(), getLlmsFull()]) {
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('x-robots-tag'), 'noindex, follow');
  }
});

test('keeps raw Markdown available without indexing it beside the rendered page', async () => {
  const response = await getContent(null, {
    params: Promise.resolve({
      path: ['docs', 'ko', 'retrospectives', '2026-07-30.md'],
    }),
  });

  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^text\/markdown/);
  assert.equal(response.headers.get('x-robots-tag'), 'noindex, follow');
});
