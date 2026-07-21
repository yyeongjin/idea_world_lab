#!/usr/bin/env python3
"""Build a portable SQLite snapshot from collected Godot JSONL records."""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sqlite3
import sys
import zipfile
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import urlparse


TABLE_CONFIG = {
    "docs_chunks": {
        "id_field": "chunk_id",
        "select_raw_json": "SELECT raw_json FROM docs_chunks WHERE chunk_id = ?",
        "count_rows": "SELECT COUNT(*) FROM docs_chunks",
    },
    "api_mapping": {
        "id_field": "mapping_id",
        "select_raw_json": "SELECT raw_json FROM api_mapping WHERE mapping_id = ?",
        "count_rows": "SELECT COUNT(*) FROM api_mapping",
    },
    "label_prototypes": {
        "id_field": "prototype_id",
        "select_raw_json": (
            "SELECT raw_json FROM label_prototypes WHERE prototype_id = ?"
        ),
        "count_rows": "SELECT COUNT(*) FROM label_prototypes",
    },
    "validation_errors": {
        "id_field": None,
        "select_raw_json": None,
        "count_rows": "SELECT COUNT(*) FROM validation_errors",
    },
}

URL_PATTERN = re.compile(r"https?://[^\s'\"\\)]+")
RUNPOD_HOST_PATTERN = re.compile(r"[a-z0-9-]+(?:\.proxy)?\.runpod\.net", re.IGNORECASE)
TOKEN_PATTERN = re.compile(r"(?:nvapi-|rpa_)[A-Za-z0-9_-]+")
LOCAL_USER_PATH_PATTERN = re.compile(r"/Users/[^/\s]+/[A-Za-z0-9_./ -]+")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Build a versioned SQLite snapshot and verify JSONL provenance."
    )
    parser.add_argument("--jsonl-root", required=True, type=Path)
    parser.add_argument("--source-archive", required=True, type=Path)
    parser.add_argument("--state", type=Path)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--manifest", required=True, type=Path)
    return parser.parse_args()


def canonical_json(value: object) -> str:
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def sanitize_error_value(value: object) -> object:
    if isinstance(value, dict):
        return {key: sanitize_error_value(item) for key, item in value.items()}
    if isinstance(value, list):
        return [sanitize_error_value(item) for item in value]
    if not isinstance(value, str):
        return value
    sanitized = URL_PATTERN.sub("<redacted-url>", value)
    sanitized = RUNPOD_HOST_PATTERN.sub("<redacted-host>", sanitized)
    sanitized = TOKEN_PATTERN.sub("<redacted-token>", sanitized)
    return LOCAL_USER_PATH_PATTERN.sub("<redacted-local-path>", sanitized)


def sha256_bytes(payload: bytes) -> str:
    return hashlib.sha256(payload).hexdigest()


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for block in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(block)
    return digest.hexdigest()


def load_preserved_embeddings(
    database_path: Path,
) -> list[tuple[str, str, str, int, str, bytes, str]]:
    if not database_path.exists():
        return []
    connection = sqlite3.connect(database_path)
    try:
        exists = connection.execute(
            "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'record_embeddings'"
        ).fetchone()
        if not exists:
            return []
        return connection.execute(
            """SELECT table_name, record_id, embedding_model, dimensions,
            content_sha256, vector, indexed_at FROM record_embeddings"""
        ).fetchall()
    finally:
        connection.close()


def restore_embeddings(
    connection: sqlite3.Connection,
    rows: list[tuple[str, str, str, int, str, bytes, str]],
) -> Counter[str]:
    restored: Counter[str] = Counter()
    for table_name, record_id, model, dimensions, content_sha, vector, indexed_at in rows:
        table_config = TABLE_CONFIG.get(table_name)
        if not table_config or not table_config["select_raw_json"]:
            continue
        current = connection.execute(
            table_config["select_raw_json"],
            (record_id,),
        ).fetchone()
        if not current or sha256_bytes(current[0].encode("utf-8")) != content_sha:
            continue
        connection.execute(
            """INSERT INTO record_embeddings (
                table_name, record_id, embedding_model, dimensions,
                content_sha256, vector, indexed_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?)""",
            (table_name, record_id, model, dimensions, content_sha, vector, indexed_at),
        )
        restored[model] += 1
    return restored


def normalize_source_file(value: object) -> str | None:
    if not isinstance(value, str) or not value.strip():
        return None
    normalized = value.strip().replace("\\", "/")
    marker = "pages/"
    marker_index = normalized.find(marker)
    return normalized[marker_index:] if marker_index >= 0 else normalized


def source_url_from_markdown(payload: bytes) -> str | None:
    text = payload.decode("utf-8-sig", errors="replace")
    for line in text.splitlines()[:20]:
        if line.startswith("# Source:"):
            candidate = line.partition(":")[2].strip()
            return candidate or None
    return None


