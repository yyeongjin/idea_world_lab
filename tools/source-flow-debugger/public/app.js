const promptInput = document.querySelector('#promptInput');
const sourceInput = document.querySelector('#sourceInput');
const fileInput = document.querySelector('#fileInput');
const searchLimitInput = document.querySelector('#searchLimitInput');
const qwenEndpointInput = document.querySelector('#qwenEndpointInput');
const qwenModelInput = document.querySelector('#qwenModelInput');
const qwenApiKeyInput = document.querySelector('#qwenApiKeyInput');
const hybridRetrievalApiKeyInput = document.querySelector('#hybridRetrievalApiKeyInput');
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
const retrievalAuditDownloadButton = document.querySelector('#retrievalAuditDownloadButton');
const judgmentPoolDownloadButton = document.querySelector('#judgmentPoolDownloadButton');
const retrievalAuditOutput = document.querySelector('#retrievalAuditOutput');
const qrelsFileInput = document.querySelector('#qrelsFileInput');
const qrelsStatus = document.querySelector('#qrelsStatus');
const godotE2EButton = document.querySelector('#godotE2EButton');
const godotE2EOutput = document.querySelector('#godotE2EOutput');
const sampleButton = document.querySelector('#sampleButton');
const analyzeButton = document.querySelector('#analyzeButton');
const summary = document.querySelector('#summary');
const debugOutput = document.querySelector('#debugOutput');
const uploadFeedback = document.querySelector('#uploadFeedback');
const sourceBucketIdInput = document.querySelector('#sourceBucketIdInput');
const sourceBucketPrefixInput = document.querySelector('#sourceBucketPrefixInput');
const sourceBucketTokenInput = document.querySelector('#sourceBucketTokenInput');
const sourceBucketConnectButton = document.querySelector('#sourceBucketConnectButton');
const sourceBucketSelectDirectoryButton = document.querySelector(
  '#sourceBucketSelectDirectoryButton',
);
const sourceBucketListFilesButton = document.querySelector('#sourceBucketListFilesButton');
const sourceBucketSelectAllButton = document.querySelector('#sourceBucketSelectAllButton');
const sourceBucketLoadButton = document.querySelector('#sourceBucketLoadButton');
const sourceBucketStatus = document.querySelector('#sourceBucketStatus');
const sourceBucketBreadcrumbs = document.querySelector('#sourceBucketBreadcrumbs');
const sourceBucketSelectedDirectory = document.querySelector('#sourceBucketSelectedDirectory');
const sourceBucketDirectories = document.querySelector('#sourceBucketDirectories');
const sourceBucketFiles = document.querySelector('#sourceBucketFiles');
const metricTemplate = document.querySelector('#metricTemplate');
const fileTemplate = document.querySelector('#fileTemplate');
const chunkTemplate = document.querySelector('#chunkTemplate');
const MAX_UPLOAD_FILE_SIZE = 2_000_000;
const RETRIEVAL_AUDIT_TIMEOUT_MS = 31 * 60_000;
const RESTORED_RETRIEVAL_PAGE_SIZE = 20;
let retrievalAuditController = null;
let loadedQrels = null;
let latestRetrievalAudit = null;
let sourceBucketSelectionLimit = 200;
let selectedBucketDirectory = '';
let selectedBucketDirectoryStatus = null;
let currentBucketDirectory = null;
let restoredRetrievalRepository = '';
let restoredRetrievalSourcePrefix = '';
let restoredRetrievalNextOffset = 0;
let restoredRetrievalRequestId = 0;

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
retrievalAuditDownloadButton.addEventListener('click', downloadRetrievalAudit);
judgmentPoolDownloadButton.addEventListener('click', downloadJudgmentPool);
qrelsFileInput.addEventListener('change', loadQrelsFile);
godotE2EButton.addEventListener('click', runSourceE2E);
sourceBucketConnectButton.addEventListener('click', () => connectSourceBucket());
sourceBucketSelectDirectoryButton.addEventListener('click', selectCurrentBucketDirectory);
sourceBucketListFilesButton.addEventListener('click', listSelectedBucketDirectoryFiles);
sourceBucketSelectAllButton.addEventListener('click', toggleAllBucketFiles);
sourceBucketLoadButton.addEventListener('click', loadSelectedBucketSource);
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

