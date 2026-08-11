#!/usr/bin/env python3

"""Read text source files from a Hugging Face Storage Bucket."""

from __future__ import annotations

import json
import re
import sys
from pathlib import PurePosixPath
from typing import Any

from huggingface_hub import HfFileSystem, list_bucket_tree


BUCKET_ID_PATTERN = re.compile(
    r"^[A-Za-z0-9](?:[A-Za-z0-9._-]*[A-Za-z0-9])?/[A-Za-z0-9](?:[A-Za-z0-9._-]*[A-Za-z0-9])?$"
)
MAX_LISTED_FILES = 5_000
MAX_SELECTED_FILES = 200
MAX_FILE_BYTES = 2_000_000
MAX_TOTAL_BYTES = 3_500_000


class RequestError(Exception):
    def __init__(self, message: str, status_code: int = 400) -> None:
        super().__init__(message)
        self.status_code = status_code


def validate_bucket_id(value: Any) -> str:
    bucket_id = str(value or "").strip()
    if not BUCKET_ID_PATTERN.fullmatch(bucket_id):
        raise RequestError("bucketId must use the namespace/name format")
    return bucket_id


def normalize_bucket_path(value: Any, *, allow_empty: bool) -> str:
    raw_path = str(value or "").strip().replace("\\", "/")
    if not raw_path:
        if allow_empty:
            return ""
        raise RequestError("bucket file path is required")
    if raw_path.startswith("/") or "\x00" in raw_path:
        raise RequestError("bucket file path must be relative")
    parts = PurePosixPath(raw_path).parts
    if not parts or any(part in {"", ".", ".."} for part in parts):
        raise RequestError("bucket file path contains an invalid segment")
    return "/".join(parts)


def serialize_time(value: Any) -> str | None:
    if value is None:
        return None
    isoformat = getattr(value, "isoformat", None)
    return isoformat() if callable(isoformat) else str(value)


def browse_directory(payload: dict[str, Any]) -> dict[str, Any]:
    bucket_id = validate_bucket_id(payload.get("bucketId"))
    prefix = normalize_bucket_path(payload.get("prefix"), allow_empty=True)
    token = str(payload.get("token") or "").strip() or None
    directories: list[dict[str, Any]] = []
    files: list[dict[str, Any]] = []

    for entry in list_bucket_tree(
        bucket_id,
        prefix=prefix or None,
        recursive=False,
        token=token,
    ):
        entry_type = getattr(entry, "type", None)
        if entry_type == "directory":
            directories.append(
                {
                    "path": entry.path,
                    "name": PurePosixPath(entry.path).name,
                    "modifiedAt": serialize_time(getattr(entry, "mtime", None)),
                    "uploadedAt": serialize_time(getattr(entry, "uploaded_at", None)),
                }
            )
        elif entry_type == "file":
            files.append(
                {
                    "path": entry.path,
                    "name": PurePosixPath(entry.path).name,
                    "size": int(entry.size),
                    "modifiedAt": serialize_time(entry.mtime),
                    "uploadedAt": serialize_time(entry.uploaded_at),
                    "loadable": int(entry.size) <= MAX_FILE_BYTES,
                }
            )

    return {
        "bucketId": bucket_id,
        "prefix": prefix,
        "directories": directories,
        "directoryCount": len(directories),
        "files": files,
        "fileCount": len(files),
    }


def list_files(payload: dict[str, Any]) -> dict[str, Any]:
    bucket_id = validate_bucket_id(payload.get("bucketId"))
    prefix = normalize_bucket_path(payload.get("prefix"), allow_empty=True)
    token = str(payload.get("token") or "").strip() or None
    files: list[dict[str, Any]] = []
    truncated = False

    for entry in list_bucket_tree(
        bucket_id,
        prefix=prefix or None,
        recursive=True,
        token=token,
    ):
        if getattr(entry, "type", None) != "file":
            continue
        if len(files) >= MAX_LISTED_FILES:
            truncated = True
            break
        files.append(
            {
                "path": entry.path,
                "size": int(entry.size),
                "xetHash": entry.xet_hash,
                "modifiedAt": serialize_time(entry.mtime),
                "uploadedAt": serialize_time(entry.uploaded_at),
                "loadable": int(entry.size) <= MAX_FILE_BYTES,
            }
        )

    return {
        "bucketId": bucket_id,
        "prefix": prefix,
        "files": files,
        "fileCount": len(files),
        "truncated": truncated,
        "limits": {
            "listedFiles": MAX_LISTED_FILES,
            "selectedFiles": MAX_SELECTED_FILES,
            "fileBytes": MAX_FILE_BYTES,
            "totalBytes": MAX_TOTAL_BYTES,
        },
    }


