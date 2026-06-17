#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import re
from collections import Counter
from pathlib import Path


CORE_API_TERMS = [
    "KinematicBody2D",
    "KinematicBody3D",
    "CharacterBody2D",
    "CharacterBody3D",
    "move_and_slide",
    "move_and_collide",
    "velocity",
    "yield",
    "await",
    "export var",
    "@export",
    "onready var",
    "@onready",
    "PoolStringArray",
    "PoolIntArray",
    "PoolRealArray",
    "PoolVector2Array",
    "PoolVector3Array",
    "PackedStringArray",
    "PackedInt32Array",
    "PackedFloat32Array",
    "PackedVector2Array",
    "PackedVector3Array",
]

def term_pattern(term: str) -> str:
    escaped = re.escape(term)
    if term.startswith("@"):
        return rf"(?<!\w){escaped}(?!\w)"
    if " " in term:
        return rf"(?<!\w){escaped}(?!\w)"
    return rf"(?<!\w){escaped}(?!\w)"


API_TERM_RE = re.compile("|".join(term_pattern(term) for term in sorted(CORE_API_TERMS, key=len, reverse=True)))


def has_structural_value(row: dict) -> bool:
    return bool(
        row.get("class_name")
        or row.get("member_name")
        or row.get("is_migration_related")
        or row.get("symbols")
    )


def normalize_text(text: str) -> str:
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def retrieval_keys(row: dict) -> list[str]:
    keys: list[str] = []
    for field in ["class_name", "member_name", "section", "doc_type", "title", "heading"]:
        value = row.get(field)
        if value and value not in keys:
            keys.append(str(value))
    for symbol in row.get("symbols") or []:
        if symbol not in keys:
            keys.append(symbol)
        if len(keys) >= 80:
            break
    return keys


def core_terms_in(text: str, symbols: list[str]) -> list[str]:
    found = set(API_TERM_RE.findall(text))
    for symbol in symbols:
        if symbol in CORE_API_TERMS:
            found.add(symbol)
    return sorted(found, key=lambda term: CORE_API_TERMS.index(term) if term in CORE_API_TERMS else 999)


def make_search_text(row: dict) -> str:
    parts = []
    for field in ["title", "heading", "class_name", "member_type", "member_name", "section"]:
        value = row.get(field)
        if value:
            parts.append(str(value))
    symbols = row.get("symbols") or []
    if symbols:
        parts.append(" ".join(symbols[:80]))
    parts.append(row["text"])
    return "\n".join(parts)


def api_window(text: str, term: str, window_chars: int) -> str | None:
    match = re.search(term_pattern(term), text)
    if not match:
        return None
    start = max(0, match.start() - window_chars)
    end = min(len(text), match.end() + window_chars)
    snippet = text[start:end]
    if start > 0:
        split = max(snippet.find("\n\n"), snippet.find("\n"))
        if split > 0:
            snippet = snippet[split:].lstrip()
    if end < len(text):
        split = max(snippet.rfind("\n\n"), snippet.rfind("\n"))
        if split > len(snippet) * 0.55:
            snippet = snippet[:split].rstrip()
    return normalize_text(snippet)


def make_focus_chunk(row: dict, term: str, snippet: str, focus_id: int) -> dict:
    symbols = row.get("symbols") or []
    if term not in symbols:
        symbols = [term] + symbols
    out = {
        **row,
        "chunk_id": f"{row['chunk_id']}::api_focus::{focus_id}",
        "parent_chunk_id": row["chunk_id"],
        "chunk_kind": "api_focus",
        "focus_term": term,
        "text": snippet,
        "char_count": len(snippet),
        "symbols": symbols[:80],
        "core_api_terms": core_terms_in(snippet, symbols),
        "retrieval_keys": retrieval_keys({**row, "symbols": symbols}),
        "postprocess_version": 3,
    }
    out["search_text"] = make_search_text(out)
    return out


