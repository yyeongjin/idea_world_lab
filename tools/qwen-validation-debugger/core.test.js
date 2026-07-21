import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildClassificationPrompt,
  buildCodePrompt,
  buildCodeVerificationPrompt,
  buildJsonlPrompt,
  buildQwenRequestPayload,
  buildVerificationPrompt,
  assertResponseMatchesSchema,
  CLASSIFICATION_RESPONSE_SCHEMA,
  CODE_RESPONSE_SCHEMA,
  expectedAnswerForSlot,
  expectedAnswerForVerification,
  extractJsonObject,
  getDeterministicVerificationAnswer,
  getContrastItemTitle,
  getSlotCase,
  getStableSeed,
  hasSourceLineComments,
  JSONL_RESPONSE_SCHEMAS,
  makeSampleItems,
  normalizeClassification,
  normalizeGeneratedCode,
  normalizeYesNo,
  TABLE_DEFINITIONS,
  validateGeneratedJsonlEvidence,
} from './core.js';
import {
  getValidationVersions,
  hasExtendsDeclaration,
  hasGodotValidationFailure,
} from './godot-validator.js';

test('sample list contains 50 checklist items', () => {
  const items = makeSampleItems();
  assert.equal(items.length, 50);
  assert.equal(items[0].order, 1);
  assert.match(items[0].title, /_ready/);
  assert.equal(items[49].order, 50);
});

test('generation seeds are stable while varying by item version and attempt', () => {
  const seed = getStableSeed('item-a', 'separate', 'godot3', '1');
  assert.equal(seed, getStableSeed('item-a', 'separate', 'godot3', '1'));
  assert.notEqual(seed, getStableSeed('item-b', 'separate', 'godot3', '1'));
  assert.notEqual(seed, getStableSeed('item-a', 'separate', 'godot4', '1'));
  assert.notEqual(seed, getStableSeed('item-a', 'separate', 'godot3', '2'));
});

test('negative JSONL contrast item minimizes title-token overlap', () => {
  const items = makeSampleItems();
  const current = items[42].title;
  const selected = getContrastItemTitle(current);
  const tokens = (title) =>
    new Set(
      title
        .toLowerCase()
        .match(/[a-z0-9가-힣]+/g)
        ?.filter((token) => token.length > 1) ?? [],
    );
  const currentTokens = tokens(current);
  const overlap = (title) =>
    [...tokens(title)].filter((token) => currentTokens.has(token)).length;
  const minimum = Math.min(
    ...items.filter(({ title }) => title !== current).map(({ title }) => overlap(title)),
  );
  assert.equal(overlap(selected), minimum);
  assert.notEqual(selected, current);
  assert.notEqual(getContrastItemTitle('custom validation item'), 'custom validation item');

  const prompt = buildJsonlPrompt({
    itemTitle: current,
    tableName: 'api_mapping',
    expectation: 'negative',
    versionKey: 'migration',
    versionLabel: 'Godot 3 -> Godot 4',
    sourceCode: 'SOURCE_SENTINEL',
    targetCode: 'TARGET_SENTINEL',
  });
  assert.match(prompt, /NEGATIVE_TEST_ITEM/);
  assert.equal(prompt.includes(selected), true);
  assert.doesNotMatch(prompt, /SOURCE_SENTINEL|TARGET_SENTINEL/);
  assert.match(prompt, /현재 코드는 생성 모델에 제공하지 않는다/);
});

test('classification prompt asks for common or separate JSON', () => {
  const prompt = buildClassificationPrompt({ itemTitle: '_ready() 함수 초기화' });
  assert.match(prompt, /common/);
  assert.match(prompt, /separate/);
  assert.match(prompt, /소유 클래스, 호출 인자, 반환값 처리/);
  assert.match(prompt, /한 줄이라도 버전별 수정이 필요하면 "separate"/);
  assert.match(prompt, /JSON 객체/);
});

test('code prompt does not reuse model-generated classification prose', () => {
  const prompt = buildCodePrompt({
    itemTitle: '플레이어 이동',
    syntaxScope: 'separate',
    targetVersion: 'godot3',
    classificationReason: 'CLASSIFICATION_REASON_MUST_NOT_LEAK',
    godot3Focus: 'GODOT3_FOCUS_MUST_NOT_LEAK',
    godot4Focus: 'GODOT4_FOCUS_MUST_NOT_LEAK',
  });
  assert.doesNotMatch(prompt, /CLASSIFICATION_REASON_MUST_NOT_LEAK/);
  assert.doesNotMatch(prompt, /GODOT3_FOCUS_MUST_NOT_LEAK/);
  assert.doesNotMatch(prompt, /GODOT4_FOCUS_MUST_NOT_LEAK/);
  assert.match(prompt, /Godot 3.x에서 실제로 유효한 문법과 API만/);
  assert.match(prompt, /반대 버전 전용 클래스/);
  assert.match(prompt, /실제 Godot 3.x 엔진 검사에서 오류 없이 통과/);
  assert.doesNotMatch(prompt, /remote func|@rpc|rpc_config/);
  assert.match(prompt, /같은 기능과 같은 실행 흐름/);
});

