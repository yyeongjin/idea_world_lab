#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import re
from collections import Counter
from pathlib import Path


NOISE_LINES = {
    "",
    "🔗",
    "Edit on GitHub",
    "Learn how to contribute!",
    "Learn how to contribute",
    "Previous",
    "Next",
    "User-contributed notes",
    "Copy to clipboard",
}

NOISE_PREFIXES = (
    "Godot Engine 4.",
    "All classes",
    "© Copyright",
    "Built with Sphinx",
)

SYMBOL_RE = re.compile(
    r"""
    @[_A-Za-z]\w*
    | \b[A-Z][A-Za-z0-9_]*(?:2D|3D)?\b
    | \b[a-z_]\w*(?:\s*\(\))?
    """,
    re.VERBOSE,
)

LOW_VALUE_SYMBOLS = {
    "a",
    "an",
    "and",
    "are",
    "as",
    "at",
    "be",
    "bool",
    "by",
    "can",
    "class",
    "const",
    "default",
    "enum",
    "false",
    "float",
    "for",
    "from",
    "if",
    "in",
    "int",
    "is",
    "it",
    "its",
    "method",
    "methods",
    "description",
    "descriptions",
    "nil",
    "not",
    "of",
    "on",
    "or",
    "property",
    "properties",
    "return",
    "self",
    "signal",
    "signals",
    "static",
    "str",
    "string",
    "the",
    "this",
    "to",
    "true",
    "var",
    "void",
    "when",
    "with",
    "all",
    "allows",
    "api",
    "apply",
    "copy",
    "current",
    "defaults",
    "demo",
    "enumerations",
    "example",
    "extra",
    "gdscript",
    "inherits",
    "maximum",
    "minimum",
    "modifies",
    "must",
    "note",
    "only",
    "otherwise",
    "please",
    "returns",
    "see",
    "sets",
    "since",
    "snapping",
    "they",
    "tutorials",
    "using",
    "vector",
    "warning",
    "you",
}

SECTION_MARKERS = {
    "Description": "description",
    "Properties": "properties",
    "Methods": "methods",
    "Signals": "signals",
    "Enumerations": "enumerations",
    "Constants": "constants",
    "Property Descriptions": "property_description",
    "Method Descriptions": "method_description",
    "Signal Descriptions": "signal_description",
    "Constructor Descriptions": "constructor_description",
    "Operator Descriptions": "operator_description",
    "Theme Properties": "theme_properties",
}

MIGRATION_TERMS = (
    "renamed to",
    "replaced by",
    "replaced with",
    "changed to",
    "removed",
    "deprecated",
    "migrating",
    "migration",
    "upgrading",
    "Godot 3",
    "Godot 4",
    "export var",
    "yield",
    "await",
    "KinematicBody",
)


def clean_text(text: str) -> str:
    lines: list[str] = []
    for raw_line in text.replace("\r\n", "\n").replace("\r", "\n").split("\n"):
        line = raw_line.strip()
        normalized_line = line.lstrip("#- ").strip()
        if normalized_line.startswith("User-contributed notes"):
            break
        if normalized_line.startswith("Please read the"):
            break
        if not line:
            lines.append("")
            continue
        if line in NOISE_LINES or normalized_line in NOISE_LINES:
            continue
        if any(line.startswith(prefix) for prefix in NOISE_PREFIXES):
            continue
        if line.startswith("Previous ") or line.startswith("Next "):
            continue
        lines.append(raw_line)
    cleaned = "\n".join(lines)
    cleaned = cleaned.replace("", "").replace("🔗", "")
    cleaned = re.sub(r"\n{3,}", "\n\n", cleaned)
    return cleaned.strip()


def class_name_from_record(record: dict, text: str) -> str | None:
    for line in text.splitlines()[:40]:
        stripped = line.strip()
        if re.fullmatch(r"@?[A-Z][A-Za-z0-9]*", stripped):
            return stripped
    url = record.get("source_url", "")
    match = re.search(r"/classes/class_(.+?)\.html$", url)
    if match:
        return normalize_class_slug(match.group(1))
    file_name = Path(record.get("source_file", "")).name
    match = re.search(r"classes__class_(.+?)__[0-9a-f]+\.md$", file_name)
    if match:
        return normalize_class_slug(match.group(1))
    return None


def normalize_class_slug(slug: str) -> str:
    slug = slug.replace("%40", "@").replace("_40", "@")
    if slug.startswith("__40"):
        slug = "@" + slug.removeprefix("__40")
    slug = slug.strip("_")
    if slug.startswith("@"):
        return "@" + "".join(part.capitalize() for part in slug[1:].split("_"))
    special = {
        "gdscript": "GDScript",
        "globalscope": "GlobalScope",
        "aabb": "AABB",
        "aescontext": "AESContext",
        "csgbox3d": "CSGBox3D",
        "csgcombiner3d": "CSGCombiner3D",
        "csgcylinder3d": "CSGCylinder3D",
        "csgmesh3d": "CSGMesh3D",
        "csgpolygon3d": "CSGPolygon3D",
        "csgprimitive3d": "CSGPrimitive3D",
        "csgshape3d": "CSGShape3D",
        "csgsphere3d": "CSGSphere3D",
        "csgtorus3d": "CSGTorus3D",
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
        "webrtcpeerconnection": "WebRTCPeerConnection",
        "websocketpeer": "WebSocketPeer",
        "websocketmultiplayerpeer": "WebSocketMultiplayerPeer",
    }
    if slug in special:
        return special[slug]
    if match := re.fullmatch(r"([a-z]+)(2d|3d)", slug):
        return match.group(1).capitalize() + match.group(2).upper()
    return "".join(part.capitalize() if part else "" for part in slug.split("_"))


