#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import re
from collections import Counter
from pathlib import Path
from typing import Any


IDENT = r"@?[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)?(?:\(\))?"
IDENT_RE = re.compile(rf"^{IDENT}$")
RELATION_PATTERNS = [
    ("renamed", re.compile(rf"\b(?:Method|Property|Signal|Constant)\s+(?P<old>{IDENT})\s+renamed to\s+(?P<new>{IDENT})\b", re.I)),
    ("renamed", re.compile(rf"\b(?P<old>{IDENT})\s*(?:was\s+)?(?:inverted and\s+)?renamed to\s+(?P<new>{IDENT})\b", re.I)),
    ("renamed", re.compile(rf"\b(?P<old>{IDENT})\s+is now named\s+(?P<new>{IDENT})\b", re.I)),
    ("replaced_by", re.compile(rf"\b(?P<old>{IDENT})(?:\s+\w+)?\s+(?:was\s+)?replaced by\s+(?P<new>{IDENT})\b", re.I)),
    ("replaced_with", re.compile(rf"\b(?P<old>{IDENT})\s+(?:was\s+)?replaced with\s+(?P<new>{IDENT})\b", re.I)),
    ("is_now", re.compile(rf"\b(?P<old>{IDENT})\s+is now\s+(?P<new>{IDENT})\b", re.I)),
    ("changed_to", re.compile(rf"\b(?P<old>{IDENT})\s+(?:was\s+)?changed to\s+(?P<new>{IDENT})\b", re.I)),
]

STOP_TABLE_LINES = {
    "Rendering",
    "Scripting",
    "Physics",
    "Navigation",
    "Animation",
    "Networking",
    "Audio",
    "Import",
    "Editor",
    "Removed nodes",
    "Manually renaming methods, properties, signals and constants",
    "ArrayMesh resource compatibility breakage",
}

LOW_VALUE = {
    "Godot",
    "GDScript",
    "C",
    "C#",
    "The",
    "This",
    "Type",
    "You",
    "Warning",
    "Note",
    "Tip",
    "Change",
    "Method",
    "Property",
    "Signal",
    "Class",
    "Compatible",
    "Source",
    "Binary",
    "Introduced",
}


def load_jsonl(path: Path) -> list[dict[str, Any]]:
    rows: list[dict[str, Any]] = []
    with path.open(encoding="utf-8") as handle:
        for line in handle:
            if line.strip():
                rows.append(json.loads(line))
    return rows


def clean_token(token: str) -> str:
    return token.strip().strip("`'\".,:;()[]{}")


def token_is_api(token: str) -> bool:
    token = clean_token(token)
    if token in LOW_VALUE:
        return False
    if not IDENT_RE.fullmatch(token):
        return False
    return bool("_" in token or token.startswith("@") or token[:1].isupper() or token.endswith("()"))


def evidence_excerpt(text: str, start: int, end: int, radius: int = 180) -> str:
    left = max(0, start - radius)
    right = min(len(text), end + radius)
    excerpt = re.sub(r"\s+", " ", text[left:right]).strip()
    return excerpt[:500]


def add_mapping(
    mappings: dict[tuple[str, str, str, str], dict[str, Any]],
    *,
    old_api: str,
    new_api: str,
    mapping_type: str,
    row: dict[str, Any],
    evidence: str,
    confidence: float,
) -> None:
    old_api = clean_token(old_api)
    new_api = clean_token(new_api)
    if not old_api or not new_api or old_api == new_api:
        return
    if not token_is_api(old_api) or not token_is_api(new_api):
        return
    key = (old_api, new_api, mapping_type, row.get("chunk_id") or "")
    mappings[key] = {
        "old_api": old_api,
        "new_api": new_api,
        "mapping_type": mapping_type,
        "source_url": row.get("source_url") or "",
        "source_file": row.get("source_file") or "",
        "source_chunk_id": row.get("chunk_id") or "",
        "evidence_text": evidence,
        "confidence": confidence,
    }


def extract_old_new_table(row: dict[str, Any], mappings: dict[tuple[str, str, str, str], dict[str, Any]]) -> None:
    text = row.get("text") or ""
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    for i in range(len(lines) - 1):
        if lines[i].startswith("Old name") and lines[i + 1].startswith("New name"):
            tokens: list[str] = []
            for line in lines[i + 2 :]:
                if line in STOP_TABLE_LINES:
                    break
                if line.startswith("Comment"):
                    break
                if token_is_api(line):
                    tokens.append(clean_token(line))
                    continue
                if tokens and not token_is_api(line):
                    break
            for old_api, new_api in zip(tokens[0::2], tokens[1::2]):
                add_mapping(
                    mappings,
                    old_api=old_api,
                    new_api=new_api,
                    mapping_type="old_new_table",
                    row=row,
                    evidence=f"Old name (Godot 3.x): {old_api}; New name (Godot 4): {new_api}",
                    confidence=0.95,
                )


def extract_relation_sentences(row: dict[str, Any], mappings: dict[tuple[str, str, str, str], dict[str, Any]]) -> None:
    raw_text = row.get("text") or ""
    text = re.sub(r"\s+", " ", raw_text)
    for mapping_type, pattern in RELATION_PATTERNS:
        for match in pattern.finditer(text):
            add_mapping(
                mappings,
                old_api=match.group("old"),
                new_api=match.group("new"),
                mapping_type=mapping_type,
                row=row,
                evidence=evidence_excerpt(text, match.start(), match.end()),
                confidence=0.7,
            )


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract grounded Godot API migration mappings from migration chunks.")
    parser.add_argument("--chunks", default="work/godot_rag/chunks/docs_chunks_v2.jsonl")
    parser.add_argument("--out", default="work/godot_rag/catalog/api_mapping.jsonl")
    args = parser.parse_args()

    chunks_path = Path(args.chunks)
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    rows = load_jsonl(chunks_path)
    migration_rows = [
        row
        for row in rows
        if row.get("doc_type") == "migration"
        or row.get("is_migration_related")
        or "/migrating/" in (row.get("source_url") or "")
    ]

    mappings: dict[tuple[str, str, str, str], dict[str, Any]] = {}
    for row in migration_rows:
        extract_old_new_table(row, mappings)
        extract_relation_sentences(row, mappings)

    records = sorted(mappings.values(), key=lambda r: (r["old_api"].lower(), r["new_api"].lower(), r["source_chunk_id"]))
    with out_path.open("w", encoding="utf-8") as handle:
        for record in records:
            handle.write(json.dumps(record, ensure_ascii=False) + "\n")

    summary = {
        "input": str(chunks_path),
        "out": str(out_path),
        "migration_candidate_chunks": len(migration_rows),
        "mapping_records": len(records),
        "mapping_types": dict(Counter(record["mapping_type"] for record in records)),
        "unique_old_api": len({record["old_api"] for record in records}),
        "unique_new_api": len({record["new_api"] for record in records}),
    }
    out_path.with_suffix(".summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
