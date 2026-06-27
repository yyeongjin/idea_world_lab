const HEADER_RE = /^#\s+(.+?)\s*$/;
const PATHISH_RE = /(^|\/)[^/\s]+\.[A-Za-z0-9_+-]+$/;
const GD_DECLARATION_RE =
  /^(?:@[\w.]+(?:\(.*\))?\s*)?(?:func|static\s+func|var|const|signal|enum|class_name|extends)\b/;
const GD_FUNCTION_RE =
  /^(?:@[\w.]+(?:\(.*\))?\s*)?(?:static\s+func|func)\s+([A-Za-z_][A-Za-z0-9_]*)/;
const IDENTIFIER_RE = /[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)?/g;
const CALL_RE = /([A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)?)\s*\(/g;
const NODE_PATH_RE = /\$([A-Za-z_][A-Za-z0-9_./]*)/g;
const RES_PATH_RE = /res:\/\/[A-Za-z0-9_./-]+/g;

const TEXT_EXTENSIONS = new Set([
  '.gd',
  '.cs',
  '.tscn',
  '.tres',
  '.godot',
  '.cfg',
  '.import',
  '.uid',
  '.json',
  '.md',
  '.txt',
]);

const BINARY_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.ogg',
  '.wav',
  '.mp3',
  '.ttf',
  '.otf',
  '.zip',
  '.bin',
]);

const STOP_TERMS = new Set([
  'and',
  'as',
  'class',
  'class_name',
  'const',
  'delta',
  'else',
  'extends',
  'false',
  'for',
  'func',
  'if',
  'in',
  'null',
  'pass',
  'return',
  'self',
  'signal',
  'static',
  'true',
  'var',
  'void',
  'while',
]);

const MIGRATION_HINTS = new Map([
  ['KinematicBody', 'api_mapping'],
  ['KinematicBody2D', 'api_mapping'],
  ['KinematicBody3D', 'api_mapping'],
  ['CharacterBody2D', 'docs_chunks'],
  ['CharacterBody3D', 'docs_chunks'],
  ['move_and_slide', 'label_prototypes'],
  ['yield', 'label_prototypes'],
  ['Color8', 'label_prototypes'],
  ['Camera', 'api_mapping'],
  ['Camera3D', 'docs_chunks'],
  ['WorldEnvironment', 'api_mapping'],
  ['CameraAttributes', 'api_mapping'],
  ['AnimationPlayer', 'api_mapping'],
  ['AnimationMixer', 'api_mapping'],
  ['AnimationTree', 'api_mapping'],
  ['AnimationNode', 'api_mapping'],
  ['AudioEffect', 'api_mapping'],
  ['AudioStream', 'docs_chunks'],
  ['CanvasItem', 'api_mapping'],
  ['draw_string', 'api_mapping'],
  ['draw_rect', 'api_mapping'],
  ['modulate', 'api_mapping'],
  ['Array.sort', 'api_mapping'],
  ['Array.has', 'api_mapping'],
  ['AStarGrid2D', 'api_mapping'],
]);

export const SAMPLE_INPUT = `# project.godot
config_version=5

[application]
config/name="Mini Dodge"
run/main_scene="res://player.tscn"

# player.gd
extends Area2D

signal hit

@export var speed = 400
var screen_size

func _ready():
\tscreen_size = get_viewport_rect().size
\thide()

func _process(delta):
\tvar velocity = Vector2.ZERO
\tif Input.is_action_pressed(&"move_right"):
\t\tvelocity.x += 1
\tif Input.is_action_pressed(&"move_left"):
\t\tvelocity.x -= 1

\tif velocity.length() > 0:
\t\tvelocity = velocity.normalized() * speed
\t\t$AnimatedSprite2D.play()
\telse:
\t\t$AnimatedSprite2D.stop()

\tposition += velocity * delta
\tposition = position.clamp(Vector2.ZERO, screen_size)

func start(pos):
\tposition = pos
\tshow()
\t$CollisionShape2D.disabled = false

# enemy.gd
extends KinematicBody2D

var velocity = Vector2.ZERO

func _physics_process(delta):
\tvelocity = move_and_slide(velocity)

# player.tscn
[gd_scene load_steps=3 format=3 uid="uid://mini"]

[ext_resource type="Script" path="res://player.gd" id="1"]

[node name="Player" type="Area2D"]
script = ExtResource("1")
`;

/**
 * Runs the full source-to-retriever preview flow for expanded repository text.
 *
 * @param {{ sourceText: string, userPrompt?: string }} input
 * @returns {{ summary: object, files: object[], chunks: object[], excludedFiles: object[] }}
 */
