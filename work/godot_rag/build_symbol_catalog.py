#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import re
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any


ANNOTATION_RE = re.compile(r"@[A-Za-z_]\w*")
CLASS_RE = re.compile(r"\b[A-Z][A-Za-z0-9_]*(?:2D|3D)?\b")
METHOD_RE = re.compile(r"\b([A-Za-z_]\w*)\s*\(")
PROPERTY_LINE_RE = re.compile(r"^[a-zA-Z_]\w*$")
CONSTANT_RE = re.compile(r"\b[A-Z][A-Z0-9_]{2,}\b")

LOW_VALUE = {
    "A",
    "AN",
    "AND",
    "API",
    "ARE",
    "AS",
    "BE",
    "BOOL",
    "BUILT",
    "BY",
    "CAN",
    "CLASS",
    "CODE",
    "CONST",
    "COPYRIGHT",
    "DEFAULT",
    "DESCRIPTION",
    "DOCS",
    "DOCUMENTATION",
    "ENGINE",
    "ENUM",
    "FALSE",
    "FLOAT",
    "FOR",
    "FROM",
    "GODOT",
    "IF",
    "IN",
    "INT",
    "IS",
    "IT",
    "METHOD",
    "METHODS",
    "NIL",
    "NOT",
    "NOTE",
    "OF",
    "ON",
    "OR",
    "PROPERTY",
    "PROPERTIES",
    "RETURN",
    "SELF",
    "SIGNAL",
    "SIGNALS",
    "STRING",
    "THE",
    "THIS",
    "TO",
    "TRUE",
    "VAR",
    "VOID",
    "WARNING",
    "WHEN",
    "WITH",
    "YOU",
}

METHOD_SKIP = {
    "if",
    "for",
    "while",
    "match",
    "return",
    "class",
    "func",
    "signal",
    "enum",
    "print",
}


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


def stable_list(values: set[str], limit: int | None = None) -> list[str]:
    out = sorted(values)
    return out[:limit] if limit else out


def add_entry(
    catalog: dict[tuple[str, str, str, str], dict[str, Any]],
    *,
    symbol: str,
    symbol_type: str,
    row: dict[str, Any],
    class_name: str = "",
    qualified_name: str = "",
    confidence: float = 0.5,
) -> None:
    symbol = symbol.strip()
    if not symbol:
        return
    if symbol.upper() in LOW_VALUE:
        return
    if len(symbol) < 2 and not symbol.startswith("@"):
        return

    if not qualified_name:
        qualified_name = f"{class_name}.{symbol}" if class_name and symbol != class_name else symbol
    key = (symbol_type, class_name, symbol, qualified_name)
    entry = catalog.setdefault(
        key,
        {
            "symbol": symbol,
            "symbol_type": symbol_type,
            "class_name": class_name or None,
            "qualified_name": qualified_name,
            "source_urls": set(),
            "source_files": set(),
            "related_chunks": set(),
            "doc_types": set(),
            "sections": set(),
            "frequency": 0,
            "confidence_sum": 0.0,
        },
    )
    entry["source_urls"].add(row.get("source_url") or "")
    entry["source_files"].add(row.get("source_file") or "")
    entry["related_chunks"].add(row.get("chunk_id") or "")
    entry["doc_types"].add(row.get("doc_type") or "")
    entry["sections"].add(row.get("section") or row.get("heading") or "")
    entry["frequency"] += 1
    entry["confidence_sum"] += confidence


def infer_symbol_type(symbol: str, row: dict[str, Any]) -> str:
    if symbol.startswith("@"):
        return "annotation"
    if row.get("class_name") and symbol == row.get("class_name"):
        return "class"
    if symbol.isupper() and len(symbol) > 2:
        return "constant"
    if "_" in symbol or symbol.endswith("()"):
        return "method"
    if symbol[:1].isupper():
        return "class"
    return "symbol"


def candidate_property_lines(text: str) -> list[str]:
    props: list[str] = []
    for raw in text.splitlines():
        line = raw.strip()
        if PROPERTY_LINE_RE.fullmatch(line) and line.lower() not in METHOD_SKIP:
            if "_" in line or line.islower():
                props.append(line)
    return props


