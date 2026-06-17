#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import re
from pathlib import Path


SOURCE_RE = re.compile(r"^# Source:\s+(\S+)", re.MULTILINE)
HEADING_RE = re.compile(r"^(#{1,6})\s+(.+?)\s*$", re.MULTILINE)


def source_url(text: str) -> str:
    match = SOURCE_RE.search(text)
    return match.group(1) if match else ""


def title_from_text(text: str, fallback: str) -> str:
    for match in HEADING_RE.finditer(text):
        title = match.group(2).strip()
        if not title.lower().startswith("source:"):
            return title
    return fallback


def strip_source_header(text: str) -> str:
    return SOURCE_RE.sub("", text, count=1).strip()


def section_blocks(text: str) -> list[tuple[str, str]]:
    matches = list(HEADING_RE.finditer(text))
    if not matches:
        return [("", text.strip())] if text.strip() else []

    blocks: list[tuple[str, str]] = []
    if matches[0].start() > 0:
        preface = text[: matches[0].start()].strip()
        if preface:
            blocks.append(("", preface))

    for i, match in enumerate(matches):
        start = match.start()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        heading = match.group(2).strip()
        body = text[start:end].strip()
        if body:
            blocks.append((heading, body))
    return blocks


def split_large_block(block: str, max_chars: int, overlap_chars: int) -> list[str]:
    if len(block) <= max_chars:
        return [block]

    chunks: list[str] = []
    start = 0
    while start < len(block):
        end = min(len(block), start + max_chars)
        window = block[start:end]
        if end < len(block):
            split_at = max(
                window.rfind("\n### "),
                window.rfind("\n## "),
                window.rfind("\n\n"),
                window.rfind(". "),
            )
            if split_at > max_chars * 0.45:
                end = start + split_at + (2 if window[split_at : split_at + 2] == ". " else 0)
                window = block[start:end]
        chunks.append(window.strip())
        if end >= len(block):
            break
        start = max(0, end - overlap_chars)
    return [chunk for chunk in chunks if chunk]


def chunk_document(text: str, max_chars: int, overlap_chars: int) -> list[dict]:
    body = re.sub(r"\n{3,}", "\n\n", strip_source_header(text)).strip()
    chunks: list[dict] = []
    for heading, block in section_blocks(body):
        for part in split_large_block(block, max_chars, overlap_chars):
            chunks.append({"heading": heading, "text": part})
    return chunks


def infer_doc_type(url: str, file_name: str) -> str:
    if "/classes/" in url or "classes__" in file_name:
        return "class_reference"
    if "/tutorials/migrating/" in url or "tutorials__migrating__" in file_name:
        return "migration"
    if "/tutorials/" in url or "tutorials__" in file_name:
        return "tutorial"
    if "/getting_started/" in url or "getting_started__" in file_name:
        return "getting_started"
    if "/engine_details/" in url or "engine_details__" in file_name:
        return "engine_details"
    return "docs"


def main() -> None:
    parser = argparse.ArgumentParser(description="Chunk crawled Godot docs into evidence JSONL.")
    parser.add_argument("--docs", default="outputs/godot_docs_full/pages")
    parser.add_argument("--out", default="work/godot_rag/chunks/docs_chunks.jsonl")
    parser.add_argument("--max-chars", type=int, default=2800)
    parser.add_argument("--overlap-chars", type=int, default=350)
    parser.add_argument("--limit", type=int, default=0)
    parser.add_argument("--progress-every", type=int, default=100)
    args = parser.parse_args()

    docs_dir = Path(args.docs)
    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    chunk_count = 0
    page_count = 0
    paths = sorted(docs_dir.glob("*.md"))
    if args.limit:
        paths = paths[: args.limit]

    with out_path.open("w", encoding="utf-8") as f:
        for path in paths:
            page_count += 1
            if args.progress_every and (page_count == 1 or page_count % args.progress_every == 0):
                print(f"chunking {page_count}/{len(paths)}: {path.name}", flush=True)
            raw = path.read_text(encoding="utf-8", errors="ignore")
            url = source_url(raw)
            title = title_from_text(strip_source_header(raw), path.stem)
            doc_type = infer_doc_type(url, path.name)
            for local_id, chunk in enumerate(chunk_document(raw, args.max_chars, args.overlap_chars)):
                text = chunk["text"].strip()
                if not text:
                    continue
                record = {
                    "chunk_id": f"{path.stem}:{local_id}",
                    "source_url": url,
                    "source_file": str(path),
                    "doc_type": doc_type,
                    "title": title,
                    "heading": chunk["heading"],
                    "char_count": len(text),
                    "text": text,
                }
                f.write(json.dumps(record, ensure_ascii=False) + "\n")
                chunk_count += 1

    summary = {
        "docs_dir": str(docs_dir),
        "out": str(out_path),
        "pages": page_count,
        "chunks": chunk_count,
        "max_chars": args.max_chars,
        "overlap_chars": args.overlap_chars,
    }
    summary_path = out_path.with_suffix(".summary.json")
    summary_path.write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