def infer_section(text: str, current_heading: str) -> str | None:
    candidates = [current_heading.strip()] if current_heading else []
    candidates.extend(line.strip() for line in text.splitlines()[:30])
    for candidate in candidates:
        if candidate in SECTION_MARKERS:
            return SECTION_MARKERS[candidate]
    for marker, section in SECTION_MARKERS.items():
        if f"\n{marker}\n" in f"\n{text}\n":
            return section
    return None


def infer_member(section: str | None, text: str) -> tuple[str | None, str | None]:
    if section in {"method_description", "methods"}:
        match = re.search(r"\b([a-zA-Z_]\w*)\s*\(", text)
        if match:
            return "method", match.group(1)
    if section in {"property_description", "properties"}:
        for line in text.splitlines()[:25]:
            stripped = line.strip()
            if re.fullmatch(r"[a-z_]\w*", stripped) and stripped not in LOW_VALUE_SYMBOLS:
                return "property", stripped
    if section in {"signals", "signal_description"}:
        match = re.search(r"\b([a-zA-Z_]\w*)\s*\(", text)
        if match:
            return "signal", match.group(1)
    return None, None


def extract_symbols(text: str, class_name: str | None = None) -> list[str]:
    symbols: list[str] = []
    seen: set[str] = set()
    if class_name:
        seen.add(class_name)
        symbols.append(class_name)

    for raw in SYMBOL_RE.findall(text):
        symbol = re.sub(r"\s+", "", raw.strip())
        symbol = symbol.removesuffix("()") if symbol.endswith("()") else symbol
        if not symbol or symbol in seen:
            continue
        if symbol.lower() in LOW_VALUE_SYMBOLS:
            continue
        if len(symbol) < 3 and not symbol.startswith("@"):
            continue
        if symbol[0].islower() and "_" not in symbol and symbol not in {"await", "yield"}:
            continue
        seen.add(symbol)
        symbols.append(symbol)
        if len(symbols) >= 64:
            break
    return symbols


def is_api_only_short_chunk(text: str, symbols: list[str]) -> bool:
    if len(text) >= 120:
        return False
    if len(symbols) >= 2:
        return True
    return bool(symbols and re.fullmatch(r"[\s\w@().:<>,/-]+", text))


def normalize_title(record: dict, class_name: str | None) -> str:
    title = record.get("title") or ""
    source_file = record.get("source_file", "")
    if class_name:
        return class_name
    if title and not re.search(r"__[0-9a-f]{8}$", title):
        return title
    stem = Path(source_file).stem
    stem = re.sub(r"__[0-9a-f]{8}$", "", stem)
    return stem.replace("__", "/")


def process_record(record: dict, min_chars: int) -> tuple[dict | None, str | None]:
    if "404" in record.get("source_url", "") or "/404" in record.get("source_file", ""):
        return None, "drop_404"

    text = clean_text(record.get("text", ""))
    class_name = class_name_from_record(record, text) if record.get("doc_type") == "class_reference" else None
    section = infer_section(text, record.get("heading", ""))
    member_type, member_name = infer_member(section, text)
    symbols = extract_symbols(text, class_name)

    if len(text) < min_chars and not is_api_only_short_chunk(text, symbols):
        return None, "drop_short"

    if not text:
        return None, "drop_empty"

    is_migration_related = record.get("doc_type") == "migration" or any(term in text for term in MIGRATION_TERMS)
    out = dict(record)
    out["text"] = text
    out["char_count"] = len(text)
    out["title"] = normalize_title(record, class_name)
    out["heading"] = record.get("heading") or section or ""
    out["symbols"] = symbols
    out["class_name"] = class_name
    out["section"] = section
    out["member_type"] = member_type
    out["member_name"] = member_name
    out["is_migration_related"] = is_migration_related
    out["postprocess_version"] = 2
    return out, None


def main() -> None:
    parser = argparse.ArgumentParser(description="Clean and enrich Godot docs chunks for RAG.")
    parser.add_argument("--input", default="work/godot_rag/chunks/docs_chunks.jsonl")
    parser.add_argument("--out", default="work/godot_rag/chunks/docs_chunks_v2.jsonl")
    parser.add_argument("--min-chars", type=int, default=120)
    parser.add_argument("--progress-every", type=int, default=1000)
    args = parser.parse_args()

    in_path = Path(args.input)
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    counters: Counter[str] = Counter()
    doc_types: Counter[str] = Counter()
    sections: Counter[str] = Counter()
    migration_related = 0

    with in_path.open(encoding="utf-8") as src, out_path.open("w", encoding="utf-8") as dst:
        for i, line in enumerate(src, 1):
            if args.progress_every and i % args.progress_every == 0:
                print(f"processed {i}", flush=True)
            counters["input"] += 1
            record = json.loads(line)
            processed, reason = process_record(record, args.min_chars)
            if processed is None:
                counters[reason or "dropped"] += 1
                continue
            counters["output"] += 1
            doc_types[processed.get("doc_type") or ""] += 1
            sections[processed.get("section") or ""] += 1
            if processed["is_migration_related"]:
                migration_related += 1
            dst.write(json.dumps(processed, ensure_ascii=False) + "\n")

    summary = {
        "input": str(in_path),
        "out": str(out_path),
        "min_chars": args.min_chars,
        "counts": dict(counters),
        "doc_types": dict(doc_types),
        "sections": dict(sections),
        "migration_related_chunks": migration_related,
    }
    summary_path = out_path.with_suffix(".summary.json")
    summary_path.write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
