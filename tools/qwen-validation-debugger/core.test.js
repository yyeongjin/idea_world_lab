import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildClassificationPrompt,
  buildJsonlPrompt,
  buildVerificationPrompt,
  expectedAnswerForSlot,
  expectedAnswerForVerification,
  extractJsonObject,
  getSlotCase,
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
    versionKey: 'common',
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
    sourceVersionKey: 'godot3',
    targetVersionKey: 'godot4',
    sourceCode: 'move_and_slide(velocity)',
    jsonlText: '{"source_api":"move_and_slide"}',
  });
  assert.match(prompt, /예/);
  assert.match(prompt, /아니오/);
  assert.match(prompt, /JSONL_GENERATED_FROM_CODE_VERSION/);
  assert.match(prompt, /VERIFY_TARGET_CODE_VERSION/);
  assert.match(prompt, /네가 알고 있는 Godot 지식은 사용하지 말고/);
});

test('docs verification prompt rejects similar API evidence for different code behavior', () => {
  const prompt = buildVerificationPrompt({
    tableName: 'docs_chunks',
    sourceVersionKey: 'common',
    targetVersionKey: 'common',
    sourceCode:
      'func _ready():\n\tvar vp_size = get_viewport().get_visible_rect().size\n\tposition = Vector2(vp_size.x / 2, vp_size.y / 2)',
    jsonlText: '{"api_symbols":["Node.get_viewport_rect","Node._ready","Vector2"]}',
  });
  assert.match(prompt, /핵심 동작/);
  assert.match(prompt, /무엇을 계산하고, 어떤 대상에 적용하며/);
  assert.match(prompt, /다른 목적, 다른 대상 객체, 다른 결과/);
  assert.match(prompt, /검색 후보일 뿐 직접 근거가 아니므로/);
  assert.match(prompt, /주변 단서만 맞는 것은 직접 근거가 아니다/);
  assert.match(prompt, /다른 예제 코드를 설명/);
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

test('slot cases separate docs matches from migration-needed matches', () => {
  assert.equal(
    getSlotCase({
      tableName: 'docs_chunks',
      versionKey: 'common',
      expectation: 'positive',
    }).expectedAnswer,
    '예',
  );
  assert.equal(
    getSlotCase({
      tableName: 'api_mapping',
      versionKey: 'godot3',
      expectation: 'positive',
    }).expectedAnswer,
    '예',
  );
  assert.equal(
    getSlotCase({
      tableName: 'api_mapping',
      versionKey: 'godot4',
      expectation: 'positive',
    }).expectedAnswer,
    '아니오',
  );
  assert.match(
    getSlotCase({
      tableName: 'label_prototypes',
      versionKey: 'common',
      expectation: 'positive',
    }).label,
    /공통\/불필요/,
  );
});

test('yes no parser and slot expected answer helper', () => {
  assert.equal(normalizeYesNo('예'), '예');
  assert.equal(normalizeYesNo('```예```'), '예');
  assert.equal(normalizeYesNo('```text\nno\n```'), '아니오');
  assert.equal(normalizeYesNo('아니오\n근거 없음'), '아니오');
  assert.equal(normalizeYesNo('maybe'), '');
  assert.equal(
    expectedAnswerForSlot({
      tableName: 'docs_chunks',
      versionKey: 'common',
      expectation: 'positive',
    }),
    '예',
  );
  assert.equal(
    expectedAnswerForSlot({
      tableName: 'label_prototypes',
      versionKey: 'godot4',
      expectation: 'positive',
    }),
    '아니오',
  );
});

test('verification expected answers compare generated version and target version', () => {
  assert.equal(
    expectedAnswerForVerification({
      tableName: 'docs_chunks',
      sourceVersionKey: 'godot3',
      targetVersionKey: 'godot3',
      expectation: 'positive',
    }),
    '예',
  );
  assert.equal(
    expectedAnswerForVerification({
      tableName: 'docs_chunks',
      sourceVersionKey: 'godot3',
      targetVersionKey: 'godot4',
      expectation: 'positive',
    }),
    '아니오',
  );
  assert.equal(
    expectedAnswerForVerification({
      tableName: 'api_mapping',
      sourceVersionKey: 'godot3',
      targetVersionKey: 'godot3',
      expectation: 'positive',
    }),
    '예',
  );
  assert.equal(
    expectedAnswerForVerification({
      tableName: 'api_mapping',
      sourceVersionKey: 'godot3',
      targetVersionKey: 'godot4',
      expectation: 'positive',
    }),
    '아니오',
  );
  assert.equal(
    expectedAnswerForVerification({
      tableName: 'label_prototypes',
      sourceVersionKey: 'godot4',
      targetVersionKey: 'godot4',
      expectation: 'positive',
    }),
    '아니오',
  );
});
