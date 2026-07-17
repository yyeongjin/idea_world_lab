import assert from 'node:assert/strict';
import test from 'node:test';
import { LANGUAGES } from './journal.js';
import { selectPreferredLanguage } from './locale.js';

test('selects supported browser languages', () => {
  assert.equal(selectPreferredLanguage('ko-KR,ko;q=0.9', LANGUAGES), 'ko');
  assert.equal(selectPreferredLanguage('en-GB,en;q=0.9', LANGUAGES), 'en');
  assert.equal(selectPreferredLanguage('ja-JP,ja;q=0.9', LANGUAGES), 'ja');
  assert.equal(selectPreferredLanguage('zh-TW,zh;q=0.9', LANGUAGES), 'zh');
  assert.equal(selectPreferredLanguage('pt-PT,pt;q=0.9', LANGUAGES), 'pt-BR');
});

test('honors quality weights and ignores disabled languages', () => {
  assert.equal(selectPreferredLanguage('de;q=0.5,fr;q=0.9', LANGUAGES), 'fr');
  assert.equal(selectPreferredLanguage('ko;q=0,en;q=0.8', LANGUAGES), 'en');
});

test('falls back to English for missing or unsupported languages', () => {
  assert.equal(selectPreferredLanguage('', LANGUAGES), 'en');
  assert.equal(selectPreferredLanguage('nl-NL,nl;q=0.9', LANGUAGES), 'en');
  assert.equal(selectPreferredLanguage('*', LANGUAGES), 'en');
});