async function connectSourceBucket(prefixOverride = null) {
  sourceBucketConnectButton.disabled = true;
  sourceBucketSelectDirectoryButton.disabled = true;
  sourceBucketListFilesButton.disabled = true;
  sourceBucketSelectAllButton.disabled = true;
  sourceBucketLoadButton.disabled = true;
  sourceBucketDirectories.replaceChildren();
  sourceBucketFiles.replaceChildren();
  sourceBucketStatus.textContent = 'Reading bucket directory...';
  try {
    const request = bucketRequest();
    if (typeof prefixOverride === 'string') {
      request.prefix = prefixOverride;
    }
    request.rememberLocation = typeof prefixOverride !== 'string';
    const payload = await fetchJson('/api/source-bucket/browse', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(request),
    });
    renderBucketDirectory(payload);
    const directoryLabel = payload.directoryCount === 1 ? 'directory' : 'directories';
    const localState = payload.localRetrievalSummary;
    const currentLocalState = payload.currentDirectory?.localRetrieval;
    sourceBucketStatus.textContent = [
      `${payload.directoryCount} ${directoryLabel}`,
      `${payload.fileCount} file(s) in this directory`,
      currentLocalState
        ? localRetrievalStatusText(currentLocalState)
        : localState
          ? `${localState.repositoryCount} repositories processed locally · ${localState.searchedChunks} chunks`
          : null,
    ]
      .filter(Boolean)
      .join(' · ');
    if (
      currentLocalState?.repository &&
      (currentLocalState.match === 'exact' || currentLocalState.match === 'subtree')
    ) {
      await restoreRetrievalState(
        currentLocalState.repository,
        currentLocalState.sourcePrefix ?? '',
      );
    } else if (restoredRetrievalRepository) {
      restoredRetrievalRequestId += 1;
      restoredRetrievalRepository = '';
      restoredRetrievalSourcePrefix = '';
      restoredRetrievalNextOffset = 0;
      summary.replaceChildren();
      debugOutput.replaceChildren();
    }
  } catch (error) {
    sourceBucketStatus.textContent = error.message;
  } finally {
    sourceBucketConnectButton.disabled = false;
  }
}

function renderBucketDirectory(payload) {
  currentBucketDirectory = payload.currentDirectory ?? null;
  selectedBucketDirectory = payload.selectedDirectory ?? '';
  selectedBucketDirectoryStatus = payload.selectedDirectoryStatus ?? null;
  sourceBucketPrefixInput.value = payload.prefix ?? '';
  renderBucketBreadcrumbs(payload.prefix ?? '');
  renderSelectedBucketDirectory();
  sourceBucketSelectDirectoryButton.disabled = !(payload.prefix ?? '');
  sourceBucketListFilesButton.disabled = !selectedBucketDirectory;

  const directories = payload.directories ?? [];
  if (directories.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'source-bucket-empty';
    empty.textContent = 'This directory has no child directories.';
    sourceBucketDirectories.replaceChildren(empty);
    return;
  }

  sourceBucketDirectories.replaceChildren(
    ...directories.map((directory) => createBucketDirectoryRow(directory)),
  );
}

function createBucketDirectoryRow(directory) {
  const row = document.createElement('div');
  row.className = 'source-bucket-directory';
  const radio = document.createElement('input');
  radio.type = 'radio';
  radio.name = 'source-bucket-directory';
  radio.checked = directory.selected === true;
  radio.setAttribute('aria-label', `Select ${directory.path}`);
  radio.addEventListener('change', async () => {
    if (radio.checked) {
      try {
        await saveBucketDirectory(
          directory.path,
          directory.localRetrieval?.status ?? directory.status,
          true,
        );
      } catch (error) {
        sourceBucketStatus.textContent = error.message;
      }
    }
  });
  const openButton = document.createElement('button');
  openButton.type = 'button';
  openButton.className = 'source-bucket-directory-link';
  openButton.textContent = directory.name;
  openButton.title = directory.path;
  openButton.addEventListener('click', () => browseBucketDirectory(directory.path));
  const status = directory.localRetrieval
    ? createLocalRetrievalStatus(directory.localRetrieval)
    : createDirectoryStatusSelect(directory.status, async (value) => {
        await saveBucketDirectory(directory.path, value, radio.checked);
      });
  row.append(radio, openButton, status);
  return row;
}

