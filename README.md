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

## Catalog-Based v3 Enrichment

For the Godot labeling/RAG pipeline, v3 should not add hand-picked API focus
chunks. Instead, it keeps every v2 chunk and enriches it with metadata derived
from the full official-doc corpus:

```bash
python3 work/godot_rag/build_symbol_catalog.py \
  --chunks work/godot_rag/chunks/docs_chunks_v2.jsonl \
  --out work/godot_rag/catalog/symbol_catalog.jsonl

python3 work/godot_rag/build_keyword_index.py \
  --catalog work/godot_rag/catalog/symbol_catalog.jsonl \
  --out work/godot_rag/catalog/keyword_index.json

python3 work/godot_rag/build_api_mapping.py \
  --chunks work/godot_rag/chunks/docs_chunks_v2.jsonl \
  --out work/godot_rag/catalog/api_mapping.jsonl

python3 work/godot_rag/make_chunks_v3.py \
  --chunks work/godot_rag/chunks/docs_chunks_v2.jsonl \
  --catalog work/godot_rag/catalog/symbol_catalog.jsonl \
  --keyword-index work/godot_rag/catalog/keyword_index.json \
  --api-mapping work/godot_rag/catalog/api_mapping.jsonl \
  --out work/godot_rag/chunks/docs_chunks_v3.jsonl

python3 work/godot_rag/validate_rag_artifacts.py
```

Current v3 result:

```text
Source v2 chunks: 8778
Output v3 chunks: 8778
Symbol catalog entries: 134922
Keyword index keys: 192257
Grounded API mapping records: 144
Validation status: pass
Retrieval smoke tests: 5 / 5 passed
```

The v3 file adds:

```json
{
  "qualified_symbols": ["CharacterBody2D.move_and_slide"],
  "retrieval_keys": ["CharacterBody2D", "move_and_slide"],
  "related_api_mappings": [],
  "search_text": "metadata-enriched text used for embedding"
}
```

Validation requires v3 to preserve the exact v2 `chunk_id` set. This prevents
silent chunk loss while still improving retrieval.

The full local v3 file is about 189 MB, so GitHub stores it as line-preserving
split artifacts to stay below the single-file size limit:

```text
work/godot_rag/chunks/docs_chunks_v3.part-000.jsonl
work/godot_rag/chunks/docs_chunks_v3.part-001.jsonl
work/godot_rag/chunks/docs_chunks_v3.part-002.jsonl
```

Reconstruct the local full file with:

```bash
cat work/godot_rag/chunks/docs_chunks_v3.part-*.jsonl \
  > work/godot_rag/chunks/docs_chunks_v3.jsonl
```

`docs_chunks_v3.jsonl` is intentionally ignored by git after reconstruction.

Use v3 for embedding:

```bash
python3 work/godot_rag/build_index.py \
  --chunks-jsonl work/godot_rag/chunks/docs_chunks_v3.jsonl \
  --out work/godot_rag/index \
  --text-field search_text \
  --model Qwen/Qwen3-Embedding-8B
```

## Validation

Run both validation commands after regenerating v3:

```bash
python3 work/godot_rag/validate_rag_artifacts.py

python3 work/godot_rag/retrieval_smoke_test.py \
  --chunks work/godot_rag/chunks/docs_chunks_v3.jsonl \
  --out work/godot_rag/validation/retrieval_smoke_test.json \
  --top-k 5
```

The structural validation checks:

```text
v2 chunk_id set == v3 chunk_id set
no missing or extra v3 chunks
catalog/index/mapping references point to existing chunks
search_text is present
no old hardcoded api_focus fields remain
```

## Current Limitation

The current v3 is a retrieval MVP artifact, not the final Godot 3/4 labeling
oracle. It deliberately extracts broadly from the official docs so that recall
is high, but broad extraction means some entries are still candidate mentions
rather than fully trusted API facts.

Before using it as a final label judge, split the catalog into confidence tiers:

```text
trusted_api_symbol     class/reference-derived class, method, property, signal, constant
syntax_symbol          syntax terms from GDScript and migration docs
api_mapping            grounded old/new migration mappings with evidence chunks
candidate_mention      broad tutorial/body mentions used for retrieval only
rejected_term          words that should not affect labeling
```

The label decision pipeline should prefer Python rules over LLM judgment:

```text
api_mapping + syntax_symbol + trusted_api_symbol -> deterministic label evidence
LLM endpoint -> explanation, code rewrite proposal, SFT/DPO data generation support
```

## Next Step

The next step is to embed `docs_chunks_v3.jsonl` using `search_text`, build the
vector index, then add the confidence-tier catalog split before using retrieval
results for final GitHub code labeling. The generated chunks are evidence
records, not training labels. Any later dataset such as migration fixes, SFT
examples, or DPO preferences should be derived from official-doc evidence and
validation steps, not hand-authored as ground truth.
