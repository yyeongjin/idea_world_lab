#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import re
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any


IDENT_RE = re.compile(r"@?[A-Za-z_][A-Za-z0-9_]*(?:2D|3D)?")
ANNOTATION_RE = re.compile(r"@[A-Za-z_]\w*")
CLASS_URL_RE = re.compile(r"/classes/class_([^/#]+)\.html")

REJECTED_TERMS = {
    "A",
    "ACTION",
    "AN",
    "AND",
    "API",
    "ARE",
    "AS",
    "AUTHORS",
    "BE",
    "BUT",
    "BY",
    "CLAIM",
    "CODE",
    "CONNECTION",
    "CONTRACT",
    "COPYRIGHT",
    "DAMAGES",
    "DEFAULT",
    "DESCRIPTION",
    "DESCRIPTIONS",
    "DOCS",
    "DOCUMENTATION",
    "ENGINE",
    "EVENT",
    "EXPRESS",
    "FALSE",
    "FITNESS",
    "FOR",
    "FROM",
    "GODOT",
    "HOLDERS",
    "IF",
    "IMPLIED",
    "IN",
    "INCLUDING",
    "IS",
    "IT",
    "KIND",
    "LEARN",
    "LICENSE",
    "LIMITED",
    "MERCHANTABILITY",
    "METHOD",
    "METHODS",
    "MIT",
    "NEXT",
    "NONINFRINGEMENT",
    "NOT",
    "NOTE",
    "OF",
    "ON",
    "OR",
    "OTHER",
    "OUT",
    "PARTICULAR",
    "PERMISSION",
    "PREVIOUS",
    "PROPERTY",
    "PROPERTIES",
    "PROVIDED",
    "PURPOSE",
    "RETURN",
    "RETURNS",
    "SEE",
    "SHALL",
    "SIGNAL",
    "SIGNALS",
    "SINCE",
    "SOFTWARE",
    "THE",
    "THIS",
    "TIP",
    "TO",
    "TRUE",
    "TYPE",
    "USE",
    "WARNING",
    "WARRANTIES",
    "WARRANTY",
    "WHEN",
    "WHETHER",
    "WITH",
    "WITHOUT",
    "YOU",
    "Your",
    "There",
    "Use",
    "See",
    "Tip",
    "Returns",
    "Descriptions",
    "Description",
}

TRUSTED_SYMBOL_LIST_SECTIONS = {
    "description",
    "methods",
    "properties",
    "signals",
    "constants",
    "enumerations",
    "method_description",
    "property_description",
    "signal_description",
    "constructor_description",
    "operator_description",
    "theme_properties",
}

SYNTAX_PATTERNS = {
    "@export": re.compile(r"@export\b"),
    "@onready": re.compile(r"@onready\b"),
    "@tool": re.compile(r"@tool\b"),
    "@rpc": re.compile(r"@rpc\b"),
    "await": re.compile(r"\bawait\b"),
    "yield": re.compile(r"\byield\b"),
    "export var": re.compile(r"\bexport\s+var\b"),
    "onready var": re.compile(r"\bonready\s+var\b"),
    "class_name": re.compile(r"\bclass_name\b"),
    "extends": re.compile(r"\bextends\b"),
    "func": re.compile(r"\bfunc\b"),
    "signal": re.compile(r"\bsignal\b"),
    "super()": re.compile(r"\bsuper\s*\("),
    "set:": re.compile(r"\bset\s*:"),
    "get:": re.compile(r"\bget\s*:"),
    "setget": re.compile(r"\bsetget\b"),
}


def load_jsonl(path: Path) -> list[dict[str, Any]]:
    rows: list[dict[str, Any]] = []
    with path.open(encoding="utf-8") as handle:
        for line in handle:
            if line.strip():
                rows.append(json.loads(line))
    return rows