function createLocalRetrievalStatus(state) {
  const status = document.createElement('span');
  status.className = `source-bucket-local-status ${state.status}`;
  status.textContent = localRetrievalStatusText(state);
  status.title = `Validation: ${state.validationStatus}`;
  return status;
}

function localRetrievalStatusText(state) {
  if (state.match === 'exact') {
    return `Processed locally · ${state.searchedChunks}/${state.discoveredChunks} chunks · ${state.failedChunks} failed`;
  }
  const repositoryLabel = state.repositoryCount === 1 ? 'repository' : 'repositories';
  return `Processed locally · ${state.repositoryCount} ${repositoryLabel} · ${state.searchedChunks}/${state.discoveredChunks} chunks · ${state.failedChunks} failed`;
}

function createDirectoryStatusSelect(value, onChange) {
  const select = document.createElement('select');
  select.className = 'source-bucket-directory-status';
  select.setAttribute('aria-label', 'Directory status');
  const statuses = [
    ['not_started', 'Not started'],
    ['incomplete', 'Incomplete'],
    ['completed', 'Completed'],
  ];
  statuses.forEach(([statusValue, label]) => {
    const option = document.createElement('option');
    option.value = statusValue;
    option.textContent = label;
    option.selected = statusValue === value;
    select.append(option);
  });
  select.addEventListener('change', async () => {
    select.disabled = true;
    try {
      await onChange(select.value);
    } catch (error) {
      sourceBucketStatus.textContent = error.message;
    } finally {
      select.disabled = false;
    }
  });
  return select;
}

function renderBucketBreadcrumbs(prefix) {
  const segments = prefix ? prefix.split('/') : [];
  const entries = [{ label: 'Root', path: '' }];
  segments.forEach((segment, index) => {
    entries.push({ label: segment, path: segments.slice(0, index + 1).join('/') });
  });
  sourceBucketBreadcrumbs.replaceChildren(
    ...entries.flatMap((entry, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = entry.label;
      button.disabled = entry.path === prefix;
      button.addEventListener('click', () => browseBucketDirectory(entry.path));
      if (index === 0) {
        return [button];
      }
      const separator = document.createElement('span');
      separator.textContent = '/';
      return [separator, button];
    }),
  );
}

function renderSelectedBucketDirectory() {
  if (!selectedBucketDirectory) {
    sourceBucketSelectedDirectory.textContent = 'No directory selected.';
    return;
  }
  const currentLocalState =
    currentBucketDirectory?.directoryPath === selectedBucketDirectory
      ? currentBucketDirectory.localRetrieval
      : null;
  const statusValue = currentLocalState?.status ?? selectedBucketDirectoryStatus;
  const status = statusValue ? ` · ${directoryStatusLabel(statusValue)}` : '';
  sourceBucketSelectedDirectory.textContent = `Selected directory: ${selectedBucketDirectory}${status}`;
}

async function browseBucketDirectory(prefix) {
  sourceBucketPrefixInput.value = prefix;
  await connectSourceBucket();
}

async function selectCurrentBucketDirectory() {
  const directoryPath = sourceBucketPrefixInput.value.trim();
  if (!directoryPath) {
    return;
  }
  const status =
    currentBucketDirectory?.localRetrieval?.status ??
    currentBucketDirectory?.status ??
    'not_started';
  await saveBucketDirectory(directoryPath, status, true);
  await connectSourceBucket();
}

async function saveBucketDirectory(directoryPath, status, selected) {
  const payload = await fetchJson('/api/source-bucket/directory-state', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      bucketId: sourceBucketIdInput.value,
      directoryPath,
      status,
      selected,
    }),
  });
  selectedBucketDirectory = payload.selectedDirectory ?? '';
  selectedBucketDirectoryStatus =
    payload.directories?.find((directory) => directory.selected)?.status ?? null;
  renderSelectedBucketDirectory();
  sourceBucketListFilesButton.disabled = !selectedBucketDirectory;
  sourceBucketStatus.textContent = selected
    ? `Selected ${directoryPath} · ${directoryStatusLabel(status)}`
    : `Saved ${directoryPath} · ${directoryStatusLabel(status)}`;
}

function directoryStatusLabel(status) {
  return {
    not_started: 'Not started',
    incomplete: 'Incomplete',
    completed: 'Completed',
  }[status];
}

