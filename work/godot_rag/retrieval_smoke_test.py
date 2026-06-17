#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import re
from collections import Counter
from pathlib import Path
from typing import Any


DEFAULT_QUERIES = [
    "KinematicBody2D Godot 4 replacement",
    "CharacterBody2D move_and_slide velocity",
    "yield await Godot 4",
    "export var @export Godot 4",
    "onready var @onready Godot 4",
]


def load_jsonl(path: Path) -> list[dict[str, Any]]:
    rows: list[dict[str, Any]] = []
    with path.open(encoding="utf-8") as handle:
        for line in handle:
            if line.strip():
                rows.append(json.loads(line))
    return rows


def terms(text: str) -> list[str]:
    return [term.lower() for term in re.findall(r"@?[A-Za-z_][A-Za-z0-9_]*(?:2D|3D)?", text)]


def score(query: str, row: dict[str, Any]) -> tuple[float, dict[str, Any]]:
    q_terms = terms(query)
    search_text = row.get("search_text") or row.get("text") or ""
    text_lower = search_text.lower()
    row_terms = Counter(terms(search_text))
    symbols = {str(s).lower() for s in row.get("symbols") or []}
    qualified = {str(s).lower() for s in row.get("qualified_symbols") or []}
    retrieval_keys = {str(s).lower() for s in row.get("retrieval_keys") or []}

    hits: list[str] = []
    total = 0.0
    for term in q_terms:
        term_score = 0.0
        if term in symbols:
            term_score += 6.0
        if term in qualified:
            term_score += 6.0
        if term in retrieval_keys:
            term_score += 4.0
        if term in row_terms:
            term_score += min(4.0, row_terms[term])
        if term in text_lower:
            term_score += 1.0
        if term_score:
            hits.append(term)
            total += term_score

    phrase = query.lower()
    if phrase in text_lower:
        total += 10.0
    if row.get("related_api_mappings"):
        total += 2.0
    return total, {"hits": sorted(set(hits)), "hit_count": len(set(hits))}


def main() -> None:
    parser = argparse.ArgumentParser(description="Run a lightweight lexical retrieval smoke test against v3 chunks.")
    parser.add_argument("--chunks", default="work/godot_rag/chunks/docs_chunks_v3.jsonl")
    parser.add_argument("--out", default="work/godot_rag/validation/retrieval_smoke_test.json")
    parser.add_argument("--top-k", type=int, default=5)
    parser.add_argument("--query", action="append", default=[])
    args = parser.parse_args()

    queries = args.query or DEFAULT_QUERIES
    chunks = load_jsonl(Path(args.chunks))
    results = []
    for query in queries:
        scored = []
        for row in chunks:
            row_score, details = score(query, row)
            if row_score > 0:
                scored.append((row_score, details, row))
        scored.sort(key=lambda item: item[0], reverse=True)
        top = []
        for row_score, details, row in scored[: args.top_k]:
            top.append(
                {
                    "score": row_score,
                    "chunk_id": row.get("chunk_id"),
                    "doc_type": row.get("doc_type"),
                    "title": row.get("title"),
                    "section": row.get("section"),
                    "source_url": row.get("source_url"),
                    "hits": details["hits"],
                    "symbols": (row.get("symbols") or [])[:20],
                    "related_api_mappings": row.get("related_api_mappings") or [],
                    "text_preview": re.sub(r"\s+", " ", row.get("text") or "")[:400],
                }
            )
        results.append({"query": query, "top_k": top, "passed": bool(top and top[0]["score"] > 0)})

    report = {
        "chunks": len(chunks),
        "queries": len(queries),
        "passed_queries": sum(1 for item in results if item["passed"]),
        "results": results,
    }
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))
    if report["passed_queries"] != report["queries"]:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