export function analyzeSourceFlow({ sourceText, userPrompt = '' }) {
  const files = parseExpandedSource(sourceText);
  const fileResults = files.map((file) => analyzeFile(file, userPrompt));
  const chunks = fileResults.flatMap((file) => file.chunks);
  const excludedFiles = fileResults
    .filter((file) => file.excluded)
    .map(({ chunks: _chunks, ...file }) => file);

  return {
    summary: {
      fileCount: fileResults.length,
      includedFileCount: fileResults.filter((file) => !file.excluded).length,
      excludedFileCount: excludedFiles.length,
      chunkCount: chunks.length,
      astChunkCount: chunks.filter((chunk) => chunk.chunkSource === 'ast').length,
      directChunkCount: chunks.filter((chunk) => chunk.chunkSource === 'direct').length,
      retrieverInputCount: chunks.length,
    },
    files: fileResults,
    chunks,
    excludedFiles,
  };
}

/**
 * Splits a `# relative/path` expanded source document back into file records.
 *
 * @param {string} sourceText
 * @returns {object[]}
 */
export function parseExpandedSource(sourceText) {
  const sourceLines = normalizeLineEndings(sourceText).split('\n');
  const files = [];
  let currentFile = null;

  sourceLines.forEach((lineText, index) => {
    const lineNumber = index + 1;
    const headerPath = readHeaderPath(lineText);
    if (headerPath) {
      currentFile = {
        sourceFile: headerPath,
        headerLine: lineNumber,
        bodyStartLine: lineNumber + 1,
        bodyEndLine: lineNumber,
        lines: [],
      };
      files.push(currentFile);
      return;
    }

    if (!currentFile) {
      currentFile = {
        sourceFile: 'pasted://input.txt',
        headerLine: null,
        bodyStartLine: lineNumber,
        bodyEndLine: lineNumber,
        lines: [],
      };
      files.push(currentFile);
    }

    currentFile.lines.push({ lineNumber, text: lineText });
    currentFile.bodyEndLine = lineNumber;
  });

  return files.map((file) => ({
    ...file,
    lineRange:
      file.lines.length > 0
        ? formatLineRange(file.lines[0].lineNumber, file.lines.at(-1).lineNumber)
        : null,
    sourceKind: classifySourceKind(file.sourceFile),
    sourceText: file.lines.map((line) => line.text).join('\n'),
  }));
}

/**
 * Decides whether a file should be analyzed and attaches retriever previews to each chunk.
 *
 * @param {object} file
 * @param {string} userPrompt
 * @returns {object}
 */
export function analyzeFile(file, userPrompt) {
  const decision = decideInclusion(file);
  if (!decision.include) {
    return {
      ...file,
      excluded: true,
      excludeReason: decision.reason,
      chunks: [],
    };
  }

  const chunks =
    file.sourceKind === 'gdscript' ? chunkGdscriptFile(file) : chunkDirectTextFile(file);

  return {
    ...file,
    excluded: false,
    includeReason: decision.reason,
    chunks: chunks.map((chunk, index) => {
      const retrieverInput = buildRetrieverInput(chunk, userPrompt);
      return {
        ...chunk,
        chunkOrder: index + 1,
        retrieverInput,
        llmPromptPreview: buildLlmPromptPreview(chunk, retrieverInput, userPrompt),
      };
    }),
  };
}

/**
 * Chunks a GDScript file by top-level declarations and loose top-level statements.
 *
 * @param {object} file
 * @returns {object[]}
 */
export function chunkGdscriptFile(file) {
  const lines = file.lines;
  const chunks = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.text.trim();

    if (!trimmed || trimmed.startsWith('#')) {
      index += 1;
      continue;
    }

    if (isTopLevelAnnotation(lines, index)) {
      const declarationIndex = findNextNonBlankLine(lines, index + 1);
      if (declarationIndex !== -1 && isGdDeclaration(lines[declarationIndex].text)) {
        chunks.push(buildGdChunk(file, lines, index, findDeclarationEnd(lines, declarationIndex)));
        index = chunks.at(-1).endIndex + 1;
        continue;
      }
    }

    if (isGdDeclaration(line.text)) {
      const endIndex = findDeclarationEnd(lines, index);
      chunks.push(buildGdChunk(file, lines, index, endIndex));
      index = endIndex + 1;
      continue;
    }

    const endIndex = findLooseTopLevelBlockEnd(lines, index);
    chunks.push(buildChunk(file, lines, index, endIndex, 'ast', 'top_level_statement'));
    index = endIndex + 1;
  }

  return chunks.map(({ endIndex: _endIndex, ...chunk }) => chunk);
}