def process_base(row: dict, min_chars: int) -> tuple[dict | None, str | None]:
    text = normalize_text(row.get("text", ""))
    row = dict(row)
    row["text"] = text
    row["char_count"] = len(text)
    row["chunk_kind"] = "base"
    row["core_api_terms"] = core_terms_in(text, row.get("symbols") or [])
    row["retrieval_keys"] = retrieval_keys(row)
    row["search_text"] = make_search_text(row)
    row["postprocess_version"] = 3

    if len(text) < min_chars and not has_structural_value(row):
        return None, "drop_short_v3"
    if len(text) < 80:
        return None, "drop_tiny_v3"
    return row, None


def canonical_class_name(row: dict) -> str | None:
    url = row.get("source_url") or ""
    if "/classes/class_%40gdscript.html" in url or "/classes/class_@gdscript.html" in url:
        return "@GDScript"
    if "/classes/class_%40globalscope.html" in url or "/classes/class_@globalscope.html" in url:
        return "@GlobalScope"
    name = row.get("class_name")
    if name and re.fullmatch(r"@?[A-Z][A-Za-z0-9]*", name):
        return name
    return None


def main() -> None:
    parser = argparse.ArgumentParser(description="Create v3 RAG chunks with focused API evidence windows.")
    parser.add_argument("--input", default="work/godot_rag/chunks/docs_chunks_v2.jsonl")
    parser.add_argument("--out", default="work/godot_rag/chunks/docs_chunks_v3.jsonl")
    parser.add_argument("--min-chars", type=int, default=160)
    parser.add_argument("--focus-window-chars", type=int, default=900)
    parser.add_argument("--max-focus-per-base", type=int, default=4)
    args = parser.parse_args()

    in_path = Path(args.input)
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    counts: Counter[str] = Counter()
    doc_types: Counter[str] = Counter()
    chunk_kinds: Counter[str] = Counter()
    core_terms: Counter[str] = Counter()

    rows = [json.loads(line) for line in in_path.read_text(encoding="utf-8").splitlines() if line.strip()]
    class_by_url: dict[str, str] = {}
    for row in rows:
        if row.get("doc_type") != "class_reference":
            continue
        url = row.get("source_url") or ""
        if not url or url in class_by_url:
            continue
        name = canonical_class_name(row)
        if name:
            class_by_url[url] = name

    with out_path.open("w", encoding="utf-8") as dst:
        for raw in rows:
            counts["input"] += 1
            if raw.get("doc_type") == "class_reference":
                canonical = class_by_url.get(raw.get("source_url") or "")
                if canonical:
                    raw["class_name"] = canonical
            base, reason = process_base(raw, args.min_chars)
            if base is None:
                counts[reason or "dropped"] += 1
                continue

            counts["base_output"] += 1
            doc_types[base.get("doc_type") or ""] += 1
            chunk_kinds["base"] += 1
            for term in base["core_api_terms"]:
                core_terms[term] += 1
            dst.write(json.dumps(base, ensure_ascii=False) + "\n")

            focus_terms = base["core_api_terms"][: args.max_focus_per_base]
            for focus_id, term in enumerate(focus_terms):
                snippet = api_window(base["text"], term, args.focus_window_chars)
                if not snippet or len(snippet) < 120:
                    continue
                focus = make_focus_chunk(base, term, snippet, focus_id)
                counts["api_focus_output"] += 1
                chunk_kinds["api_focus"] += 1
                doc_types[focus.get("doc_type") or ""] += 1
                core_terms[term] += 1
                dst.write(json.dumps(focus, ensure_ascii=False) + "\n")

    summary = {
        "input": str(in_path),
        "out": str(out_path),
        "min_chars": args.min_chars,
        "focus_window_chars": args.focus_window_chars,
        "max_focus_per_base": args.max_focus_per_base,
        "counts": dict(counts),
        "doc_types": dict(doc_types),
        "chunk_kinds": dict(chunk_kinds),
        "core_terms": dict(core_terms),
    }
    summary_path = out_path.with_suffix(".summary.json")
    summary_path.write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
