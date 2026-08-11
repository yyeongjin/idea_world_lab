import { mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { normalizeBucketPrefix, validateBucketId } from './hf-bucket-source.js';

export const DIRECTORY_STATUSES = Object.freeze(['not_started', 'incomplete', 'completed']);

const DEFAULT_STATE_DATABASE_PATH = path.join(
  homedir(),
  '.local/share/idea-world-lab/source-flow-debugger-state.sqlite3',
);

export class DirectoryStateError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

export function resolveDirectoryStateDatabasePath() {
  return path.resolve(process.env.SOURCE_FLOW_STATE_SQLITE_PATH || DEFAULT_STATE_DATABASE_PATH);
}

export function rememberBucket(bucketId, options = {}) {
  const normalizedBucketId = validateBucketId(bucketId);
  return withStateDatabase(options.databasePath, (database) => {
    database
      .prepare(
        `INSERT INTO source_bucket_preference (id, last_bucket_id, updated_at)
         VALUES (1, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           last_bucket_id = excluded.last_bucket_id,
           updated_at = excluded.updated_at`,
      )
      .run(normalizedBucketId, new Date().toISOString());
    return normalizedBucketId;
  });
}

export function readLastBucket(options = {}) {
  return withStateDatabase(options.databasePath, (database) => {
    const row = database
      .prepare('SELECT last_bucket_id FROM source_bucket_preference WHERE id = 1')
      .get();
    return String(row?.last_bucket_id ?? '');
  });
}

export function readRetrievalCaptureView(options = {}) {
  return withStateDatabase(options.databasePath, (database) => {
    const row = database
      .prepare(
        `SELECT repository, chunk_index, updated_at
         FROM retrieval_capture_preference
         WHERE id = 1`,
      )
      .get();
    return {
      repository: String(row?.repository ?? ''),
      index: Number(row?.chunk_index ?? 0),
      updatedAt: row?.updated_at ? String(row.updated_at) : null,
    };
  });
}

export function saveRetrievalCaptureView({ repository, index }, options = {}) {
  const normalizedRepository = String(repository ?? '').trim();
  const normalizedIndex = Number(index);
  if (!normalizedRepository) {
    throw new DirectoryStateError('repository is required');
  }
  if (!Number.isInteger(normalizedIndex) || normalizedIndex < 0) {
    throw new DirectoryStateError('index must be a non-negative integer');
  }
  return withStateDatabase(options.databasePath, (database) => {
    const updatedAt = new Date().toISOString();
    database
      .prepare(
        `INSERT INTO retrieval_capture_preference
           (id, repository, chunk_index, updated_at)
         VALUES (1, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           repository = excluded.repository,
           chunk_index = excluded.chunk_index,
           updated_at = excluded.updated_at`,
      )
      .run(normalizedRepository, normalizedIndex, updatedAt);
    return { repository: normalizedRepository, index: normalizedIndex, updatedAt };
  });
}

export function readBucketDirectoryState(bucketId, options = {}) {
  const normalizedBucketId = validateBucketId(bucketId);
  return withStateDatabase(options.databasePath, (database) =>
    readBucketDirectoryStateFromDatabase(database, normalizedBucketId),
  );
}

export function saveBucketDirectoryState(
  { bucketId, directoryPath, status, selected = false },
  options = {},
) {
  const normalizedBucketId = validateBucketId(bucketId);
  const normalizedDirectoryPath = normalizeBucketPrefix(directoryPath);
  const normalizedStatus = String(status ?? '').trim();
  if (!normalizedDirectoryPath) {
    throw new DirectoryStateError('directoryPath must select a directory');
  }
  if (!DIRECTORY_STATUSES.includes(normalizedStatus)) {
    throw new DirectoryStateError('status must be not_started, incomplete, or completed');
  }
  if (typeof selected !== 'boolean') {
    throw new DirectoryStateError('selected must be a boolean');
  }

  return withStateDatabase(options.databasePath, (database) => {
    const updatedAt = new Date().toISOString();
    database.exec('BEGIN IMMEDIATE');
    try {
      if (selected) {
        database
          .prepare('UPDATE source_directory_state SET selected = 0 WHERE bucket_id = ?')
          .run(normalizedBucketId);
      }
      database
        .prepare(
          `INSERT INTO source_directory_state
             (bucket_id, directory_path, status, selected, updated_at)
           VALUES (?, ?, ?, ?, ?)
           ON CONFLICT(bucket_id, directory_path) DO UPDATE SET
             status = excluded.status,
             selected = excluded.selected,
             updated_at = excluded.updated_at`,
        )
        .run(
          normalizedBucketId,
          normalizedDirectoryPath,
          normalizedStatus,
          selected ? 1 : 0,
          updatedAt,
        );
      database
        .prepare(
          `INSERT INTO source_bucket_preference (id, last_bucket_id, updated_at)
           VALUES (1, ?, ?)
           ON CONFLICT(id) DO UPDATE SET
             last_bucket_id = excluded.last_bucket_id,
             updated_at = excluded.updated_at`,
        )
        .run(normalizedBucketId, updatedAt);
      database.exec('COMMIT');
    } catch (error) {
      database.exec('ROLLBACK');
      throw error;
    }
    return readBucketDirectoryStateFromDatabase(database, normalizedBucketId);
  });
}

function readBucketDirectoryStateFromDatabase(database, bucketId) {
  const rows = database
    .prepare(
      `SELECT directory_path, status, selected, updated_at
       FROM source_directory_state
       WHERE bucket_id = ?
       ORDER BY directory_path`,
    )
    .all(bucketId);
  const directories = rows.map((row) => ({
    directoryPath: String(row.directory_path),
    status: String(row.status),
    selected: Number(row.selected) === 1,
    updatedAt: String(row.updated_at),
  }));
  return {
    bucketId,
    selectedDirectory: directories.find((directory) => directory.selected)?.directoryPath ?? '',
    directories,
  };
}

function withStateDatabase(databasePath, callback) {
  const resolvedPath = path.resolve(databasePath || resolveDirectoryStateDatabasePath());
  mkdirSync(path.dirname(resolvedPath), { recursive: true });
  const database = new DatabaseSync(resolvedPath);
  try {
    initializeStateDatabase(database);
    return callback(database);
  } finally {
    database.close();
  }
}

function initializeStateDatabase(database) {
  database.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS source_directory_state (
      bucket_id TEXT NOT NULL,
      directory_path TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('not_started', 'incomplete', 'completed')),
      selected INTEGER NOT NULL DEFAULT 0 CHECK(selected IN (0, 1)),
      updated_at TEXT NOT NULL,
      PRIMARY KEY (bucket_id, directory_path)
    );
    CREATE UNIQUE INDEX IF NOT EXISTS source_directory_state_one_selected
      ON source_directory_state(bucket_id)
      WHERE selected = 1;
    CREATE TABLE IF NOT EXISTS source_bucket_preference (
      id INTEGER PRIMARY KEY CHECK(id = 1),
      last_bucket_id TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS retrieval_capture_preference (
      id INTEGER PRIMARY KEY CHECK(id = 1),
      repository TEXT NOT NULL,
      chunk_index INTEGER NOT NULL CHECK(chunk_index >= 0),
      updated_at TEXT NOT NULL
    );
  `);
}