async function listSelectedBucketDirectoryFiles() {
  if (!selectedBucketDirectory) {
    return;
  }
  sourceBucketListFilesButton.disabled = true;
  sourceBucketSelectAllButton.disabled = true;
  sourceBucketLoadButton.disabled = true;
  sourceBucketFiles.replaceChildren();
  sourceBucketStatus.textContent = `Listing files in ${selectedBucketDirectory}...`;
  try {
    const payload = await fetchJson('/api/source-bucket/files', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...bucketRequest(), prefix: selectedBucketDirectory }),
    });
    renderBucketFiles(payload);
    sourceBucketStatus.textContent = payload.truncated
      ? `${payload.fileCount} file(s) shown · listing limit reached`
      : `${payload.fileCount} file(s) available in the selected directory`;
  } catch (error) {
    sourceBucketStatus.textContent = error.message;
  } finally {
    sourceBucketListFilesButton.disabled = false;
  }
}

function renderBucketFiles(payload) {
  const files = payload.files ?? [];
  sourceBucketSelectionLimit = Number(payload.limits?.selectedFiles) || 200;
  if (files.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'source-bucket-empty';
    empty.textContent = 'The bucket or selected prefix contains no files.';
    sourceBucketFiles.replaceChildren(empty);
    return;
  }

  sourceBucketFiles.replaceChildren(
    ...files.map((file) => {
      const label = document.createElement('label');
      label.className = 'source-bucket-file';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.value = file.path;
      checkbox.disabled = !file.loadable;
      checkbox.addEventListener('change', () => updateBucketSelectionControls(checkbox));
      const path = document.createElement('span');
      path.className = 'source-bucket-path';
      path.textContent = file.path;
      const size = document.createElement('span');
      size.className = 'source-bucket-size';
      size.textContent = file.loadable
        ? formatBytes(file.size)
        : `${formatBytes(file.size)} · too large`;
      label.append(checkbox, path, size);
      return label;
    }),
  );
  sourceBucketSelectAllButton.disabled = false;
  updateBucketSelectionControls();
}

function toggleAllBucketFiles() {
  const checkboxes = bucketFileCheckboxes();
  const selectableCount = Math.min(checkboxes.length, sourceBucketSelectionLimit);
  const shouldSelect = checkboxes.slice(0, selectableCount).some((checkbox) => !checkbox.checked);
  checkboxes.forEach((checkbox, index) => {
    checkbox.checked = shouldSelect && index < selectableCount;
  });
  updateBucketSelectionControls();
}

function updateBucketSelectionControls(changedCheckbox) {
  const checkboxes = bucketFileCheckboxes();
  let selectedCount = checkboxes.filter((checkbox) => checkbox.checked).length;
  if (selectedCount > sourceBucketSelectionLimit && changedCheckbox) {
    changedCheckbox.checked = false;
    selectedCount -= 1;
    sourceBucketStatus.textContent = `Select at most ${sourceBucketSelectionLimit} files per load.`;
  }
  sourceBucketLoadButton.disabled = selectedCount === 0;
  const selectableCount = Math.min(checkboxes.length, sourceBucketSelectionLimit);
  if (selectableCount > 0 && selectedCount === selectableCount) {
    sourceBucketSelectAllButton.textContent = 'Clear selection';
  } else if (checkboxes.length > sourceBucketSelectionLimit) {
    sourceBucketSelectAllButton.textContent = `Select first ${sourceBucketSelectionLimit}`;
  } else {
    sourceBucketSelectAllButton.textContent = 'Select all';
  }
}

async function loadSelectedBucketSource() {
  const paths = bucketFileCheckboxes()
    .filter((checkbox) => checkbox.checked)
    .map((checkbox) => checkbox.value);
  sourceBucketLoadButton.disabled = true;
  sourceBucketStatus.textContent = `Loading ${paths.length} selected file(s)...`;
  try {
    const payload = await fetchJson('/api/source-bucket/source', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...bucketRequest(), paths }),
    });
    sourceInput.value = payload.sourceText ?? '';
    sourceBucketStatus.textContent = [
      `${payload.included?.length ?? 0} file(s) loaded`,
      `${formatBytes(payload.totalBytes ?? 0)}`,
      `${payload.skipped?.length ?? 0} skipped`,
    ].join(' · ');
    await analyze();
  } catch (error) {
    sourceBucketStatus.textContent = error.message;
  } finally {
    updateBucketSelectionControls();
  }
}

