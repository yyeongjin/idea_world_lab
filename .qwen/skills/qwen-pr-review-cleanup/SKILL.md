---
name: qwen-pr-review-cleanup
description: Fix CI failures when using Qwen API for PR reviews — replace https module with fetch(), increase timeout, remove application/json header
source: auto-skill
extracted_at: '2026-05-29T03:34:35.833Z'
---

## Problem
CI workflow using Qwen API (DashScope/OpenAI-compatible) for PR reviews fails with `Request timeout (30s)`. The root cause is not the timeout value alone — it's that the code manually constructs `https` requests with `Content-Type: application/json` header, which causes the Qwen API to behave differently (sometimes returning a smaller/slower response).

## Solution

### 1. Use Node.js built-in `fetch()` instead of `https` module

People calling Qwen API via GitHub Actions typically use the native `fetch()` — it handles JSON serialization automatically, doesn't require manual `Content-Type` header, and avoids the 30s timeout issue.

**Bad (https module):**
```js
const https = require('https');

function httpsPost(urlStr, body, headers = {}) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => resolve({ statusCode: res.statusCode, body: JSON.parse(data) }));
    });
    req.on('error', reject);
    req.setTimeout(30000, () => req.destroy(new Error('timeout')));
    if (body !== null) {
      req.setHeader('Content-Type', 'application/json');  // ← causes issues
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}
```

**Good (fetch):**
```js
async function apiPost(urlStr, body, headers = {}) {
  const opts = {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${GITHUB_TOKEN}`,
      ...headers,
    },
    body: JSON.stringify(body),
    // DO NOT set Content-Type — fetch() sets it automatically
  };
  const res = await fetch(urlStr, opts);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  }
  return await res.json();
}
```

### 2. Set timeout to 5 minutes (300 seconds)

Qwen API with `max_tokens: 8192` can take 1-3 minutes. GitHub Actions job timeout should be at least 15 minutes.

**fetch timeout (Node 22+ supports AbortController):**
```js
const controller = new AbortController();
const timeoutId = setTimeout(() => controller.abort(), 300_000); // 5 minutes
try {
  const res = await fetch(url, { signal: controller.signal, ... });
  // ...
} finally {
  clearTimeout(timeoutId);
}
```

### 3. Remove `Content-Type: application/json` header

Qwen API does NOT require `Content-Type: application/json`. In fact, omitting it is the standard pattern used by Qwen's own Node.js SDK (`qwen-api`) and most GitHub Actions examples. `fetch()` sets it automatically when `body` is a string.

### 4. Remove Content-Length (let fetch handle it)

The `https` module requires manual `Content-Length` calculation. `fetch()` calculates it automatically from `JSON.stringify(body).length`.

### 5. Use retry with exponential backoff (same as before)

Keep the retry wrapper — DashScope can return 503 or rate-limited responses.

```js
async function retryWithBackoff(fn, maxRetries = 3, baseDelay = 1000) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === maxRetries - 1) throw err;
      const delay = baseDelay * Math.pow(2, i);
      await new Promise(r => setTimeout(r, delay));
    }
  }
}
```

## Checklist for Qwen API CI scripts

- [ ] Use `fetch()` — not `https` module
- [ ] Set 5-minute timeout via `AbortController`
- [ ] Set 15-minute `timeout-minutes` on the GitHub Actions job
- [ ] Do NOT set `Content-Type: application/json` manually
- [ ] Do NOT set `Content-Length` manually
- [ ] Keep retry logic with exponential backoff (3 retries, 1s base delay)
- [ ] Use `GITHUB_TOKEN` (from `${{ secrets.GITHUB_TOKEN }}`) for GitHub API calls
- [ ] Redact GITHUB_TOKEN from logs (never `${GITHUB_TOKEN?.substring(0,10)}`)