def process_row(catalog: dict[tuple[str, str, str, str], dict[str, Any]], row: dict[str, Any]) -> None:
    text = row.get("text") or ""
    class_name = row.get("class_name") or ""
    member_type = row.get("member_type") or ""
    member_name = row.get("member_name") or ""

    if class_name:
        add_entry(catalog, symbol=class_name, symbol_type="class", class_name=class_name, row=row, confidence=1.0)

    if member_name and member_type:
        add_entry(
            catalog,
            symbol=member_name,
            symbol_type=member_type,
            class_name=class_name,
            qualified_name=f"{class_name}.{member_name}" if class_name else member_name,
            row=row,
            confidence=1.0,
        )

    for symbol in row.get("symbols") or []:
        symbol_type = infer_symbol_type(symbol, row)
        add_entry(catalog, symbol=symbol, symbol_type=symbol_type, class_name=class_name if symbol_type != "class" else "", row=row, confidence=0.65)

    for symbol in ANNOTATION_RE.findall(text):
        add_entry(catalog, symbol=symbol, symbol_type="annotation", row=row, confidence=0.9)

    if row.get("doc_type") == "class_reference":
        for symbol in CLASS_RE.findall(text):
            if symbol.upper() not in LOW_VALUE:
                add_entry(catalog, symbol=symbol, symbol_type="class", row=row, confidence=0.55)

        for symbol in METHOD_RE.findall(text):
            if symbol.lower() not in METHOD_SKIP:
                add_entry(
                    catalog,
                    symbol=symbol,
                    symbol_type="method",
                    class_name=class_name,
                    qualified_name=f"{class_name}.{symbol}" if class_name else symbol,
                    row=row,
                    confidence=0.6,
                )

        for symbol in candidate_property_lines(text):
            add_entry(
                catalog,
                symbol=symbol,
                symbol_type="property",
                class_name=class_name,
                qualified_name=f"{class_name}.{symbol}" if class_name else symbol,
                row=row,
                confidence=0.55,
            )

        for symbol in CONSTANT_RE.findall(text):
            if symbol.upper() not in LOW_VALUE:
                add_entry(catalog, symbol=symbol, symbol_type="constant", class_name=class_name, row=row, confidence=0.5)


def materialize(catalog: dict[tuple[str, str, str, str], dict[str, Any]]) -> list[dict[str, Any]]:
    rows: list[dict[str, Any]] = []
    for entry in catalog.values():
        frequency = int(entry["frequency"])
        evidence_count = len({c for c in entry["related_chunks"] if c})
        rows.append(
            {
                "symbol": entry["symbol"],
                "symbol_type": entry["symbol_type"],
                "class_name": entry["class_name"],
                "qualified_name": entry["qualified_name"],
                "source_urls": stable_list({v for v in entry["source_urls"] if v}, limit=20),
                "source_files": stable_list({v for v in entry["source_files"] if v}, limit=20),
                "related_chunks": stable_list({v for v in entry["related_chunks"] if v}),
                "doc_types": stable_list({v for v in entry["doc_types"] if v}),
                "sections": stable_list({v for v in entry["sections"] if v}),
                "frequency": frequency,
                "evidence_count": evidence_count,
                "confidence": round(float(entry["confidence_sum"]) / max(frequency, 1), 3),
            }
        )
    rows.sort(key=lambda r: (r["symbol_type"], r["qualified_name"], -r["evidence_count"]))
    return rows


def main() -> None:
    parser = argparse.ArgumentParser(description="Build a symbol catalog from postprocessed Godot docs chunks.")
    parser.add_argument("--chunks", default="work/godot_rag/chunks/docs_chunks_v2.jsonl")
    parser.add_argument("--out", default="work/godot_rag/catalog/symbol_catalog.jsonl")
    args = parser.parse_args()

    chunks_path = Path(args.chunks)
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    catalog: dict[tuple[str, str, str, str], dict[str, Any]] = {}
    rows = load_jsonl(chunks_path)
    for row in rows:
        process_row(catalog, row)

    records = materialize(catalog)
    with out_path.open("w", encoding="utf-8") as handle:
        for record in records:
            handle.write(json.dumps(record, ensure_ascii=False) + "\n")

    type_counts = Counter(record["symbol_type"] for record in records)
    summary = {
        "input": str(chunks_path),
        "out": str(out_path),
        "input_chunks": len(rows),
        "catalog_entries": len(records),
        "symbol_types": dict(type_counts),
        "entries_with_qualified_name": sum(1 for record in records if record.get("qualified_name")),
        "referenced_chunks": len({chunk for record in records for chunk in record.get("related_chunks", [])}),
    }
    summary_path = out_path.with_suffix(".summary.json")
    summary_path.write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