function bucketRequest() {
  return {
    bucketId: sourceBucketIdInput.value,
    prefix: sourceBucketPrefixInput.value,
    token: sourceBucketTokenInput.value,
  };
}

function bucketFileCheckboxes() {
  return [...sourceBucketFiles.querySelectorAll('input[type="checkbox"]:not(:disabled)')];
}

function formatBytes(value) {
  const bytes = Number(value) || 0;
  if (bytes < 1_000) {
    return `${bytes} B`;
  }
  if (bytes < 1_000_000) {
    return `${(bytes / 1_000).toFixed(1)} KB`;
  }
  return `${(bytes / 1_000_000).toFixed(1)} MB`;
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

async function restoreRetrievalState(repository, sourcePrefix = '') {
  const requestId = ++restoredRetrievalRequestId;
  restoredRetrievalRepository = repository;
  restoredRetrievalSourcePrefix = sourcePrefix;
  restoredRetrievalNextOffset = 0;
  const loading = document.createElement('article');
  loading.className = 'empty-state';
  loading.textContent = 'Restoring saved chunk search state...';
  summary.replaceChildren();
  debugOutput.replaceChildren(loading);
  try {
    const payload = await fetchRestoredRetrievalPage(repository, sourcePrefix, 0);
    if (requestId !== restoredRetrievalRequestId) {
      return;
    }
    renderRestoredRetrievalPage(payload, false);
  } catch (error) {
    if (requestId === restoredRetrievalRequestId) {
      renderError(error.message);
    }
  }
}

async function loadMoreRestoredRetrievalState() {
  const repository = restoredRetrievalRepository;
  const sourcePrefix = restoredRetrievalSourcePrefix;
  const offset = restoredRetrievalNextOffset;
  if (!repository) {
    return;
  }
  const button = debugOutput.querySelector('.restored-retrieval-more');
  if (button) {
    button.disabled = true;
    button.textContent = 'Loading saved chunks...';
  }
  try {
    const payload = await fetchRestoredRetrievalPage(repository, sourcePrefix, offset);
    if (
      repository === restoredRetrievalRepository &&
      sourcePrefix === restoredRetrievalSourcePrefix
    ) {
      renderRestoredRetrievalPage(payload, true);
    }
  } catch (error) {
    if (button) {
      button.disabled = false;
      button.textContent = error.message;
    }
  }
}

function fetchRestoredRetrievalPage(repository, sourcePrefix, offset) {
  return fetchJson('/api/retrieval-capture/repository', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      repository,
      sourcePrefix,
      offset,
      limit: RESTORED_RETRIEVAL_PAGE_SIZE,
    }),
  });
}

function renderRestoredRetrievalPage(payload, append) {
  const files = restoredRecordsToFiles(payload.records ?? []);
  restoredRetrievalNextOffset = payload.nextOffset;
  if (!append) {
    renderSummary(payload.summary);
    debugOutput.replaceChildren(...files.map(renderFile));
  } else {
    debugOutput.querySelector('.restored-retrieval-more')?.remove();
    debugOutput.append(...files.map(renderFile));
  }
  if (!payload.complete) {
    const loadMore = document.createElement('button');
    loadMore.type = 'button';
    loadMore.className = 'restored-retrieval-more primary-action';
    loadMore.textContent = `Load next saved chunks · ${payload.nextOffset}/${payload.chunkCount}`;
    loadMore.addEventListener('click', loadMoreRestoredRetrievalState);
    debugOutput.append(loadMore);
  }
}

