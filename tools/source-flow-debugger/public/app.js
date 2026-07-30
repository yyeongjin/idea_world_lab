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
const questionInput = document.querySelector('#questionInput');
const questionSearchButton = document.querySelector('#questionSearchButton');
const questionSearchStatus = document.querySelector('#questionSearchStatus');
const questionSearchResults = document.querySelector('#questionSearchResults');
const questionStageOutput = document.querySelector('#questionStageOutput');
const embeddingIndexButton = document.querySelector('#embeddingIndexButton');
const embeddingIndexOutput = document.querySelector('#embeddingIndexOutput');
const retrievalAuditButton = document.querySelector('#retrievalAuditButton');
const retrievalAuditOutput = document.querySelector('#retrievalAuditOutput');
const godotE2EButton = document.querySelector('#godotE2EButton');
const godotE2EOutput = document.querySelector('#godotE2EOutput');
const sampleButton = document.querySelector('#sampleButton');
const analyzeButton = document.querySelector('#analyzeButton');
const summary = document.querySelector('#summary');
const debugOutput = document.querySelector('#debugOutput');
const uploadFeedback = document.querySelector('#uploadFeedback');
const metricTemplate = document.querySelector('#metricTemplate');
const fileTemplate = document.querySelector('#fileTemplate');
const chunkTemplate = document.querySelector('#chunkTemplate');
const MAX_UPLOAD_FILE_SIZE = 2_000_000;
const RETRIEVAL_AUDIT_TIMEOUT_MS = 31 * 60_000;
let retrievalAuditController = null;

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
questionSearchButton.addEventListener('click', searchQuestion);
embeddingIndexButton.addEventListener('click', buildEmbeddingIndex);
retrievalAuditButton.addEventListener('click', runSourceRetrievalAudit);
godotE2EButton.addEventListener('click', runSourceE2E);
questionInput.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
    searchQuestion();
  }
});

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
  output.textContent = 'Running BM25 → embedding → union → reranker...';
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
        sourceFile: chunk.sourceFile,
        chunkKind: chunk.chunkKind,
        lineRange: chunk.lineRange,
        skipValidation: true,
        fStrategy: {
          apiKey: fStrategyApiKeyInput.value,
          embeddingEndpoint: embeddingEndpointInput.value,
          embeddingModel: embeddingModelInput.value,
          rerankEndpoint: rerankEndpointInput.value,
          rerankModel: rerankModelInput.value,
        },
      }),
    });
    node.retrievedJsonl = payload.retrievalJsonl;
    output.textContent = formatFStrategyLog(payload);
    retrievalOutput.textContent = payload.retrievalJsonl || '(검색된 JSONL 없음)';
    validationOutput.textContent = 'Qwen validation was not run.';
  } catch (error) {
    node.retrievedJsonl = '';
    output.textContent = error.message;
  }
}

async function runSourceRetrievalAudit() {
  if (retrievalAuditController) {
    retrievalAuditController.abort();
    return;
  }

  const controller = new AbortController();
  let timedOut = false;
  const timeoutId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, RETRIEVAL_AUDIT_TIMEOUT_MS);
  retrievalAuditController = controller;
  retrievalAuditButton.textContent = 'Cancel retrieval audit';
  retrievalAuditOutput.textContent =
    'Running source chunks through BM25 → embedding → union → reranker...';
  try {
    if (!sourceInput.value.trim()) {
      throw new Error('Upload and analyze source files first.');
    }
    const payload = await fetchJson('/api/e2e/retrieval', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        sourceText: sourceInput.value,
        limit: searchLimitInput.value,
        fStrategy: {
          apiKey: fStrategyApiKeyInput.value,
          embeddingEndpoint: embeddingEndpointInput.value,
          embeddingModel: embeddingModelInput.value,
          rerankEndpoint: rerankEndpointInput.value,
          rerankModel: rerankModelInput.value,
        },
      }),
      signal: controller.signal,
    });
    renderRetrievalAudit(payload);
  } catch (error) {
    retrievalAuditOutput.textContent =
      error.name === 'AbortError'
        ? timedOut
          ? 'Retrieval audit reached the client timeout.'
          : 'Retrieval audit cancelled.'
        : error.message;
  } finally {
    clearTimeout(timeoutId);
    if (retrievalAuditController === controller) {
      retrievalAuditController = null;
      retrievalAuditButton.textContent = 'Run current source retrieval audit';
    }
  }
}

