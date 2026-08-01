import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applyRerankResponse,
  buildEvidenceMatchHints,
  buildLexicalAnchorQueries,
  buildLexicalWebsearchQuery,
  buildSearchDocument,
  cosineSimilarity,
  findExactIdentityMatches,
  hasDirectStructuredEvidence,
  isAcceptedVersionClassification,
  isRejectedVersionClassification,
  isRelatedEvidenceClassification,
  mergeCandidateLists,
  normalizeVersionClassification,
  parseEmbeddingVector,
  parseValidatorContent,
  prioritizeExactIdentityCandidates,
  preserveTopLexicalCandidates,
  rankBm25,
  sanitizeRecord,
  summarizeVersionClassifications,
  tokenizeCodeText,
} from './retrieval.js';

test('tokenizes code identifiers as full terms and components', () => {
  const tokens = tokenizeCodeText('Input.isActionPressed("move_left")');

  assert.ok(tokens.includes('input.isactionpressed'));
  assert.ok(tokens.includes('input'));
  assert.ok(tokens.includes('is'));
  assert.ok(tokens.includes('action'));
  assert.ok(tokens.includes('pressed'));
  assert.ok(tokens.includes('move_left'));
  assert.ok(tokens.includes('move'));
  assert.ok(tokens.includes('left'));
});

test('real BM25 ranks direct code evidence above generic movement text', () => {
  const documents = [
    {
      key: 'docs_chunks:direct',
      table: 'docs_chunks',
      id: 'direct',
      text: 'Input.is_action_pressed move_left AnimatedSprite2D.play position.clamp',
      record: { chunk_id: 'direct' },
    },
    {
      key: 'docs_chunks:generic',
      table: 'docs_chunks',
      id: 'generic',
      text: 'This page explains player movement in a three dimensional game.',
      record: { chunk_id: 'generic' },
    },
  ];

  const ranked = rankBm25(
    'Input.is_action_pressed("move_left")\n$AnimatedSprite2D.play()\nposition.clamp()',
    documents,
  );

  assert.equal(ranked[0].id, 'direct');
  assert.ok(ranked[0].matchedTerms.includes('input.is_action_pressed'));
  assert.ok(ranked[0].bm25Score > 0);
});

test('prioritizes exact structured identities without a domain term list', () => {
  const query = 'node_type=WidgetRenderer2D';
  const direct = {
    key: 'docs_chunks:direct',
    table: 'docs_chunks',
    id: 'direct',
    record: { heading: 'WidgetRenderer2D' },
    rerankRank: 3,
  };
  const broad = {
    key: 'docs_chunks:broad',
    table: 'docs_chunks',
    id: 'broad',
    record: { heading: 'Renderer concepts' },
    rerankRank: 1,
  };

  assert.deepEqual(findExactIdentityMatches(query, direct), ['widgetrenderer2d']);
  assert.deepEqual(
    prioritizeExactIdentityCandidates(query, [broad, direct]).map((candidate) => candidate.id),
    ['direct', 'broad'],
  );
});

test('describes evidence matches by schema field without domain-specific terms', () => {
  const query = 'extends WidgetRenderer2D\nconst angle = normalize_angle(30)';
  const directDocument = {
    table: 'docs_chunks',
    record: {
      heading: 'WidgetRenderer2D',
      symbol: 'WidgetRenderer2D',
      content: 'normalize_angle converts a numeric angle.',
      code_blocks: ['normalize_angle(90)'],
      api_symbols: ['WidgetRenderer2D', 'normalize_angle'],
    },
  };
  const incidentalDocument = {
    table: 'docs_chunks',
    record: {
      heading: 'Camera setup',
      symbol: 'CameraRig',
      content: 'A camera setup example.',
      code_blocks: ['var child := WidgetRenderer2D.new()'],
      api_symbols: ['WidgetRenderer2D'],
    },
  };

  assert.deepEqual(buildEvidenceMatchHints(query, directDocument), {
    sourceStructuredTokens: ['widgetrenderer2d', 'normalize_angle'],
    hasAnyEvidenceMatch: true,
    primaryIdentityMatches: ['widgetrenderer2d'],
    contentMatches: ['normalize_angle'],
    codeBlockMatches: ['normalize_angle'],
    apiSymbolMatches: ['widgetrenderer2d', 'normalize_angle'],
  });
  assert.deepEqual(buildEvidenceMatchHints(query, incidentalDocument), {
    sourceStructuredTokens: ['widgetrenderer2d', 'normalize_angle'],
    hasAnyEvidenceMatch: true,
    primaryIdentityMatches: [],
    contentMatches: [],
    codeBlockMatches: ['widgetrenderer2d'],
    apiSymbolMatches: ['widgetrenderer2d'],
  });
});