function restoredRecordsToFiles(records) {
  const files = new Map();
  records.forEach((record) => {
    if (!files.has(record.sourceFile)) {
      files.set(record.sourceFile, {
        sourceFile: record.sourceFile,
        sourceKind: 'saved search',
        lineRange: record.lineRange,
        excluded: false,
        chunks: [],
      });
    }
    const file = files.get(record.sourceFile);
    if (file.chunks.length > 0) {
      file.lineRange = `${file.chunks[0].lineRange} to ${record.lineRange}`;
    }
    file.chunks.push({
      chunkId: record.chunkId,
      sourceFile: record.sourceFile,
      lineRange: record.lineRange,
      chunkKind: record.chunkKind,
      chunkSource: record.retrieval ? 'saved' : record.chunkSource || 'not searched',
      text: record.chunkText,
      retrieverInput: record.retrieverInput ?? { chunkText: record.chunkText },
      llmPromptPreview:
        record.llmPromptPreview ?? 'Qwen validation was not run for this saved search state.',
      savedRetrieval: record.retrieval ?? null,
      savedValidation: record.validation ?? null,
    });
  });
  return [...files.values()];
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
      node.querySelector('.metric-value').textContent =
        value === null || value === undefined ? '-' : String(value);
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
    .querySelector('.hybrid-retrieval-button')
    .addEventListener('click', () => runHybridRetrievalForChunk(chunk, node));
  const validateButton = node.querySelector('.validate-button');
  validateButton.disabled = true;
  validateButton.addEventListener('click', () => validateRetrievedJsonl(chunk, node));
  if (chunk.savedRetrieval) {
    node.retrievalPayload = chunk.savedRetrieval;
    node.retrievedJsonl = chunk.savedRetrieval.retrievalJsonl ?? '';
    node.querySelector('.hybrid-retrieval-output').textContent = formatHybridRetrievalLog(
      chunk.savedRetrieval,
    );
    node.querySelector('.retrieval-output').textContent =
      chunk.savedRetrieval.retrievalJsonl || '(검색된 JSONL 없음)';
    node.querySelector('.validation-output').textContent = chunk.savedValidation
      ? formatQwenValidation(chunk.savedValidation)
      : 'Qwen validation was not run.';
    validateButton.disabled = !node.retrievedJsonl;
  }
  return node;
}

async function runHybridRetrievalForChunk(chunk, node) {
  const output = node.querySelector('.hybrid-retrieval-output');
  const retrievalOutput = node.querySelector('.retrieval-output');
  const validationOutput = node.querySelector('.validation-output');
  output.textContent = 'Running BM25 → embedding → union → reranker...';
  retrievalOutput.textContent = '';
  validationOutput.textContent = '';

  try {
    const payload = await fetchJson('/api/retrieve-hybrid', {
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
        hybridRetrieval: {
          apiKey: hybridRetrievalApiKeyInput.value,
          embeddingEndpoint: embeddingEndpointInput.value,
          embeddingModel: embeddingModelInput.value,
          rerankEndpoint: rerankEndpointInput.value,
          rerankModel: rerankModelInput.value,
        },
      }),
    });
    node.retrievalPayload = payload;
    node.retrievedJsonl = payload.retrievalJsonl;
    output.textContent = formatHybridRetrievalLog(payload);
    retrievalOutput.textContent = payload.retrievalJsonl || '(검색된 JSONL 없음)';
    validationOutput.textContent = 'Qwen validation was not run.';
    node.querySelector('.validate-button').disabled = !node.retrievedJsonl;
    await persistChunkState(chunk, node);
  } catch (error) {
    if (!node.retrievedJsonl) {
      node.retrievedJsonl = '';
      output.textContent = error.message;
    } else {
      validationOutput.textContent = `검색 결과 로컬 저장 실패: ${error.message}`;
    }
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
  latestRetrievalAudit = null;
  retrievalAuditDownloadButton.disabled = true;
  judgmentPoolDownloadButton.disabled = true;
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
        hybridRetrieval: {
          apiKey: hybridRetrievalApiKeyInput.value,
          embeddingEndpoint: embeddingEndpointInput.value,
          embeddingModel: embeddingModelInput.value,
          rerankEndpoint: rerankEndpointInput.value,
          rerankModel: rerankModelInput.value,
        },
        qrels: loadedQrels,
      }),
      signal: controller.signal,
    });
    latestRetrievalAudit = payload;
    retrievalAuditDownloadButton.disabled = false;
    judgmentPoolDownloadButton.disabled = !payload.judgmentPool;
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
  const evaluation = payload.evaluation ?? {};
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
    `evaluation=${evaluation.status ?? 'not_run'} evaluated_queries=${
      evaluation.evaluatedQueries ?? 0
    }`,
  ].join('\n');
  retrievalAuditOutput.append(summary);

  if (evaluation.status === 'completed') {
    const evaluationSummary = document.createElement('pre');
    evaluationSummary.textContent = formatRetrievalEvaluation(evaluation);
    retrievalAuditOutput.append(evaluationSummary);
  }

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

