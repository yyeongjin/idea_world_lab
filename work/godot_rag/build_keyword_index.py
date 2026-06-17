#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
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


def add(index: dict[str, set[str]], key: str, chunks: list[str]) -> None:
    key = key.strip()
    if not key:
        return
    for chunk in chunks:
        if chunk:
            index[key].add(chunk)


def main() -> None:
    parser = argparse.ArgumentParser(description="Build an exact keyword index from the Godot symbol catalog.")
    parser.add_argument("--catalog", default="work/godot_rag/catalog/symbol_catalog.jsonl")
    parser.add_argument("--out", default="work/godot_rag/catalog/keyword_index.json")
    args = parser.parse_args()

    catalog_path = Path(args.catalog)
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    catalog = load_jsonl(catalog_path)
    index: dict[str, set[str]] = defaultdict(set)
    type_counts = Counter()
    for record in catalog:
        chunks = record.get("related_chunks") or []
        type_counts[record.get("symbol_type") or ""] += 1
        for key in (record.get("symbol"), record.get("qualified_name")):
            if key:
                add(index, key, chunks)
                add(index, key.lower(), chunks)

    serializable = {
        "source_catalog": str(catalog_path),
        "keys": {key: sorted(chunks) for key, chunks in sorted(index.items())},
        "summary": {
            "catalog_entries": len(catalog),
            "keyword_keys": len(index),
            "chunk_references": sum(len(chunks) for chunks in index.values()),
            "symbol_types": dict(type_counts),
        },
    }
    out_path.write_text(json.dumps(serializable, ensure_ascii=False, indent=2), encoding="utf-8")
    out_path.with_suffix(".summary.json").write_text(
        json.dumps(serializable["summary"], ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(json.dumps(serializable["summary"], ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
