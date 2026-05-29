#!/usr/bin/env node
// Qwen API 기반 PR 리뷰 스크립트
// 환경변수: QWEN_API_KEY, QWEN_API_ENDPOINT, QWEN_MODEL, GITHUB_TOKEN, PR_NUMBER, GITHUB_REPOSITORY

const API_KEY = process.env.QWEN_API_KEY;
const API_ENDPOINT = process.env.QWEN_API_ENDPOINT;
const MODEL = process.env.QWEN_MODEL;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const PR_NUMBER = process.env.PR_NUMBER;
const GITHUB_REPOSITORY = process.env.GITHUB_REPOSITORY;

if (!API_KEY || !API_ENDPOINT || !MODEL || !GITHUB_TOKEN || !PR_NUMBER || !GITHUB_REPOSITORY) {
  console.error('❌ Missing required env vars');
  console.error(`  QWEN_API_KEY: ${API_KEY ? '✅' : '❌'}`);
  console.error(`  QWEN_API_ENDPOINT: ${API_ENDPOINT ? '✅' : '❌'}`);
  console.error(`  QWEN_MODEL: ${MODEL ? '✅' : '❌'}`);
  console.error(`  GITHUB_TOKEN: ${GITHUB_TOKEN ? '✅' : '❌'}`);
  console.error(`  PR_NUMBER: ${PR_NUMBER ? '✅' : '❌'}`);
  console.error(`  GITHUB_REPOSITORY: ${GITHUB_REPOSITORY ? '✅' : '❌'}`);
  process.exit(1);
}

// ────────────────── HTTP ──────────────────

async function fetchJSON(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    const data = await res.json();
    return { ok: res.ok, status: res.status, data };
  } finally {
    clearTimeout(timeout);
  }
}

// ────────────────── GitHub API ──────────────────

async function getPRFiles() {
  const url = `https://api.github.com/repos/${GITHUB_REPOSITORY}/pulls/${PR_NUMBER}/files`;
  const { data, ok } = await fetchJSON(url, {
    headers: { Authorization: `token ${GITHUB_TOKEN}`, Accept: 'application/vnd.github.v3+json' },
  });
  if (!ok) throw new Error(`GitHub API ${data.message || ''}`);
  return data.map(f => ({ filename: f.filename, patch: f.patch || '(no diff)' }));
}

async function getPRComments() {
  const url = `https://api.github.com/repos/${GITHUB_REPOSITORY}/issues/${PR_NUMBER}/comments`;
  const { data, ok } = await fetchJSON(url, {
    headers: { Authorization: `token ${GITHUB_TOKEN}`, Accept: 'application/vnd.github.v3+json' },
  });
  if (!ok) throw new Error(`GitHub API ${data.message || ''}`);
  return data;
}

async function postPRComment(body) {
  const url = `https://api.github.com/repos/${GITHUB_REPOSITORY}/issues/${PR_NUMBER}/comments`;
  const { ok, data } = await fetchJSON(url, {
    method: 'POST',
    headers: {
      Authorization: `token ${GITHUB_TOKEN}`,
      Accept: 'application/vnd.github.v3+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ body }),
  });
  if (!ok) throw new Error(`Comment failed: ${data.message || ''}`);
}

// ────────────────── Qwen API ──────────────────

async function callQwen(messages) {
  const url = `${API_ENDPOINT}/chat/completions`;
  const { data, ok } = await fetchJSON(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      max_tokens: 2500,
      temperature: 0.2,
    }),
  });

  if (!ok) {
    const errMsg = data?.error?.message || data?.message || 'Unknown error';
    throw new Error(`Qwen API ${data?.error?.type || data?.code || ''}: ${errMsg}`);
  }

  const choice = data?.choices?.[0];
  if (!choice) throw new Error('No choice in response');
  return choice.message.content;
}

// ────────────────── Review ──────────────────

async function reviewPR() {
  console.log('🤖 Qwen PR Review 시작...');
  console.log(`   Model: ${MODEL}`);
  console.log(`   Endpoint: ${API_ENDPOINT}`);
  console.log(`   PR: #${PR_NUMBER}`);

  // 1. 파일 변경량 확인
  let diff = [];
  try {
    diff = await getPRFiles();
  } catch (err) {
    console.error(`❌ PR diff fetch 실패: ${err.message}`);
    await postPRComment('⚠️ PR diff를 불러오지 못했습니다. 레포지토리 권한을 확인하세요.');
    return;
  }

  if (diff.length === 0) {
    console.log('ℹ️ 변경된 파일이 없습니다.');
    return;
  }

  // 2. 중복 리뷰 방지
  try {
    const comments = await getPRComments();
    const hasReview = comments.some(c => c.body.includes('🤖 Qwen Review'));
    if (hasReview) {
      console.log('ℹ️ 이미 Qwen 리뷰가 존재합니다. 건너뜁니다.');
      return;
    }
  } catch (err) {
    console.error(`⚠️ 기존 리뷰 확인 실패 (지속 진행): ${err.message}`);
  }

  // 3. diff 텍스트 빌드
  const totalLines = diff.reduce((sum, f) => {
    const added = (f.patch.match(/\+[^+]/g) || []).length;
    return sum + added;
  }, 0);

  if (totalLines > 5000) {
    console.log(`⚠️ 변경량이 많습니다 (${totalLines} 라인). 일부만 리뷰합니다.`);
  }

  const diffText = diff
    .slice(0, 20) // 최대 20개 파일만 처리
    .map(f => `### ${f.filename}\n\`\`\`\n${f.patch}\n\`\`\``)
    .join('\n\n');

  // 4. Qwen API 호출
  const systemPrompt = `You are a senior code reviewer for Idea World — a rural farming simulation game inspired by Stardew Valley.

Review the PR diff and provide feedback on:
1. **Bugs & Logic** — incorrect conditionals, off-by-one, missing edge cases
2. **Readability** — naming, comments, complexity
3. **Style** — consistency with project conventions (ES modules, single quotes, 2-space indent)
4. **Safety** — no secrets logged, no unvalidated API calls

Rules:
- Respond in Korean (this is a Korean developer project)
- Be specific — mention line numbers when possible
- Prioritize real bugs over style nitpicks
- Keep it scannable: use bullet points and bold headers
- Maximum 500 characters — be concise`;

  console.log('📤 Qwen API 호출 중...');

  try {
    const reviewText = await callQwen([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `PR 리뷰해주세요.\n\n${diffText}` },
    ]);

    const formattedReview = `🤖 **Qwen PR Review**

${reviewText}`;

    await postPRComment(formattedReview);
    console.log('✅ PR에 리뷰 댓글 등록 완료');
  } catch (err) {
    console.error(`❌ Qwen API 에러: ${err.message}`);
    try {
      await postPRComment(`⚠️ Qwen 리뷰 실패: ${err.message}`);
    } catch (e) {
      console.error('❌ 댓글 등록도 실패했습니다:', e.message);
    }
  }
}

reviewPR();
