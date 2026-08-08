#!/usr/bin/env node

/* eslint-disable no-console */

import { readFile, writeFile } from 'node:fs/promises';
import process from 'node:process';
import { evaluateRetrievalRun } from '../tools/source-flow-debugger/retrieval-evaluation.js';

const options = parseArguments(process.argv.slice(2));
if (!options.run || !options.qrels) {
  console.error(
    'Usage: node scripts/evaluate_source_flow_retrieval.js --run <audit.json> --qrels <qrels.json> [--out <evaluation.json>]',
  );
  process.exitCode = 1;
} else {
  const [run, qrels] = await Promise.all([readJson(options.run), readJson(options.qrels)]);
  if (!Array.isArray(run.chunks)) {
    throw new Error('run JSON must contain a chunks array');
  }
  if (run.chunks.some((chunk) => !chunk.chunkId)) {
    throw new Error(
      'run JSON predates qrels evaluation and has no stable chunkId; download a new audit from 8510',
    );
  }
  const evaluation = evaluateRetrievalRun(run.chunks, qrels);
  const output = `${JSON.stringify(evaluation, null, 2)}\n`;
  if (options.out) {
    await writeFile(options.out, output, 'utf8');
    console.log(`Wrote retrieval evaluation to ${options.out}`);
  } else {
    process.stdout.write(output);
  }
}

async function readJson(filePath) {
  return JSON.parse(await readFile(filePath, 'utf8'));
}

function parseArguments(args) {
  const options = {};
  for (let index = 0; index < args.length; index += 1) {
    const name = args[index];
    if (!['--run', '--qrels', '--out'].includes(name)) {
      throw new Error(`unsupported argument: ${name}`);
    }
    const value = args[index + 1];
    if (!value || value.startsWith('--')) {
      throw new Error(`${name} requires a value`);
    }
    options[name.slice(2)] = value;
    index += 1;
  }
  return options;
}
