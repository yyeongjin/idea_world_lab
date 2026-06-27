const promptInput = document.querySelector('#promptInput');
const sourceInput = document.querySelector('#sourceInput');
const fileInput = document.querySelector('#fileInput');
const sampleButton = document.querySelector('#sampleButton');
const analyzeButton = document.querySelector('#analyzeButton');
const summary = document.querySelector('#summary');
const debugOutput = document.querySelector('#debugOutput');
const uploadFeedback = document.querySelector('#uploadFeedback');
const metricTemplate = document.querySelector('#metricTemplate');
const fileTemplate = document.querySelector('#fileTemplate');
const chunkTemplate = document.querySelector('#chunkTemplate');
const MAX_UPLOAD_FILE_SIZE = 2_000_000;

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
  node.querySelector('.llm-preview').textContent = chunk.llmPromptPreview;

  const termList = node.querySelector('.term-list');
  termList.replaceChildren(...chunk.retrieverInput.queryTerms.map((term) => pill(term, 'term')));

  const tableList = node.querySelector('.table-list');
  tableList.replaceChildren(
    ...chunk.retrieverInput.expectedTables.map((table) => pill(table, 'table')),
  );
  return node;
}

function pill(text, className) {
  const span = document.createElement('span');
  span.className = className;
  span.textContent = text;
  return span;
}

function shouldSkipUpload(path) {
  return (
    path.includes('/.git/') ||
    path.includes('/.godot/') ||
    path.includes('/node_modules/') ||
    /\.(png|jpe?g|webp|gif|ogg|wav|mp3|ttf|otf|zip)$/i.test(path)
  );
}

sampleButton.click();
