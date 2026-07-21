const STORAGE_KEY = 'qwen-validation-debugger:v1';

const tableDefinitions = {
  docs_chunks: {
    label: 'docs_chunks',
    purpose: '공식문서 설명형 근거가 코드 chunk와 직접 맞는지 확인한다.',
    directFields: ['content', 'code_blocks', 'api_symbols', 'heading', 'symbol'],
  },
  api_mapping: {
    label: 'api_mapping',
    purpose:
      'Godot 3에서 Godot 4로 이름, 클래스, 함수, 심볼이 어떻게 바뀌는지에 대한 근거가 코드 chunk와 직접 맞는지 확인한다.',
    directFields: ['source_api', 'target_api', 'match_terms', 'notes'],
  },
  label_prototypes: {
    label: 'label_prototypes',
    purpose:
      '단순 이름 변경이 아니라 함수 사용 방식, 인자 구성, 호출 패턴이 통째로 바뀌는 예시 근거가 코드 chunk와 직접 맞는지 확인한다.',
    directFields: [
      'input_pattern',
      'expected_finding',
      'recommended_action',
      'validator_rules.required_when_seen_in_code',
      'validator_rules.before_code',
      'validator_rules.after_code',
    ],
  },
};

const tableOrder = ['docs_chunks', 'api_mapping', 'label_prototypes'];
const versionLabels = {
  common: '공통 코드',
  godot3: 'Godot 3 코드',
  godot4: 'Godot 4 코드',
  migration: 'Godot 3 -> Godot 4',
};
const qwenEndpointInput = document.querySelector('#qwenEndpointInput');
const qwenModelInput = document.querySelector('#qwenModelInput');
const qwenApiKeyInput = document.querySelector('#qwenApiKeyInput');
const saveSettingsButton = document.querySelector('#saveSettingsButton');
const loadSampleButton = document.querySelector('#loadSampleButton');
const newItemInput = document.querySelector('#newItemInput');
const addItemButton = document.querySelector('#addItemButton');
const removeItemButton = document.querySelector('#removeItemButton');
const resetButton = document.querySelector('#resetButton');
const itemList = document.querySelector('#itemList');
const itemCount = document.querySelector('#itemCount');
const detailPanel = document.querySelector('#detailPanel');
const saveState = document.querySelector('#saveState');
const itemRowTemplate = document.querySelector('#itemRowTemplate');
const codeBlockTemplate = document.querySelector('#codeBlockTemplate');
const slotTemplate = document.querySelector('#slotTemplate');

let state = loadState();
hydrateSettingsInputs();

qwenEndpointInput.addEventListener('input', saveSettingsFromInputs);
qwenModelInput.addEventListener('input', saveSettingsFromInputs);
saveSettingsButton.addEventListener('click', () => {
  saveSettingsFromInputs();
  render();
});
loadSampleButton.addEventListener('click', loadSampleItems);
addItemButton.addEventListener('click', addItem);
removeItemButton.addEventListener('click', removeSelectedItem);
resetButton.addEventListener('click', resetState);
newItemInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addItem();
  }
});

window.addEventListener('hashchange', () => {
  const itemId = readHashItemId();
  if (itemId && state.items.some((item) => item.id === itemId)) {
    selectItem(itemId, { shouldClassify: false });
  }
});

render();
openHashItem();

async function loadSampleItems() {
  try {
    const payload = await fetchJson('/api/sample-items');
    state.items = payload.items;
    state.details = {};
    state.selectedItemId = null;
    writeHashItemId(state.selectedItemId);
    persist();
    render();
  } catch (error) {
    renderGlobalError(error.message);
  }
}

function addItem() {
  const title = newItemInput.value.trim();
  if (!title) {
    renderGlobalError('추가할 항목을 입력하세요.');
    return;
  }

  const order = state.items.length + 1;
  const item = {
    id: createId(),
    order,
    title,
  };
  state.items.push(item);
  state.selectedItemId = item.id;
  newItemInput.value = '';
  writeHashItemId(item.id);
  persist();
  render();
}

function removeSelectedItem() {
  const selectedId = state.selectedItemId;
  if (!selectedId) {
    renderGlobalError('제거할 항목을 먼저 선택하세요.');
    return;
  }

  state.items = state.items
    .filter((item) => item.id !== selectedId)
    .map((item, index) => ({ ...item, order: index + 1 }));
  delete state.details[selectedId];
  state.selectedItemId = state.items[0]?.id ?? null;
  writeHashItemId(state.selectedItemId);
  persist();
  render();
}

function resetState() {
  if (!window.confirm('모든 항목과 결과를 초기화할까요?')) {
    return;
  }
  state = createEmptyState({ settings: { ...(state.settings ?? {}) } });
  window.location.hash = '';
  persist();
  render();
}

