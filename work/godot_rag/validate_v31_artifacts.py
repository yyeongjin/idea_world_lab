#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
from collections import Counter
from pathlib import Path
from typing import Any


REQUIRED_FIELDS = {
    "chunk_id",
    "source_url",
    "source_file",
    "doc_type",
    "text",
    "trusted_api_symbols",
    "trusted_qualified_symbols",
    "syntax_symbols",
    "migration_mappings",
    "mentioned_symbols",
    "candidate_terms",
    "rejected_terms",
    "retrieval_keys",
    "search_text",
    "postprocess_version",
}

FORBIDDEN_FIELDS = {
    "symbols",
    "qualified_symbols",
    "related_api_mappings",
    "api_focus",
    "focus_api",
    "focus_terms",
    "hardcoded_core_api",
}


def load_jsonl(path: Path) -> list[dict[str, Any]]:
    rows: list[dict[str, Any]] = []
    with path.open(encoding="utf-8") as handle:
        for line in handle:
            if line.strip():
                rows.append(json.loads(line))
    return rows


def main() -> None:
    parser = argparse.ArgumentParser(description="Validate v3.1 trust-tiered Godot RAG artifacts.")
    parser.add_argument("--v2", default="work/godot_rag/chunks/docs_chunks_v2.jsonl")
    parser.add_argument("--v31", default="work/godot_rag/chunks/docs_chunks_v3_1.jsonl")
    parser.add_argument("--catalog-dir", default="work/godot_rag/catalog_v3_1")
    parser.add_argument("--out", default="work/godot_rag/validation_v3_1/validation_report.json")
    args = parser.parse_args()

    errors: list[str] = []
    warnings: list[str] = []
    v2 = load_jsonl(Path(args.v2))
    v31 = load_jsonl(Path(args.v31))
    catalog_dir = Path(args.catalog_dir)
    trusted = load_jsonl(catalog_dir / "trusted_api_catalog.jsonl")
    syntax = load_jsonl(catalog_dir / "syntax_catalog.jsonl")
    mappings = load_jsonl(catalog_dir / "api_mapping.jsonl")
    keyword_index = json.loads((catalog_dir / "keyword_index.json").read_text(encoding="utf-8")).get("keys", {})
    mention_index = json.loads((catalog_dir / "mention_index.json").read_text(encoding="utf-8"))

    v2_ids = {row.get("chunk_id") for row in v2}
    v31_ids = {row.get("chunk_id") for row in v31}
    if len(v2) != len(v31):
        errors.append(f"chunk row count mismatch: v2={len(v2)} v31={len(v31)}")
    if v2_ids != v31_ids:
        errors.append(f"chunk_id set mismatch: missing={len(v2_ids - v31_ids)} extra={len(v31_ids - v2_ids)}")

    trusted_symbols = {row.get("symbol") for row in trusted}
    syntax_symbols = {row.get("symbol") for row in syntax}
    mapping_terms = {row.get("old_api") for row in mappings} | {row.get("new_api") for row in mappings}

    for row in v31:
        chunk_id = row.get("chunk_id")
        missing = REQUIRED_FIELDS - set(row)
        if missing:
            errors.append(f"{chunk_id}: missing fields {sorted(missing)}")
        forbidden = FORBIDDEN_FIELDS & set(row)
        if forbidden:
            errors.append(f"{chunk_id}: forbidden mixed legacy fields {sorted(forbidden)}")
        if row.get("postprocess_version") != "3.1":
            errors.append(f"{chunk_id}: postprocess_version is not 3.1")
        for field in ("trusted_api_symbols", "trusted_qualified_symbols", "syntax_symbols", "migration_mappings", "mentioned_symbols", "candidate_terms", "rejected_terms", "retrieval_keys"):
            if not isinstance(row.get(field), list):
                errors.append(f"{chunk_id}: {field} must be a list")
        if not row.get("search_text"):
            errors.append(f"{chunk_id}: search_text is empty")
        for symbol in row.get("trusted_api_symbols") or []:
            if symbol not in trusted_symbols:
                errors.append(f"{chunk_id}: trusted_api_symbol not in trusted catalog: {symbol}")
        for symbol in row.get("syntax_symbols") or []:
            if symbol not in syntax_symbols:
                errors.append(f"{chunk_id}: syntax_symbol not in syntax catalog: {symbol}")
        for symbol in row.get("candidate_terms") or []:
            if symbol in trusted_symbols or symbol in syntax_symbols or symbol in mapping_terms:
                errors.append(f"{chunk_id}: candidate term overlaps trusted/syntax/mapping: {symbol}")
        rejected_in_keys = set(row.get("rejected_terms") or []) & set(row.get("retrieval_keys") or [])
        if rejected_in_keys:
            errors.append(f"{chunk_id}: rejected terms leaked into retrieval_keys: {sorted(rejected_in_keys)[:10]}")

    catalog_refs = {chunk for record in trusted + syntax for chunk in record.get("related_chunks", [])}
    bad_catalog_refs = catalog_refs - v2_ids
    if bad_catalog_refs:
        errors.append(f"catalog references unknown chunks: {len(bad_catalog_refs)}")

    keyword_refs = {chunk for chunks in keyword_index.values() for chunk in chunks}
    if keyword_refs - v2_ids:
        errors.append(f"keyword index references unknown chunks: {len(keyword_refs - v2_ids)}")

    mention_refs = {chunk for chunks in mention_index.values() for chunk in chunks}
    if mention_refs - v2_ids:
        errors.append(f"mention index references unknown chunks: {len(mention_refs - v2_ids)}")

    doc_types = Counter(row.get("doc_type") or "" for row in v31)
    report = {
        "status": "pass" if not errors else "fail",
        "errors": errors,
        "warnings": warnings,
        "counts": {
            "v2_chunks": len(v2),
            "v31_chunks": len(v31),
            "trusted_api_catalog_entries": len(trusted),
            "syntax_catalog_entries": len(syntax),
            "api_mapping_records": len(mappings),
            "keyword_keys": len(keyword_index),
            "mention_index_keys": len(mention_index),
            "chunks_with_trusted_api_symbols": sum(1 for row in v31 if row.get("trusted_api_symbols")),
            "chunks_with_syntax_symbols": sum(1 for row in v31 if row.get("syntax_symbols")),
            "chunks_with_migration_mappings": sum(1 for row in v31 if row.get("migration_mappings")),
            "chunks_with_mentioned_symbols": sum(1 for row in v31 if row.get("mentioned_symbols")),
            "chunks_with_candidate_terms": sum(1 for row in v31 if row.get("candidate_terms")),
            "chunks_with_rejected_terms": sum(1 for row in v31 if row.get("rejected_terms")),
        },
        "doc_types": dict(doc_types),
    }
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))
    if errors:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