test('distinguishes source and target matches in mapping evidence', () => {
  const mapping = {
    table: 'api_mapping',
    record: {
      source_api: 'LegacyWidget2D',
      target_api: 'ModernWidget2D',
      match_terms: ['LegacyWidget2D', 'ModernWidget2D'],
    },
  };

  assert.deepEqual(buildEvidenceMatchHints('extends ModernWidget2D', mapping), {
    sourceStructuredTokens: ['modernwidget2d'],
    hasAnyEvidenceMatch: true,
    sourceSideMatches: [],
    targetSideMatches: ['modernwidget2d'],
    matchTermMatches: ['modernwidget2d'],
  });
});

test('marks candidates with no structured field overlap as unrelated hints', () => {
  assert.deepEqual(
    buildEvidenceMatchHints('extends ModernWidget2D', {
      table: 'docs_chunks',
      record: {
        heading: 'Audio guide',
        symbol: 'SoundMixer',
        content: 'Configure a music bus.',
      },
    }),
    {
      sourceStructuredTokens: ['modernwidget2d'],
      hasAnyEvidenceMatch: false,
      primaryIdentityMatches: [],
      contentMatches: [],
      codeBlockMatches: [],
      apiSymbolMatches: [],
    },
  );
});

test('reserves the first BM25 anchor slot for an exact structured identity', () => {
  const documents = [
    {
      key: 'docs_chunks:identity',
      table: 'docs_chunks',
      id: 'identity',
      text: 'WidgetRenderer2D render reference',
      record: { heading: 'WidgetRenderer2D' },
    },
    {
      key: 'docs_chunks:lexical-anchor',
      table: 'docs_chunks',
      id: 'lexical-anchor',
      text: 'render render reference concepts',
      record: { heading: 'Rendering concepts' },
      lexicalAnchorRank: 1,
    },
  ];

  const ranked = rankBm25('WidgetRenderer2D render reference', documents, { limit: 2 });

  assert.deepEqual(
    ranked.map((candidate) => candidate.id),
    ['identity', 'lexical-anchor'],
  );
  assert.deepEqual(ranked[0].matchedIdentityTerms, ['widgetrenderer2d']);
});

test('boosts an exact structural file token above broad word overlap', () => {
  const documents = [
    {
      key: 'docs_chunks:exact',
      table: 'docs_chunks',
      id: 'exact',
      text: 'The project.godot file stores project settings.',
      record: { chunk_id: 'exact' },
    },
    {
      key: 'docs_chunks:broad',
      table: 'docs_chunks',
      id: 'broad',
      text: 'Godot project project Godot editor project configuration icon tags.',
      record: { chunk_id: 'broad' },
    },
  ];

  const ranked = rankBm25('project.godot project configuration icon tags', documents, {
    boostText: 'project.godot',
  });

  assert.equal(ranked[0].id, 'exact');
});

test('builds a bounded SQLite FTS5 query from general code tokens', () => {
  const query = buildLexicalWebsearchQuery('Input.isActionPressed("move_left")', { limit: 4 });

  assert.equal(query, '"input isactionpressed" OR "move left" OR "input" OR "is"');
  assert.equal(buildLexicalWebsearchQuery('...'), '');
});

test('builds generic lexical anchors from file paths and structured identifiers', () => {
  assert.deepEqual(
    buildLexicalAnchorQueries(
      'hexagonal_map/project.godot\nproject_section\nconfig/features=PackedStringArray("4.7")',
    ),
    ['"project godot"', '"hexagonal map"', '"project section"', '"config features"', '"4 7"'],
  );
});

test('calculates cosine similarity without a database-specific vector type', () => {
  assert.equal(cosineSimilarity([1, 0], [1, 0]), 1);
  assert.equal(cosineSimilarity([1, 0], [0, 1]), 0);
  assert.throws(() => cosineSimilarity([1], [1, 2]), /same dimensions/);
});