function openHashItem() {
  const itemId = readHashItemId();
  if (itemId && state.items.some((item) => item.id === itemId)) {
    selectItem(itemId, { shouldClassify: false });
  }
}

async function selectItem(itemId, { shouldClassify = true } = {}) {
  state.selectedItemId = itemId;
  writeHashItemId(itemId);
  persist();
  render();
  const detail = ensureDetail(itemId);
  if (shouldClassify && !detail.classification && !detail.classifying) {
    await classifyItem(itemId);
  }
}

async function classifyItem(itemId) {
  const item = findItem(itemId);
  const detail = ensureDetail(itemId);
  detail.classifying = true;
  detail.classificationError = '';
  persist();
  render();

  try {
    const payload = await fetchJson('/api/classify-item', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        ...collectQwenSettings(),
        itemTitle: item.title,
      }),
    });
    detail.codes = {};
    detail.slots = {};
    detail.codeError = '';
    detail.classificationEngineOverride = null;
    detail.classification = payload.classification;
    detail.classificationPrompt = payload.prompt;
    detail.classificationRawResponse = payload.rawResponse;
  } catch (error) {
    detail.classificationError = error.message;
  } finally {
    detail.classifying = false;
    persist();
    render();
  }
}

async function generateCode(itemId, versionKey) {
  const item = findItem(itemId);
  const detail = ensureDetail(itemId);
  const syntaxScope = detail.classification?.syntaxScope ?? 'separate';
  const referenceCode =
    syntaxScope === 'separate' && versionKey === 'godot4'
      ? (detail.codes.godot3?.sourceCode ?? '')
      : '';
  if (syntaxScope === 'separate' && versionKey === 'godot4' && !referenceCode.trim()) {
    detail.codeError = '같은 기능의 대응 코드를 만들려면 Godot 3 코드를 먼저 생성하세요.';
    persist();
    render();
    return;
  }
  const previousDiagnostic = detail.codeError;
  detail.codeGenerating = versionKey;
  detail.codeError = '';
  detail.codeGenerationRounds ??= {};
  const generationRound = (detail.codeGenerationRounds[versionKey] ?? 0) + 1;
  detail.codeGenerationRounds[versionKey] = generationRound;
  persist();
  render();

  try {
    const payload = await fetchJson('/api/generate-code', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        ...collectQwenSettings(),
        itemTitle: item.title,
        syntaxScope,
        targetVersion: versionKey,
        referenceCode,
        generationRound,
        previousDiagnostic,
      }),
    });
    if (syntaxScope === 'separate' && versionKey === 'godot3') {
      delete detail.codes.godot4;
      resetVersionSlots(detail, 'godot4');
    }
    detail.codes[versionKey] = {
      ...payload.code,
      prompt: payload.prompt,
      rawResponse: payload.rawResponse,
    };
    resetVersionSlots(detail, versionKey);
    ensureSlots(detail);
  } catch (error) {
    if (
      versionKey === 'common' &&
      detail.classification?.syntaxScope === 'common' &&
      error.code === 'COMMON_CODE_NOT_PORTABLE'
    ) {
      detail.classification = {
        ...detail.classification,
        syntaxScope: 'separate',
        label: '엔진 검사에 따른 버전 분리',
        reason:
          '공통 코드 후보가 실제 Godot 3/4 엔진 검사를 모두 통과하지 못해 버전별 코드 생성으로 전환했다.',
        godot3Focus: 'Godot 3 엔진 검사를 통과하는 코드',
        godot4Focus: 'Godot 4 엔진 검사를 통과하며 같은 기능을 구현하는 대응 코드',
      };
      detail.classificationEngineOverride = {
        from: 'common',
        to: 'separate',
        diagnostic: error.message,
      };
      detail.codes = {};
      detail.slots = {};
      ensureSlots(detail);
      detail.codeError =
        '공통 코드가 양쪽 엔진에서 그대로 유효하지 않아 버전 분리로 전환했습니다. Godot 3 코드부터 생성하세요.';
    } else {
      detail.codeError = error.message;
    }
  } finally {
    detail.codeGenerating = '';
    persist();
    render();
  }
}

async function generateJsonl(itemId, slotId) {
  const item = findItem(itemId);
  const detail = ensureDetail(itemId);
  const slot = ensureSlot(detail, slotId);
  const { sourceCode, targetCode, error } = getJsonlGenerationCodes(detail, slot);
  if (error) {
    slot.error = error;
    persist();
    render();
    return;
  }
  if (!sourceCode.trim()) {
    slot.error = `${versionLabels[slot.versionKey]}를 먼저 생성하세요.`;
    persist();
    render();
    return;
  }

  slot.generating = true;
  slot.error = '';
  persist();
  render();

  try {
    const payload = await fetchJson('/api/generate-jsonl', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        ...collectQwenSettings(),
        itemTitle: item.title,
        versionLabel: versionLabels[slot.versionKey],
        versionKey: slot.versionKey,
        tableName: slot.tableName,
        expectation: slot.expectation,
        sourceCode,
        targetCode,
      }),
    });
    slot.prompt = payload.prompt;
    slot.rawResponse = payload.rawResponse;
    slot.jsonlText = JSON.stringify(payload.jsonl, null, 2);
    slot.verify = null;
    slot.verifications = {};
  } catch (error) {
    slot.error = error.message;
  } finally {
    slot.generating = false;
    persist();
    render();
  }
}

