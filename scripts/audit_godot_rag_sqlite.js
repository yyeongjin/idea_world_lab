/* eslint-disable no-console */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import {
  rankBm25,
  TABLE_CONFIG,
  tokenizeCodeText,
} from '../tools/source-flow-debugger/retrieval.js';
import { loadTableDocuments } from '../tools/source-flow-debugger/sqlite-store.js';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, '..');
const DATABASE_PATH = path.resolve(
  process.argv[2] || path.join(ROOT, 'outputs/godot-rag-sqlite/godot-rag.sqlite3'),
);
const SOURCE_ROOT = path.resolve(process.argv[3] || path.join(ROOT, 'outputs/godot_docs_full'));
const SAMPLE_LIMIT = 60;
const RETRIEVAL_LIMIT = 200;
const REQUIRED_RECALL_AT_10 = 0.95;
const QUERY_FIELDS = Object.freeze({
  docs_chunks: Object.freeze([
    'heading',
    'content',
    'symbol',
    'section_path',
    'code_blocks',
    'api_symbols',
  ]),
  api_mapping: Object.freeze([
    'source_api',
    'target_api',
    'change_type',
    'notes',
    'match_terms',
    'negative_patterns',
  ]),
  label_prototypes: Object.freeze([
    'label',
    'task_type',
    'input_pattern',
    'expected_finding',
    'recommended_action',
    'severity',
    'validator_rules',
  ]),
});

const database = new DatabaseSync(DATABASE_PATH, { readOnly: true });

try {
  const integrityRows = database.prepare('PRAGMA integrity_check').all();
  assert.deepEqual(
    integrityRows.map((row) => row.integrity_check),
    ['ok'],
  );
  assert.equal(database.prepare('PRAGMA foreign_key_check').all().length, 0);

  const sourceAudit = auditSourceDocuments(database);
  const tableAudits = Object.entries(TABLE_CONFIG).map(([table, config]) => {
    return auditTable(database, table, config);
  });
  const embeddingRows = Number(
    database.prepare('SELECT COUNT(*) AS count FROM record_embeddings').get().count,
  );

  const report = {
    database: path.relative(ROOT, DATABASE_PATH),
    integrity: 'ok',
    sourceDocuments: sourceAudit,
    tables: tableAudits,
    embeddings: {
      rows: embeddingRows,
      fullHybridRetrievalReady: embeddingRows > 0,
    },
  };

  console.log(JSON.stringify(report, null, 2));
  if (embeddingRows === 0) {
    console.warn(
      'SQLite lexical retrieval is verified, but hybrid retrieval still needs a real embedding index.',
    );
  }
} finally {
  database.close();
}

function auditSourceDocuments(databaseHandle) {
  const rows = databaseHandle
    .prepare(
      `SELECT source_file, archive_sha256
       FROM source_documents
       WHERE archive_sha256 IS NOT NULL
       ORDER BY source_file`,
    )
    .all();

  for (const row of rows) {
    const sourcePath = path.resolve(SOURCE_ROOT, row.source_file);
    assert.equal(
      sourcePath.startsWith(`${SOURCE_ROOT}${path.sep}`),
      true,
      `source path escaped the source root: ${row.source_file}`,
    );
    assert.equal(fs.existsSync(sourcePath), true, `source document is missing: ${row.source_file}`);
    const actualSha256 = createHash('sha256').update(fs.readFileSync(sourcePath)).digest('hex');
    assert.equal(actualSha256, row.archive_sha256, `source SHA-256 mismatch: ${row.source_file}`);
  }

  return {
    checked: rows.length,
    missing: 0,
    sha256Mismatches: 0,
  };
}

function auditTable(databaseHandle, table, config) {
  const storedRows = Number(
    databaseHandle.prepare(`SELECT COUNT(*) AS count FROM ${config.tableName}`).get().count,
  );
  const ftsRows = Number(
    databaseHandle.prepare(`SELECT COUNT(*) AS count FROM ${config.ftsTable}`).get().count,
  );
  assert.equal(ftsRows, storedRows, `${table} and its FTS index have different row counts`);

  const provenanceCounts = Object.fromEntries(
    databaseHandle
      .prepare(
        `SELECT provenance.verification_status AS status, COUNT(*) AS count
         FROM ${config.tableName} AS records
         JOIN record_provenance AS provenance
           ON provenance.table_name = ?
          AND provenance.record_id = records.${config.idColumn}
         GROUP BY provenance.verification_status
         ORDER BY provenance.verification_status`,
      )
      .all(table)
      .map((row) => [row.status, Number(row.count)]),
  );
  assert.equal(
    Object.values(provenanceCounts).reduce((total, count) => total + count, 0),
    storedRows,
    `${table} contains records without provenance`,
  );

  const verifiedRecords = databaseHandle
    .prepare(
      `SELECT records.${config.idColumn} AS record_id, records.raw_json
       FROM ${config.tableName} AS records
       JOIN record_provenance AS provenance
         ON provenance.table_name = ?
        AND provenance.record_id = records.${config.idColumn}
        AND provenance.verification_status = 'verified'
       ORDER BY records.${config.idColumn}`,
    )
    .all(table)
    .map((row) => ({
      id: String(row.record_id),
      record: JSON.parse(row.raw_json),
    }));
  const retrieval = auditRetrieval(databaseHandle, table, verifiedRecords);
  const excludedUnverifiedRows = auditUnverifiedRows(databaseHandle, table, config);

  return {
    table,
    storedRows,
    ftsRows,
    provenance: provenanceCounts,
    excludedUnverifiedRows,
    retrieval,
  };
}

