import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildClassificationPrompt,
  buildJsonlPrompt,
  buildVerificationPrompt,
  expectedAnswerForExpectation,
  extractJsonObject,
  makeSampleItems,
  normalizeClassification,
  normalizeGeneratedCode,
  normalizeYesNo,
} from './core.js';

test('sample list contains 50 checklist items', () => {
  const items = makeSampleItems();
  assert.equal(items.length, 50);
  assert.equal(items[0].order, 1);
  assert.match(items[0].title, /_ready/);
  assert.equal(items[49].order, 50);
});

test('classification prompt asks for common or separate JSON', () => {
  const prompt = buildClassificationPrompt({ itemTitle: '_ready() 함수 초기화' });
  assert.match(prompt, /common/);
  assert.match(prompt, /separate/);
  assert.match(prompt, /JSON 객체/);
});

test('jsonl prompt includes table purpose and source code', () => {
  const prompt = buildJsonlPrompt({
    itemTitle: '_ready() 함수 초기화',
    tableName: 'docs_chunks',
    expectation: 'positive',
    versionLabel: '공통 코드',
    sourceCode: 'func _ready():\n\tprint("ready")',
  });
  assert.match(prompt, /docs_chunks/);
  assert.match(prompt, /SOURCE_CODE/);
  assert.match(prompt, /func _ready/);
});

test('verification prompt requires yes or no only', () => {
  const prompt = buildVerificationPrompt({
    tableName: 'api_mapping',
    sourceCode: 'move_and_slide(velocity)',
    jsonlText: '{"source_api":"move_and_slide"}',
  });
  assert.match(prompt, /예/);
  assert.match(prompt, /아니오/);
  assert.match(prompt, /네가 알고 있는 Godot 지식은 사용하지 말고/);
});

test('extractJsonObject accepts raw and fenced JSON', () => {
  assert.deepEqual(extractJsonObject('{"a":1}'), { a: 1 });
  assert.deepEqual(extractJsonObject('```json\n{"a":2}\n```'), { a: 2 });
  assert.deepEqual(extractJsonObject('before {"a":{"b":3}} after'), { a: { b: 3 } });
});

test('normalizers reject malformed model output', () => {
  assert.deepEqual(
    normalizeClassification({
      syntax_scope: 'common',
      label: '공통',
      reason: 'same',
    }).syntaxScope,
    'common',
  );
  assert.throws(() => normalizeClassification({ syntax_scope: 'maybe' }));
  assert.throws(() => normalizeGeneratedCode({ source_code: '' }));
});

test('yes no parser and expected answer helper', () => {
  assert.equal(normalizeYesNo('예'), '예');
  assert.equal(normalizeYesNo('아니오\n근거 없음'), '아니오');
  assert.equal(normalizeYesNo('maybe'), '');
  assert.equal(expectedAnswerForExpectation('positive'), '예');
  assert.equal(expectedAnswerForExpectation('negative'), '아니오');
});
