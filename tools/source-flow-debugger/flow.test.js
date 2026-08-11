import assert from 'node:assert/strict';
import test from 'node:test';
import { analyzeSourceFlow, parseExpandedSource, SAMPLE_INPUT } from './flow.js';

test('parses expanded source headers without sending headers to file body', () => {
  const files = parseExpandedSource(SAMPLE_INPUT);
  const player = files.find((file) => file.sourceFile === 'player.gd');

  assert.equal(player.sourceKind, 'gdscript');
  assert.equal(player.lines[0].text, 'extends Area2D');
  assert.equal(player.sourceText.includes('# player.gd'), false);
});

test('preserves explicit bucket file boundaries for extensionless files', () => {
  const files = parseExpandedSource(`# source-flow-file: repositories/example/LICENSE
MIT License

# source-flow-file: repositories/example/player.gd
extends Node
`);

  assert.deepEqual(
    files.map((file) => file.sourceFile),
    ['repositories/example/LICENSE', 'repositories/example/player.gd'],
  );
  assert.equal(files[0].sourceText, 'MIT License\n');
  assert.equal(files[1].sourceText, 'extends Node\n');
});

test('creates line-tracked GDScript chunks and raw retriever input', () => {
  const result = analyzeSourceFlow({
    sourceText: SAMPLE_INPUT,
    userPrompt: 'Godot 3에서 Godot 4로 변환해야 하는지 확인해줘',
  });
  const processChunk = result.chunks.find((chunk) => chunk.text.includes('func _process(delta):'));

  assert.ok(processChunk);
  assert.equal(processChunk.lineRange, 'L020-L034');
  assert.deepEqual(Object.keys(processChunk.retrieverInput), ['chunkText']);
  assert.equal(processChunk.retrieverInput.chunkText, processChunk.text);
  assert.equal('expectedTables' in processChunk.retrieverInput, false);
  assert.equal('userPrompt' in processChunk.retrieverInput, false);
  assert.equal('fromFile' in processChunk.retrieverInput, false);
  assert.equal('fromLines' in processChunk.retrieverInput, false);
});

test('excludes markdown by default and direct-chunks scene files', () => {
  const result = analyzeSourceFlow({
    sourceText: `# README.md\n# Title\n\nbody\n\n# scene.tscn\n[node name="Player" type="Area2D"]\nscript = ExtResource("1")\n`,
    userPrompt: '설명해줘',
  });

  assert.equal(result.excludedFiles.length, 1);
  assert.equal(result.excludedFiles[0].sourceFile, 'README.md');
  assert.equal(result.chunks.length, 1);
  assert.equal(result.chunks[0].chunkSource, 'direct');
});

test('splits project settings into raw entry-level chunks', () => {
  const result = analyzeSourceFlow({
    sourceText: `# project.godot
[application]

config/name="Demo"
run/main_scene="res://main.tscn"
config/features=PackedStringArray("4.7")

[input]

move_left={
"deadzone": 0.2,
"events": []
}
move_right={
"deadzone": 0.2,
"events": []
}
`,
  });
  const chunkTexts = result.chunks.map((chunk) => chunk.text);

  assert.deepEqual(chunkTexts, [
    '[application]\n\nconfig/name="Demo"',
    'run/main_scene="res://main.tscn"',
    'config/features=PackedStringArray("4.7")',
    '[input]\n\nmove_left={\n"deadzone": 0.2,\n"events": []\n}',
    'move_right={\n"deadzone": 0.2,\n"events": []\n}',
  ]);
  assert.ok(result.chunks.every((chunk) => chunk.chunkKind === 'project_entry'));
  assert.ok(result.chunks.every((chunk) => chunk.retrieverInput.chunkText === chunk.text));
});

test('does not emit reversed line ranges for header-only files', () => {
  const result = analyzeSourceFlow({
    sourceText: '# empty.gd\n# next.gd\nfunc run():\n\tpass\n',
    userPrompt: '분석해줘',
  });
  const emptyFile = result.files.find((file) => file.sourceFile === 'empty.gd');

  assert.equal(emptyFile.lineRange, null);
  assert.equal(emptyFile.excluded, true);
});

test('does not emit an empty trailing line-window chunk', () => {
  const sourceText = [
    '# source-flow-file: repositories/example/manifest.json',
    ...Array.from({ length: 40 }, (_, index) => `{"index":${index}}`),
    '',
    '',
  ].join('\n');
  const result = analyzeSourceFlow({ sourceText });

  assert.equal(result.chunks.length, 1);
  assert.ok(result.chunks[0].retrieverInput.chunkText.trim());
});

test('does not inject a default Qwen prompt', () => {
  const result = analyzeSourceFlow({ sourceText: SAMPLE_INPUT });
  const chunk = result.chunks.find((item) => item.text.includes('func _process(delta):'));

  assert.ok(chunk.llmPromptPreview.includes('(아직 입력되지 않음)'));
  assert.equal(chunk.llmPromptPreview.includes('이 프로젝트가 Godot 3인지 Godot 4인지'), false);
});

test('treats top-level comments as the next chunk boundary', () => {
  const result = analyzeSourceFlow({
    sourceText: `# player.gd
func first():
\tpass

# describes second
func second():
\tpass
`,
    userPrompt: '분석해줘',
  });
  const first = result.chunks.find((chunk) => chunk.text.includes('func first'));

  assert.equal(first.text.includes('describes second'), false);
});
