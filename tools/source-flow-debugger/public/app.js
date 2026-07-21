const promptInput = document.querySelector('#promptInput');
const sourceInput = document.querySelector('#sourceInput');
const fileInput = document.querySelector('#fileInput');
const searchLimitInput = document.querySelector('#searchLimitInput');
const qwenEndpointInput = document.querySelector('#qwenEndpointInput');
const qwenModelInput = document.querySelector('#qwenModelInput');
const qwenApiKeyInput = document.querySelector('#qwenApiKeyInput');
const fStrategyApiKeyInput = document.querySelector('#fStrategyApiKeyInput');
const embeddingEndpointInput = document.querySelector('#embeddingEndpointInput');
const embeddingModelInput = document.querySelector('#embeddingModelInput');
const rerankEndpointInput = document.querySelector('#rerankEndpointInput');
const rerankModelInput = document.querySelector('#rerankModelInput');
const providerStatus = document.querySelector('#providerStatus');
const datasetStatus = document.querySelector('#datasetStatus');
const sampleButton = document.querySelector('#sampleButton');
const analyzeButton = document.querySelector('#analyzeButton');
const summary = document.querySelector('#summary');
const debugOutput = document.querySelector('#debugOutput');
const uploadFeedback = document.querySelector('#uploadFeedback');
const metricTemplate = document.querySelector('#metricTemplate');
const fileTemplate = document.querySelector('#fileTemplate');
const chunkTemplate = document.querySelector('#chunkTemplate');
const MAX_UPLOAD_FILE_SIZE = 2_000_000;

loadConfiguration();

sampleButton.addEventListener('click', async () => {
  try {
    const payload = await fetchJson('/api/sample');
    sourceInput.value = payload.sourceText ?? '';
    await analyze();
  } catch (error) {
    renderError(error.message);
  }
});

analyzeButton.addEventListener('click', analyze);

fileInput.addEventListener('click', () => {
  fileInput.value = '';
});

fileInput.addEventListener('change', async (event) => {
  const allFiles = [...event.target.files];
  const oversizedFiles = allFiles.filter((file) => file.size >= MAX_UPLOAD_FILE_SIZE);
  const readableFiles = allFiles.filter((file) => file.size < MAX_UPLOAD_FILE_SIZE);
  const skippedPathFiles = readableFiles.filter((file) =>
    shouldSkipUpload(file.webkitRelativePath || file.name),
  );
  const files = readableFiles.filter(
    (file) => !shouldSkipUpload(file.webkitRelativePath || file.name),
  );

  renderUploadFeedback({ oversizedFiles, skippedPathFiles, includedFiles: files });

  const expandedFiles = await Promise.all(
    files.map(async (file) => {
      const relativePath = file.webkitRelativePath || file.name;
      const text = await file.text();
      return `# ${relativePath}\n${text}`;
    }),
  );
  sourceInput.value = expandedFiles.filter(Boolean).join('\n\n');
  await analyze();
});

async function analyze() {
  try {
    const result = await fetchJson('/api/analyze', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        userPrompt: promptInput.value,
        sourceText: sourceInput.value,
      }),
    });
    if (!result.summary || !Array.isArray(result.files)) {
      throw new Error('Malformed analysis response');
    }
    renderResult(result);
  } catch (error) {
    renderError(error.message);
  }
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
    throw new Error(payload.error ?? `Request failed with ${response.status}`);
  }
  return payload;
}

function renderError(message) {
  summary.replaceChildren();
  const error = document.createElement('article');
  error.className = 'error-state';
  error.textContent = message;
  debugOutput.replaceChildren(error);
}

function renderResult(result) {
  renderSummary(result.summary);
  debugOutput.replaceChildren(...result.files.map(renderFile));
}

function renderUploadFeedback({ oversizedFiles, skippedPathFiles, includedFiles }) {
  const messages = [];
  if (oversizedFiles.length) {
    messages.push(`${oversizedFiles.length} file(s) skipped over the 2 MB upload limit.`);
  }
  if (skippedPathFiles.length) {
    messages.push(`${skippedPathFiles.length} binary/generated file(s) skipped by path.`);
  }
  messages.push(`${includedFiles.length} file(s) prepared for analysis.`);

  uploadFeedback.hidden = false;
  uploadFeedback.textContent = messages.join(' ');
}