test('Godot 4 code prompt uses Godot 3 code as its reference pair', () => {
  const prompt = buildCodePrompt({
    itemTitle: '플레이어 이동',
    syntaxScope: 'separate',
    targetVersion: 'godot4',
    referenceCode: 'REFERENCE_GODOT3_SENTINEL',
  });
  assert.match(prompt, /REFERENCE_GODOT3_CODE/);
  assert.match(prompt, /REFERENCE_GODOT3_SENTINEL/);
  assert.match(prompt, /실제 Godot 4.x 엔진 검사에서 오류 없이 통과/);
  assert.doesNotMatch(prompt, /remote func|@rpc|receive_value\.rpc/);
  assert.match(prompt, /같은 기능, 같은 대상 객체, 같은 입력 흐름, 같은 최종 결과/);
});

test('rejected code is supplied only as a rewrite target without changing output fields', () => {
  const prompt = buildCodePrompt({
    itemTitle: 'RPC 호출',
    syntaxScope: 'separate',
    targetVersion: 'godot3',
    rejectedCode: 'REJECTED_CODE_SENTINEL',
    rejectionDiagnostic: 'ENGINE_DIAGNOSTIC_SENTINEL',
  });
  assert.match(prompt, /코드 유효성 판정에서 "아니오"/);
  assert.match(prompt, /REJECTED_CODE_SENTINEL/);
  assert.match(prompt, /ENGINE_DIAGNOSTIC_SENTINEL/);
  assert.match(prompt, /"godot_version"/);
  assert.match(prompt, /"syntax_scope"/);
  assert.match(prompt, /"source_code"/);
  assert.match(prompt, /"notes"/);
});

test('a previous engine diagnostic can guide a new generation round without rejected code', () => {
  const prompt = buildCodePrompt({
    itemTitle: '동적 로딩',
    syntaxScope: 'separate',
    targetVersion: 'godot3',
    rejectionDiagnostic: 'PREVIOUS_ENGINE_DIAGNOSTIC',
  });
  assert.match(prompt, /PREVIOUS_ENGINE_DIAGNOSTIC/);
  assert.doesNotMatch(prompt, /REJECTED_SOURCE_CODE/);
});

test('code prompt requires an engine-parseable script with an explicit owner class', () => {
  const prompt = buildCodePrompt({
    itemTitle: 'RPC 호출',
    syntaxScope: 'separate',
    targetVersion: 'godot3',
  });
  assert.match(prompt, /첫 번째 실행 문장.*소유 클래스/);
  assert.match(prompt, /동작을 실제로 수행할 수 있는 엔진 소유 클래스/);
  assert.match(prompt, /대상 엔진이 오류 없이 읽을 수 있는 완전한 코드/);
  assert.match(prompt, /존재하지 않는 멤버를 발명하지 않는다/);
  assert.match(prompt, /대상 객체를 코드에서 실제로 만들거나 참조/);
  assert.match(prompt, /로그 출력만으로 실제 대상 동작을 대신하지 않는다/);
  assert.match(prompt, /정상 데이터 반환값을 오류 코드나 성공 여부처럼 취급하지 않는다/);
  assert.match(prompt, /실제로 제공하는 실패 신호를 확인/);
  assert.match(prompt, /정상 실행 경로가 처음부터 끝까지/);
  assert.match(prompt, /요청된 대상의 현재 상태를 직접 관찰/);
  assert.match(prompt, /조건이 갖춰진 뒤 호출할 수 있는 함수로 제공/);
  assert.match(prompt, /실제로 제공되지 않은 프로젝트 자산이나 고정 경로/);
  assert.match(prompt, /요구한 리소스, 객체 또는 실행 대상의 종류를 다른 종류로 바꿔서 대신하지 않는다/);
  assert.match(prompt, /수신 함수와 대상 객체가 해당 메커니즘에서 실제 호출 가능/);
  assert.match(prompt, /실제 디스패치가 도달할 수 없는 상태/);
  assert.match(prompt, /같은 진입점에서 현재 상태에 따라 양쪽 전환/);
  assert.doesNotMatch(prompt, /extends하고|local call|pass/);
  assert.match(prompt, /source_code에는 설명 주석을 작성하지 않는다/);
  assert.match(prompt, /코드만으로 확인할 수 없는 API 사실을 단정하지 않는다/);
});