test('keeps generic exact-phrase anchors in the bounded BM25 candidates', () => {
  const documents = [
    {
      key: 'docs_chunks:broad',
      table: 'docs_chunks',
      id: 'broad',
      text: 'application config name tags icon features features features',
      record: { chunk_id: 'broad' },
    },
    {
      key: 'docs_chunks:direct',
      table: 'docs_chunks',
      id: 'direct',
      text: 'The project.godot file stores project settings.',
      lexicalAnchorRank: 1,
      record: { chunk_id: 'direct' },
    },
  ];

  const ranked = rankBm25(
    'hexagonal_map/project.godot application config name tags icon features',
    documents,
    { limit: 1 },
  );

  assert.equal(ranked[0].id, 'direct');
});

test('builds table documents without exposing vectors', () => {
  const document = buildSearchDocument('api_mapping', {
    mapping_id: 'map-1',
    source_api: 'KinematicBody2D',
    target_api: 'CharacterBody2D',
    negative_patterns: ['move_and_slide'],
    embedding: [0.1, 0.2],
    search_tsv: 'ignored',
  });

  assert.equal(document.key, 'api_mapping:map-1');
  assert.match(document.text, /KinematicBody2D/);
  assert.doesNotMatch(document.text, /move_and_slide/);
  assert.equal('embedding' in document.record, false);
  assert.equal('search_tsv' in document.record, false);
  assert.deepEqual(sanitizeRecord(null), {});
});

test('requires direct positive evidence for structured tables', () => {
  const source = 'func _physics_process(delta):\n\tmove_and_slide()';
  const matching = {
    table: 'api_mapping',
    record: {
      source_api: '_physics_process',
      target_api: '_physics_process',
      match_terms: ['_physics_process'],
      negative_patterns: [],
    },
  };
  const negativeOnly = {
    table: 'api_mapping',
    record: {
      source_api: 'body_test_motion',
      target_api: 'body_test_motion',
      match_terms: ['body_test_motion'],
      negative_patterns: ['move_and_slide'],
    },
  };
  const unrelatedPrototype = {
    table: 'label_prototypes',
    record: {
      input_pattern: 'class OpenXRSpatialComponentPlaneSemanticLabelList',
      validator_rules: { godot_version: '4.6' },
    },
  };
  const componentOnly = {
    table: 'api_mapping',
    record: {
      source_api: 'OpenXRInterface.get_hand_joint_linear_velocity',
      target_api: 'XRHandTracker.get_hand_joint_linear_velocity',
    },
  };

  assert.equal(hasDirectStructuredEvidence(source, matching), true);
  assert.equal(hasDirectStructuredEvidence(source, negativeOnly), false);
  assert.equal(hasDirectStructuredEvidence(source, unrelatedPrototype), false);
  assert.equal(hasDirectStructuredEvidence('velocity += motion', componentOnly), false);
});

test('unions BM25 and embedding candidates without duplicates', () => {
  const shared = {
    key: 'docs_chunks:a',
    table: 'docs_chunks',
    id: 'a',
    text: 'a',
    record: { chunk_id: 'a' },
  };
  const union = mergeCandidateLists(
    [{ ...shared, bm25Score: 2, bm25Rank: 1 }],
    [
      { ...shared, embeddingScore: 0.9, embeddingRank: 1 },
      {
        key: 'docs_chunks:b',
        table: 'docs_chunks',
        id: 'b',
        text: 'b',
        record: { chunk_id: 'b' },
        embeddingScore: 0.8,
        embeddingRank: 2,
      },
    ],
  );

  assert.equal(union.length, 2);
  assert.equal(union[0].id, 'a');
  assert.deepEqual(union[0].sources.sort(), ['bm25', 'embedding']);
});

test('maps reranker indices back to the candidate records', () => {
  const candidates = [
    { key: 'a', table: 'docs_chunks', id: 'a', record: {}, text: 'a' },
    { key: 'b', table: 'docs_chunks', id: 'b', record: {}, text: 'b' },
  ];
  const ranked = applyRerankResponse(candidates, {
    rankings: [
      { index: 1, logit: 3.2 },
      { index: 0, logit: 1.1 },
    ],
  });

  assert.deepEqual(
    ranked.map((candidate) => candidate.id),
    ['b', 'a'],
  );
  assert.equal(ranked[0].rerankScore, 3.2);
});