async function loadQrelsFile(event) {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }
  try {
    const parsed = JSON.parse(await file.text());
    if (Number(parsed.schemaVersion) !== 1 || !Array.isArray(parsed.queries)) {
      throw new Error('Expected schemaVersion 1 with a queries array.');
    }
    loadedQrels = parsed;
    const completeCount = parsed.queries.filter(
      (query) => query.judgmentStatus === 'complete',
    ).length;
    qrelsStatus.textContent = `${file.name} · ${parsed.queries.length} query(s) · ${completeCount} complete`;
  } catch (error) {
    loadedQrels = null;
    qrelsStatus.textContent = `Qrels rejected: ${error.message}`;
  }
}

function downloadRetrievalAudit() {
  if (latestRetrievalAudit) {
    downloadJson('source-flow-retrieval-audit.json', latestRetrievalAudit);
  }
}

function downloadJudgmentPool() {
  if (latestRetrievalAudit?.judgmentPool) {
    downloadJson('source-flow-retrieval-qrels.json', latestRetrievalAudit.judgmentPool);
  }
}

function downloadJson(filename, value) {
  const blob = new Blob([`${JSON.stringify(value, null, 2)}\n`], {
    type: 'application/json',
  });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 0);
}

function formatRetrievalEvaluation(evaluation) {
  const lines = [
    `qrels_complete=${evaluation.completeQueries} partial_excluded=${evaluation.partialQueriesExcluded}`,
    `qrels_unmatched=${evaluation.unmatchedQrelChunkIds?.length ?? 0} run_unjudged=${
      evaluation.unjudgedRunChunkIds?.length ?? 0
    }`,
  ];
  for (const [stageName, stage] of Object.entries(evaluation.stages ?? {})) {
    const at5 = stage.metrics?.[5] ?? {};
    const at10 = stage.metrics?.[10] ?? {};
    const at80 = stage.metrics?.[80] ?? {};
    lines.push(
      [
        stageName,
        `recall@5=${formatMetric(at5.recall)}`,
        `precision@5=${formatMetric(at5.precision)}`,
        `mrr@10=${formatMetric(at10.mrr)}`,
        `ndcg@10=${formatMetric(at10.ndcg)}`,
        `recall@80=${formatMetric(at80.recall)}`,
        `no_evidence_fpr=${formatMetric(stage.noEvidenceFalsePositiveRate)}`,
        `fully_judged=${stage.fullyJudgedQueries}/${stage.evaluatedQueries}`,
        `unjudged_returned=${stage.unjudgedCandidateOccurrences}`,
      ].join(' '),
    );
  }
  return lines.join('\n');
}