test('generated source line comments are rejected without inspecting domain terms', () => {
  assert.equal(hasSourceLineComments('extends Node\n\nfunc run():\n\tpass'), false);
  assert.equal(hasSourceLineComments('extends Node\n# explanation\nfunc run():\n\tpass'), true);
  assert.equal(hasSourceLineComments('extends Node\nvar marker = "# not a line comment"'), false);
});

test('engine validation targets both versions only for common code', () => {
  assert.deepEqual(getValidationVersions('common'), ['godot3', 'godot4']);
  assert.deepEqual(getValidationVersions('godot3'), ['godot3']);
  assert.deepEqual(getValidationVersions('godot4'), ['godot4']);
  assert.equal(hasExtendsDeclaration('extends Node\n\nfunc run():\n\tpass'), true);
  assert.equal(hasExtendsDeclaration('func run():\n\tpass'), false);
});

test('engine validation treats reported script errors as failures even with a zero exit code', () => {
  assert.equal(
    hasGodotValidationFailure(
      'Godot Engine v4\nSCRIPT ERROR: Parse Error: Could not find base class.\nERROR: Failed to load script.',
    ),
    true,
  );
  assert.equal(
    hasGodotValidationFailure('Godot Engine v3\nOpenGL ES 3.0 Renderer\nAsync shader compilation'),
    false,
  );
  assert.equal(
    hasGodotValidationFailure(
      `Godot Engine v3\n${String.fromCharCode(27)}[1;31mERROR:${String.fromCharCode(27)}[0;91m invalid call`,
    ),
    true,
  );
});

test('code validation prompt accepts only yes or no and checks version leakage', () => {
  const prompt = buildCodeVerificationPrompt({
    itemTitle: 'RPC 호출',
    syntaxScope: 'separate',
    targetVersion: 'godot3',
    sourceCode: 'SOURCE_CODE_SENTINEL',
  });
  assert.match(prompt, /Godot 3.x에서 실제로 유효한 GDScript/);
  assert.match(prompt, /다른 버전에만 존재하는 문법/);
  assert.doesNotMatch(prompt, /@rpc|remote func/);
  assert.match(prompt, /대상 객체의 상태나 결과를 실제로 변경/);
  assert.match(prompt, /로그만 바뀌고 실제 대상 객체에는 아무 변화가 없으면 "아니오"/);
  assert.match(prompt, /정상 데이터를 오류 코드, 성공 여부 또는 상태값처럼 취급하면 "아니오"/);
  assert.match(prompt, /실제 실패 신호를 확인하지 않거나/);
  assert.match(prompt, /정상 실행 경로가 도중에 잘못된 객체 상태나 반환값 사용으로 깨질 수 있으면 "아니오"/);
  assert.match(prompt, /요청된 대상의 현재 상태를 직접 관찰하지 않고/);
  assert.match(prompt, /준비되지 않은 초기화 과정에서 즉시 실행/);
  assert.match(prompt, /제공되지 않은 프로젝트 자산이나 고정 경로의 존재를 가정/);
  assert.match(prompt, /수신 함수나 대상 객체가 해당 메커니즘으로 실제 호출 가능/);
  assert.match(prompt, /실제 디스패치가 도달하지 못하는 로컬 변수 변경/);
  assert.match(prompt, /한 방향 전환만 있거나 서로 다른 진입점에 나뉘면 "아니오"/);
  assert.match(prompt, /모든 엔진 멤버와 호출 형태가 대상 버전에서 유효/);
  assert.match(prompt, /주석과 코드가 모순되면 "아니오"/);
  assert.match(prompt, /반드시 "예" 또는 "아니오" 하나만/);
  assert.match(prompt, /SOURCE_CODE_SENTINEL/);
});

test('common code prompt requires literal cross-version compatibility', () => {
  const prompt = buildCodePrompt({
    itemTitle: '_process(delta)',
    syntaxScope: 'common',
    targetVersion: 'common',
  });
  assert.match(prompt, /문자 그대로 동일하게 사용/);
  assert.match(prompt, /한 버전에만 있는 클래스명/);
});

