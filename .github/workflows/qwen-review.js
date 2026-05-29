#!/usr/bin/env node
// Qwen API 기반 PR 리뷰 스크립트
// QWEN_API_KEY + QWEN_MODEL + QWEN_API_ENDPOINT 환경변수 필요

const https = require('https');
const { execSync } = require('child_process');

const API_KEY = process.env.QWEN_API_KEY;
const API_ENDPOINT = process.env.QWEN_API_ENDPOINT || 'https://dashscope.aliyuncs.com/compatible-mode/v1';
const MODEL = process.env.QWEN_MODEL;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const PR_NUMBER = process.env.PR_NUMBER;

if (!API_KEY || !MODEL || !GITHUB_TOKEN || !PR_NUMBER) {
  console.error('Missing required env vars: QWEN_API_KEY, QWEN_MODEL, GITHUB_TOKEN, PR_NUMBER');
  process.exit(1);
}

function httpPost(url, data) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(url);
    const payload = JSON.stringify(data);

    const options = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port || 443,
      path: parsedUrl.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Length': Buffer.byteLength(payload),
      },
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => {
        try {
          resolve(JSON.parse(body));
        } catch {
          reject(new Error(`Non-JSON response: ${body.substring(0, 200)}`));
        }
      });
    });

    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

async function getPRDiff() {
  const url = `https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/pulls/${PR_NUMBER}/files`;
  const output = execSync(`curl -s -H "Authorization: token ${GITHUB_TOKEN}" "${url}"`, { encoding: 'utf8' });
  const files = JSON.parse(output);
  return files.map(f => ({
    filename: f.filename,
    patch: f.patch || '(no diff)',
  }));
}

async function getPRComments() {
  const url = `https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/pulls/${PR_NUMBER}/comments`;
  const output = execSync(`curl -s -H "Authorization: token ${GITHUB_TOKEN}" "${url}"`, { encoding: 'utf8' });
  return JSON.parse(output);
}

async function postPRComment(body) {
  const url = `https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/issues/${PR_NUMBER}/comments`;
  const data = JSON.stringify({ body });

  const parsedUrl = new URL(url);
  const payload = JSON.stringify({ body });

  const options = {
    hostname: parsedUrl.hostname,
    port: parsedUrl.port || 443,
    path: parsedUrl.pathname,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GITHUB_TOKEN}`,
      'Content-Length': Buffer.byteLength(payload),
    },
  };

  const req = https.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => { body += chunk; });
    res.on('end', () => {
      console.log(`Comment posted: ${res.statusCode}`);
    });
  });

  req.on('error', (err) => {
    console.error(`Failed to post comment: ${err.message}`);
  });

  req.write(payload);
  req.end();
}

async function reviewPR() {
  console.log('🤖 Qwen PR Review 시작...');

  let diff = [];
  try {
    diff = await getPRDiff();
  } catch (err) {
    console.error(`Failed to get PR diff: ${err.message}`);
    await postPRComment('⚠️ Could not fetch PR diff. Please check repository permissions.');
    return;
  }

  const existingComments = await getPRComments();
  const qwenComments = existingComments.filter(c => c.body.includes('🤖 Qwen Review'));
  if (qwenComments.length > 0) {
    console.log('Already reviewed by Qwen. Skipping.');
    return;
  }

  if (diff.length === 0) {
    console.log('No file changes detected.');
    return;
  }

  // Build system prompt
  const systemPrompt = `You are a senior code reviewer for a rural farming simulation game (Idea World).
Review the PR diff carefully and provide constructive feedback on:
1. Code quality and readability
2. Bug detection
3. Performance issues
4. Style consistency

Respond in Korean since this is a Korean developer project.
Be specific and mention line numbers when possible.
Use emojis sparingly but make your review visually scannable.`;

  // Build user prompt with diff
  const diffText = diff.map(f => `## ${f.filename}\n\`\`\`\n${f.patch}\n\`\`\``).join('\n\n');
  const userPrompt = `Please review the following PR diff:\n\n${diffText}`;

  console.log('📤 Sending to Qwen API...');

  try {
    const response = await httpPost(`${API_ENDPOINT}/chat/completions`, {
      model: MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 2000,
      temperature: 0.3,
    });

    if (response.choices && response.choices[0]) {
      const reviewText = response.choices[0].message.content;
      const formattedReview = `🤖 **Qwen PR Review**\n\n${reviewText}`;
      await postPRComment(formattedReview);
      console.log('✅ Review posted to PR');
    } else {
      console.error('Unexpected API response:', JSON.stringify(response));
      await postPRComment('⚠️ Qwen API returned unexpected response. Please check the logs.');
    }
  } catch (err) {
    console.error(`Qwen API error: ${err.message}`);
    await postPRComment(`⚠️ Qwen review failed: ${err.message}`);
  }
}

reviewPR();
