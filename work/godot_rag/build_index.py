#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer
from tqdm import tqdm


def source_url(text: str) -> str:
    match = re.search(r"^# Source:\s+(\S+)", text, re.MULTILINE)
    return match.group(1) if match else ""


def chunk_text(text: str, chunk_chars: int, overlap_chars: int) -> list[str]:
    text = re.sub(r"\n{3,}", "\n\n", text).strip()
    if len(text) <= chunk_chars:
        return [text]

    chunks: list[str] = []
    start = 0
    while start < len(text):
        end = min(len(text), start + chunk_chars)
        window = text[start:end]
        if end < len(text):
            split_at = max(window.rfind("\n## "), window.rfind("\n# "), window.rfind("\n\n"))
            if split_at > chunk_chars * 0.55:
                end = start + split_at
                window = text[start:end]
        chunks.append(window.strip())
        if end >= len(text):
            break
        start = max(0, end - overlap_chars)
    return [chunk for chunk in chunks if chunk]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--docs", default="outputs/godot_docs_full/pages")
    parser.add_argument("--chunks-jsonl", default="")
    parser.add_argument("--out", default="work/godot_rag/index")
    parser.add_argument("--model", default="Qwen/Qwen3-Embedding-8B")
    parser.add_argument("--text-field", default="text", help="JSONL field to embed when --chunks-jsonl is used.")
    parser.add_argument("--chunk-chars", type=int, default=2800)
    parser.add_argument("--overlap-chars", type=int, default=350)
    parser.add_argument("--batch-size", type=int, default=16)
    args = parser.parse_args()

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)

    records = []
    if args.chunks_jsonl:
        chunks_path = Path(args.chunks_jsonl)
        for line in chunks_path.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            row = json.loads(line)
            records.append(
                {
                    "id": len(records),
                    "file": row.get("source_file", ""),
                    "url": row.get("source_url", ""),
                    "chunk_id": row.get("chunk_id", len(records)),
                    "text": row.get(args.text_field) or row["text"],
                    "metadata": {k: v for k, v in row.items() if k != "text"},
                }
            )
        page_count = len({r["file"] for r in records if r["file"]})
    else:
        docs_dir = Path(args.docs)
        for path in sorted(docs_dir.glob("*.md")):
            text = path.read_text(encoding="utf-8", errors="ignore")
            url = source_url(text)
            for i, chunk in enumerate(chunk_text(text, args.chunk_chars, args.overlap_chars)):
                records.append({"id": len(records), "file": str(path), "url": url, "chunk_id": i, "text": chunk})
        page_count = len(list(docs_dir.glob("*.md")))

    print(f"pages: {page_count}")
    print(f"chunks: {len(records)}")
    print(f"embedding model: {args.model}")

    model = SentenceTransformer(args.model, trust_remote_code=True)
    embeddings = model.encode(
        [r["text"] for r in tqdm(records, desc="embedding")],
        batch_size=args.batch_size,
        normalize_embeddings=True,
        show_progress_bar=False,
    )
    embeddings = np.asarray(embeddings, dtype="float32")

    index = faiss.IndexFlatIP(embeddings.shape[1])
    index.add(embeddings)
    faiss.write_index(index, str(out_dir / "docs.faiss"))
    (out_dir / "records.jsonl").write_text(
        "\n".join(json.dumps(r, ensure_ascii=False) for r in records) + "\n",
        encoding="utf-8",
    )
    (out_dir / "config.json").write_text(
        json.dumps(
            {
                "embedding_model": args.model,
                "chunks_jsonl": args.chunks_jsonl,
                "text_field": args.text_field,
                "chunk_chars": args.chunk_chars,
                "overlap_chars": args.overlap_chars,
                "chunks": len(records),
                "pages": page_count,
            },
            ensure_ascii=False,
            indent=2,
        ),
        encoding="utf-8",
    )
    print(f"saved: {out_dir}")


if __name__ == "__main__":
    main()