def load_sources(archive_path: Path) -> dict[str, dict[str, object]]:
    sources: dict[str, dict[str, object]] = {}
    with zipfile.ZipFile(archive_path) as archive:
        for name in sorted(archive.namelist()):
            normalized = normalize_source_file(name)
            if not normalized or not normalized.endswith(".md"):
                continue
            if name.startswith("__MACOSX/") or normalized in sources:
                continue
            payload = archive.read(name)
            source_url = source_url_from_markdown(payload)
            sources[normalized] = {
                "source_url": source_url,
                "source_host": urlparse(source_url).hostname if source_url else None,
                "archive_sha256": sha256_bytes(payload),
                "archive_bytes": len(payload),
            }
    return sources


def load_collector_status(state_path: Path | None) -> dict[str, str]:
    if not state_path or not state_path.exists():
        return {}
    state = json.loads(state_path.read_text(encoding="utf-8"))
    raw_statuses = state.get("per_file_status", {})
    if not isinstance(raw_statuses, dict):
        return {}
    statuses: dict[str, str] = {}
    for raw_file, raw_status in raw_statuses.items():
        source_file = normalize_source_file(raw_file)
        if source_file and isinstance(raw_status, str):
            statuses[source_file] = raw_status
    return statuses


def discover_jsonl(jsonl_root: Path) -> list[tuple[str, Path]]:
    discovered: list[tuple[str, Path]] = []
    for path in sorted(jsonl_root.rglob("*.jsonl")):
        table_name = path.parent.name
        if table_name in TABLE_CONFIG:
            discovered.append((table_name, path))
    if not discovered:
        raise RuntimeError(f"No supported JSONL files found under {jsonl_root}")
    return discovered


def record_source(record: dict[str, object]) -> tuple[str | None, str | None]:
    source_file = normalize_source_file(
        record.get("source_file") or record.get("_source_file")
    )
    declared_sha = record.get("source_sha256") or record.get("_source_sha256")
    if not isinstance(declared_sha, str) or not declared_sha.strip():
        declared_sha = None
    return source_file, declared_sha


def provenance_status(
    record: dict[str, object],
    source_file: str | None,
    declared_sha: str | None,
    source: dict[str, object] | None,
) -> str:
    if not source_file:
        return "missing_source_reference"
    if not source:
        return "missing_source"
    if not declared_sha:
        return "missing_declared_sha"
    if declared_sha != source["archive_sha256"]:
        return "sha256_mismatch"
    row_url = record.get("source_url")
    if isinstance(row_url, str) and row_url and row_url != source.get("source_url"):
        return "source_url_mismatch"
    return "verified"


def as_text(value: object) -> str | None:
    return value if isinstance(value, str) else None


def as_json(value: object, default: object) -> str:
    return canonical_json(default if value is None else value)


def insert_record(
    connection: sqlite3.Connection,
    table_name: str,
    record_id: str,
    record: dict[str, object],
    raw_json: str,
    source_file: str | None,
    declared_sha: str | None,
) -> None:
    if table_name == "docs_chunks":
        connection.execute(
            """INSERT OR REPLACE INTO docs_chunks VALUES (
                ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
            )""",
            (
                record_id,
                as_text(record.get("doc_version")),
                as_text(record.get("source_url")),
                source_file,
                declared_sha,
                as_text(record.get("doc_type")),
                as_text(record.get("symbol")),
                as_json(record.get("section_path"), []),
                as_text(record.get("heading")),
                as_text(record.get("content")),
                as_json(record.get("code_blocks"), []),
                as_json(record.get("language_tags"), []),
                as_json(record.get("godot_version_tags"), []),
                as_json(record.get("api_symbols"), []),
                record.get("token_count") if isinstance(record.get("token_count"), int) else None,
                as_json(record.get("metadata"), {}),
                raw_json,
            ),
        )
    elif table_name == "api_mapping":
        confidence = record.get("confidence")
        connection.execute(
            """INSERT OR REPLACE INTO api_mapping VALUES (
                ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
            )""",
            (
                record_id,
                as_text(record.get("source_api")),
                as_text(record.get("target_api")),
                as_text(record.get("change_type")),
                as_text(record.get("godot_from")),
                as_text(record.get("godot_to")),
                float(confidence) if isinstance(confidence, (int, float)) else None,
                as_json(record.get("evidence_chunk_ids"), []),
                as_json(record.get("match_terms"), []),
                as_text(record.get("notes")),
                as_json(record.get("negative_patterns"), []),
                source_file,
                declared_sha,
                raw_json,
            ),
        )
    elif table_name == "label_prototypes":
        connection.execute(
            """INSERT OR REPLACE INTO label_prototypes VALUES (
                ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
            )""",
            (
                record_id,
                as_text(record.get("label")),
                as_text(record.get("task_type")),
                as_text(record.get("input_pattern")),
                as_text(record.get("expected_finding")),
                as_text(record.get("recommended_action")),
                as_json(record.get("evidence_mapping_ids"), []),
                as_json(record.get("evidence_chunk_ids"), []),
                as_text(record.get("severity")),
                as_json(record.get("validator_rules"), {}),
                source_file,
                declared_sha,
                raw_json,
            ),
        )
    else:
        connection.execute(
            "INSERT OR REPLACE INTO validation_errors VALUES (?, ?, ?, ?)",
            (record_id, source_file, declared_sha, raw_json),
        )