test('jsonl prompt includes table purpose and source code', () => {
  const sourceCode = 'SOURCE_CODE_SENTINEL_COMMON';
  const prompt = buildJsonlPrompt({
    itemTitle: '_ready() 함수 초기화',
    tableName: 'docs_chunks',
    expectation: 'positive',
    versionKey: 'common',
    versionLabel: '공통 코드',
    sourceCode,
  });
  assert.match(prompt, /docs_chunks/);
  assert.match(prompt, /SOURCE_CODE/);
  assert.match(prompt, new RegExp(sourceCode));
  assert.match(prompt, /section_path: 문자열 배열/);
  assert.match(prompt, /token_count: 정수 또는 null/);
});

test('versioned docs JSONL requires matching document major version', () => {
  const sourceCode = 'extends Node\nfunc run():\n\tpass';
  const prompt = buildJsonlPrompt({
    itemTitle: '버전별 문서 근거',
    tableName: 'docs_chunks',
    expectation: 'positive',
    versionKey: 'godot3',
    versionLabel: 'Godot 3 코드',
    sourceCode,
  });
  assert.match(prompt, /doc_version은 3으로 시작/);
  assert.match(prompt, /반환형, 내부 구현, 소유 관계, 지원 범위는 아예 설명하지 않고/);
  assert.match(prompt, /symbol과 api_symbols에는 SOURCE_CODE에 문자 그대로 존재/);
  assert.equal(
    validateGeneratedJsonlEvidence({
      tableName: 'docs_chunks',
      expectation: 'positive',
      versionKey: 'godot3',
      sourceCode,
      jsonl: {
        doc_version: '3.5-stable',
        content: 'Node owner class',
        code_blocks: [],
        api_symbols: ['Node'],
      },
    }),
    '',
  );
  assert.match(
    validateGeneratedJsonlEvidence({
      tableName: 'docs_chunks',
      expectation: 'positive',
      versionKey: 'godot3',
      sourceCode,
      jsonl: {
        doc_version: '4.2-stable',
        content: 'Node owner class',
        code_blocks: [],
        api_symbols: ['Node'],
      },
    }),
    /must start with 3/,
  );
  assert.match(
    validateGeneratedJsonlEvidence({
      tableName: 'docs_chunks',
      expectation: 'positive',
      versionKey: 'godot3',
      sourceCode,
      jsonl: {
        doc_version: '3.5-stable',
        content: 'Node description',
        code_blocks: [],
        symbol: 'Node',
        api_symbols: ['Node', 'UnseenSymbol'],
      },
    }),
    /symbols are absent from SOURCE_CODE: UnseenSymbol/,
  );
  assert.equal(
    validateGeneratedJsonlEvidence({
      tableName: 'docs_chunks',
      expectation: 'positive',
      versionKey: 'godot3',
      sourceCode:
        'extends SourceOwner\nfunc run():\n\tvar value = SourceOwner.perform()\n\tif value == OK:\n\t\treturn',
      jsonl: {
        doc_version: '3.5-stable',
        symbol: 'OK',
        api_symbols: ['SourceOwner.perform'],
      },
    }),
    '',
  );
});

test('JSONL generation rules only name fields from the selected table', () => {
  const apiPrompt = buildJsonlPrompt({
    itemTitle: '플레이어 이동',
    tableName: 'api_mapping',
    expectation: 'positive',
    versionKey: 'migration',
    versionLabel: 'Godot 3 -> Godot 4',
    sourceCode: 'GODOT3_CODE',
    targetCode: 'GODOT4_CODE',
  });
  assert.match(apiPrompt, /source_api는 GODOT3_SOURCE_CODE/);
  assert.match(apiPrompt, /target_api는 GODOT4_TARGET_CODE/);
  assert.match(apiPrompt, /confidence는 0\.95 같은 숫자가 아니라 "high" 같은 문자열/);
  assert.match(apiPrompt, /negative_patterns는 반드시 빈 배열/);
  assert.doesNotMatch(apiPrompt, /validator_rules\.before_code/);
  assert.doesNotMatch(apiPrompt, /source_pattern/);

  const prototypePrompt = buildJsonlPrompt({
    itemTitle: '플레이어 이동',
    tableName: 'label_prototypes',
    expectation: 'positive',
    versionKey: 'migration',
    versionLabel: 'Godot 3 -> Godot 4',
    sourceCode: 'GODOT3_CODE',
    targetCode: 'GODOT4_CODE',
  });
  assert.match(prototypePrompt, /validator_rules는 아래 네 필드만/);
  assert.match(prototypePrompt, /required_when_seen_in_code/);
  assert.match(prototypePrompt, /reject_when_seen_in_code는 반드시 빈 배열/);
  assert.doesNotMatch(prototypePrompt, /source_api는/);
});