def load_source(payload: dict[str, Any]) -> dict[str, Any]:
    bucket_id = validate_bucket_id(payload.get("bucketId"))
    token = str(payload.get("token") or "").strip() or None
    raw_paths = payload.get("paths")
    if not isinstance(raw_paths, list) or not raw_paths:
        raise RequestError("select at least one bucket file")
    if len(raw_paths) > MAX_SELECTED_FILES:
        raise RequestError(f"select at most {MAX_SELECTED_FILES} bucket files")

    paths = list(dict.fromkeys(normalize_bucket_path(path, allow_empty=False) for path in raw_paths))
    filesystem = HfFileSystem(token=token)
    included: list[dict[str, Any]] = []
    skipped: list[dict[str, Any]] = []
    expanded_files: list[str] = []
    total_bytes = 0

    for file_path in paths:
        uri = f"hf://buckets/{bucket_id}/{file_path}"
        try:
            info = filesystem.info(uri)
        except FileNotFoundError:
            skipped.append({"path": file_path, "reason": "not found"})
            continue

        if info.get("type") != "file":
            skipped.append({"path": file_path, "reason": "not a file"})
            continue
        size = int(info.get("size") or 0)
        if size > MAX_FILE_BYTES:
            skipped.append({"path": file_path, "reason": "file exceeds the 2 MB limit"})
            continue
        if total_bytes + size > MAX_TOTAL_BYTES:
            skipped.append({"path": file_path, "reason": "selection exceeds the total size limit"})
            continue

        with filesystem.open(uri, "rb") as handle:
            content = handle.read(MAX_FILE_BYTES + 1)
        if len(content) > MAX_FILE_BYTES:
            skipped.append({"path": file_path, "reason": "file exceeds the 2 MB limit"})
            continue
        if b"\x00" in content:
            skipped.append({"path": file_path, "reason": "binary file"})
            continue
        try:
            text = content.decode("utf-8")
        except UnicodeDecodeError:
            skipped.append({"path": file_path, "reason": "not UTF-8 text"})
            continue

        total_bytes += len(content)
        included.append({"path": file_path, "size": len(content)})
        expanded_files.append(f"# source-flow-file: {file_path}\n{text}")

    if not included:
        raise RequestError("none of the selected bucket files could be loaded", 422)

    return {
        "bucketId": bucket_id,
        "sourceText": "\n\n".join(expanded_files),
        "included": included,
        "skipped": skipped,
        "totalBytes": total_bytes,
    }


def main() -> None:
    try:
        payload = json.load(sys.stdin)
        if not isinstance(payload, dict):
            raise RequestError("request body must be a JSON object")
        action = str(payload.get("action") or "").strip()
        if action == "browse":
            result = browse_directory(payload)
        elif action == "list":
            result = list_files(payload)
        elif action == "load":
            result = load_source(payload)
        else:
            raise RequestError("unsupported bucket action")
        json.dump({"ok": True, "result": result}, sys.stdout, ensure_ascii=False)
    except RequestError as error:
        json.dump(
            {"ok": False, "error": str(error), "statusCode": error.status_code},
            sys.stdout,
            ensure_ascii=False,
        )
        sys.exit(1)
    except Exception as error:  # SDK exceptions are returned without request secrets.
        json.dump(
            {"ok": False, "error": str(error), "statusCode": 502},
            sys.stdout,
            ensure_ascii=False,
        )
        sys.exit(1)


if __name__ == "__main__":
    main()