test('rejects malformed reranker rankings instead of silently dropping them', () => {
  const candidates = [
    { key: 'a', table: 'docs_chunks', id: 'a', record: {}, text: 'a' },
    { key: 'b', table: 'docs_chunks', id: 'b', record: {}, text: 'b' },
  ];

  assert.throws(
    () => applyRerankResponse(candidates, { rankings: [{ index: 2, score: 1 }] }),
    /invalid candidate index/,
  );
  assert.throws(
    () =>
      applyRerankResponse(candidates, {
        rankings: [
          { index: 0, score: 2 },
          { index: 0, score: 1 },
        ],
      }),
    /duplicate candidate index/,
  );
  assert.throws(
    () => applyRerankResponse(candidates, { rankings: [{ index: 0, score: 'NaN' }] }),
    /non-finite score/,
  );
});

test('preserves multiple top lexical candidates when the reranker drops them', () => {
  const bm25Candidates = [
    { key: 'exact', table: 'docs_chunks', id: 'exact', record: {}, text: 'exact', bm25Rank: 1 },
    { key: 'broad', table: 'docs_chunks', id: 'broad', record: {}, text: 'broad', bm25Rank: 2 },
    { key: 'syntax', table: 'docs_chunks', id: 'syntax', record: {}, text: 'syntax', bm25Rank: 3 },
  ];
  const rerankedCandidates = [
    { key: 'broad', table: 'docs_chunks', id: 'broad', record: {}, text: 'broad' },
    { key: 'other', table: 'docs_chunks', id: 'other', record: {}, text: 'other' },
    { key: 'generic', table: 'docs_chunks', id: 'generic', record: {}, text: 'generic' },
  ];

  const preserved = preserveTopLexicalCandidates(rerankedCandidates, bm25Candidates, { limit: 3 });

  assert.deepEqual(
    preserved.map((candidate) => candidate.id),
    ['broad', 'syntax', 'exact'],
  );
  assert.equal(preserved[0].lexicalSafeguard, undefined);
  assert.equal(preserved[1].lexicalSafeguard, true);
  assert.equal(preserved[2].lexicalSafeguard, true);
});

test('normalizes and summarizes JSONL-grounded version classifications', () => {
  assert.equal(normalizeVersionClassification('`Godot 4`'), 'Godot 4');
  assert.equal(normalizeVersionClassification('maybe'), null);
  assert.equal(isAcceptedVersionClassification('Godot 3'), true);
  assert.equal(isAcceptedVersionClassification('Godot 4'), true);
  assert.equal(isAcceptedVersionClassification('근거 부족'), false);
  assert.equal(isAcceptedVersionClassification('관련 없음'), false);
  assert.equal(isAcceptedVersionClassification(null), false);
  assert.equal(isRelatedEvidenceClassification('Godot 3'), true);
  assert.equal(isRelatedEvidenceClassification('Godot 4'), true);
  assert.equal(isRelatedEvidenceClassification('근거 부족'), true);
  assert.equal(isRelatedEvidenceClassification('관련 없음'), false);
  assert.equal(isRelatedEvidenceClassification(null), false);
  assert.equal(isRejectedVersionClassification('근거 부족'), true);
  assert.equal(isRejectedVersionClassification('관련 없음'), true);
  assert.equal(isRejectedVersionClassification('Godot 3'), false);
  assert.equal(isRejectedVersionClassification('Godot 4'), false);
  assert.equal(isRejectedVersionClassification(null), false);
  assert.deepEqual(
    summarizeVersionClassifications([
      {
        line: 1,
        table: 'docs_chunks',
        id: 'a',
        classification: 'Godot 4',
        formatValid: true,
      },
      {
        line: 2,
        table: 'docs_chunks',
        id: 'b',
        classification: '관련 없음',
        formatValid: true,
      },
    ]),
    {
      classification: 'Godot 4',
      versionLabels: ['Godot 4'],
      evidence: [
        {
          line: 1,
          table: 'docs_chunks',
          id: 'a',
          classification: 'Godot 4',
        },
      ],
    },
  );
  assert.equal(
    summarizeVersionClassifications([
      { classification: 'Godot 3', formatValid: true },
      { classification: 'Godot 4', formatValid: true },
    ]).classification,
    '근거 부족',
  );
});

test('parses provider payloads and fenced validator JSON', () => {
  assert.deepEqual(parseEmbeddingVector({ data: [{ embedding: [0.1, 0.2] }] }), [0.1, 0.2]);
  assert.deepEqual(parseValidatorContent('```json\n{"accepted_jsonl_lines":[1]}\n```'), {
    accepted_jsonl_lines: [1],
  });
});