def populate_fts(connection: sqlite3.Connection) -> None:
    connection.execute(
        """INSERT INTO docs_chunks_fts
        SELECT chunk_id, heading, content, symbol, api_symbols FROM docs_chunks"""
    )
    connection.execute(
        """INSERT INTO api_mapping_fts
        SELECT mapping_id, source_api, target_api, notes, match_terms FROM api_mapping"""
    )
    connection.execute(
        """INSERT INTO label_prototypes_fts
        SELECT prototype_id, label, input_pattern, expected_finding, recommended_action
        FROM label_prototypes"""
    )


def main() -> int:
    args = parse_args()
    schema_path = Path(__file__).with_name("schema.sql")
    sources = load_sources(args.source_archive)
    source_casefold = {source_file.casefold(): source_file for source_file in sources}
    collector_statuses = load_collector_status(args.state)
    jsonl_files = discover_jsonl(args.jsonl_root)
    preserved_embeddings = load_preserved_embeddings(args.output)

    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.manifest.parent.mkdir(parents=True, exist_ok=True)
    temporary_output = args.output.with_suffix(args.output.suffix + ".tmp")
    temporary_output.unlink(missing_ok=True)

    connection = sqlite3.connect(temporary_output)
    connection.executescript(schema_path.read_text(encoding="utf-8"))
    for source_file, source in sources.items():
        connection.execute(
            """INSERT INTO source_documents (
                source_file, source_url, source_host, archive_sha256,
                archive_bytes, collector_status
            ) VALUES (?, ?, ?, ?, ?, ?)""",
            (
                source_file,
                source["source_url"],
                source["source_host"],
                source["archive_sha256"],
                source["archive_bytes"],
                collector_statuses.get(source_file),
            ),
        )

    provenance_counts: Counter[str] = Counter()
    input_rows: Counter[str] = Counter()
    duplicate_rows: Counter[str] = Counter()
    source_record_counts: dict[str, Counter[str]] = defaultdict(Counter)
    seen_ids: dict[str, set[str]] = defaultdict(set)
    input_files: list[dict[str, object]] = []

    for table_name, path in jsonl_files:
        file_rows = 0
        with path.open("r", encoding="utf-8") as handle:
            for line_number, line in enumerate(handle, start=1):
                stripped = line.strip()
                if not stripped:
                    continue
                try:
                    record = json.loads(stripped)
                except json.JSONDecodeError as error:
                    raise RuntimeError(f"Invalid JSONL at {path.name}:{line_number}: {error}") from error
                if not isinstance(record, dict):
                    raise RuntimeError(f"Expected object at {path.name}:{line_number}")

                id_field = TABLE_CONFIG[table_name]["id_field"]
                if id_field:
                    raw_id = record.get(id_field)
                    if not isinstance(raw_id, str) or not raw_id.strip():
                        raise RuntimeError(f"Missing {id_field} at {path.name}:{line_number}")
                    record_id = raw_id.strip()
                else:
                    record_id = f"{path.name}:{line_number}:{sha256_bytes(stripped.encode())[:16]}"

                if record_id in seen_ids[table_name]:
                    duplicate_rows[table_name] += 1
                seen_ids[table_name].add(record_id)

                source_file, declared_sha = record_source(record)
                if source_file and source_file not in sources:
                    source_file = source_casefold.get(source_file.casefold(), source_file)
                source = sources.get(source_file) if source_file else None
                verification = provenance_status(record, source_file, declared_sha, source)
                source_url = source.get("source_url") if source else as_text(record.get("source_url"))
                source_host = source.get("source_host") if source else (
                    urlparse(source_url).hostname if source_url else None
                )
                stored_record = (
                    sanitize_error_value(record)
                    if table_name == "validation_errors"
                    else record
                )
                raw_json = canonical_json(stored_record)

                if source_file and not source:
                    connection.execute(
                        """INSERT OR IGNORE INTO source_documents (
                            source_file, source_url, source_host, archive_sha256,
                            archive_bytes, collector_status, verification_status
                        ) VALUES (?, ?, ?, NULL, NULL, NULL, 'missing_source')""",
                        (source_file, source_url, source_host),
                    )

                insert_record(
                    connection,
                    table_name,
                    record_id,
                    record,
                    raw_json,
                    source_file,
                    declared_sha,
                )
                connection.execute(
                    """INSERT OR REPLACE INTO record_provenance VALUES (
                        ?, ?, ?, ?, ?, ?, ?, ?
                    )""",
                    (
                        table_name,
                        record_id,
                        source_file,
                        source_url,
                        source_host,
                        declared_sha,
                        source.get("archive_sha256") if source else None,
                        verification,
                    ),
                )
                provenance_counts[verification] += 1
                input_rows[table_name] += 1
                file_rows += 1
                if source_file:
                    source_record_counts[source_file][table_name] += 1

        input_files.append(
            {
                "name": f"{path.parent.name}/{path.name}",
                "sha256": sha256_file(path),
                "rows": file_rows,
            }
        )

    for source_file, counts in source_record_counts.items():
        statuses = connection.execute(
            "SELECT verification_status FROM record_provenance WHERE source_file = ?",
            (source_file,),
        ).fetchall()
        source_verification = "verified" if statuses and all(
            row[0] == "verified" for row in statuses
        ) else "has_provenance_issue"
        connection.execute(
            """UPDATE source_documents SET
                docs_chunk_count = ?, api_mapping_count = ?, label_prototype_count = ?,
                verification_status = ? WHERE source_file = ?""",
            (
                counts["docs_chunks"],
                counts["api_mapping"],
                counts["label_prototypes"],
                source_verification,
                source_file,
            ),
        )

    archive_sha = sha256_file(args.source_archive)
    revision_payload = canonical_json(
        {"archive_sha256": archive_sha, "inputs": input_files}
    ).encode("utf-8")
    dataset_revision = sha256_bytes(revision_payload)
    restored_embeddings = restore_embeddings(connection, preserved_embeddings)
    metadata = {
        "schema_version": "2",
        "dataset_revision": dataset_revision,
        "source_archive_sha256": archive_sha,
        "source_document_count": str(len(sources)),
    }
    connection.executemany(
        "INSERT INTO dataset_meta (key, value) VALUES (?, ?)", metadata.items()
    )
    populate_fts(connection)
    connection.commit()
    connection.execute("PRAGMA optimize")
    connection.execute("VACUUM")
    connection.close()
    temporary_output.replace(args.output)

    stored_rows = {}
    verification_connection = sqlite3.connect(args.output)
    for table_name, table_config in TABLE_CONFIG.items():
        stored_rows[table_name] = verification_connection.execute(
            table_config["count_rows"]
        ).fetchone()[0]
    fts_rows = {
        "docs_chunks_fts": verification_connection.execute(
            "SELECT COUNT(*) FROM docs_chunks_fts"
        ).fetchone()[0],
        "api_mapping_fts": verification_connection.execute(
            "SELECT COUNT(*) FROM api_mapping_fts"
        ).fetchone()[0],
        "label_prototypes_fts": verification_connection.execute(
            "SELECT COUNT(*) FROM label_prototypes_fts"
        ).fetchone()[0],
    }
    embedding_rows = verification_connection.execute(
        "SELECT COUNT(*) FROM record_embeddings"
    ).fetchone()[0]
    embedding_models = {
        row[0]: {"rows": row[1], "dimensions": row[2]}
        for row in verification_connection.execute(
            """SELECT embedding_model, COUNT(*), MAX(dimensions)
            FROM record_embeddings GROUP BY embedding_model ORDER BY embedding_model"""
        ).fetchall()
    }
    verification_connection.close()

    manifest = {
        "schema_version": 2,
        "dataset_revision": dataset_revision,
        "source_archive": {
            "name": args.source_archive.name,
            "sha256": archive_sha,
            "markdown_files": len(sources),
        },
        "collector_status_counts": dict(sorted(Counter(collector_statuses.values()).items())),
        "inputs": input_files,
        "input_rows": dict(sorted(input_rows.items())),
        "stored_rows": stored_rows,
        "duplicate_record_ids": dict(sorted(duplicate_rows.items())),
        "provenance_verification": dict(sorted(provenance_counts.items())),
        "fts_rows": fts_rows,
        "embedding_index": {
            "rows": embedding_rows,
            "models": embedding_models,
            "restored_rows_by_model": dict(sorted(restored_embeddings.items())),
        },
        "sqlite": {
            "name": args.output.name,
            "bytes": args.output.stat().st_size,
            "sha256": sha256_file(args.output),
        },
    }
    args.manifest.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2, sort_keys=True) + "\n",
        encoding="utf-8",
    )
    print(json.dumps(manifest, ensure_ascii=False, indent=2, sort_keys=True))
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception as error:
        print(f"error: {error}", file=sys.stderr)
        raise