test('constrained output schemas preserve the existing response fields', () => {
  assert.deepEqual(Object.keys(CLASSIFICATION_RESPONSE_SCHEMA.properties), [
    'syntax_scope',
    'label',
    'reason',
    'godot3_focus',
    'godot4_focus',
  ]);
  assert.deepEqual(Object.keys(CODE_RESPONSE_SCHEMA.properties), [
    'godot_version',
    'syntax_scope',
    'source_code',
    'notes',
  ]);
  for (const [tableName, table] of Object.entries(TABLE_DEFINITIONS)) {
    assert.deepEqual(Object.keys(JSONL_RESPONSE_SCHEMAS[tableName].properties), table.schema);
  }
});

test('Qwen request keeps JSON and yes-no outputs constrained without thinking text', () => {
  const jsonRequest = buildQwenRequestPayload({
    model: 'qwen-test',
    prompt: 'JSON_PROMPT',
    responseSchema: CODE_RESPONSE_SCHEMA,
  });
  assert.deepEqual(jsonRequest.chat_template_kwargs, { enable_thinking: false });
  assert.equal(jsonRequest.seed, 42);
  assert.deepEqual(jsonRequest.response_format, {
    type: 'json_schema',
    schema: CODE_RESPONSE_SCHEMA,
  });
  assert.equal(jsonRequest.messages[1].content, 'JSON_PROMPT');

  const verifyRequest = buildQwenRequestPayload({
    model: 'qwen-test',
    prompt: 'VERIFY_PROMPT',
    maxTokens: 8,
    grammar: 'root ::= "예" | "아니오"',
  });
  assert.equal(verifyRequest.max_tokens, 8);
  assert.equal(verifyRequest.grammar, 'root ::= "예" | "아니오"');
  assert.equal(verifyRequest.response_format, undefined);

  const retryRequest = buildQwenRequestPayload({
    model: 'qwen-test',
    prompt: 'RETRY_PROMPT',
    seed: 44,
  });
  assert.equal(retryRequest.seed, 44);
});

test('verification prompt requires yes or no only', () => {
  const prompt = buildVerificationPrompt({
    tableName: 'api_mapping',
    sourceVersionKey: 'godot3',
    targetVersionKey: 'godot4',
    sourceCode: 'VERIFY_SOURCE_CODE_SENTINEL',
    jsonlText: '{"source_api":"VERIFY_JSONL_SENTINEL"}',
  });
  assert.match(prompt, /예/);
  assert.match(prompt, /아니오/);
  assert.match(prompt, /JSONL_GENERATED_FROM_CODE_VERSION/);
  assert.match(prompt, /VERIFY_TARGET_CODE_VERSION/);
  assert.match(prompt, /네가 알고 있는 Godot 지식은 사용하지 말고/);
  assert.match(
    prompt,
    /변경 전 직접 근거 필드 중 SOURCE_CODE에 실제로 존재하는 문자열이 하나도 없다/,
  );
  assert.match(prompt, /즉시 "아니오"/);
});

test('verification prompt reports dynamically matched migration evidence', () => {
  const prompt = buildVerificationPrompt({
    tableName: 'api_mapping',
    sourceVersionKey: 'migration',
    targetVersionKey: 'godot3',
    sourceCode: 'extends Node\n\nremote func sync_data(value):\n\tpass',
    jsonlText: JSON.stringify({ source_api: 'remote func', match_terms: ['unrelated'] }),
  });
  assert.match(prompt, /SOURCE_CODE에서 확인된 변경 전 직접 근거: remote func/);
  assert.match(prompt, /실제로 해당 변환의 변경 전 패턴인지 계속 비교/);
});

test('structural verification gates return no without introducing another status', () => {
  assert.equal(
    getDeterministicVerificationAnswer({
      tableName: 'api_mapping',
      sourceVersionKey: 'migration',
      targetVersionKey: 'godot4',
      sourceCode: '@rpc\nfunc sync_data():\n\tpass',
      jsonlText: '{"source_api":"remote func","match_terms":[]}',
    }),
    '아니오',
  );
  assert.equal(
    getDeterministicVerificationAnswer({
      tableName: 'api_mapping',
      sourceVersionKey: 'migration',
      targetVersionKey: 'godot3',
      sourceCode: 'remote func sync_data():\n\tpass',
      jsonlText: '{"source_api":"remote func","match_terms":[]}',
    }),
    '',
  );
  assert.equal(
    getDeterministicVerificationAnswer({
      tableName: 'label_prototypes',
      sourceVersionKey: 'migration',
      targetVersionKey: 'godot3',
      sourceCode: 'remote func sync_data():\n\tpass',
      jsonlText:
        '{"input_pattern":"load scene","validator_rules":{"required_when_seen_in_code":["preload"],"before_code":"ResourceLoader.load","after_code":"load","reject_when_seen_in_code":[]}}',
    }),
    '아니오',
  );
});