function renderRetrievalAudit(payload) {
  retrievalAuditOutput.replaceChildren();
  const summary = document.createElement('pre');
  const audit = payload.audit ?? {};
  const sqliteAudit = payload.sqliteAudit ?? {};
  summary.textContent = [
    `complete=${payload.complete} degraded=${payload.degraded}`,
    `chunks=${audit.processedChunks ?? payload.chunks?.length ?? 0}/${audit.totalChunks ?? '?'}`,
    `truncated=${audit.truncated ?? false}${
      audit.truncationReason ? ` reason=${audit.truncationReason}` : ''
    }`,
    `skipped_stages=${(payload.skippedStages ?? []).join(',') || 'none'}`,
    `failed_stages=${(payload.failedStages ?? []).join(',') || 'none'}`,
    `sqlite_unique=${sqliteAudit.uniqueCandidates ?? 0}`,
    `sqlite_missing=${sqliteAudit.missingCandidates ?? 0}`,
    `sqlite_unverified=${sqliteAudit.unverifiedCandidates ?? 0}`,
    `sqlite_mismatched=${sqliteAudit.rawJsonMismatches ?? 0}`,
  ].join('\n');
  retrievalAuditOutput.append(summary);

  for (const chunk of payload.chunks ?? []) {
    const details = document.createElement('details');
    details.className = 'retrieval-audit-chunk';
    const heading = document.createElement('summary');
    heading.textContent = [
      chunk.sourceFile,
      chunk.lineRange,
      chunk.chunkKind,
      `${chunk.resultCount} result(s)`,
      chunk.degraded ? 'degraded' : 'complete',
    ].join(' · ');
    const output = document.createElement('pre');
    details.append(heading, output);
    details.addEventListener('toggle', () => {
      if (!details.open || details.dataset.rendered === 'true') {
        return;
      }
      details.dataset.rendered = 'true';
      output.textContent = JSON.stringify(
        {
          retrievalComplete: chunk.retrievalComplete,
          degraded: chunk.degraded,
          skippedStages: chunk.skippedStages,
          failedStages: chunk.failedStages,
          stages: chunk.stages,
          results: chunk.results,
        },
        null,
        2,
      );
    });
    retrievalAuditOutput.append(details);
  }
}

async function searchQuestion() {
  const question = questionInput.value.trim();
  questionSearchResults.replaceChildren();
  questionStageOutput.textContent = '';
  if (!question) {
    questionSearchStatus.textContent = 'Question is required.';
    return;
  }

  questionSearchButton.disabled = true;
  questionSearchStatus.textContent =
    'Running BM25 → embedding → union → reranker → Qwen validator...';
  try {
    const payload = await fetchJson('/api/search-question', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        question,
        tables: ['docs_chunks', 'api_mapping', 'label_prototypes'],
        limit: searchLimitInput.value,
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
    questionSearchStatus.textContent = payload.complete
      ? `${payload.resultCount} verified document(s)`
      : `F strategy incomplete · ${describeIncompleteStages(payload.stages)}`;
    questionStageOutput.textContent = formatFStrategyLog(payload);
    questionSearchResults.replaceChildren(...payload.results.map(renderQuestionResult));
    if (payload.results.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'question-empty';
      empty.textContent = payload.complete
        ? 'No verified related documents.'
        : 'No result is exposed until every F strategy stage completes.';
      questionSearchResults.append(empty);
    }
  } catch (error) {
    questionSearchStatus.textContent = error.message;
  } finally {
    questionSearchButton.disabled = false;
  }
}

async function buildEmbeddingIndex() {
  embeddingIndexButton.disabled = true;
  embeddingIndexOutput.textContent = 'Starting embedding index...';
  try {
    await fetchJson('/api/embedding-index', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        fStrategy: {
          apiKey: fStrategyApiKeyInput.value,
          embeddingEndpoint: embeddingEndpointInput.value,
          embeddingModel: embeddingModelInput.value,
        },
      }),
    });
    await pollEmbeddingIndex();
  } catch (error) {
    embeddingIndexOutput.textContent = error.message;
    embeddingIndexButton.disabled = false;
  }
}

