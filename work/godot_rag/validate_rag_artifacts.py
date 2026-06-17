#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
from collections import Counter
from pathlib import Path
from typing import Any


REQUIRED_V3_FIELDS = {
    "chunk_id",
    "source_url",
    "source_file",
    "doc_type",
    "text",
    "symbols",
    "qualified_symbols",
    "retrieval_keys",
    "related_api_mappings",
    "is_migration_related",
    "search_text",
    "postprocess_version",
}

FORBIDDEN_FIELDS = {"focus_api", "api_focus", "focus_terms", "focus_window", "hardcoded_core_api"}


def load_jsonl(path: Path) -> list[dict[str, Any]]:
    rows: list[dict[str, Any]] = []
    with path.open(encoding="utf-8") as handle:
        for line_no, line in enumerate(handle, 1):
            if not line.strip():
                continue
            row = json.loads(line)
            row["_line_no"] = line_no
            rows.append(row)
    return rows


def fail(errors: list[str], message: str) -> None:
    errors.append(message)


def main() -> None:
    parser = argparse.ArgumentParser(description="Validate Godot RAG v3 artifacts for coverage and referential integrity.")
    parser.add_argument("--v2", default="work/godot_rag/chunks/docs_chunks_v2.jsonl")
    parser.add_argument("--v3", default="work/godot_rag/chunks/docs_chunks_v3.jsonl")
    parser.add_argument("--catalog", default="work/godot_rag/catalog/symbol_catalog.jsonl")
    parser.add_argument("--keyword-index", default="work/godot_rag/catalog/keyword_index.json")
    parser.add_argument("--api-mapping", default="work/godot_rag/catalog/api_mapping.jsonl")
    parser.add_argument("--out", default="work/godot_rag/validation/validation_report.json")
    args = parser.parse_args()

    errors: list[str] = []
    warnings: list[str] = []

    v2 = load_jsonl(Path(args.v2))
    v3 = load_jsonl(Path(args.v3))
    catalog = load_jsonl(Path(args.catalog))
    api_mapping = load_jsonl(Path(args.api_mapping))
    keyword_data = json.loads(Path(args.keyword_index).read_text(encoding="utf-8"))
    keyword_keys = keyword_data.get("keys", keyword_data)

    v2_ids = {row.get("chunk_id") for row in v2}
    v3_ids = {row.get("chunk_id") for row in v3}
    if len(v2_ids) != len(v2):
        fail(errors, f"v2 has duplicate chunk_id values: rows={len(v2)} unique={len(v2_ids)}")
    if len(v3_ids) != len(v3):
        fail(errors, f"v3 has duplicate chunk_id values: rows={len(v3)} unique={len(v3_ids)}")
    missing_from_v3 = sorted(v2_ids - v3_ids)
    extra_in_v3 = sorted(v3_ids - v2_ids)
    if missing_from_v3:
        fail(errors, f"v3 is missing {len(missing_from_v3)} v2 chunk ids")
    if extra_in_v3:
        fail(errors, f"v3 has {len(extra_in_v3)} chunk ids not present in v2")

    for row in v3:
        chunk_id = row.get("chunk_id")
        missing_fields = sorted(REQUIRED_V3_FIELDS - set(row))
        if missing_fields:
            fail(errors, f"{chunk_id}: missing required fields {missing_fields}")
        forbidden = sorted(FORBIDDEN_FIELDS & set(row))
        if forbidden:
            fail(errors, f"{chunk_id}: forbidden focus/hardcoded fields found {forbidden}")
        if row.get("postprocess_version") != 3:
            fail(errors, f"{chunk_id}: postprocess_version is not 3")
        if not row.get("source_url"):
            fail(errors, f"{chunk_id}: source_url is empty")
        if not row.get("text"):
            fail(errors, f"{chunk_id}: text is empty")
        search_text = row.get("search_text") or ""
        if len(search_text.strip()) < max(20, min(80, len(row.get("text") or ""))):
            fail(errors, f"{chunk_id}: search_text is unexpectedly short")
        if (row.get("text") or "")[:80].strip() and (row.get("text") or "")[:80].strip() not in search_text:
            warnings.append(f"{chunk_id}: search_text may not include the original text prefix")
        for field in ("symbols", "qualified_symbols", "retrieval_keys", "related_api_mappings"):
            if not isinstance(row.get(field), list):
                fail(errors, f"{chunk_id}: {field} must be a list")

    catalog_refs = {chunk for record in catalog for chunk in record.get("related_chunks", [])}
    bad_catalog_refs = sorted(catalog_refs - v2_ids)
    if bad_catalog_refs:
        fail(errors, f"symbol_catalog references {len(bad_catalog_refs)} unknown chunks")
    if not catalog:
        fail(errors, "symbol_catalog is empty")

    keyword_refs = {chunk for chunks in keyword_keys.values() for chunk in chunks}
    bad_keyword_refs = sorted(keyword_refs - v2_ids)
    if bad_keyword_refs:
        fail(errors, f"keyword_index references {len(bad_keyword_refs)} unknown chunks")
    if not keyword_keys:
        fail(errors, "keyword_index has no keys")

    bad_mapping_refs = sorted({record.get("source_chunk_id") for record in api_mapping if record.get("source_chunk_id") not in v2_ids})
    if bad_mapping_refs:
        fail(errors, f"api_mapping references {len(bad_mapping_refs)} unknown chunks")
    for i, record in enumerate(api_mapping, 1):
        for field in ("old_api", "new_api", "source_url", "source_chunk_id", "evidence_text"):
            if not record.get(field):
                fail(errors, f"api_mapping line {i}: missing {field}")

    v3_doc_types = Counter(row.get("doc_type") or "" for row in v3)
    report = {
        "status": "pass" if not errors else "fail",
        "errors": errors,
        "warnings": warnings[:200],
        "counts": {
            "v2_chunks": len(v2),
            "v3_chunks": len(v3),
            "v2_unique_chunk_ids": len(v2_ids),
            "v3_unique_chunk_ids": len(v3_ids),
            "catalog_entries": len(catalog),
            "keyword_keys": len(keyword_keys),
            "api_mapping_records": len(api_mapping),
            "v3_chunks_with_symbols": sum(1 for row in v3 if row.get("symbols")),
            "v3_chunks_with_qualified_symbols": sum(1 for row in v3 if row.get("qualified_symbols")),
            "v3_chunks_with_api_mappings": sum(1 for row in v3 if row.get("related_api_mappings")),
            "v3_migration_related_chunks": sum(1 for row in v3 if row.get("is_migration_related")),
        },
        "doc_types": dict(v3_doc_types),
    }

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))
    if errors:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