/**
 * Chunks non-GDScript text files without AST parsing.
 *
 * @param {object} file
 * @returns {object[]}
 */
export function chunkDirectTextFile(file) {
  if (file.sourceKind === 'project_config') {
    return chunkBracketBlocks(file, 'project_section');
  }
  if (['scene', 'resource', 'import_metadata', 'uid'].includes(file.sourceKind)) {
    return chunkBracketBlocks(file, 'resource_block');
  }
  return chunkLineWindows(file, 40);
}

/**
 * Builds the exact payload preview that would be used to search the RAG tables.
 *
 * @param {object} chunk
 * @param {string} userPrompt
 * @returns {object}
 */
export function buildRetrieverInput(chunk, userPrompt) {
  const apiCallCandidates = extractCallCandidates(chunk.text);
  const symbolCandidates = extractSymbolCandidates(chunk.text);
  const referenceCandidates = extractReferenceCandidates(chunk.text);
  const promptTerms = extractPromptTerms(userPrompt);
  const queryTerms = uniqueKeepOrder([
    ...apiCallCandidates,
    ...symbolCandidates,
    ...referenceCandidates,
    ...promptTerms,
  ]).filter((term) => !STOP_TERMS.has(term));

  return {
    fromFile: chunk.sourceFile,
    fromLines: chunk.lineRange,
    chunkText: chunk.text,
    apiCallCandidates,
    symbolCandidates,
    referenceCandidates,
    promptTerms,
    queryTerms,
    queryText: queryTerms.join(' '),
    embeddingText: [chunk.text, queryTerms.join(' ')].filter(Boolean).join('\n\n'),
    expectedTables: inferExpectedTables(queryTerms, userPrompt),
  };
}

/**
 * Builds a human-readable preview of the later LLM prompt for the selected chunk.
 *
 * @param {object} chunk
 * @param {object} retrieverInput
 * @param {string} userPrompt
 * @returns {string}
 */
export function buildLlmPromptPreview(chunk, retrieverInput, userPrompt) {
  return [
    '사용자 요청:',
    userPrompt || '(비어 있음)',
    '',
    `현재 코드 조각: ${chunk.sourceFile} ${chunk.lineRange}`,
    '',
    chunk.text,
    '',
    'Retriever 검색 단서:',
    retrieverInput.queryTerms.length ? retrieverInput.queryTerms.join('\n') : '(검색 단서 없음)',
    '',
    'Retriever 후보가 들어갈 위치:',
    retrieverInput.expectedTables.map((table) => `- ${table}: 검색 결과 후보`).join('\n') ||
      '- 후보 없음',
  ].join('\n');
}

function readHeaderPath(lineText) {
  const match = lineText.match(HEADER_RE);
  if (!match) {
    return null;
  }
  const value = match[1].trim();
  if (value.startsWith('Source:')) {
    return null;
  }
  if (!PATHISH_RE.test(value)) {
    return null;
  }
  return value;
}

function decideInclusion(file) {
  if (file.sourceKind === 'binary') {
    return { include: false, reason: 'binary file is not sent to AST, Retriever, or LLM' };
  }
  if (file.sourceKind === 'markdown') {
    return { include: false, reason: 'source-analysis mode excludes prose documents by default' };
  }
  if (!file.sourceText.trim()) {
    return { include: false, reason: 'empty file body' };
  }
  return { include: true, reason: `${file.sourceKind} file can be chunked` };
}

function classifySourceKind(sourceFile) {
  const extension = getExtension(sourceFile);
  if (BINARY_EXTENSIONS.has(extension)) {
    return 'binary';
  }
  if (!TEXT_EXTENSIONS.has(extension) && extension) {
    return 'unknown_text';
  }
  if (extension === '.gd') {
    return 'gdscript';
  }
  if (extension === '.tscn') {
    return 'scene';
  }
  if (extension === '.tres') {
    return 'resource';
  }
  if (extension === '.godot' || sourceFile.endsWith('project.godot')) {
    return 'project_config';
  }
  if (extension === '.import') {
    return 'import_metadata';
  }
  if (extension === '.uid') {
    return 'uid';
  }
  if (extension === '.md') {
    return 'markdown';
  }
  return 'plain_text';
}

function getExtension(sourceFile) {
  const name = sourceFile.toLowerCase();
  const dotIndex = name.lastIndexOf('.');
  if (dotIndex === -1) {
    return '';
  }
  return name.slice(dotIndex);
}

