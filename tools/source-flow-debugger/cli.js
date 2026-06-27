#!/usr/bin/env node

/* eslint-disable no-console */

import { readFile } from 'node:fs/promises';
import process from 'node:process';
import { analyzeSourceFlow } from './flow.js';

const DEFAULT_PROMPT =
  '이 프로젝트가 Godot 3인지 Godot 4인지 확인하고, 필요한 경우 변환 근거를 찾아줘.';

process.stdout.on('error', (error) => {
  if (error.code === 'EPIPE') {
    process.exit(0);
  }
  throw error;
});

async function main() {
  const inputPath = process.argv[2];
  const userPrompt = process.argv[3] ?? DEFAULT_PROMPT;
  const sourceText = inputPath ? await readFile(inputPath, 'utf8') : await readStdin();
  const result = analyzeSourceFlow({ sourceText, userPrompt });
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
}

function readStdin() {
  return new Promise((resolve, reject) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => {
      data += chunk;
    });
    process.stdin.on('end', () => resolve(data));
    process.stdin.on('error', reject);
  });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
