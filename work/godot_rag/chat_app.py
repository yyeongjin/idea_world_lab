#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
from pathlib import Path

import faiss
import gradio as gr
import numpy as np
from openai import OpenAI
from sentence_transformers import SentenceTransformer


SYSTEM_PROMPT = """You are a Godot 4 documentation RAG assistant.
Answer in Korean by default.
Use only the retrieved official Godot documentation context.
If the context is insufficient, say what is missing instead of guessing.
When code is useful, provide Godot 4-compatible GDScript and mention relevant source URLs."""


def load_records(path: Path) -> list[dict]:
    return [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]


def build_context(records: list[dict]) -> str:
    parts = []
    for i, rec in enumerate(records, 1):
        parts.append(f"[{i}] URL: {rec['url']}\n{rec['text']}")
    return "\n\n---\n\n".join(parts)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--index", default="work/godot_rag/index")
    parser.add_argument("--embedding-model", default=None)
    parser.add_argument("--base-url", default="http://127.0.0.1:8000/v1")
    parser.add_argument("--model", default="Qwen/Qwen3.6-35B-A3B")
    parser.add_argument("--top-k", type=int, default=8)
    parser.add_argument("--port", type=int, default=7860)
    args = parser.parse_args()

    index_dir = Path(args.index)
    config = json.loads((index_dir / "config.json").read_text(encoding="utf-8"))
    embedding_model_name = args.embedding_model or config["embedding_model"]
    records = load_records(index_dir / "records.jsonl")
    index = faiss.read_index(str(index_dir / "docs.faiss"))
    embedder = SentenceTransformer(embedding_model_name, trust_remote_code=True)
    client = OpenAI(base_url=args.base_url, api_key="EMPTY")

    def ask(question: str, history: list[dict]) -> str:
        query_vec = embedder.encode([question], normalize_embeddings=True)
        query_vec = np.asarray(query_vec, dtype="float32")
        scores, ids = index.search(query_vec, args.top_k)
        hits = [records[int(idx)] | {"score": float(score)} for idx, score in zip(ids[0], scores[0]) if idx >= 0]
        context = build_context(hits)
        messages = [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": f"Question:\n{question}\n\nRetrieved official docs:\n{context}"},
        ]
        response = client.chat.completions.create(
            model=args.model,
            messages=messages,
            temperature=0.2,
            max_tokens=1600,
        )
        answer = response.choices[0].message.content or ""
        sources = "\n".join(f"- {hit['url']}" for hit in hits[:5])
        return answer + "\n\nSources:\n" + sources

    demo = gr.ChatInterface(fn=ask, type="messages", title="Godot 4 Official Docs RAG")
    demo.launch(server_name="0.0.0.0", server_port=args.port)


if __name__ == "__main__":
    main()