function isGdDeclaration(text) {
  return countIndent(text) === 0 && GD_DECLARATION_RE.test(text.trim());
}

function isTopLevelAnnotation(lines, index) {
  return countIndent(lines[index].text) === 0 && lines[index].text.trim().startsWith('@');
}

function findNextNonBlankLine(lines, startIndex) {
  for (let index = startIndex; index < lines.length; index += 1) {
    if (lines[index].text.trim()) {
      return index;
    }
  }
  return -1;
}

function findDeclarationEnd(lines, startIndex) {
  const startText = lines[startIndex].text.trim();
  if (GD_FUNCTION_RE.test(startText)) {
    return findIndentedBlockEnd(lines, startIndex);
  }
  if (startText.startsWith('enum')) {
    return findIndentedBlockEnd(lines, startIndex);
  }
  return findTopLevelDeclarationGroupEnd(lines, startIndex);
}

function findIndentedBlockEnd(lines, startIndex) {
  let endIndex = startIndex;
  for (let index = startIndex + 1; index < lines.length; index += 1) {
    const text = lines[index].text;
    const trimmed = text.trim();
    if (trimmed && countIndent(text) === 0 && isBoundaryAfterBlock(text)) {
      break;
    }
    endIndex = index;
  }
  return trimTrailingBlankLines(lines, startIndex, endIndex);
}

function findTopLevelDeclarationGroupEnd(lines, startIndex) {
  let endIndex = startIndex;
  for (let index = startIndex + 1; index < lines.length; index += 1) {
    const text = lines[index].text;
    const trimmed = text.trim();
    if (!trimmed) {
      break;
    }
    if (countIndent(text) === 0 && !isVariableLikeDeclaration(text)) {
      break;
    }
    endIndex = index;
  }
  return trimTrailingBlankLines(lines, startIndex, endIndex);
}

function findLooseTopLevelBlockEnd(lines, startIndex) {
  let endIndex = startIndex;
  for (let index = startIndex + 1; index < lines.length; index += 1) {
    const text = lines[index].text;
    if (text.trim() && countIndent(text) === 0 && isGdDeclaration(text)) {
      break;
    }
    endIndex = index;
  }
  return trimTrailingBlankLines(lines, startIndex, endIndex);
}

function isBoundaryAfterBlock(text) {
  const trimmed = text.trim();
  return GD_DECLARATION_RE.test(trimmed) || trimmed.startsWith('@') || trimmed.startsWith('#');
}

function isVariableLikeDeclaration(text) {
  const trimmed = text.trim();
  return /^(?:@[\w.]+(?:\(.*\))?\s*)?(?:var|const)\b/.test(trimmed);
}

function buildGdChunk(file, lines, startIndex, endIndex) {
  const firstText = lines[startIndex].text.trim();
  let kind = 'gdscript_statement';
  if (firstText.startsWith('extends')) {
    kind = 'class_extends';
  } else if (firstText.startsWith('class_name')) {
    kind = 'class_name';
  } else if (firstText.startsWith('signal')) {
    kind = 'signal';
  } else if (firstText.startsWith('enum')) {
    kind = 'enum';
  } else if (GD_FUNCTION_RE.test(firstText)) {
    kind = 'function';
  } else if (isVariableLikeDeclaration(firstText) || firstText.startsWith('@')) {
    kind = 'declaration';
  }
  return buildChunk(file, lines, startIndex, endIndex, 'ast', kind);
}

function chunkBracketBlocks(file, fallbackKind) {
  const lines = file.lines;
  const chunks = [];
  let index = 0;

  while (index < lines.length) {
    while (index < lines.length && !lines[index].text.trim()) {
      index += 1;
    }
    if (index >= lines.length) {
      break;
    }

    const startIndex = index;
    let endIndex = index;
    if (lines[index].text.trim().startsWith('[')) {
      for (index += 1; index < lines.length; index += 1) {
        const trimmed = lines[index].text.trim();
        if (trimmed.startsWith('[')) {
          break;
        }
        endIndex = index;
      }
    } else {
      for (index += 1; index < lines.length; index += 1) {
        const trimmed = lines[index].text.trim();
        if (!trimmed || trimmed.startsWith('[')) {
          break;
        }
        endIndex = index;
      }
    }
    chunks.push(
      buildChunk(
        file,
        lines,
        startIndex,
        trimTrailingBlankLines(lines, startIndex, endIndex),
        'direct',
        fallbackKind,
      ),
    );
  }

  return chunks.map(({ endIndex: _endIndex, ...chunk }) => chunk);
}

