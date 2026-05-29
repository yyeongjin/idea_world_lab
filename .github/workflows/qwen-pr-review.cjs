#!/usr/bin/env node
'use strict';

/**
 * Qwen AI PR Review Script
 * 
 * Fetches PR diff via GitHub REST API, sends to Qwen API (OpenAI-compatible),
 * and posts AI review comments back to the PR.
 * 
 * Environment Variables:
 *   QWEN_API_KEY        - Qwen API key (required)
 *   QWEN_API_ENDPOINT   - OpenAI-compatible endpoint (default: DashScope intl)
 *   QWEN_MODEL          - Model name (default: qwen-plus)
 *   GITHUB_TOKEN        - GitHub token (required, built-in from workflow)
 *   PR_NUMBER           - Pull request number (required, from workflow)
 *   REPOSITORY          - GitHub repo in owner/repo format (required, from workflow)
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// --- Configuration from environment variables ---
const QWEN_API_KEY = process.env.QWEN_API_KEY;
const QWEN_API_ENDPOINT = process.env.QWEN_API_ENDPOINT || 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1';
const QWEN_MODEL = process.env.QWEN_MODEL || 'qwen-plus';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const PR_NUMBER = parseInt(process.env.PR_NUMBER, 10);
const REPOSITORY = process.env.REPOSITORY;

if (!QWEN_API_KEY) {
  console.error('❌ QWEN_API_KEY is not set');
  process.exit(1);
}
if (!GITHUB_TOKEN) {
  console.error('❌ GITHUB_TOKEN is not set');
  process.exit(1);
}
if (!PR_NUMBER || isNaN(PR_NUMBER)) {
  console.error('❌ PR_NUMBER is not set or invalid');
  process.exit(1);
}
if (!REPOSITORY) {
  console.error('❌ REPOSITORY is not set (use owner/repo format)');
  process.exit(1);
}

// --- Constants ---
const MAX_DIFF_SIZE = 50_000; // characters per file diff before truncation
const MAX_TOTAL_FILES = 15; // maximum files to include in review
const COMMENT_HEADER = '## 🤖 Qwen AI Code Review';
const COMMENT_FOOTER = '\n---\n*Powered by [Qwen API](https://qwenlm.github.io/) via GitHub Actions*';
const MAX_RETRIES = 3;
const RETRY_BASE_DELAY_MS = 1000;

// --- HTTP helper using built-in `https` module (supports GET and POST) ---
function httpsRequest(urlStr, method, body, extraHeaders = {}) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(urlStr);

    const options = {
      hostname: parsedUrl.hostname,
      port: parsedUrl.port || 443,
      path: parsedUrl.pathname + parsedUrl.search,
      method: method,
      headers: {
        'User-Agent': 'qwen-pr-review',
        ...extraHeaders,
      },
    };

    // POST/PATCH requests need Content-Type and body
    if ((method === 'POST' || method === 'PATCH') && body !== null && body !== undefined) {
      options.headers['Content-Type'] = 'application/json';
    }

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const parsedBody = (() => {
            try { return JSON.parse(data); } catch { return data; }
          })();
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve({ statusCode: res.statusCode, body: parsedBody });
          } else {
            reject(new Error(`HTTP ${res.statusCode}: ${typeof parsedBody === 'string' ? parsedBody : JSON.stringify(parsedBody).substring(0, 500)}`));
          }
        } catch (parseErr) {
          reject(new Error(`HTTP ${res.statusCode}: ${data.substring(0, 500)}`));
        }
      });
    });

    req.on('error', reject);
    req.setTimeout(30000, () => {
      req.destroy(new Error('Request timeout (30s)'));
    });

    if ((method === 'POST' || method === 'PATCH') && body !== null && body !== undefined) {
      const postData = JSON.stringify(body);
      req.write(postData);
    }

    req.end();
  });
}

// POST helper
function httpsPost(urlStr, body, headers = {}) {
  return httpsRequest(urlStr, 'POST', body, headers);
}

// GET helper
function httpsGet(urlStr, headers = {}) {
  return httpsRequest(urlStr, 'GET', null, headers);
}

// PATCH helper
function httpsPatch(urlStr, body, headers = {}) {
  return httpsRequest(urlStr, 'PATCH', body, headers);
}

// --- Retry wrapper with exponential backoff ---
async function retry(fn, label) {
  let lastError;
  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      console.log(`[${label}] Attempt ${attempt}/${MAX_RETRIES} failed: ${err.message}`);
      if (attempt < MAX_RETRIES) {
        const delay = RETRY_BASE_DELAY_MS * Math.pow(2, attempt - 1);
        console.log(`[${label}] Retrying in ${delay}ms...`);
        await new Promise((r) => setTimeout(r, delay));
      }
    }
  }
  throw lastError;
}

// --- Fetch PR diff (follows 302 redirects from GitHub) ---
async function fetchPRDiff() {
  // GitHub's /pulls/{number}/diff returns 302 → need to follow to .diff URL
  const url = `https://github.com/${REPOSITORY}/pull/${PR_NUMBER}.diff`;
  console.log(`📥 Fetching PR #${PR_NUMBER} diff from GitHub...`);
  console.log(`   Token: [REDACTED]`);
  console.log(`   URL: ${url}`);

  let redirectCount = 0;
  const maxRedirects = 5;

  return new Promise((resolve, reject) => {
    const fetchData = (currentUrl, headers) => {
      if (redirectCount >= maxRedirects) {
        reject(new Error('Too many redirects'));
        return;
      }

      const parsedUrl = new URL(currentUrl);
      const options = {
        hostname: parsedUrl.hostname,
        port: parsedUrl.port || 443,
        path: parsedUrl.pathname + parsedUrl.search,
        method: 'GET',
        headers: {
          'User-Agent': 'qwen-pr-review',
          'Authorization': `Bearer ${GITHUB_TOKEN}`,
          ...headers,
        },
      };

      const req = https.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => { data += chunk; });
        res.on('end', () => {
          // 302 redirect - follow Location header
          if (res.statusCode === 302 || res.statusCode === 301) {
            redirectCount++;
            const location = res.headers.location;
            if (location) {
              console.log(`   Redirect ${redirectCount}: ${currentUrl} → ${location}`);
              fetchData(location);
            } else {
              reject(new Error(`Redirect without Location header: ${res.statusCode}`));
            }
            return;
          }

          if (res.statusCode === 200) {
            console.log(`   ✅ Diff fetched successfully (${data.length} bytes)`);
            resolve(data);
          } else {
            reject(new Error(`GitHub returned ${res.statusCode}: ${data.substring(0, 200)}`));
          }
        });
      });

      req.on('error', reject);
      req.setTimeout(30000, () => {
        req.destroy(new Error('Request timeout (30s)'));
      });
      req.end();
    };

    fetchData(url);
  });
}

// --- Parse diff into per-file chunks ---
function parseDiffIntoChunks(diff) {
  const chunks = [];
  
  // Split by file boundaries: lines starting with "diff --git"
  const fileRegex = /^diff --git a\/.+ b\/.+$/gm;
  let lastIndex = 0;
  const matches = [...diff.matchAll(fileRegex)];

  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].index;
    const end = i + 1 < matches.length ? matches[i + 1].index : diff.length;
    let fileChunk = diff.slice(start, end);

    // Truncate oversized file diffs
    if (fileChunk.length > MAX_DIFF_SIZE) {
      fileChunk = fileChunk.slice(0, MAX_DIFF_SIZE) + `\n... (truncated, ${fileChunk.length} chars total) ...`;
    }

    // Extract filename from header
    const fileMatch = matches[i][0].match(/a\/(.+) b\/(.+)/);
    const filename = fileMatch ? fileMatch[2] : 'unknown';

    // Skip non-code files
    const codeExtensions = ['.js', '.ts', '.jsx', '.tsx', '.py', '.go', '.rs', '.java', '.c', '.cpp', '.h', '.css', '.html', '.json', '.yaml', '.yml', '.toml', '.sh', '.md', '.txt'];
    const ext = path.extname(filename).toLowerCase();
    if (!codeExtensions.includes(ext) && !filename.endsWith('.env')) continue;

    // Enforce file budget only after filtering non-code files
    if (chunks.length >= MAX_TOTAL_FILES) break;

    chunks.push({ filename, content: fileChunk });
  }

  return chunks;
}

// --- Build prompt for Qwen ---
function buildPrompt(chunks) {
  const systemPrompt = `You are a senior code reviewer for a Node.js-based web tool project. 
Review the PR diff carefully and provide constructive feedback on:
1. **Correctness**: Logic errors, edge cases, potential bugs
2. **Security**: Injection vulnerabilities, auth issues, secrets exposure
3. **Performance**: Inefficient algorithms, unnecessary operations, memory concerns
4. **Code Quality**: Readability, naming conventions, DRY violations, consistency
5. **Testing**: Missing test coverage suggestions

Respond in English. Be specific and mention file paths when possible.
Use emojis sparingly but make your review visually scannable.
Format your response as a GitHub-flavored markdown comment.

Structure:
- Start with a brief 1-2 sentence summary of the PR
- List issues by severity: 🔴 Critical, 🟡 Warning, 🔵 Suggestion, ℹ️ Info
- For each issue: file path, line number (if available), description, and suggested fix
- End with an overall assessment (positive note + recommendation)`;

  let userContent = '# 📋 Pull Request Diff Review\n\n';

  for (const chunk of chunks) {
    userContent += `## File: \`${chunk.filename}\`\n\n\`\`\`\n${chunk.content}\n\`\`\`\n\n`;
  }

  userContent += `\n---\n**Note:** Please review the above changes. Focus on 🔴 Critical and 🟡 Warning issues.`;

  return { systemPrompt, userContent };
}

// --- Call Qwen API (OpenAI-compatible endpoint) ---
async function callQwenAPI(chunks) {
  const { systemPrompt, userContent } = buildPrompt(chunks);
  const url = `${QWEN_API_ENDPOINT}/chat/completions`;

  const requestBody = {
    model: QWEN_MODEL,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userContent },
    ],
    temperature: 0.2,
    max_tokens: 8192,
  };

  console.log(`🤖 Calling Qwen API: ${url} (model: ${QWEN_MODEL})`);
  console.log(`   System prompt length: ${systemPrompt.length} chars`);
  console.log(`   User prompt length: ${userContent.length} chars`);

  const result = await retry(() => httpsPost(url, requestBody), 'Qwen API');

  console.log(`   ✅ Qwen API response received`);
  console.log(`   Status: ${result.statusCode}`);
  console.log(`   Response structure: ${JSON.stringify(result.body).substring(0, 500)}`);

  if (result.statusCode !== 200) {
    throw new Error(`Qwen API returned ${result.statusCode}: ${JSON.stringify(result.body)}`);
  }

  if (!result.body.choices || !result.body.choices[0]) {
    throw new Error('No choices in API response: ' + JSON.stringify(result.body));
  }

  const choice = result.body.choices[0];
  let content = choice.message?.content;

  // Qwen API may put response in reasoning_content instead of content
  if ((!content || content.trim() === '') && choice.message?.reasoning_content) {
    console.log(`   ⚠️ content empty, using reasoning_content`);
    content = choice.message.reasoning_content;
  }

  if (!content || content.trim() === '') {
    console.log(`   ⚠️ API returned empty content (both content and reasoning_content), using fallback review`);
    return `## Summary\n\n- **Files changed**: ${chunks.length}\n- **Total lines changed**: ${chunks.reduce((sum, c) => sum + c.content.split('\n').length, 0)}\n\nAI review completed but returned empty response.`;
  }

  return content;
}

// --- Check for existing Qwen review comment (deduplication) ---
async function findExistingReviewComment() {
  const url = `https://api.github.com/repos/${REPOSITORY}/issues/${PR_NUMBER}/comments`;

  const result = await retry(() => httpsGet(url, {
    'Accept': 'application/vnd.github.v3+json',
    'Authorization': `Bearer ${GITHUB_TOKEN}`,
  }), 'GitHub comments');

  if (result.statusCode !== 200) {
    console.log(`⚠️ Could not fetch existing comments (${result.statusCode}), will create new.`);
    return null;
  }

  const comments = result.body;
  if (!Array.isArray(comments)) return null;

  for (const comment of comments) {
    if (comment && typeof comment.body === 'string' && comment.body.startsWith(COMMENT_HEADER)) {
      console.log(`✅ Found existing Qwen review comment (ID: ${comment.id})`);
      return comment;
    }
  }

  return null;
}

// --- Update or create PR comment ---
async function postReviewComment(commentBody) {
  const existing = await findExistingReviewComment();

  if (existing) {
    // Update existing comment to avoid duplicates
    const url = `https://api.github.com/repos/${REPOSITORY}/issues/comments/${existing.id}`;
    console.log(`📝 Updating existing review comment (ID: ${existing.id})`);

    await retry(() => httpsPatch(url, { body: commentBody }, {
      'Accept': 'application/vnd.github.v3+json',
      'Authorization': `Bearer ${GITHUB_TOKEN}`,
    }), 'Update comment');
  } else {
    // Create new comment
    const url = `https://api.github.com/repos/${REPOSITORY}/issues/${PR_NUMBER}/comments`;
    console.log('📝 Creating new review comment');

    await retry(() => httpsPost(url, { body: commentBody }, {
      'Accept': 'application/vnd.github.v3+json',
      'Authorization': `Bearer ${GITHUB_TOKEN}`,
    }), 'Create comment');
  }
}

// --- Main ---
async function main() {
  console.log('=== 🤖 Qwen AI PR Review Starting ===');
  console.log(`📂 Repository: ${REPOSITORY}`);
  console.log(`🔢 PR Number: ${PR_NUMBER}`);
  console.log(`🧠 Model: ${QWEN_MODEL}`);
  console.log(`🌐 Endpoint: ${QWEN_API_ENDPOINT}`);
  console.log('=====================================\n');

  try {
    // Step 1: Fetch PR diff
    const diff = await fetchPRDiff();

    if (!diff || diff.length === 0) {
      console.log('⚠️ No diff found. Skipping review.');
      process.exit(0);
    }

    console.log(`📊 PR diff size: ${diff.length} characters\n`);

    // Step 2: Parse diff into per-file chunks
    const chunks = parseDiffIntoChunks(diff);

    if (chunks.length === 0) {
      console.log('⚠️ No code files found in diff. Skipping review.');
      process.exit(0);
    }

    console.log(`📄 Parsed ${chunks.length} code files for review:\n`);
    chunks.forEach(c => console.log(`   - ${c.filename}`));
    console.log('');

    // Step 3: Call Qwen API
    const reviewText = await callQwenAPI(chunks);

    // Step 4: Clean up the review text (strip markdown code fence if LLM wraps it)
    let cleaned = reviewText
      .replace(/^```markdown\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    const finalComment = `${COMMENT_HEADER}\n\n${cleaned}${COMMENT_FOOTER}`;

    // Step 5: Post comment
    console.log('\n💬 Posting review comment to PR...');
    await postReviewComment(finalComment);

    console.log('\n=== ✅ Qwen AI PR Review Complete ===');

    // Write output for GitHub Actions (optional, for debugging)
    const outputFile = process.env.GITHUB_OUTPUT;
    if (outputFile) {
      fs.writeFileSync(outputFile, `review_status=success\n`, 'utf-8');
    }

  } catch (err) {
    console.error(`\n❌ Review failed: ${err.message}`);
    console.error(err.stack);
    
    // Write error status for GitHub Actions
    const outputFile = process.env.GITHUB_OUTPUT;
    if (outputFile) {
      fs.writeFileSync(outputFile, `review_status=failure\nreview_error=${encodeURIComponent(err.message)}\n`, 'utf-8');
    }
    
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('❌ Unexpected failure:', err);
  process.exit(1);
});
