import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BucketSourceError,
  normalizeBucketPaths,
  normalizeBucketPrefix,
  parseBridgeOutput,
  validateBucketId,
} from './hf-bucket-source.js';

test('validates Hugging Face bucket identifiers', () => {
  assert.equal(validateBucketId('owner/source-files'), 'owner/source-files');
  assert.throws(() => validateBucketId('source-files'), BucketSourceError);
  assert.throws(() => validateBucketId('../owner/source-files'), BucketSourceError);
});

test('normalizes bucket prefixes and rejects traversal paths', () => {
  assert.equal(normalizeBucketPrefix('repositories/demo'), 'repositories/demo');
  assert.equal(normalizeBucketPrefix(''), '');
  assert.deepEqual(normalizeBucketPaths(['demo/a.gd', 'demo/a.gd', 'demo/b.tscn']), [
    'demo/a.gd',
    'demo/b.tscn',
  ]);
  assert.throws(() => normalizeBucketPaths(['demo/../secret']), BucketSourceError);
  assert.throws(() => normalizeBucketPaths([]), BucketSourceError);
});

test('parses bridge results and redacts request secrets from failures', () => {
  assert.deepEqual(parseBridgeOutput('{"ok":true,"result":{"fileCount":0}}'), { fileCount: 0 });
  assert.throws(
    () =>
      parseBridgeOutput(
        '{"ok":false,"statusCode":401,"error":"token secret-value is invalid"}',
        'secret-value',
      ),
    (error) => error.statusCode === 401 && !error.message.includes('secret-value'),
  );
});