function chunkLineWindows(file, windowSize) {
  const chunks = [];
  for (let startIndex = 0; startIndex < file.lines.length; startIndex += windowSize) {
    const endIndex = Math.min(startIndex + windowSize - 1, file.lines.length - 1);
    chunks.push(buildChunk(file, file.lines, startIndex, endIndex, 'direct', 'line_window'));
  }
  return chunks.map(({ endIndex: _endIndex, ...chunk }) => chunk);
}

function buildChunk(file, lines, startIndex, endIndex, chunkSource, chunkKind) {
  const chunkLines = lines.slice(startIndex, endIndex + 1);
  const startLine = chunkLines[0]?.lineNumber ?? file.bodyStartLine;
  const endLine = chunkLines.at(-1)?.lineNumber ?? startLine;
  return {
    id: `${file.sourceFile}:${chunkKind}:${startLine}-${endLine}`,
    sourceFile: file.sourceFile,
    sourceKind: file.sourceKind,
    chunkSource,
    chunkKind,
    startLine,
    endLine,
    lineRange: formatLineRange(startLine, endLine),
    text: chunkLines.map((line) => line.text).join('\n'),
    endIndex,
  };
}

function trimTrailingBlankLines(lines, startIndex, endIndex) {
  let current = endIndex;
  while (current > startIndex && !lines[current].text.trim()) {
    current -= 1;
  }
  return current;
}

function extractCallCandidates(text) {
  const calls = [];
  for (const match of text.matchAll(CALL_RE)) {
    const value = match[1];
    if (!STOP_TERMS.has(value)) {
      calls.push(value);
    }
  }
  return uniqueKeepOrder(calls);
}

function extractSymbolCandidates(text) {
  const symbols = [];
  for (const match of text.matchAll(IDENTIFIER_RE)) {
    const value = match[0];
    if (STOP_TERMS.has(value) || value.length < 2) {
      continue;
    }
    if (value.includes('.') || /^[A-Z]/.test(value) || value.startsWith('_')) {
      symbols.push(value);
    }
  }
  for (const match of text.matchAll(NODE_PATH_RE)) {
    const nodeName = match[1].split('/').at(-1);
    if (nodeName) {
      symbols.push(nodeName);
    }
  }
  return uniqueKeepOrder(symbols);
}

function extractReferenceCandidates(text) {
  return uniqueKeepOrder([...text.matchAll(RES_PATH_RE)].map((match) => match[0]));
}

function extractPromptTerms(userPrompt) {
  const prompt = userPrompt.toLowerCase();
  const terms = [];
  if (prompt.includes('godot 3') || prompt.includes('godot3')) {
    terms.push('Godot 3');
  }
  if (prompt.includes('godot 4') || prompt.includes('godot4')) {
    terms.push('Godot 4');
  }
  if (isMigrationPrompt(userPrompt)) {
    terms.push('migration', 'deprecated', 'renamed');
  }
  if (prompt.includes('explain') || userPrompt.includes('설명') || userPrompt.includes('무엇')) {
    terms.push('description', 'usage');
  }
  return uniqueKeepOrder(terms);
}

function inferExpectedTables(queryTerms, userPrompt) {
  const tables = ['docs_chunks'];
  if (isMigrationPrompt(userPrompt)) {
    tables.push('api_mapping');
  }
  for (const term of queryTerms) {
    const table = MIGRATION_HINTS.get(term);
    if (table) {
      tables.push(table);
    }
  }
  return uniqueKeepOrder(tables);
}

function isMigrationPrompt(userPrompt) {
  const prompt = userPrompt.toLowerCase();
  return (
    prompt.includes('migration') ||
    userPrompt.includes('마이그레이션') ||
    userPrompt.includes('변환')
  );
}

function uniqueKeepOrder(values) {
  const seen = new Set();
  const result = [];
  for (const value of values) {
    const normalized = String(value).trim();
    if (!normalized || seen.has(normalized)) {
      continue;
    }
    seen.add(normalized);
    result.push(normalized);
  }
  return result;
}

function countIndent(text) {
  const match = text.match(/^[\t ]*/);
  return match ? match[0].length : 0;
}

function formatLineRange(startLine, endLine) {
  if (startLine === endLine) {
    return `L${String(startLine).padStart(3, '0')}`;
  }
  return `L${String(startLine).padStart(3, '0')}-L${String(endLine).padStart(3, '0')}`;
}

function normalizeLineEndings(text) {
  return String(text ?? '').replace(/\r\n?/g, '\n');
}