test('verification prompt puts cross-version rejection before semantic matching', () => {
  const docsPrompt = buildVerificationPrompt({
    tableName: 'docs_chunks',
    sourceVersionKey: 'godot3',
    targetVersionKey: 'godot4',
    sourceCode: 'SOURCE',
    jsonlText: '{}',
  });
  assert.match(docsPrompt, /가장 먼저 적용할 필수 버전 판정/);
  assert.match(docsPrompt, /다른 내용은 검토하지 말고 즉시 "아니오"/);

  const migrationPrompt = buildVerificationPrompt({
    tableName: 'api_mapping',
    sourceVersionKey: 'migration',
    targetVersionKey: 'godot4',
    sourceCode: 'SOURCE',
    jsonlText: '{}',
  });
  assert.match(migrationPrompt, /변경 후 버전이므로.*즉시 "아니오"/);
});

test('response schema validation rejects wrong field types without adding fields', () => {
  assert.throws(
    () =>
      assertResponseMatchesSchema(
        {
          ...Object.fromEntries(TABLE_DEFINITIONS.api_mapping.schema.map((field) => [field, ''])),
          confidence: 0.95,
        },
        JSONL_RESPONSE_SCHEMAS.api_mapping,
      ),
    /confidence must be string/,
  );
});

test('negative migration evidence cannot copy source code patterns', () => {
  const sourceCode = 'extends Node\n\nremote func sync_data(value):\n\trpc("sync_data", value)';
  assert.match(
    validateGeneratedJsonlEvidence({
      tableName: 'api_mapping',
      expectation: 'negative',
      sourceCode,
      jsonl: { source_api: 'remote func', match_terms: ['@rpc'], negative_patterns: [] },
    }),
    /matches SOURCE_CODE/,
  );
  assert.match(
    validateGeneratedJsonlEvidence({
      tableName: 'label_prototypes',
      expectation: 'negative',
      sourceCode,
      jsonl: {
        input_pattern: 'another system',
        validator_rules: {
          required_when_seen_in_code: ['remote func'],
          before_code: '',
          after_code: '',
          reject_when_seen_in_code: [],
        },
      },
    }),
    /matches SOURCE_CODE/,
  );
});

test('positive migration evidence applies source rules by version', () => {
  const sourceCode = 'extends Node\n\nremote func sync_data(value):\n\tpass';
  const targetCode = 'extends Node\n\n@rpc func sync_data(value):\n\tpass';
  const matchingApiMapping = {
    source_api: 'remote func',
    match_terms: ['remote func'],
    target_api: '@rpc func',
    negative_patterns: [],
  };
  const unrelatedApiMapping = {
    source_api: 'move_and_slide_with_snap',
    match_terms: ['move_and_slide_with_snap'],
    target_api: 'move_and_slide',
    negative_patterns: [],
  };

  for (const versionKey of ['migration', 'godot3']) {
    assert.equal(
      validateGeneratedJsonlEvidence({
        tableName: 'api_mapping',
        expectation: 'positive',
        versionKey,
        sourceCode,
        targetCode: versionKey === 'migration' ? targetCode : '',
        jsonl: matchingApiMapping,
      }),
      '',
    );
    assert.match(
      validateGeneratedJsonlEvidence({
        tableName: 'api_mapping',
        expectation: 'positive',
        versionKey,
        sourceCode,
        jsonl: unrelatedApiMapping,
      }),
      /no source evidence/,
    );
  }

  for (const versionKey of ['common', 'godot4']) {
    assert.equal(
      validateGeneratedJsonlEvidence({
        tableName: 'api_mapping',
        expectation: 'positive',
        versionKey,
        sourceCode,
        jsonl: unrelatedApiMapping,
      }),
      '',
    );
    assert.match(
      validateGeneratedJsonlEvidence({
        tableName: 'api_mapping',
        expectation: 'positive',
        versionKey,
        sourceCode,
        jsonl: matchingApiMapping,
      }),
      /must not match SOURCE_CODE/,
    );
  }
});