function renderSummary(metrics) {
  const metricItems = [
    ['Files', metrics.fileCount],
    ['Included', metrics.includedFileCount],
    ['Excluded', metrics.excludedFileCount],
    ['Chunks', metrics.chunkCount],
    ['AST', metrics.astChunkCount],
    ['Direct', metrics.directChunkCount],
    ['Retriever Inputs', metrics.retrieverInputCount],
  ];

  summary.replaceChildren(
    ...metricItems.map(([label, value]) => {
      const node = metricTemplate.content.firstElementChild.cloneNode(true);
      node.querySelector('.metric-label').textContent = label;
      node.querySelector('.metric-value').textContent = String(value);
      return node;
    }),
  );
}

function renderFile(file) {
  const node = fileTemplate.content.firstElementChild.cloneNode(true);
  node.querySelector('.file-name').textContent = file.sourceFile;
  node.querySelector('.file-meta').textContent =
    `${file.sourceKind} · ${file.lineRange ?? 'no body'}`;
  const status = node.querySelector('.file-status');
  status.textContent = file.excluded ? 'excluded' : 'included';
  status.classList.toggle('excluded', file.excluded);

  const chunkList = node.querySelector('.chunk-list');
  if (file.excluded) {
    const reason = document.createElement('pre');
    reason.textContent = file.excludeReason;
    chunkList.append(reason);
  } else {
    chunkList.replaceChildren(...file.chunks.map(renderChunk));
  }
  return node;
}

function renderChunk(chunk) {
  const node = chunkTemplate.content.firstElementChild.cloneNode(true);
  node.querySelector('.chunk-title').textContent = chunk.chunkKind;
  node.querySelector('.chunk-meta').textContent = `${chunk.sourceFile} · ${chunk.lineRange}`;
  node.querySelector('.chunk-source').textContent = chunk.chunkSource;
  node.querySelector('.chunk-text').textContent = chunk.text;
  node.querySelector('.retriever-input').textContent = JSON.stringify(
    chunk.retrieverInput,
    null,
    2,
  );
  node.querySelector('.llm-preview').textContent = chunk.llmPromptPreview;
  node.querySelectorAll('.table-search-button').forEach((button) => {
    button.addEventListener('click', () => retrieveForChunk(chunk, node, button.dataset.table));
  });
  node
    .querySelector('.f-strategy-button')
    .addEventListener('click', () => runFStrategyForChunk(chunk, node));
  node
    .querySelector('.validate-button')
    .addEventListener('click', () => validateRetrievedJsonl(chunk, node));
  return node;
}

async function runFStrategyForChunk(chunk, node) {
  const output = node.querySelector('.f-strategy-output');
  const retrievalOutput = node.querySelector('.retrieval-output');
  const validationOutput = node.querySelector('.validation-output');
  output.textContent = 'Running BM25 → embedding → union → reranker → validator...';
  retrievalOutput.textContent = '';
  validationOutput.textContent = '';

  try {
    const payload = await fetchJson('/api/retrieve-f', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        tables: ['docs_chunks', 'api_mapping', 'label_prototypes'],
        limit: searchLimitInput.value,
        userPrompt: promptInput.value,
        chunkText: chunk.retrieverInput.chunkText,
        qwenEndpoint: qwenEndpointInput.value,
        qwenModel: qwenModelInput.value,
        qwenApiKey: qwenApiKeyInput.value,
        fStrategy: {
          apiKey: fStrategyApiKeyInput.value,
          embeddingEndpoint: embeddingEndpointInput.value,
          embeddingModel: embeddingModelInput.value,
          rerankEndpoint: rerankEndpointInput.value,
          rerankModel: rerankModelInput.value,
        },
      }),
    });
    node.retrievedJsonl = payload.jsonl;
    output.textContent = formatFStrategyLog(payload);
    retrievalOutput.textContent = payload.jsonl || '(accepted JSONL 없음)';
    validationOutput.textContent = JSON.stringify(payload.stages.validator, null, 2);
  } catch (error) {
    node.retrievedJsonl = '';
    output.textContent = error.message;
  }
}