async function pollEmbeddingIndex() {
  const status = await fetchJson('/api/embedding-index');
  embeddingIndexOutput.textContent = [`status=${status.status}`, ...(status.output ?? [])].join(
    '\n',
  );
  if (status.status === 'running') {
    window.setTimeout(pollEmbeddingIndex, 1500);
    return;
  }
  embeddingIndexButton.disabled = false;
  await loadConfiguration();
}

async function runSourceE2E() {
  godotE2EButton.disabled = true;
  godotE2EOutput.textContent =
    'Running the currently analyzed source chunks through the existing SQLite JSONL...';
  try {
    if (!sourceInput.value.trim()) {
      throw new Error('Upload and analyze source files first.');
    }
    const payload = await fetchJson('/api/e2e/source', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        sourceText: sourceInput.value,
        limit: searchLimitInput.value,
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
    godotE2EOutput.textContent = JSON.stringify(payload, null, 2);
  } catch (error) {
    godotE2EOutput.textContent = error.message;
  } finally {
    godotE2EButton.disabled = false;
  }
}

function renderQuestionResult(result) {
  const article = document.createElement('article');
  article.className = 'question-result';

  const header = document.createElement('header');
  const heading = document.createElement('h3');
  heading.textContent = result.document?.title || result.id;
  const table = document.createElement('span');
  table.className = 'result-table';
  table.textContent = result.table;
  header.append(heading, table);

  const excerpt = document.createElement('p');
  excerpt.textContent = result.document?.excerpt || 'No text preview.';

  const metadata = document.createElement('div');
  metadata.className = 'result-metadata';
  metadata.append(
    metadataItem('reranker', formatScore(result.scores?.reranker)),
    metadataItem('embedding', formatScore(result.scores?.embedding)),
    metadataItem('provenance', result.provenance?.verificationStatus || 'unknown'),
  );

  const sourceUrl = result.document?.sourceUrl;
  if (/^https?:\/\//u.test(sourceUrl ?? '')) {
    const sourceLink = document.createElement('a');
    sourceLink.href = sourceUrl;
    sourceLink.target = '_blank';
    sourceLink.rel = 'noreferrer';
    sourceLink.textContent = 'Open source';
    article.append(header, excerpt, metadata, sourceLink);
  } else {
    const sourceFile = document.createElement('code');
    sourceFile.textContent = result.document?.sourceFile || result.id;
    article.append(header, excerpt, metadata, sourceFile);
  }
  return article;
}

function metadataItem(label, value) {
  const item = document.createElement('span');
  item.textContent = `${label}: ${value}`;
  return item;
}

function formatScore(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number.toFixed(4) : 'n/a';
}

function describeIncompleteStages(stages) {
  return Object.entries(stages)
    .filter(([, stage]) => stage.status !== 'completed')
    .map(([name, stage]) => `${name}: ${stage.reason ?? stage.status}`)
    .join(' · ');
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
        sourceFile: chunk.sourceFile,
        chunkKind: chunk.chunkKind,
        lineRange: chunk.lineRange,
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
    const indexStatus = await fetchJson('/api/embedding-index');
    if (indexStatus.status === 'running') {
      embeddingIndexButton.disabled = true;
      pollEmbeddingIndex();
    }
  } catch (error) {
    datasetStatus.textContent = `SQLite snapshot unavailable: ${error.message}`;
    providerStatus.textContent = `Provider defaults unavailable: ${error.message}`;
  }
}

function formatFStrategyLog(payload) {
  const stageOrder = ['bm25', 'embedding', 'union', 'reranker', 'validator'];
  const validationSkipped =
    payload.validationSkipped === true || payload.stages.validator.status === 'skipped';
  const summaryLines = [
    `strategy=${payload.strategy} complete=${payload.complete}`,
    `retrieval_complete=${payload.retrievalComplete}`,
    `retrieval_stage=${payload.retrievalStage}`,
    `retrieval_degraded=${payload.degraded ?? false}`,
    `retrieval_results=${payload.retrievalResultCount}`,
  ];
  if (validationSkipped) {
    summaryLines.push(
      `validation=skipped reason=${payload.stages.validator.reason ?? 'retrieval-only request'}`,
    );
  } else {
    summaryLines.push(
      `validation_complete=${payload.validationComplete}`,
      `validated_results=${payload.resultCount}`,
      `version_classification=${payload.versionEvidence?.classification ?? '근거 부족'}`,
    );
  }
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