async function verifyJsonl(itemId, slotId, targetVersionKey) {
  const detail = ensureDetail(itemId);
  const slot = ensureSlot(detail, slotId);
  const sourceCode = detail.codes[targetVersionKey]?.sourceCode ?? '';
  if (!sourceCode.trim()) {
    slot.error = `${versionLabels[targetVersionKey]}를 먼저 생성하세요.`;
    persist();
    render();
    return;
  }
  if (!slot.jsonlText?.trim()) {
    slot.error = '검증할 JSONL이 없습니다.';
    persist();
    render();
    return;
  }

  slot.verifyingTarget = targetVersionKey;
  slot.error = '';
  persist();
  render();

  try {
    const payload = await fetchJson('/api/verify-jsonl', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        ...collectQwenSettings(),
        tableName: slot.tableName,
        sourceVersionKey: slot.versionKey,
        targetVersionKey,
        expectation: slot.expectation,
        sourceCode,
        jsonlText: slot.jsonlText,
      }),
    });
    slot.verifications ??= {};
    slot.verifications[targetVersionKey] = payload;
    slot.verify = null;
  } catch (error) {
    slot.error = error.message;
  } finally {
    slot.verifyingTarget = '';
    persist();
    render();
  }
}

async function generateVisibleJsonl(itemId) {
  const detail = ensureDetail(itemId);
  ensureSlots(detail);
  const visibleSlots = getVisibleSlots(detail).filter(
    (slot) => !getJsonlGenerationCodes(detail, slot).error,
  );
  for (const slot of visibleSlots) {
    await generateJsonl(itemId, slot.id);
  }
}

async function verifyVisibleJsonl(itemId) {
  const detail = ensureDetail(itemId);
  const visibleSlots = getVisibleSlots(detail).filter((slot) => slot.jsonlText?.trim());
  for (const slot of visibleSlots) {
    for (const targetVersionKey of getVerificationKeys(detail)) {
      await verifyJsonl(itemId, slot.id, targetVersionKey);
    }
  }
}

function render() {
  renderItems();
  renderDetail();
  updateSaveStateLabel();
}

function renderItems() {
  itemCount.textContent = `${state.items.length} items`;
  itemList.replaceChildren(
    ...state.items.map((item) => {
      const detail = state.details[item.id] ?? {};
      const row = itemRowTemplate.content.firstElementChild.cloneNode(true);
      row.classList.toggle('selected', item.id === state.selectedItemId);
      row.querySelector('.item-order').textContent = String(item.order);
      row.querySelector('.item-title').textContent = item.title;
      row.querySelector('.item-label').textContent = getClassificationLabel(detail);
      row.querySelector('.item-status').textContent = getItemStatus(detail);
      row.addEventListener('click', () => selectItem(item.id));
      return row;
    }),
  );
}

function renderDetail() {
  const item = state.items.find((candidate) => candidate.id === state.selectedItemId);
  if (!item) {
    detailPanel.replaceChildren(
      renderEmptyState('항목을 선택하세요', '샘플을 로드하거나 항목을 추가하세요.'),
    );
    return;
  }

  const detail = ensureDetail(item.id);
  const classification = detail.classification;
  const root = document.createElement('div');
  root.className = 'detail-content';

  const header = document.createElement('header');
  header.className = 'detail-header';
  const headerText = document.createElement('div');
  const eyebrow = document.createElement('p');
  eyebrow.className = 'eyebrow';
  eyebrow.textContent = `Item ${item.order}`;
  const heading = document.createElement('h2');
  heading.textContent = item.title;
  const description = document.createElement('p');
  description.textContent = getClassificationText(detail);
  headerText.append(eyebrow, heading, description);
  header.append(headerText);
  const headerActions = document.createElement('div');
  headerActions.className = 'detail-actions';
  headerActions.append(
    makeButton(detail.classifying ? '라벨링 중' : 'AI 라벨 재요청', () => classifyItem(item.id), {
      disabled: detail.classifying,
    }),
    makeButton('JSONL 전체 생성', () => generateVisibleJsonl(item.id), {
      disabled: !classification,
    }),
    makeButton('검증 전체 실행', () => verifyVisibleJsonl(item.id), {
      disabled: !classification,
    }),
  );
  header.append(headerActions);
  root.append(header);

  if (detail.classificationError) {
    root.append(renderNotice(detail.classificationError, 'error'));
  }

  if (classification) {
    root.append(renderClassificationDebug(detail));
    root.append(renderCodeArea(item, detail));
    root.append(renderSlots(item, detail));
  } else if (detail.classifying) {
    root.append(renderNotice('Qwen이 공통문법/버전 분리 라벨을 판단하는 중입니다.', 'info'));
  } else {
    root.append(renderNotice('Qwen endpoint와 model을 입력한 뒤 라벨 요청을 실행하세요.', 'info'));
  }

  detailPanel.replaceChildren(root);
}

