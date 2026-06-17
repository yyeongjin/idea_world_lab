#!/usr/bin/env python3
from __future__ import annotations

import concurrent.futures
import json
import re
import shutil
import time
from pathlib import Path

from crawl_godot_static import BASE, extract_article, fetch, filename_for


OLD = Path("/tmp/godot-docs-crawled")
LOG = Path("/tmp/crawl_godot.log")
OUT = Path("outputs/godot_docs_full")
MAX_WORKERS = 12


def source_url(path: Path) -> str | None:
    text = path.read_text(encoding="utf-8", errors="ignore")[:500]
    match = re.search(r"# Source: (https://docs\.godotengine\.org/en/stable/\S+?\.html)", text)
    return match.group(1) if match else None


def failed_urls() -> set[str]:
    if not LOG.exists():
        return set()
    urls = set()
    for line in LOG.read_text(encoding="utf-8", errors="ignore").splitlines():
        match = re.search(r"FAIL: (https://docs\.godotengine\.org/en/stable/\S+?\.html)", line)
        if match:
            urls.add(match.group(1))
    return urls


def copy_old_pages() -> dict[str, dict]:
    pages = OUT / "pages"
    pages.mkdir(parents=True, exist_ok=True)
    by_url: dict[str, dict] = {}
    for old_file in OLD.glob("*.md"):
        url = source_url(old_file)
        if not url:
            continue
        dest = pages / filename_for(url)
        if not dest.exists() or dest.stat().st_size < old_file.stat().st_size:
            shutil.copy2(old_file, dest)
        by_url[url] = {
            "url": url,
            "file": str(dest),
            "status": "copied_old",
            "bytes": dest.stat().st_size,
        }
    return by_url


def fetch_one(url: str) -> dict:
    dest = OUT / "pages" / filename_for(url)
    if dest.exists() and dest.stat().st_size > 100:
        return {"url": url, "file": str(dest), "status": "exists", "bytes": dest.stat().st_size}
    for attempt in range(1, 5):
        try:
            response = fetch(url, timeout=40)
            title, markdown = extract_article(response.text)
            if len(markdown.strip()) < 80:
                raise ValueError("empty article body")
            body = f"# Source: {url}\n\n"
            if title and not markdown.lstrip().startswith("# "):
                body += f"# {title}\n\n"
            body += markdown
            dest.write_text(body, encoding="utf-8")
            return {
                "url": url,
                "file": str(dest),
                "status": "fetched",
                "bytes": dest.stat().st_size,
                "title": title,
            }
        except Exception as exc:
            if attempt == 4:
                return {"url": url, "file": str(dest), "status": "failed", "error": repr(exc)}
            time.sleep(attempt * 2)
    return {"url": url, "file": str(dest), "status": "failed", "error": "unknown"}


def main() -> int:
    if not OLD.exists():
        raise SystemExit(f"missing old crawl folder: {OLD}")
    by_url = copy_old_pages()
    failures = failed_urls()
    targets = sorted(url for url in failures if url not in by_url)
    print(f"old copied urls: {len(by_url)}", flush=True)
    print(f"failed urls in log: {len(failures)}", flush=True)
    print(f"missing targets to refetch: {len(targets)}", flush=True)

    results: list[dict] = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=MAX_WORKERS) as pool:
        future_to_url = {pool.submit(fetch_one, url): url for url in targets}
        for i, future in enumerate(concurrent.futures.as_completed(future_to_url), 1):
            row = future.result()
            results.append(row)
            if i % 10 == 0 or row["status"] == "failed":
                counts: dict[str, int] = {}
                for item in results:
                    counts[item["status"]] = counts.get(item["status"], 0) + 1
                print(f"{i}/{len(targets)} {counts}", flush=True)

    for row in results:
        by_url[row["url"]] = row

    manifest = sorted(by_url.values(), key=lambda item: item["url"])
    failed = [row for row in manifest if row["status"] == "failed"]
    statuses: dict[str, int] = {}
    for row in manifest:
        statuses[row["status"]] = statuses.get(row["status"], 0) + 1
    summary = {
        "base": BASE,
        "original_reported_target_count": 1566,
        "collected_url_count": len(manifest),
        "page_file_count": len(list((OUT / "pages").glob("*.md"))),
        "failed_count": len(failed),
        "statuses": statuses,
    }
    (OUT / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    (OUT / "failed.json").write_text(json.dumps(failed, ensure_ascii=False, indent=2), encoding="utf-8")
    (OUT / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    (OUT / "urls.txt").write_text("\n".join(row["url"] for row in manifest) + "\n", encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2), flush=True)
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