def write_jsonl(path: Path, rows: list[dict[str, Any]]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as handle:
        for row in rows:
            handle.write(json.dumps(row, ensure_ascii=False) + "\n")


def unique(values: list[str]) -> list[str]:
    seen: set[str] = set()
    out: list[str] = []
    for value in values:
        value = str(value).strip()
        if value and value not in seen:
            seen.add(value)
            out.append(value)
    return out


def is_rejected(term: str) -> bool:
    if not term:
        return True
    if term in REJECTED_TERMS or term.upper() in REJECTED_TERMS:
        return True
    if len(term) < 2 and not term.startswith("@"):
        return True
    if term.isupper() and len(term) > 8 and "_" not in term:
        return True
    return False


def normalize_class_slug(slug: str) -> str:
    slug = slug.replace("%40", "@").strip("_")
    special = {
        "gdscript": "GDScript",
        "globalscope": "GlobalScope",
        "aabb": "AABB",
        "aescontext": "AESContext",
        "dtlsserver": "DTLSServer",
        "enetconnection": "ENetConnection",
        "enetmultiplayerpeer": "ENetMultiplayerPeer",
        "enetpacketpeer": "ENetPacketPeer",
        "gdextension": "GDExtension",
        "gltfdocument": "GLTFDocument",
        "gltfstate": "GLTFState",
        "httpclient": "HTTPClient",
        "httprequest": "HTTPRequest",
        "json": "JSON",
        "jsonrpc": "JSONRPC",
        "os": "OS",
        "rdtextureformat": "RDTextureFormat",
        "udpserver": "UDPServer",
        "upnp": "UPNP",
    }
    if slug.startswith("@"):
        return "@" + "".join(part.capitalize() for part in slug[1:].split("_") if part)
    if slug in special:
        return special[slug]
    name = "".join(part.capitalize() if part else "" for part in slug.split("_"))
    name = re.sub(r"2d$", "2D", name)
    name = re.sub(r"3d$", "3D", name)
    return name


def compact_class_key(value: str) -> str:
    return re.sub(r"[^a-z0-9@]", "", value.lower())


def class_slug_from_row(row: dict[str, Any]) -> str | None:
    url = row.get("source_url") or ""
    match = CLASS_URL_RE.search(url)
    if match:
        return match.group(1)
    return None


def build_canonical_class_names(chunks: list[dict[str, Any]]) -> dict[str, str]:
    canonical: dict[str, str] = {}
    for row in chunks:
        slug = class_slug_from_row(row)
        candidate = row.get("class_name")
        if not slug or not candidate:
            continue
        if compact_class_key(slug.replace("%40", "@")) == compact_class_key(candidate):
            canonical[slug] = candidate
    return canonical


def class_name_from_source(row: dict[str, Any], canonical_classes: dict[str, str] | None = None) -> str | None:
    slug = class_slug_from_row(row)
    if slug:
        if canonical_classes and slug in canonical_classes:
            return canonical_classes[slug]
        return normalize_class_slug(slug)
    return row.get("class_name")


def add_catalog_entry(
    catalog: dict[tuple[str, str, str], dict[str, Any]],
    *,
    symbol: str,
    symbol_type: str,
    row: dict[str, Any],
    class_name: str | None = None,
    qualified_name: str | None = None,
    source_kind: str,
) -> None:
    if is_rejected(symbol) and source_kind != "class_reference.class_name":
        return
    if not qualified_name:
        qualified_name = f"{class_name}.{symbol}" if class_name and class_name != symbol else symbol
    key = (symbol_type, class_name or "", qualified_name)
    entry = catalog.setdefault(
        key,
        {
            "symbol": symbol,
            "symbol_type": symbol_type,
            "class_name": class_name,
            "qualified_name": qualified_name,
            "source_kind": source_kind,
            "source_urls": set(),
            "related_chunks": set(),
            "sections": set(),
            "frequency": 0,
        },
    )
    entry["source_urls"].add(row.get("source_url") or "")
    entry["related_chunks"].add(row.get("chunk_id") or "")
    entry["sections"].add(row.get("section") or row.get("heading") or "")
    entry["frequency"] += 1


def materialize_catalog(catalog: dict[tuple[str, str, str], dict[str, Any]]) -> list[dict[str, Any]]:
    rows: list[dict[str, Any]] = []
    for entry in catalog.values():
        rows.append(
            {
                "symbol": entry["symbol"],
                "symbol_type": entry["symbol_type"],
                "class_name": entry["class_name"],
                "qualified_name": entry["qualified_name"],
                "source_kind": entry["source_kind"],
                "source_urls": sorted(v for v in entry["source_urls"] if v)[:20],
                "related_chunks": sorted(v for v in entry["related_chunks"] if v),
                "sections": sorted(v for v in entry["sections"] if v),
                "frequency": entry["frequency"],
                "evidence_count": len({v for v in entry["related_chunks"] if v}),
            }
        )
    rows.sort(key=lambda r: (r["symbol_type"], r["qualified_name"]))
    return rows


def build_trusted_api_catalog(chunks: list[dict[str, Any]], canonical_classes: dict[str, str]) -> list[dict[str, Any]]:
    catalog: dict[tuple[str, str, str], dict[str, Any]] = {}
    for row in chunks:
        if row.get("doc_type") != "class_reference":
            continue
        class_name = class_name_from_source(row, canonical_classes)
        if class_name:
            add_catalog_entry(
                catalog,
                symbol=class_name,
                symbol_type="class",
                class_name=class_name,
                qualified_name=class_name,
                row=row,
                source_kind="class_reference.class_name",
            )
        member_name = row.get("member_name")
        member_type = row.get("member_type")
        if class_name and member_name and member_type in {"method", "property", "signal", "constant"}:
            add_catalog_entry(
                catalog,
                symbol=member_name,
                symbol_type=member_type,
                class_name=class_name,
                qualified_name=f"{class_name}.{member_name}",
                row=row,
                source_kind=f"class_reference.{member_type}",
            )
        if class_name and (row.get("section") in TRUSTED_SYMBOL_LIST_SECTIONS):
            for symbol in row.get("symbols") or []:
                if symbol == class_name or symbol.startswith("@") or is_rejected(symbol):
                    continue
                if "_" in symbol and re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", symbol):
                    symbol_type = "constant" if symbol.isupper() else "member"
                    add_catalog_entry(
                        catalog,
                        symbol=symbol,
                        symbol_type=symbol_type,
                        class_name=class_name,
                        qualified_name=f"{class_name}.{symbol}",
                        row=row,
                        source_kind="class_reference.symbol_list",
                    )
    return materialize_catalog(catalog)


def build_syntax_catalog(chunks: list[dict[str, Any]]) -> list[dict[str, Any]]:
    catalog: dict[str, dict[str, Any]] = {}
    for row in chunks:
        text = row.get("text") or ""
        for symbol, pattern in SYNTAX_PATTERNS.items():
            if not pattern.search(text):
                continue
            entry = catalog.setdefault(
                symbol,
                {
                    "symbol": symbol,
                    "symbol_type": "syntax",
                    "source_kind": "gdscript_or_migration_text",
                    "source_urls": set(),
                    "related_chunks": set(),
                    "frequency": 0,
                },
            )
            entry["source_urls"].add(row.get("source_url") or "")
            entry["related_chunks"].add(row.get("chunk_id") or "")
            entry["frequency"] += len(pattern.findall(text))
        for annotation in ANNOTATION_RE.findall(text):
            if is_rejected(annotation):
                continue
            entry = catalog.setdefault(
                annotation,
                {
                    "symbol": annotation,
                    "symbol_type": "annotation",
                    "source_kind": "annotation_pattern",
                    "source_urls": set(),
                    "related_chunks": set(),
                    "frequency": 0,
                },
            )
            entry["source_urls"].add(row.get("source_url") or "")
            entry["related_chunks"].add(row.get("chunk_id") or "")
            entry["frequency"] += 1
    rows = []
    for entry in catalog.values():
        rows.append(
            {
                "symbol": entry["symbol"],
                "symbol_type": entry["symbol_type"],
                "source_kind": entry["source_kind"],
                "source_urls": sorted(v for v in entry["source_urls"] if v)[:20],
                "related_chunks": sorted(v for v in entry["related_chunks"] if v),
                "frequency": entry["frequency"],
                "evidence_count": len({v for v in entry["related_chunks"] if v}),
            }
        )
    rows.sort(key=lambda r: r["symbol"])
    return rows


def normalize_mapping(record: dict[str, Any]) -> dict[str, Any]:
    return {
        "old_api": record.get("old_api"),
        "new_api": record.get("new_api"),
        "change_type": record.get("change_type") or record.get("mapping_type"),
        "mapping_type": record.get("mapping_type"),
        "source_url": record.get("source_url"),
        "source_chunk_id": record.get("source_chunk_id"),
        "confidence": record.get("confidence"),
        "evidence_text": record.get("evidence_text"),
    }


def token_set(text: str) -> set[str]:
    return set(IDENT_RE.findall(text))


def contains_api(text: str, api: str) -> bool:
    if not api:
        return False
    if " " in api:
        return api in text
    return bool(re.search(rf"(?<![\w@]){re.escape(api)}(?!\w)", text))


def compact_metadata_line(label: str, values: list[str] | str | None) -> str:
    if not values:
        return ""
    if isinstance(values, list):
        values = ", ".join(unique(values))
    return f"{label}: {values}"


def build_keyword_index(records: list[dict[str, Any]], field: str = "related_chunks") -> dict[str, list[str]]:
    index: dict[str, set[str]] = defaultdict(set)
    for record in records:
        keys = [record.get("symbol"), record.get("qualified_name"), record.get("old_api"), record.get("new_api")]
        for key in keys:
            if not key:
                continue
            chunks = record.get(field) or []
            if isinstance(chunks, str):
                chunks = [chunks]
            for chunk_id in chunks:
                if chunk_id:
                    index[key].add(chunk_id)
                    index[key.lower()].add(chunk_id)
    return {key: sorted(values) for key, values in sorted(index.items())}


def make_search_text(row: dict[str, Any]) -> str:
    lines = [
        compact_metadata_line("title", row.get("title")),
        compact_metadata_line("doc_type", row.get("doc_type")),
        compact_metadata_line("section", row.get("section") or row.get("heading")),
        compact_metadata_line("class", row.get("class_name")),
        compact_metadata_line("member", row.get("member_name")),
        compact_metadata_line("trusted_api_symbols", row.get("trusted_api_symbols") or []),
        compact_metadata_line("trusted_qualified_symbols", row.get("trusted_qualified_symbols") or []),
        compact_metadata_line("syntax_symbols", row.get("syntax_symbols") or []),
        compact_metadata_line("mentioned_symbols", row.get("mentioned_symbols") or []),
        compact_metadata_line("migration_old_api", [m.get("old_api") for m in row.get("migration_mappings") or [] if m.get("old_api")]),
        compact_metadata_line("migration_new_api", [m.get("new_api") for m in row.get("migration_mappings") or [] if m.get("new_api")]),
        "",
        row.get("text") or "",
    ]
    return "\n".join(line for line in lines if line != "").strip()


def split_jsonl(path: Path, max_bytes: int) -> list[Path]:
    parts = []
    for old in path.parent.glob(f"{path.stem}.part-*.jsonl"):
        old.unlink()
    if path.stat().st_size <= max_bytes:
        return parts
    part_no = 0
    size = 0
    handle = None
    try:
        with path.open("rb") as src:
            for line in src:
                if handle is None or (size and size + len(line) > max_bytes):
                    if handle:
                        handle.close()
                    part_path = path.parent / f"{path.stem}.part-{part_no:03d}.jsonl"
                    parts.append(part_path)
                    handle = part_path.open("wb")
                    part_no += 1
                    size = 0
                handle.write(line)
                size += len(line)
    finally:
        if handle:
            handle.close()
    return parts


def main() -> None:
    parser = argparse.ArgumentParser(description="Build v3.1 Godot RAG artifacts with trust-tiered metadata.")
    parser.add_argument("--chunks", default="work/godot_rag/chunks/docs_chunks_v2.jsonl")
    parser.add_argument("--api-mapping", default="work/godot_rag/catalog/api_mapping.jsonl")
    parser.add_argument("--out-chunks", default="work/godot_rag/chunks/docs_chunks_v3_1.jsonl")
    parser.add_argument("--catalog-dir", default="work/godot_rag/catalog_v3_1")
    parser.add_argument("--validation-dir", default="work/godot_rag/validation_v3_1")
    parser.add_argument("--split-max-mb", type=int, default=90)
    args = parser.parse_args()

    chunks_path = Path(args.chunks)
    mapping_path = Path(args.api_mapping)
    out_chunks_path = Path(args.out_chunks)
    catalog_dir = Path(args.catalog_dir)
    validation_dir = Path(args.validation_dir)
    catalog_dir.mkdir(parents=True, exist_ok=True)
    validation_dir.mkdir(parents=True, exist_ok=True)
    out_chunks_path.parent.mkdir(parents=True, exist_ok=True)

    chunks = load_jsonl(chunks_path)
    mappings = [normalize_mapping(row) for row in load_jsonl(mapping_path)]
    canonical_classes = build_canonical_class_names(chunks)
    trusted_catalog = build_trusted_api_catalog(chunks, canonical_classes)
    syntax_catalog = build_syntax_catalog(chunks)

    trusted_by_chunk: dict[str, list[str]] = defaultdict(list)
    trusted_qualified_by_chunk: dict[str, list[str]] = defaultdict(list)
    trusted_symbols = {row["symbol"] for row in trusted_catalog}
    trusted_qualified = {row["qualified_name"] for row in trusted_catalog if row.get("qualified_name")}
    for record in trusted_catalog:
        for chunk_id in record.get("related_chunks") or []:
            trusted_by_chunk[chunk_id].append(record["symbol"])
            trusted_qualified_by_chunk[chunk_id].append(record["qualified_name"])

    syntax_by_chunk: dict[str, list[str]] = defaultdict(list)
    syntax_symbols = {row["symbol"] for row in syntax_catalog}
    for record in syntax_catalog:
        for chunk_id in record.get("related_chunks") or []:
            syntax_by_chunk[chunk_id].append(record["symbol"])

    mapping_terms = {m.get("old_api") for m in mappings if m.get("old_api")} | {m.get("new_api") for m in mappings if m.get("new_api")}
    mappings_by_chunk: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for mapping in mappings:
        if mapping.get("source_chunk_id"):
            mappings_by_chunk[mapping["source_chunk_id"]].append(mapping)

    mention_index: dict[str, set[str]] = defaultdict(set)
    keyword_records: list[dict[str, Any]] = []
    v31_rows: list[dict[str, Any]] = []
    counters: Counter[str] = Counter()

    for row in chunks:
        chunk_id = row.get("chunk_id") or ""
        text = row.get("text") or ""
        canonical_class_name = class_name_from_source(row, canonical_classes) if row.get("doc_type") == "class_reference" else row.get("class_name")
        tokens = token_set(text)
        original_symbols = set(row.get("symbols") or [])

        trusted_api_symbols = unique(trusted_by_chunk.get(chunk_id, []))
        trusted_qualified_symbols = unique(trusted_qualified_by_chunk.get(chunk_id, []))
        syntax_for_chunk = unique(syntax_by_chunk.get(chunk_id, []))

        mentioned = sorted((tokens | original_symbols) & (trusted_symbols | syntax_symbols | mapping_terms))
        mentioned = [
            value
            for value in mentioned
            if value not in trusted_api_symbols
            and value not in syntax_for_chunk
            and (value in trusted_symbols or value in syntax_symbols or value in mapping_terms or not is_rejected(value))
        ]

        migration_mappings: list[dict[str, Any]] = []
        seen_mappings: set[tuple[str, str, str]] = set()
        for mapping in mappings:
            direct = mapping.get("source_chunk_id") == chunk_id
            text_hit = contains_api(text, mapping.get("old_api") or "") or contains_api(text, mapping.get("new_api") or "")
            symbol_hit = mapping.get("old_api") in trusted_api_symbols or mapping.get("new_api") in trusted_api_symbols
            symbol_hit = symbol_hit or mapping.get("old_api") in syntax_for_chunk or mapping.get("new_api") in syntax_for_chunk
            if direct or text_hit or symbol_hit:
                key = (mapping.get("old_api") or "", mapping.get("new_api") or "", mapping.get("source_chunk_id") or "")
                if key not in seen_mappings:
                    seen_mappings.add(key)
                    migration_mappings.append(mapping)
        migration_mappings = migration_mappings[:30]

        rejected_terms = sorted(value for value in original_symbols if is_rejected(value))
        rejected_terms = [value for value in rejected_terms if value not in trusted_symbols and value not in syntax_symbols and value not in mapping_terms]
        candidate_terms = sorted(
            value
            for value in original_symbols
            if value not in trusted_symbols
            and value not in syntax_symbols
            and value not in mapping_terms
            and value not in rejected_terms
            and not is_rejected(value)
        )[:80]

        retrieval_keys = unique(
            [
                row.get("doc_type") or "",
                canonical_class_name or "",
                row.get("member_name") or "",
                *trusted_api_symbols,
                *trusted_qualified_symbols,
                *syntax_for_chunk,
                *[m.get("old_api") or "" for m in migration_mappings],
                *[m.get("new_api") or "" for m in migration_mappings],
                *mentioned,
            ]
        )
        retrieval_keys = [
            key
            for key in retrieval_keys
            if key in trusted_symbols
            or key in trusted_qualified
            or key in syntax_symbols
            or key in mapping_terms
            or key in mentioned
            or key == (row.get("doc_type") or "")
        ]

        out = dict(row)
        out.pop("symbols", None)
        out["class_name"] = canonical_class_name
        out["trusted_api_symbols"] = trusted_api_symbols
        out["trusted_qualified_symbols"] = trusted_qualified_symbols
        out["syntax_symbols"] = syntax_for_chunk
        out["migration_mappings"] = migration_mappings
        out["mentioned_symbols"] = mentioned
        out["candidate_terms"] = candidate_terms
        out["rejected_terms"] = rejected_terms[:80]
        out["retrieval_keys"] = retrieval_keys
        out["search_text"] = make_search_text(out)
        out["search_char_count"] = len(out["search_text"])
        out["postprocess_version"] = "3.1"
        v31_rows.append(out)

        for symbol in mentioned:
            mention_index[symbol].add(chunk_id)
        keyword_records.extend(
            [
                {"symbol": symbol, "related_chunks": [chunk_id]} for symbol in trusted_api_symbols + syntax_for_chunk + mentioned
            ]
        )
        for mapping in migration_mappings:
            keyword_records.append({"old_api": mapping.get("old_api"), "new_api": mapping.get("new_api"), "related_chunks": [chunk_id]})

        counters["chunks"] += 1
        counters["chunks_with_trusted_api_symbols"] += bool(trusted_api_symbols)
        counters["chunks_with_syntax_symbols"] += bool(syntax_for_chunk)
        counters["chunks_with_migration_mappings"] += bool(migration_mappings)
        counters["chunks_with_mentioned_symbols"] += bool(mentioned)
        counters["chunks_with_candidate_terms"] += bool(candidate_terms)
        counters["chunks_with_rejected_terms"] += bool(rejected_terms)

    write_jsonl(catalog_dir / "trusted_api_catalog.jsonl", trusted_catalog)
    write_jsonl(catalog_dir / "syntax_catalog.jsonl", syntax_catalog)
    write_jsonl(catalog_dir / "api_mapping.jsonl", mappings)

    keyword_index = build_keyword_index([*trusted_catalog, *syntax_catalog, *keyword_records])
    (catalog_dir / "keyword_index.json").write_text(
        json.dumps({"keys": keyword_index, "summary": {"keyword_keys": len(keyword_index)}}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    (catalog_dir / "mention_index.json").write_text(
        json.dumps({key: sorted(values) for key, values in sorted(mention_index.items())}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    write_jsonl(out_chunks_path, v31_rows)

    parts = split_jsonl(out_chunks_path, args.split_max_mb * 1024 * 1024)
    summary = {
        "input": str(chunks_path),
        "out": str(out_chunks_path),
        "source_chunks": len(chunks),
        "output_chunks": len(v31_rows),
        "trusted_api_catalog_entries": len(trusted_catalog),
        "syntax_catalog_entries": len(syntax_catalog),
        "api_mapping_records": len(mappings),
        "mention_index_keys": len(mention_index),
        "keyword_keys": len(keyword_index),
        "split_parts": [str(path) for path in parts],
        "counts": dict(counters),
    }
    out_chunks_path.with_suffix(".summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    (catalog_dir / "v3_1.summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