test('positive api mapping accepts target API signatures grounded in target calls', () => {
  const sourceCode = 'extends Node\n\nremote func sync_data(value):\n\tpass';
  const targetCode = 'extends Node\n\nfunc _ready():\n\tClient.send(value)';
  assert.equal(
    validateGeneratedJsonlEvidence({
      tableName: 'api_mapping',
      expectation: 'positive',
      versionKey: 'migration',
      sourceCode,
      targetCode,
      jsonl: {
        source_api: 'remote func',
        match_terms: ['remote func'],
        target_api: 'Client.send(payload)',
        negative_patterns: [],
      },
    }),
    '',
  );
  assert.match(
    validateGeneratedJsonlEvidence({
      tableName: 'api_mapping',
      expectation: 'positive',
      versionKey: 'migration',
      sourceCode,
      targetCode,
      jsonl: {
        source_api: 'remote func',
        match_terms: ['remote func'],
        target_api: 'Client.receive(payload)',
        negative_patterns: [],
      },
    }),
    /target_api is absent/,
  );
});

test('positive label prototype evidence applies source rules by version', () => {
  const sourceCode = 'extends Node\n\nremote func sync_data(value):\n\tpass';
  const targetCode = 'extends Node\n\n@rpc func sync_data(value):\n\tpass';
  const matchingPrototype = {
    input_pattern: 'remote func',
    validator_rules: {
      required_when_seen_in_code: ['remote func'],
      before_code: 'remote func',
      after_code: '@rpc func',
      reject_when_seen_in_code: [],
    },
  };
  const unrelatedPrototype = {
    input_pattern: 'move_and_slide_with_snap',
    validator_rules: {
      required_when_seen_in_code: ['move_and_slide_with_snap'],
      before_code: 'move_and_slide_with_snap',
      after_code: 'move_and_slide',
      reject_when_seen_in_code: [],
    },
  };

  for (const versionKey of ['migration', 'godot3']) {
    assert.equal(
      validateGeneratedJsonlEvidence({
        tableName: 'label_prototypes',
        expectation: 'positive',
        versionKey,
        sourceCode,
        targetCode: versionKey === 'migration' ? targetCode : '',
        jsonl: matchingPrototype,
      }),
      '',
    );
    assert.match(
      validateGeneratedJsonlEvidence({
        tableName: 'label_prototypes',
        expectation: 'positive',
        versionKey,
        sourceCode,
        jsonl: unrelatedPrototype,
      }),
      /no before evidence/,
    );
  }

  for (const versionKey of ['common', 'godot4']) {
    assert.equal(
      validateGeneratedJsonlEvidence({
        tableName: 'label_prototypes',
        expectation: 'positive',
        versionKey,
        sourceCode,
        jsonl: unrelatedPrototype,
      }),
      '',
    );
    assert.match(
      validateGeneratedJsonlEvidence({
        tableName: 'label_prototypes',
        expectation: 'positive',
        versionKey,
        sourceCode,
        jsonl: matchingPrototype,
      }),
      /must not match SOURCE_CODE/,
    );
  }
});

test('godot3 JSONL prompts require source evidence while common and godot4 forbid it', () => {
  const base = {
    itemTitle: 'RPC migration',
    tableName: 'api_mapping',
    expectation: 'positive',
    versionLabel: 'test',
    sourceCode: 'remote func sync_data(value): pass',
  };
  const godot3Prompt = buildJsonlPrompt({ ...base, versionKey: 'godot3' });
  assert.match(godot3Prompt, /SOURCE_CODE에서 직접 확인되는 Godot 3 변경 전 API/);
  assert.doesNotMatch(godot3Prompt, /변경 전 마이그레이션 대상으로 만들면 안 된다/);

  for (const versionKey of ['common', 'godot4']) {
    const prompt = buildJsonlPrompt({
      ...base,
      versionKey,
      contrastItemTitle: 'ALTERNATE_ITEM_SENTINEL',
    });
    assert.match(prompt, /변경 전 마이그레이션 대상으로 만들면 안 된다/);
    assert.match(prompt, /변경 전 직접 근거 필드에는 SOURCE_CODE의 식별자나 호출 문자열을 복사하지 말고/);
    assert.match(prompt, /NON_SOURCE_TEST_ITEM/);
    assert.match(prompt, /ALTERNATE_ITEM_SENTINEL/);
    assert.match(prompt, /CURRENT_CODE: 현재 코드의 직접 근거를 복사하지 않도록 의도적으로 제공하지 않음/);
    assert.doesNotMatch(prompt, /remote func sync_data\(value\): pass/);
  }
});