function auditRetrieval(databaseHandle, table, rows) {
  const documentFrequencies = new Map();
  const prepared = rows.map(({ id, record }) => {
    const tokens = semanticTokens(table, record);
    for (const token of new Set(tokens)) {
      documentFrequencies.set(token, (documentFrequencies.get(token) ?? 0) + 1);
    }
    return { id, tokens };
  });
  const eligible = prepared
    .map((item) => ({
      ...item,
      terms: [...new Set(item.tokens)]
        .sort((left, right) => {
          return (
            documentFrequencies.get(left) - documentFrequencies.get(right) ||
            right.length - left.length ||
            left.localeCompare(right)
          );
        })
        .slice(0, 6),
    }))
    .filter((item) => item.terms.length >= 2);
  const sampleCount = Math.min(SAMPLE_LIMIT, eligible.length);
  const samples = Array.from({ length: sampleCount }, (_, index) => {
    return eligible[Math.floor((index * eligible.length) / sampleCount)];
  });
  let top1 = 0;
  let top10 = 0;

  for (const sample of samples) {
    const query = sample.terms.join(' ');
    const loaded = loadTableDocuments(databaseHandle, table, query, RETRIEVAL_LIMIT);
    assert.equal(loaded.error, undefined, `${table} lexical retrieval failed: ${loaded.error}`);
    for (const document of loaded.documents) {
      assert.equal(document.provenance.verificationStatus, 'verified');
      assert.equal(document.provenance.declaredSha256, document.provenance.archiveSha256);
    }
    const ranked = rankBm25(query, loaded.documents, { limit: RETRIEVAL_LIMIT });
    const targetRank = ranked.findIndex((candidate) => candidate.id === sample.id) + 1;
    top1 += Number(targetRank === 1);
    top10 += Number(targetRank > 0 && targetRank <= 10);
  }

  const recallAt1 = sampleCount ? top1 / sampleCount : 1;
  const recallAt10 = sampleCount ? top10 / sampleCount : 1;
  assert.equal(
    recallAt10 >= REQUIRED_RECALL_AT_10,
    true,
    `${table} recall@10 ${recallAt10.toFixed(3)} is below ${REQUIRED_RECALL_AT_10}`,
  );

  return {
    samples: sampleCount,
    recallAt1,
    recallAt10,
  };
}

function auditUnverifiedRows(databaseHandle, table, config) {
  const rows = databaseHandle
    .prepare(
      `SELECT records.${config.idColumn} AS record_id, records.raw_json
       FROM ${config.tableName} AS records
       JOIN record_provenance AS provenance
         ON provenance.table_name = ?
        AND provenance.record_id = records.${config.idColumn}
        AND provenance.verification_status != 'verified'
       ORDER BY records.${config.idColumn}`,
    )
    .all(table);

  for (const row of rows) {
    const query = semanticTokens(table, JSON.parse(row.raw_json)).slice(0, 12).join(' ');
    if (!query) {
      continue;
    }
    const loaded = loadTableDocuments(databaseHandle, table, query, RETRIEVAL_LIMIT);
    assert.equal(loaded.error, undefined);
    assert.equal(
      loaded.documents.some((document) => document.id === String(row.record_id)),
      false,
      `unverified ${table} record leaked into retrieval: ${row.record_id}`,
    );
  }

  return rows.length;
}

function semanticTokens(table, record) {
  const text = QUERY_FIELDS[table]
    .map((field) => valueToText(record[field]))
    .filter(Boolean)
    .join('\n');
  return tokenizeCodeText(text).filter((token) => {
    return token.length >= 4 && !/^\d+$/u.test(token);
  });
}

function valueToText(value) {
  if (value === null || value === undefined) {
    return '';
  }
  return typeof value === 'string' ? value : JSON.stringify(value);
}
