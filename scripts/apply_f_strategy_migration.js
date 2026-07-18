#!/usr/bin/env node

/* eslint-disable no-console */

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const databaseUrl = String(process.env.DATABASE_URL ?? '').trim();
if (!databaseUrl) {
  throw new Error('DATABASE_URL is required');
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const migrationPath = path.join(root, 'infra/postgres/init/005_f_strategy.sql');
const migration = await readFile(migrationPath, 'utf8');
const client = new pg.Client({ connectionString: databaseUrl });

try {
  await client.connect();
  await client.query(migration);
  console.log('F strategy database migration applied.');
} finally {
  await client.end();
}