async function retrieveForChunk(chunk, node, table) {
  const output = node.querySelector('.retrieval-output');
  const validationOutput = node.querySelector('.validation-output');
  output.textContent = `Searching ${table}...`;
  validationOutput.textContent = '';

  try {
    const payload = await fetchJson('/api/retrieve', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        tables: [table],
        limit: searchLimitInput.value,
        chunkText: chunk.retrieverInput.chunkText,
      }),
    });
    node.retrievedJsonl = payload.jsonl;
    output.textContent =
      payload.jsonl ||
      JSON.stringify(
        {
          resultCount: payload.resultCount,
          tables: payload.results.map((result) => ({
            table: result.table,
            error: result.error,
            rows: result.rows.length,
          })),
        },
        null,
        2,
      );
    return payload;
  } catch (error) {
    node.retrievedJsonl = '';
    output.textContent = error.message;
    throw error;
  }
}

async function validateRetrievedJsonl(chunk, node) {
  const output = node.querySelector('.validation-output');
  output.textContent = 'Validating...';

  try {
    if (!node.retrievedJsonl) {
      throw new Error('Search one table first, then validate the returned JSONL');
    }

    const payload = await fetchJson('/api/validate-retrieval', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        qwenEndpoint: qwenEndpointInput.value,
        qwenModel: qwenModelInput.value,
        qwenApiKey: qwenApiKeyInput.value,
        userPrompt: promptInput.value,
        chunkText: chunk.retrieverInput.chunkText,
        retrievedJsonl: node.retrievedJsonl,
      }),
    });

    output.textContent = [
      'Qwen content:',
      payload.content,
      '',
      'Qwen request preview:',
      JSON.stringify(payload.requestPreview, null, 2),
    ].join('\n');
  } catch (error) {
    output.textContent = error.message;
  }
}

function shouldSkipUpload(path) {
  return (
    path.includes('/.git/') ||
    path.includes('/.godot/') ||
    path.includes('/node_modules/') ||
    /\.(png|jpe?g|webp|gif|ogg|wav|mp3|ttf|otf|zip)$/i.test(path)
  );
}

async function loadConfiguration() {
  try {
    const config = await fetchJson('/api/config');
    const strategy = config.fStrategy ?? {};
    const dataset = config.dataset ?? {};
    embeddingEndpointInput.value = strategy.embeddingEndpoint ?? '';
    embeddingModelInput.value = strategy.embeddingModel ?? '';
    rerankEndpointInput.value = strategy.rerankEndpoint ?? '';
    rerankModelInput.value = strategy.rerankModel ?? '';
    qwenEndpointInput.value ||= strategy.validatorEndpoint ?? '';
    qwenModelInput.value ||= strategy.validatorModel ?? '';
    datasetStatus.textContent =
      dataset.available === false
        ? `${dataset.file ?? 'godot-rag.sqlite3'} · snapshot unavailable`
        : [
            dataset.file ?? 'godot-rag.sqlite3',
            `schema v${dataset.schemaVersion ?? '?'}`,
            `revision ${String(dataset.datasetRevision ?? '').slice(0, 12) || 'unknown'}`,
            `${Object.values(dataset.storedRows ?? {}).reduce(
              (total, count) => total + Number(count),
              0,
            )} records`,
            `${dataset.embeddingRows ?? 0} embeddings`,
          ].join(' · ');
    providerStatus.textContent = [
      `NVIDIA key: ${strategy.apiKeyConfigured ? 'server configured' : 'local input required'}`,
      `Validator key: ${
        strategy.validatorApiKeyConfigured ? 'server configured' : 'local input or keyless endpoint'
      }`,
    ].join(' · ');
  } catch (error) {
    datasetStatus.textContent = `SQLite snapshot unavailable: ${error.message}`;
    providerStatus.textContent = `Provider defaults unavailable: ${error.message}`;
  }
}

function formatFStrategyLog(payload) {
  const stageOrder = ['bm25', 'embedding', 'union', 'reranker', 'validator'];
  const summaryLines = [
    `strategy=${payload.strategy} complete=${payload.complete}`,
    `final_results=${payload.resultCount}`,
  ];
  for (const stageName of stageOrder) {
    const stage = payload.stages[stageName];
    summaryLines.push(
      `${stageName}: status=${stage.status} count=${
        stage.count ?? stage.candidates?.length ?? 0
      }${stage.reason ? ` reason=${stage.reason}` : ''}`,
    );
  }
  return [...summaryLines, '', 'Full stage data:', JSON.stringify(payload.stages, null, 2)].join(
    '\n',
  );
}
