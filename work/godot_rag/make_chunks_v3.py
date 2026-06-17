#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import re
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any


def load_jsonl(path: Path) -> list[dict[str, Any]]:
    rows: list[dict[str, Any]] = []
    with path.open(encoding="utf-8") as handle:
        for line in handle:
            if line.strip():
                rows.append(json.loads(line))
    return rows


def load_keyword_keys(path: Path) -> dict[str, list[str]]:
    data = json.loads(path.read_text(encoding="utf-8"))
    return data.get("keys", data)


def unique(values: list[str]) -> list[str]:
    seen: set[str] = set()
    out: list[str] = []
    for value in values:
        if value and value not in seen:
            seen.add(value)
            out.append(value)
    return out


def compact_metadata_line(label: str, values: list[str] | str | None) -> str:
    if not values:
        return ""
    if isinstance(values, list):
        values = ", ".join(unique([str(v) for v in values if v]))
    return f"{label}: {values}"


def build_chunk_symbol_maps(catalog: list[dict[str, Any]]) -> tuple[dict[str, set[str]], dict[str, set[str]]]:
    symbols_by_chunk: dict[str, set[str]] = defaultdict(set)
    qualified_by_chunk: dict[str, set[str]] = defaultdict(set)
    for record in catalog:
        symbol = record.get("symbol") or ""
        qualified = record.get("qualified_name") or symbol
        for chunk_id in record.get("related_chunks") or []:
            if symbol:
                symbols_by_chunk[chunk_id].add(symbol)
            if qualified:
                qualified_by_chunk[chunk_id].add(qualified)
    return symbols_by_chunk, qualified_by_chunk


def build_mapping_lookup(mappings: list[dict[str, Any]]) -> dict[str, list[dict[str, Any]]]:
    lookup: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for mapping in mappings:
        for key in (mapping.get("source_chunk_id"), mapping.get("old_api"), mapping.get("new_api")):
            if key:
                lookup[key].append(mapping)
    return lookup


def related_mappings(row: dict[str, Any], symbols: list[str], mappings: list[dict[str, Any]]) -> list[dict[str, Any]]:
    text = row.get("text") or ""
    chunk_id = row.get("chunk_id") or ""
    symbol_set = set(symbols)
    out: list[dict[str, Any]] = []
    seen: set[tuple[str, str, str]] = set()
    for mapping in mappings:
        old_api = mapping.get("old_api") or ""
        new_api = mapping.get("new_api") or ""
        direct_source = mapping.get("source_chunk_id") == chunk_id
        symbol_hit = old_api in symbol_set or new_api in symbol_set
        text_hit = bool(old_api and re.search(rf"(?<!\w){re.escape(old_api)}(?!\w)", text)) or bool(
            new_api and re.search(rf"(?<!\w){re.escape(new_api)}(?!\w)", text)
        )
        if direct_source or symbol_hit or text_hit:
            key = (old_api, new_api, mapping.get("source_chunk_id") or "")
            if key not in seen:
                seen.add(key)
                out.append(
                    {
                        "old_api": old_api,
                        "new_api": new_api,
                        "mapping_type": mapping.get("mapping_type"),
                        "source_chunk_id": mapping.get("source_chunk_id"),
                        "source_url": mapping.get("source_url"),
                        "confidence": mapping.get("confidence"),
                    }
                )
    return out[:50]


def make_search_text(row: dict[str, Any], symbols: list[str], qualified_symbols: list[str], retrieval_keys: list[str]) -> str:
    lines = [
        compact_metadata_line("title", row.get("title")),
        compact_metadata_line("doc_type", row.get("doc_type")),
        compact_metadata_line("section", row.get("section") or row.get("heading")),
        compact_metadata_line("class", row.get("class_name")),
        compact_metadata_line("member", row.get("member_name")),
        compact_metadata_line("symbols", symbols[:80]),
        compact_metadata_line("qualified_symbols", qualified_symbols[:80]),
        compact_metadata_line("retrieval_keys", retrieval_keys[:120]),
        "",
        row.get("text") or "",
    ]
    return "\n".join(line for line in lines if line != "").strip()


def main() -> None:
    parser = argparse.ArgumentParser(description="Create v3 chunks by enriching v2 chunks with catalog-derived retrieval metadata.")
    parser.add_argument("--chunks", default="work/godot_rag/chunks/docs_chunks_v2.jsonl")
    parser.add_argument("--catalog", default="work/godot_rag/catalog/symbol_catalog.jsonl")
    parser.add_argument("--keyword-index", default="work/godot_rag/catalog/keyword_index.json")
    parser.add_argument("--api-mapping", default="work/godot_rag/catalog/api_mapping.jsonl")
    parser.add_argument("--out", default="work/godot_rag/chunks/docs_chunks_v3.jsonl")
    args = parser.parse_args()

    chunks_path = Path(args.chunks)
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    chunks = load_jsonl(chunks_path)
    catalog = load_jsonl(Path(args.catalog))
    keyword_keys = load_keyword_keys(Path(args.keyword_index))
    mappings = load_jsonl(Path(args.api_mapping))
    symbols_by_chunk, qualified_by_chunk = build_chunk_symbol_maps(catalog)

    counters: Counter[str] = Counter()
    with out_path.open("w", encoding="utf-8") as handle:
        for row in chunks:
            chunk_id = row.get("chunk_id") or ""
            base_symbols = row.get("symbols") or []
            symbols = unique([*base_symbols, *sorted(symbols_by_chunk.get(chunk_id, set()))])
            qualified_symbols = unique(sorted(qualified_by_chunk.get(chunk_id, set())))

            retrieval_keys = unique(
                [
                    row.get("title") or "",
                    row.get("heading") or "",
                    row.get("section") or "",
                    row.get("doc_type") or "",
                    row.get("class_name") or "",
                    row.get("member_name") or "",
                    *symbols,
                    *qualified_symbols,
                ]
            )
            mappings_for_chunk = related_mappings(row, symbols, mappings)
            for mapping in mappings_for_chunk:
                retrieval_keys.extend([mapping.get("old_api") or "", mapping.get("new_api") or ""])
            retrieval_keys = unique(retrieval_keys)

            out = dict(row)
            out["symbols"] = symbols
            out["qualified_symbols"] = qualified_symbols
            out["retrieval_keys"] = retrieval_keys
            out["related_api_mappings"] = mappings_for_chunk
            out["is_migration_related"] = bool(row.get("is_migration_related") or mappings_for_chunk)
            out["keyword_index_hits"] = {
                key: keyword_keys.get(key, [])[:20]
                for key in retrieval_keys
                if key in keyword_keys and chunk_id in keyword_keys.get(key, [])
            }
            out["search_text"] = make_search_text(out, symbols, qualified_symbols, retrieval_keys)
            out["search_char_count"] = len(out["search_text"])
            out["postprocess_version"] = 3
            handle.write(json.dumps(out, ensure_ascii=False) + "\n")

            counters["chunks"] += 1
            if qualified_symbols:
                counters["chunks_with_qualified_symbols"] += 1
            if mappings_for_chunk:
                counters["chunks_with_api_mappings"] += 1
            if out["is_migration_related"]:
                counters["migration_related_chunks"] += 1

    summary = {
        "input": str(chunks_path),
        "out": str(out_path),
        "source_chunks": len(chunks),
        "output_chunks": counters["chunks"],
        "catalog_entries": len(catalog),
        "keyword_keys": len(keyword_keys),
        "api_mapping_records": len(mappings),
        "counts": dict(counters),
    }
    out_path.with_suffix(".summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