test('docs verification prompt rejects similar API evidence for different code behavior', () => {
  const prompt = buildVerificationPrompt({
    tableName: 'docs_chunks',
    sourceVersionKey: 'common',
    targetVersionKey: 'common',
    sourceCode: 'DOCS_VERIFY_SOURCE_CODE_SENTINEL',
    jsonlText: '{"api_symbols":["DOCS_VERIFY_JSONL_SENTINEL"]}',
  });
  assert.match(prompt, /핵심 동작/);
  assert.match(prompt, /무엇을 계산하고, 어떤 대상에 적용하며/);
  assert.match(prompt, /다른 목적, 다른 대상 객체, 다른 결과/);
  assert.match(prompt, /검색 후보일 뿐 직접 근거가 아니므로/);
  assert.match(prompt, /주변 단서만 맞는 것은 직접 근거가 아니다/);
  assert.match(prompt, /다른 예제 코드를 설명/);
  assert.match(
    prompt,
    /JSONL_GENERATED_FROM_CODE_VERSION과 VERIFY_TARGET_CODE_VERSION이 다르면 "아니오"/,
  );
  assert.match(prompt, /common 슬롯에서만 검증/);
  assert.doesNotMatch(prompt, /공통 API\/공통 동작을 명시적으로 설명하면 "예"일 수 있지만/);
  assert.match(prompt, /SOURCE_CODE의 핵심 동작을 한 문장으로 잡고/);
  assert.match(prompt, /JSONL이 설명하는 핵심 근거도 한 문장으로 잡아 둘을 비교/);
  assert.match(prompt, /대상 객체, 호출 목적, 입력\/인자 흐름, 최종 결과/);
  assert.match(prompt, /비슷한 검색 후보처럼 보여도/);
});

test('migration verification prompt asks whether the current code needs migration', () => {
  const prompt = buildVerificationPrompt({
    tableName: 'label_prototypes',
    sourceVersionKey: 'godot3',
    targetVersionKey: 'godot4',
    sourceCode: 'MIGRATION_VERIFY_SOURCE_CODE_SENTINEL',
    jsonlText:
      '{"input_pattern":"MIGRATION_VERIFY_JSONL_SENTINEL","recommended_action":"MIGRATION_VERIFY_TARGET_SENTINEL"}',
  });
  assert.match(prompt, /현재 SOURCE_CODE에 마이그레이션을 적용해야 하는지/);
  assert.match(prompt, /JSONL과 코드가 조금이라도 관련 있나/);
  assert.match(prompt, /변경 전 코드, 이미 변경 후 코드, 무관한 코드, 변환 불필요 코드/);
  assert.match(prompt, /변경 전 코드이고, JSONL이 말하는 변환을 지금 적용해야 할 때만/);
  assert.match(prompt, /3->4 통합 JSONL/);
  assert.match(prompt, /이미 Godot 4 target 형태라면/);
  assert.match(prompt, /이미 적용됨/);
  assert.match(prompt, /현재 SOURCE_CODE에 적용할 변환이 아니면 "아니오"/);
  assert.match(prompt, /source\/before\/required 계열 내용은 변경 전 코드 근거/);
  assert.match(prompt, /단일 함수명이나 넓은 match_terms만 일치하면 "예"가 아니다/);
  assert.match(prompt, /호출 인자, 반환값 처리, 상속 노드, 주변 코드 구조/);
  assert.match(prompt, /JSONL_GENERATED_FROM_CODE_VERSION과 VERIFY_TARGET_CODE_VERSION이 다르면/);
  assert.match(prompt, /변경 전 코드인지 이미 변경 후 코드인지 먼저 구분/);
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
      versionKey: 'migration',
      expectation: 'positive',
    }).expectedAnswer,
    'Godot 3 예 / Godot 4 아니오',
  );
  assert.equal(
    getSlotCase({
      tableName: 'api_mapping',
      versionKey: 'migration',
      expectation: 'negative',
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
      versionKey: 'migration',
      expectation: 'positive',
    }),
    'Godot 3 예 / Godot 4 아니오',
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
      sourceVersionKey: 'migration',
      targetVersionKey: 'godot3',
      expectation: 'positive',
    }),
    '예',
  );
  assert.equal(
    expectedAnswerForVerification({
      tableName: 'api_mapping',
      sourceVersionKey: 'migration',
      targetVersionKey: 'godot4',
      expectation: 'positive',
    }),
    '아니오',
  );
  assert.equal(
    expectedAnswerForVerification({
      tableName: 'label_prototypes',
      sourceVersionKey: 'migration',
      targetVersionKey: 'godot4',
      expectation: 'positive',
    }),
    '아니오',
  );
});
