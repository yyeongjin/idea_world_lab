import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  DirectoryStateError,
  readBucketDirectoryState,
  readLastBucket,
  readLastBucketLocation,
  rememberBucket,
  rememberBucketLocation,
  saveBucketDirectoryState,
} from './source-directory-state.js';

function withTemporaryDatabase(callback) {
  const directory = mkdtempSync(path.join(tmpdir(), 'source-flow-directory-state-'));
  const databasePath = path.join(directory, 'state.sqlite3');
  try {
    return callback({ databasePath });
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

test('persists the last browsed bucket', () =>
  withTemporaryDatabase((options) => {
    assert.equal(readLastBucket(options), '');
    rememberBucket('owner/godot-bucket', options);
    assert.equal(readLastBucket(options), 'owner/godot-bucket');
  }));

test('persists the exact last browsed bucket path', () =>
  withTemporaryDatabase((options) => {
    rememberBucketLocation('owner/godot-bucket', 'repositories/owner/project/revision', options);
    assert.deepEqual(readLastBucketLocation(options), {
      bucketId: 'owner/godot-bucket',
      prefix: 'repositories/owner/project/revision',
    });
    rememberBucket('owner/godot-bucket', options);
    assert.equal(readLastBucketLocation(options).prefix, 'repositories/owner/project/revision');
  }));

test('stores exactly one selected directory and keeps progress statuses', () =>
  withTemporaryDatabase((options) => {
    saveBucketDirectoryState(
      {
        bucketId: 'owner/godot-bucket',
        directoryPath: 'repositories/owner/first',
        status: 'incomplete',
        selected: true,
      },
      options,
    );
    const result = saveBucketDirectoryState(
      {
        bucketId: 'owner/godot-bucket',
        directoryPath: 'repositories/owner/second',
        status: 'completed',
        selected: true,
      },
      options,
    );

    assert.equal(result.selectedDirectory, 'repositories/owner/second');
    assert.deepEqual(
      result.directories.map(({ directoryPath, status, selected }) => ({
        directoryPath,
        status,
        selected,
      })),
      [
        {
          directoryPath: 'repositories/owner/first',
          status: 'incomplete',
          selected: false,
        },
        {
          directoryPath: 'repositories/owner/second',
          status: 'completed',
          selected: true,
        },
      ],
    );
    assert.equal(
      readBucketDirectoryState('owner/godot-bucket', options).selectedDirectory,
      'repositories/owner/second',
    );
  }));

test('rejects unknown status values and root selection', () =>
  withTemporaryDatabase((options) => {
    assert.throws(
      () =>
        saveBucketDirectoryState(
          {
            bucketId: 'owner/godot-bucket',
            directoryPath: 'repositories/owner/first',
            status: 'paused',
          },
          options,
        ),
      DirectoryStateError,
    );
    assert.throws(
      () =>
        saveBucketDirectoryState(
          {
            bucketId: 'owner/godot-bucket',
            directoryPath: '',
            status: 'not_started',
          },
          options,
        ),
      DirectoryStateError,
    );
  }));
