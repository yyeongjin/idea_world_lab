#!/usr/bin/env python3
from __future__ import annotations

import json
from pathlib import Path

from crawl_godot_static import extract_article, fetch, filename_for


OUT = Path("outputs/godot_docs_full")


def fetch_missing(url: str) -> dict:
    dest = OUT / "pages" / filename_for(url)
    response = fetch(url, timeout=40)
    title, markdown = extract_article(response.text)
    if len(markdown.strip()) < 40:
        markdown = response.text
    body = f"# Source: {url}\n\n"
    if title and not markdown.lstrip().startswith("# "):
        body += f"# {title}\n\n"
    body += markdown.strip() + "\n"
    dest.write_text(body, encoding="utf-8")
    return {"url": url, "file": str(dest), "status": "fetched_searchindex", "bytes": dest.stat().st_size}


def main() -> int:
    missing = [line for line in (OUT / "missing_from_searchindex.txt").read_text().splitlines() if line]
    results = []
    for url in missing:
        try:
            row = fetch_missing(url)
        except Exception as exc:
            row = {"url": url, "status": "failed", "error": repr(exc)}
        print(row["status"], url, flush=True)
        results.append(row)

    manifest_by_url = {}
    if (OUT / "manifest.json").exists():
        for row in json.loads((OUT / "manifest.json").read_text(encoding="utf-8")):
            manifest_by_url[row["url"]] = row
    for row in results:
        if row["status"] != "failed":
            manifest_by_url[row["url"]] = row
    failed = [row for row in results if row["status"] == "failed"]
    manifest = sorted(manifest_by_url.values(), key=lambda row: row["url"])
    statuses = {}
    for row in manifest:
        statuses[row["status"]] = statuses.get(row["status"], 0) + 1
    summary = {
        "base": "https://docs.godotengine.org/en/stable",
        "searchindex_target_count": len((OUT / "searchindex_urls.txt").read_text().splitlines()),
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