function renderClassificationDebug(detail) {
  const classification = detail.classification;
  const box = document.createElement('section');
  box.className = 'classification-box';
  const summaryRow = document.createElement('div');
  const scope = document.createElement('strong');
  scope.textContent = classification.syntaxScope === 'common' ? '공통문법' : '버전 분리';
  const label = document.createElement('span');
  label.textContent = classification.label;
  summaryRow.append(scope, label);
  const reason = document.createElement('p');
  reason.textContent = classification.reason;
  box.append(summaryRow, reason);
  if (classification.godot3Focus || classification.godot4Focus) {
    const focus = document.createElement('pre');
    focus.textContent = [
      classification.godot3Focus ? `Godot 3: ${classification.godot3Focus}` : '',
      classification.godot4Focus ? `Godot 4: ${classification.godot4Focus}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    box.append(focus);
  }
  if (detail.classificationEngineOverride) {
    const override = document.createElement('p');
    override.className = 'engine-override';
    override.textContent =
      'Qwen의 공통 분류를 실제 Godot 3/4 엔진 검사 결과에 따라 버전 분리로 전환했습니다.';
    box.append(override);
  }
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '라벨 프롬프트/응답';
  details.append(summary);
  const debug = document.createElement('pre');
  debug.textContent = formatDebug({
    prompt: detail.classificationPrompt,
    rawResponse: detail.classificationRawResponse,
  });
  details.append(debug);
  box.append(details);
  return box;
}

function renderCodeArea(item, detail) {
  const section = document.createElement('section');
  section.className = 'code-area';
  section.append(
    renderSectionTitle(
      '코드 생성',
      '라벨 결과에 따라 공통은 1개, 버전 분리는 2개 코드 버튼을 사용합니다.',
    ),
  );

  const columns = document.createElement('div');
  columns.className = 'code-grid';
  getVersionKeys(detail).forEach((versionKey) => {
    columns.append(renderCodeBlock(item, detail, versionKey));
  });
  section.append(columns);

  if (detail.codeError) {
    section.append(renderNotice(detail.codeError, 'error'));
  }

  return section;
}

function renderCodeBlock(item, detail, versionKey) {
  const node = codeBlockTemplate.content.firstElementChild.cloneNode(true);
  const generated = detail.codes[versionKey];
  node.querySelector('.code-title').textContent = versionLabels[versionKey];
  node.querySelector('.code-meta').textContent =
    generated?.notes ?? '코드 생성 후 JSONL 슬롯에 자동 기입됩니다.';
  const button = node.querySelector('.code-generate-button');
  button.textContent =
    detail.codeGenerating === versionKey ? '생성 중' : `${versionLabels[versionKey]} 생성`;
  button.disabled = Boolean(detail.codeGenerating);
  button.addEventListener('click', () => generateCode(item.id, versionKey));
  const output = node.querySelector('.code-output');
  const title = node.querySelector('.code-title');
  const titleId = `code-title-${item.id}-${versionKey}`;
  title.id = titleId;
  output.setAttribute('aria-labelledby', titleId);
  output.value = generated?.sourceCode ?? '';
  output.addEventListener('input', () => {
    detail.codes[versionKey] = {
      ...(detail.codes[versionKey] ?? {}),
      sourceCode: output.value,
    };
    resetVersionSlots(detail, versionKey);
    ensureSlots(detail);
    persist();
  });
  node.querySelector('.code-debug').textContent = formatDebug({
    prompt: generated?.prompt,
    rawResponse: generated?.rawResponse,
  });
  return node;
}

function renderSlots(item, detail) {
  ensureSlots(detail);
  const section = document.createElement('section');
  section.className = 'slot-area';
  const slotCount = getVisibleSlots(detail).length;
  section.append(
    renderSectionTitle(
      `JSONL 슬롯 ${slotCount}개`,
      '각 슬롯은 JSONL 생성 기준 코드와 검증 대상 코드를 분리해서 기록합니다.',
    ),
  );

  const grid = document.createElement('div');
  grid.className = 'slot-grid';
  getVisibleSlots(detail).forEach((slot) => {
    grid.append(renderSlot(item, detail, slot));
  });
  section.append(grid);
  return section;
}

function renderSlot(item, detail, slot) {
  const node = slotTemplate.content.firstElementChild.cloneNode(true);
  const table = tableDefinitions[slot.tableName];
  const slotCase = getSlotCase(slot);
  const { sourceCode, targetCode, error: generationError } = getJsonlGenerationCodes(detail, slot);
  node.querySelector('.slot-title').textContent =
    `${versionLabels[slot.versionKey]} · ${table.label} · ${slotCase.label}`;
  node.querySelector('.slot-purpose').textContent = table.purpose;
  node.querySelector('.slot-expected').textContent = `생성 기준 기대: ${slotCase.expectedAnswer}`;

  const generateButton = node.querySelector('.jsonl-generate-button');
  generateButton.textContent = slot.generating ? '생성 중' : 'JSONL 생성';
  generateButton.disabled = slot.generating || Boolean(generationError) || !sourceCode.trim();
  generateButton.addEventListener('click', () => generateJsonl(item.id, slot.id));

  const verifyActions = node.querySelector('.verify-actions');
  verifyActions.replaceChildren(
    ...getVerificationKeys(detail).map((targetVersionKey) => {
      const targetSourceCode = detail.codes[targetVersionKey]?.sourceCode ?? '';
      const isVerifying = slot.verifyingTarget === targetVersionKey;
      return makeButton(
        isVerifying
          ? `${versionLabels[targetVersionKey]} 검증 중`
          : `${versionLabels[targetVersionKey]} 검증`,
        () => verifyJsonl(item.id, slot.id, targetVersionKey),
        {
          disabled:
            Boolean(slot.verifyingTarget) || !slot.jsonlText?.trim() || !targetSourceCode.trim(),
        },
      );
    }),
  );

  const output = node.querySelector('.jsonl-output');
  output.value = slot.jsonlText ?? '';
  output.addEventListener('input', () => {
    slot.jsonlText = output.value;
    slot.verify = null;
    slot.verifications = {};
    persist();
  });

  node.querySelector('.jsonl-prompt-preview').textContent = buildJsonlPromptPreview({
    itemTitle: item.title,
    tableName: slot.tableName,
    expectation: slot.expectation,
    versionKey: slot.versionKey,
    versionLabel: versionLabels[slot.versionKey],
    sourceCode,
    targetCode,
  });

  const verifyResult = node.querySelector('.verify-result');
  verifyResult.replaceChildren(renderVerifyResults(detail, slot));
  node.querySelector('.verify-debug').textContent = formatDebug(slot.verifications ?? {});

  if (slot.error || generationError) {
    node.append(renderNotice(slot.error || generationError, 'error'));
  }
  return node;
}

function renderVerifyResults(detail, slot) {
  const wrap = document.createElement('div');
  wrap.className = 'verify-result-list';
  getVerificationKeys(detail).forEach((targetVersionKey) => {
    wrap.append(renderVerifyResult(slot, targetVersionKey));
  });
  return wrap;
}

function renderVerifyResult(slot, targetVersionKey) {
  const result = document.createElement('div');
  result.className = 'result-pill';
  const payload = slot.verifications?.[targetVersionKey] ?? null;
  if (!payload) {
    result.textContent = `${versionLabels[targetVersionKey]} 검증 전`;
    return result;
  }
  result.classList.toggle('pass', payload.passed);
  result.classList.toggle('fail', !payload.passed);
  const answer = payload.answer || '판정 불가';
  result.textContent = `${versionLabels[targetVersionKey]}: 응답 ${answer} · 기대 ${
    payload.expectedAnswer
  } · ${payload.passed ? '일치' : '불일치'}`;
  return result;
}

function renderNotice(message, kind) {
  const node = document.createElement('div');
  node.className = `notice ${kind}`;
  node.textContent = message;
  return node;
}

function renderGlobalError(message) {
  detailPanel.replaceChildren(renderNotice(message, 'error'));
}

function renderEmptyState(title, message) {
  const node = document.createElement('div');
  node.className = 'empty-state';
  const heading = document.createElement('h2');
  heading.textContent = title;
  const description = document.createElement('p');
  description.textContent = message;
  node.append(heading, description);
  return node;
}

function renderSectionTitle(title, message) {
  const node = document.createElement('div');
  node.className = 'section-title';
  const heading = document.createElement('h3');
  heading.textContent = title;
  const description = document.createElement('p');
  description.textContent = message;
  node.append(heading, description);
  return node;
}

function ensureDetail(itemId) {
  state.details[itemId] ??= {
    classification: null,
    codes: {},
    slots: {},
  };
  state.details[itemId].codes ??= {};
  state.details[itemId].slots ??= {};
  return state.details[itemId];
}

function ensureSlots(detail) {
  getSlotSpecs(detail).forEach(({ versionKey, tableName, expectation }) => {
    ensureSlot(detail, makeSlotId(versionKey, tableName, expectation));
  });
}

function ensureSlot(detail, slotId) {
  const [versionKey, tableName, expectation] = slotId.split(':');
  detail.slots[slotId] ??= {
    id: slotId,
    versionKey,
    tableName,
    expectation,
    jsonlText: '',
    verify: null,
    verifications: {},
  };
  detail.slots[slotId].verifications ??= {};
  if (detail.slots[slotId].verify && !Object.keys(detail.slots[slotId].verifications).length) {
    detail.slots[slotId].verifications[versionKey] = detail.slots[slotId].verify;
    detail.slots[slotId].verify = null;
  }
  return detail.slots[slotId];
}

function resetVersionSlots(detail, versionKey) {
  Object.values(detail.slots ?? {}).forEach((slot) => {
    const shouldReset =
      slot.versionKey === versionKey ||
      (slot.versionKey === 'migration' && ['godot3', 'godot4'].includes(versionKey));
    if (!shouldReset) {
      return;
    }
    slot.jsonlText = '';
    slot.prompt = '';
    slot.rawResponse = '';
    slot.verify = null;
    slot.verifications = {};
    slot.error = '';
    slot.generating = false;
    slot.verifyingTarget = '';
  });
}

function getVisibleSlots(detail) {
  ensureSlots(detail);
  return getSlotSpecs(detail).map(({ versionKey, tableName, expectation }) =>
    ensureSlot(detail, makeSlotId(versionKey, tableName, expectation)),
  );
}

function getSlotSpecs(detail) {
  if (detail.classification?.syntaxScope === 'common') {
    return tableOrder.flatMap((tableName) =>
      ['positive', 'negative'].map((expectation) => ({
        versionKey: 'common',
        tableName,
        expectation,
      })),
    );
  }
  if (detail.classification?.syntaxScope === 'separate') {
    const docsSlots = ['godot3', 'godot4'].flatMap((versionKey) =>
      ['positive', 'negative'].map((expectation) => ({
        versionKey,
        tableName: 'docs_chunks',
        expectation,
      })),
    );
    const migrationSlots = ['api_mapping', 'label_prototypes'].flatMap((tableName) =>
      ['positive', 'negative'].map((expectation) => ({
        versionKey: 'migration',
        tableName,
        expectation,
      })),
    );
    return [...docsSlots, ...migrationSlots];
  }
  return [];
}

function makeSlotId(versionKey, tableName, expectation) {
  return `${versionKey}:${tableName}:${expectation}`;
}

function getVersionKeys(detail) {
  if (detail.classification?.syntaxScope === 'common') {
    return ['common'];
  }
  if (detail.classification?.syntaxScope === 'separate') {
    return ['godot3', 'godot4'];
  }
  return [];
}

function getVerificationKeys(detail) {
  return getVersionKeys(detail);
}

function getClassificationLabel(detail) {
  if (detail.classifying) {
    return '판단 중';
  }
  if (detail.classification?.syntaxScope === 'common') {
    return '공통';
  }
  if (detail.classification?.syntaxScope === 'separate') {
    return '버전 분리';
  }
  if (detail.classificationError) {
    return '오류';
  }
  return '미분류';
}

function getClassificationText(detail) {
  if (detail.classification?.syntaxScope === 'common') {
    return `공통문법 · ${detail.classification.label}`;
  }
  if (detail.classification?.syntaxScope === 'separate') {
    return `Godot 3/4 분리 · ${detail.classification.label}`;
  }
  if (detail.classificationError) {
    return `라벨링 오류 · ${detail.classificationError}`;
  }
  return '아직 AI 라벨이 없습니다.';
}

function getItemStatus(detail) {
  const slots = detail.classification ? getVisibleSlots(detail) : Object.values(detail.slots ?? {});
  const verifiedCount = slots.reduce(
    (sum, slot) => sum + Object.keys(slot.verifications ?? {}).length + (slot.verify ? 1 : 0),
    0,
  );
  const codeCount = Object.keys(detail.codes ?? {}).filter((versionKey) =>
    detail.codes[versionKey]?.sourceCode?.trim(),
  ).length;
  if (verifiedCount) {
    return `검증 ${verifiedCount}`;
  }
  if (codeCount) {
    return `코드 ${codeCount}`;
  }
  if (detail.classification) {
    return '라벨 완료';
  }
  return '대기';
}

function collectQwenSettings() {
  return {
    qwenEndpoint: qwenEndpointInput.value.trim(),
    qwenModel: qwenModelInput.value.trim(),
    qwenApiKey: qwenApiKeyInput.value.trim(),
  };
}

function hydrateSettingsInputs() {
  const settings = state.settings ?? {};
  qwenEndpointInput.value = settings.qwenEndpoint ?? '';
  qwenModelInput.value = settings.qwenModel ?? '';
}

function saveSettingsFromInputs() {
  state.settings = {
    qwenEndpoint: qwenEndpointInput.value.trim(),
    qwenModel: qwenModelInput.value.trim(),
  };
  persist();
  updateSaveStateLabel();
}

async function fetchJson(url, options) {
  const response = await fetch(url, options);
  const text = await response.text();
  let payload = {};
  try {
    payload = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`Invalid JSON response from ${url}`);
  }
  if (!response.ok) {
    const error = new Error(payload.error ?? `Request failed with ${response.status}`);
    error.code = payload.code ?? '';
    throw error;
  }
  return payload;
}

function buildJsonlPromptPreview({
  itemTitle,
  tableName,
  expectation,
  versionKey,
  versionLabel,
  sourceCode,
  targetCode = '',
}) {
  const table = tableDefinitions[tableName];
  const slotCase = getSlotCase({ tableName, expectation, versionKey });
  const isMigrationPair = tableName !== 'docs_chunks' && versionKey === 'migration';
  return [
    '너는 Godot RAG 테스트용 JSONL 생성기다.',
    '',
    `목표: ${slotCase.goal}`,
    `대상 테이블: ${table.label}`,
    `테이블 용도: ${table.purpose}`,
    `직접 매칭 필드: ${table.directFields.join(', ')}`,
    '',
    `TEST_ITEM: ${itemTitle}`,
    `CODE_VERSION: ${versionLabel}`,
    '',
    isMigrationPair
      ? [
          'GODOT3_SOURCE_CODE:',
          sourceCode || '(Godot 3 코드 생성 후 자동 기입)',
          '',
          'GODOT4_TARGET_CODE:',
          targetCode || '(Godot 4 코드 생성 후 자동 기입)',
        ].join('\n')
      : ['SOURCE_CODE:', sourceCode || '(코드 생성 후 자동 기입)'].join('\n'),
  ].join('\n');
}

function getSlotCase({ tableName, versionKey, expectation }) {
  if (tableName === 'docs_chunks') {
    return expectation === 'positive'
      ? {
          label: '설명 근거 JSONL',
          expectedAnswer: '예',
          goal: 'SOURCE_CODE를 직접 설명하는 공식문서형 JSONL을 만든다.',
        }
      : {
          label: '다른 코드 설명 JSONL',
          expectedAnswer: '아니오',
          goal: 'SOURCE_CODE와 일부 API/주제가 겹쳐 검색 후보처럼 보일 수 있지만, 실제로는 다른 코드 동작을 설명하는 공식문서형 JSONL을 만든다.',
        };
  }

  if (expectation === 'negative') {
    return {
      label: '무관 변환 JSONL',
      expectedAnswer: '아니오',
      goal:
        versionKey === 'migration'
          ? 'Godot 3 코드와 Godot 4 코드 둘 다에 적용하면 안 되는 무관한 3->4 변환/패턴 JSONL을 만든다.'
          : 'SOURCE_CODE에 적용하면 안 되는 무관한 변환/패턴 JSONL을 만든다.',
    };
  }

  if (versionKey === 'migration') {
    return {
      label: '3->4 변환 근거 JSONL',
      expectedAnswer: 'Godot 3 예 / Godot 4 아니오',
      goal: 'Godot 3 코드의 변경 전 패턴을 Godot 4 코드의 변경 후 형태로 바꾸는 3->4 변환 근거 JSONL을 만든다.',
    };
  }

  if (versionKey === 'godot3') {
    return {
      label: '변환 필요 JSONL',
      expectedAnswer: '예',
      goal: 'SOURCE_CODE 안의 Godot 3/source-side API나 호출 패턴을 Godot 4로 바꿔야 함을 보여주는 JSONL을 만든다.',
    };
  }

  return {
    label: versionKey === 'godot4' ? '이미 적용 JSONL' : '공통/불필요 JSONL',
    expectedAnswer: '아니오',
    goal:
      versionKey === 'godot4'
        ? 'SOURCE_CODE가 이미 Godot 4 target 형태라서 추가 마이그레이션 근거로 판정되면 안 되는 JSONL을 만든다.'
        : 'SOURCE_CODE가 공통문법이라서 api_mapping 또는 label_prototypes 마이그레이션 근거로 판정되면 안 되는 JSONL을 만든다.',
  };
}

function getJsonlGenerationCodes(detail, slot) {
  if (slot.versionKey === 'migration') {
    const sourceCode = detail.codes.godot3?.sourceCode ?? '';
    const targetCode = detail.codes.godot4?.sourceCode ?? '';
    if (!sourceCode.trim() || !targetCode.trim()) {
      return {
        sourceCode,
        targetCode,
        error: 'Godot 3 코드와 Godot 4 코드를 먼저 둘 다 생성하세요.',
      };
    }
    return { sourceCode, targetCode, error: '' };
  }
  return {
    sourceCode: detail.codes[slot.versionKey]?.sourceCode ?? '',
    targetCode: '',
    error: '',
  };
}

function formatDebug(payload) {
  if (!payload) {
    return '';
  }
  return JSON.stringify(payload, null, 2);
}

function makeButton(label, onClick, { disabled = false } = {}) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.disabled = disabled;
  button.addEventListener('click', onClick);
  return button;
}

function findItem(itemId) {
  const item = state.items.find((candidate) => candidate.id === itemId);
  if (!item) {
    throw new Error(`Item not found: ${itemId}`);
  }
  return item;
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(makePersistableState(state)));
  } catch {
    saveState.textContent = 'local save failed';
  }
}

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '');
    if (Array.isArray(parsed.items) && parsed.details && typeof parsed.details === 'object') {
      return normalizeLoadedState(parsed);
    }
  } catch {
    // Ignore invalid local state.
  }
  return createEmptyState();
}

function createEmptyState(overrides = {}) {
  return {
    items: [],
    selectedItemId: null,
    details: {},
    settings: {
      qwenEndpoint: '',
      qwenModel: '',
    },
    ...overrides,
  };
}

function makePersistableState(sourceState) {
  return {
    items: sourceState.items,
    selectedItemId: sourceState.selectedItemId,
    settings: {
      qwenEndpoint: sourceState.settings?.qwenEndpoint ?? '',
      qwenModel: sourceState.settings?.qwenModel ?? '',
    },
    details: Object.fromEntries(
      Object.entries(sourceState.details ?? {}).map(([itemId, detail]) => [
        itemId,
        {
          classification: detail.classification ?? null,
          classificationError: detail.classificationError ?? '',
          classificationPrompt: detail.classificationPrompt ?? '',
          classificationRawResponse: detail.classificationRawResponse ?? '',
          codes: Object.fromEntries(
            Object.entries(detail.codes ?? {}).map(([versionKey, code]) => [
              versionKey,
              {
                godotVersion: code.godotVersion ?? '',
                syntaxScope: code.syntaxScope ?? '',
                sourceCode: code.sourceCode ?? '',
                notes: code.notes ?? '',
                prompt: code.prompt ?? '',
                rawResponse: code.rawResponse ?? '',
              },
            ]),
          ),
          slots: Object.fromEntries(
            Object.entries(detail.slots ?? {}).map(([slotId, slot]) => [
              slotId,
              {
                id: slot.id ?? slotId,
                versionKey: slot.versionKey ?? '',
                tableName: slot.tableName ?? '',
                expectation: slot.expectation ?? '',
                jsonlText: slot.jsonlText ?? '',
                prompt: slot.prompt ?? '',
                rawResponse: slot.rawResponse ?? '',
                verifications: sanitizeVerifications(slot.verifications ?? {}),
                error: slot.error ?? '',
              },
            ]),
          ),
        },
      ]),
    ),
  };
}

function normalizeLoadedState(parsed) {
  return {
    items: Array.isArray(parsed.items) ? parsed.items : [],
    selectedItemId: parsed.selectedItemId ?? null,
    settings: {
      qwenEndpoint: parsed.settings?.qwenEndpoint ?? '',
      qwenModel: parsed.settings?.qwenModel ?? '',
    },
    details: parsed.details && typeof parsed.details === 'object' ? parsed.details : {},
  };
}

function sanitizeVerifications(verifications) {
  return Object.fromEntries(
    Object.entries(verifications)
      .filter(([, payload]) => payload && typeof payload === 'object')
      .map(([targetVersionKey, payload]) => [
        targetVersionKey,
        {
          prompt: payload.prompt ?? '',
          rawResponse: payload.rawResponse ?? '',
          sourceVersionKey: payload.sourceVersionKey ?? '',
          targetVersionKey: payload.targetVersionKey ?? targetVersionKey,
          answer: payload.answer ?? '',
          expectedAnswer: payload.expectedAnswer ?? '',
          passed: Boolean(payload.passed),
        },
      ]),
  );
}

function updateSaveStateLabel() {
  const hasSettings = Boolean(state.settings?.qwenEndpoint || state.settings?.qwenModel);
  saveState.textContent = state.items.length || hasSettings ? 'saved locally' : 'idle';
}

function createId() {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `item-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function readHashItemId() {
  const match = window.location.hash.match(/^#item=(.+)$/);
  if (!match) {
    return '';
  }
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return '';
  }
}

function writeHashItemId(itemId) {
  if (!itemId) {
    window.history.replaceState(null, '', window.location.pathname);
    return;
  }
  window.history.replaceState(null, '', `#item=${encodeURIComponent(itemId)}`);
}