function formatMetric(value) {
  return Number.isFinite(value) ? value.toFixed(4) : 'n/a';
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
        hybridRetrieval: {
          apiKey: hybridRetrievalApiKeyInput.value,
          embeddingEndpoint: embeddingEndpointInput.value,
          embeddingModel: embeddingModelInput.value,
          rerankEndpoint: rerankEndpointInput.value,
          rerankModel: rerankModelInput.value,
        },
      }),
    });
    questionSearchStatus.textContent = payload.complete
      ? `${payload.resultCount} verified document(s)`
      : `Hybrid retrieval incomplete · ${describeIncompleteStages(payload.stages)}`;
    questionStageOutput.textContent = formatHybridRetrievalLog(payload);
    questionSearchResults.replaceChildren(...payload.results.map(renderQuestionResult));
    if (payload.results.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'question-empty';
      empty.textContent = payload.complete
        ? 'No verified related documents.'
        : 'No result is exposed until every hybrid retrieval stage completes.';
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
        hybridRetrieval: {
          apiKey: hybridRetrievalApiKeyInput.value,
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
        hybridRetrieval: {
          apiKey: hybridRetrievalApiKeyInput.value,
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
    node.retrievalPayload = {
      strategy: 'bm25',
      complete: true,
      retrievalComplete: true,
      retrievalStage: 'bm25',
      retrievalResultCount: payload.resultCount,
      retrievalJsonl: payload.jsonl,
      tables: [table],
      stages: {
        bm25: {
          status: 'completed',
          count: payload.resultCount,
        },
      },
    };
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
    node.querySelector('.validate-button').disabled = !node.retrievedJsonl;
    if (node.retrievedJsonl) {
      await persistChunkState(chunk, node);
    }
    return payload;
  } catch (error) {
    if (!node.retrievedJsonl) {
      node.retrievedJsonl = '';
      output.textContent = error.message;
      throw error;
    }
    validationOutput.textContent = `검색 결과 로컬 저장 실패: ${error.message}`;
    return null;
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

    output.textContent = formatQwenValidation(payload);
    await persistChunkState(chunk, node, payload);
  } catch (error) {
    output.textContent = error.message;
  }
}

function formatQwenValidation(payload) {
  return [
    'Qwen content:',
    payload.content,
    '',
    'Qwen request preview:',
    JSON.stringify(payload.requestPreview, null, 2),
  ].join('\n');
}

async function persistChunkState(chunk, node, validation = null) {
  if (!restoredRetrievalRepository || !chunk.chunkId || !node.retrievalPayload) {
    return;
  }
  await fetchJson('/api/retrieval-capture/record', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      repository: restoredRetrievalRepository,
      record: {
        chunkId: chunk.chunkId,
        sourceFile: chunk.sourceFile,
        lineRange: chunk.lineRange,
        chunkKind: chunk.chunkKind,
        chunkSource: chunk.chunkSource,
        chunkText: chunk.retrieverInput.chunkText,
        retrieval: node.retrievalPayload,
        ...(validation ? { validation } : {}),
      },
    }),
  });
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
    const strategy = config.hybridRetrieval ?? {};
    const dataset = config.dataset ?? {};
    const bucket = config.sourceBucket ?? {};
    embeddingEndpointInput.value = strategy.embeddingEndpoint ?? '';
    embeddingModelInput.value = strategy.embeddingModel ?? '';
    rerankEndpointInput.value = strategy.rerankEndpoint ?? '';
    rerankModelInput.value = strategy.rerankModel ?? '';
    qwenEndpointInput.value ||= strategy.validatorEndpoint ?? '';
    qwenModelInput.value ||= strategy.validatorModel ?? '';
    sourceBucketIdInput.value = bucket.bucketId ?? '';
    selectedBucketDirectory = bucket.selectedDirectory ?? '';
    selectedBucketDirectoryStatus = bucket.selectedDirectoryStatus ?? null;
    const initialBucketPrefix = bucket.lastPrefix || selectedBucketDirectory || '';
    sourceBucketPrefixInput.value = initialBucketPrefix;
    renderSelectedBucketDirectory();
    sourceBucketListFilesButton.disabled = !selectedBucketDirectory;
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
    sourceBucketStatus.textContent = bucket.tokenConfigured
      ? 'Server token configured · browse the bucket'
      : 'Enter a public bucket ID or provide a token for a private bucket';
    const indexStatus = await fetchJson('/api/embedding-index');
    if (indexStatus.status === 'running') {
      embeddingIndexButton.disabled = true;
      pollEmbeddingIndex();
    }
    if (sourceBucketIdInput.value) {
      await connectSourceBucket(initialBucketPrefix);
    }
  } catch (error) {
    datasetStatus.textContent = `SQLite snapshot unavailable: ${error.message}`;
    providerStatus.textContent = `Provider defaults unavailable: ${error.message}`;
  }
}

function formatHybridRetrievalLog(payload) {
  const stageOrder = ['bm25', 'embedding', 'union', 'reranker', 'validator'];
  const validationSkipped =
    payload.validationSkipped === true || payload.stages?.validator?.status === 'skipped';
  const summaryLines = [
    `strategy=${payload.strategy} complete=${payload.complete}`,
    `retrieval_complete=${payload.retrievalComplete}`,
    `retrieval_stage=${payload.retrievalStage}`,
    `retrieval_degraded=${payload.degraded ?? false}`,
    `retrieval_results=${payload.retrievalResultCount}`,
  ];
  if (validationSkipped) {
    summaryLines.push(
      `validation=skipped reason=${payload.stages?.validator?.reason ?? 'retrieval-only request'}`,
    );
  } else {
    summaryLines.push(
      `validation_complete=${payload.validationComplete}`,
      `validated_results=${payload.resultCount}`,
      `version_classification=${payload.versionEvidence?.classification ?? '근거 부족'}`,
    );
  }
  for (const stageName of stageOrder) {
    const stage = payload.stages?.[stageName];
    if (!stage) {
      continue;
    }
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
