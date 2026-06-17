# Godot Docs RAG Data Preparation

This workspace contains the crawled Godot stable documentation and the first
RAG preparation step: splitting the official docs into evidence chunks.

## Source Data

Use this dataset for RAG:

```text
outputs/godot_docs_full/pages
```

Do not use `outputs/godot_docs_stable` for RAG. It was an intermediate recovery
folder and is intentionally ignored.

`godot_docs_full` summary:

```text
Official search index target pages: 1568
Collected markdown pages: 1570
Missing pages: 0
Failed fetches: 0
```

The two extra collected pages are URL-encoding aliases for `@GDScript` and
`@GlobalScope`.

## Crawl Process

The crawl was completed in a recovery-oriented sequence:

1. A previous crawl had produced partial results under `/tmp/godot-docs-crawled`.
2. `work/crawl_godot_static.py` was written to fetch static Godot docs pages and
   extract article bodies from HTML.
3. `work/finalize_godot_docs.py` copied the already successful pages and
   refetched missing failed URLs from the crawl log.
4. `work/fetch_missing_searchindex.py` compared the collected URLs with the
   official Sphinx `searchindex.js` page list and fetched the remaining missing
   pages.
5. The final verified output was saved under `outputs/godot_docs_full`.

Final verification:

```text
Search index target pages: 1568
Collected URL count: 1570
Page file count: 1570
Failed count: 0
Missing from searchindex: 0
```

## Chunking

The chunking script is:

```text
work/godot_rag/chunk_docs.py
```

It reads the crawled Markdown files and writes source-grounded JSONL chunks:

```text
work/godot_rag/chunks/docs_chunks.jsonl
```

Current chunking result:

```text
Input pages: 1570
Output chunks: 9741
Chunk file size: about 17 MB
Max chunk chars: 2800
Overlap chars: 350
```

Each chunk keeps provenance metadata:

```json
{
  "chunk_id": "...",
  "source_url": "https://docs.godotengine.org/en/stable/...",
  "source_file": "outputs/godot_docs_full/pages/...",
  "doc_type": "class_reference | migration | tutorial | ...",
  "title": "...",
  "heading": "...",
  "char_count": 1234,
  "text": "official documentation chunk"
}
```

Regenerate chunks with:

```bash
python3 work/godot_rag/chunk_docs.py \
  --docs outputs/godot_docs_full/pages \
  --out work/godot_rag/chunks/docs_chunks.jsonl \
  --max-chars 2800 \
  --overlap-chars 350 \
  --progress-every 100
```

## Chunk Postprocessing

The first chunk file is suitable for MVP search tests, but it still contains
Sphinx navigation residue and lacks Godot-specific metadata. The v2
postprocessor cleans and enriches those chunks:

```text
work/godot_rag/postprocess_chunks.py
```

Run:

```bash
python3 work/godot_rag/postprocess_chunks.py \
  --input work/godot_rag/chunks/docs_chunks.jsonl \
  --out work/godot_rag/chunks/docs_chunks_v2.jsonl \
  --min-chars 120
```

Current v2 result:

```text
Input chunks: 9741
Output chunks: 8778
Dropped 404 chunks: 3
Dropped short/noise chunks: 960
Migration-related chunks: 695
Class-reference chunks with class_name: 5204
```

The v2 file adds metadata useful for Godot 3/4 labeling:

```json
{
  "symbols": ["CharacterBody2D", "move_and_slide", "velocity"],
  "class_name": "CharacterBody2D",
  "section": "method_description",
  "member_type": "method",
  "member_name": "move_and_slide",
  "is_migration_related": true
}
```

Use v2 for embedding:

```bash
python3 work/godot_rag/build_index.py \
  --chunks-jsonl work/godot_rag/chunks/docs_chunks_v2.jsonl \
  --out work/godot_rag/index \
  --model Qwen/Qwen3-Embedding-8B
```

## v3 Chunks

For labeler-oriented retrieval, v3 adds stricter short-chunk filtering,
`search_text`, `retrieval_keys`, and focused windows around core Godot 3/4 API
terms such as `KinematicBody2D`, `CharacterBody2D`, `move_and_slide`, `@export`,
`@onready`, `await`, and packed array types.

Run:

```bash
python3 work/godot_rag/postprocess_chunks_v3.py \
  --input work/godot_rag/chunks/docs_chunks_v2.jsonl \
  --out work/godot_rag/chunks/docs_chunks_v3.jsonl \
  --min-chars 160 \
  --focus-window-chars 900 \
  --max-focus-per-base 4
```

Current v3 result:

```text
Input v2 chunks: 8778
Base output chunks: 8004
API focus chunks: 1522
Total v3 chunks: 9526
```

Use v3 for the next vector DB MVP:

```bash
python3 work/godot_rag/build_index.py \
  --chunks-jsonl work/godot_rag/chunks/docs_chunks_v3.jsonl \
  --text-field search_text \
  --out work/godot_rag/index \
  --model Qwen/Qwen3-Embedding-8B
```

## Next Step

The next step is to embed `docs_chunks_v3.jsonl` and build a vector index. The
generated chunks are evidence records, not training labels. Any later dataset
such as API mappings, migration fixes, SFT examples, or DPO preferences should
be derived from official-doc evidence and validation steps, not hand-authored as
ground truth.
