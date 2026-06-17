#!/usr/bin/env python3
from __future__ import annotations

import concurrent.futures
import hashlib
import json
import re
import sys
import time
import urllib.parse
import xml.etree.ElementTree as ET
from pathlib import Path

import requests
from bs4 import BeautifulSoup, NavigableString, Tag


BASE = "https://docs.godotengine.org/en/stable"
OUT = Path("outputs/godot_docs_stable")
OLD = Path("/tmp/godot-docs-crawled")
LOG = Path("/tmp/crawl_godot.log")
MAX_WORKERS = 10


def fetch(url: str, timeout: int = 30) -> requests.Response:
    headers = {"User-Agent": "Codex docs archival crawler (+local user request)"}
    response = requests.get(url, headers=headers, timeout=timeout)
    response.raise_for_status()
    return response


def discover_from_sitemap() -> list[str]:
    candidates = [
        f"{BASE}/sitemap.xml",
        "https://docs.godotengine.org/sitemap.xml",
    ]
    urls: set[str] = set()
    seen_sitemaps: set[str] = set()
    queue = list(candidates)
    while queue:
        sitemap_url = queue.pop(0)
        if sitemap_url in seen_sitemaps:
            continue
        seen_sitemaps.add(sitemap_url)
        try:
            response = fetch(sitemap_url)
        except Exception as exc:
            print(f"warn: sitemap failed {sitemap_url}: {exc}", file=sys.stderr)
            continue
        root = ET.fromstring(response.content)
        ns = ""
        if root.tag.startswith("{"):
            ns = root.tag.split("}", 1)[0] + "}"
        for loc in root.findall(f".//{ns}loc"):
            if loc.text:
                url = loc.text.strip()
                if url.endswith(".xml") and "docs.godotengine.org" in url:
                    queue.append(url)
                elif url.startswith(BASE) and url.endswith(".html"):
                    urls.add(url)
    return sorted(urls)


def discover_from_index() -> list[str]:
    urls: set[str] = set()
    queue = [f"{BASE}/index.html"]
    seen: set[str] = set()
    while queue and len(seen) < 2500:
        url = queue.pop(0)
        if url in seen:
            continue
        seen.add(url)
        try:
            html = fetch(url, timeout=20).text
        except Exception:
            continue
        soup = BeautifulSoup(html, "html.parser")
        for a in soup.find_all("a", href=True):
            href = urllib.parse.urljoin(url, a["href"]).split("#", 1)[0]
            if href.startswith(BASE) and href.endswith(".html"):
                if href not in urls:
                    urls.add(href)
                    queue.append(href)
    return sorted(urls)


def failed_from_old_log() -> list[str]:
    if not LOG.exists():
        return []
    urls: set[str] = set()
    for line in LOG.read_text(encoding="utf-8", errors="ignore").splitlines():
        match = re.search(r"FAIL: (https://docs\.godotengine\.org/en/stable/\S+\.html)", line)
        if match:
            urls.add(match.group(1))
    return sorted(urls)


def filename_for(url: str) -> str:
    path = urllib.parse.urlparse(url).path
    rel = path.removeprefix("/en/stable/").removesuffix(".html")
    safe = re.sub(r"[^a-zA-Z0-9._-]+", "__", rel).strip("_")
    digest = hashlib.sha1(url.encode("utf-8")).hexdigest()[:8]
    return f"{safe}__{digest}.md"


def node_text(node: Tag | NavigableString, depth: int = 0) -> str:
    if isinstance(node, NavigableString):
        return str(node)
    if not isinstance(node, Tag):
        return ""
    name = node.name.lower()
    if name in {"script", "style", "noscript", "svg", "button"}:
        return ""
    if name in {"h1", "h2", "h3", "h4", "h5", "h6"}:
        level = int(name[1])
        text = inline_text(node)
        return "\n\n" + ("#" * level) + " " + text + "\n\n" if text else ""
    if name == "p":
        text = inline_text(node)
        return f"\n\n{text}\n\n" if text else ""
    if name == "br":
        return "\n"
    if name in {"pre"}:
        code = node.get_text("\n").strip("\n")
        return f"\n\n```\n{code}\n```\n\n" if code else ""
    if name == "table":
        return table_text(node)
    if name in {"ul", "ol"}:
        ordered = name == "ol"
        lines: list[str] = []
        for i, li in enumerate(node.find_all("li", recursive=False), 1):
            item = clean_spaces(node_text(li).strip())
            if item:
                prefix = f"{i}. " if ordered else "- "
                lines.append(prefix + item.replace("\n\n", "\n  "))
        return "\n\n" + "\n".join(lines) + "\n\n" if lines else ""
    if name == "li":
        return "".join(node_text(child, depth + 1) for child in node.children)
    if name in {"div", "section", "article", "main", "blockquote", "dd", "dt"}:
        return "".join(node_text(child, depth + 1) for child in node.children)
    return "".join(node_text(child, depth + 1) for child in node.children)


def inline_text(node: Tag) -> str:
    pieces: list[str] = []
    for child in node.children:
        if isinstance(child, NavigableString):
            pieces.append(str(child))
        elif isinstance(child, Tag):
            name = child.name.lower()
            if name in {"script", "style", "noscript", "svg", "button"}:
                continue
            if name == "code":
                pieces.append("`" + child.get_text(" ", strip=True) + "`")
            elif name == "a":
                text = child.get_text(" ", strip=True)
                href = child.get("href")
                if text and href and not href.startswith("#"):
                    pieces.append(f"[{text}]({href})")
                else:
                    pieces.append(text)
            elif name == "br":
                pieces.append("\n")
            else:
                pieces.append(inline_text(child))
    return clean_spaces("".join(pieces))


def table_text(table: Tag) -> str:
    rows: list[list[str]] = []
    for tr in table.find_all("tr"):
        cells = [clean_spaces(cell.get_text(" ", strip=True)) for cell in tr.find_all(["th", "td"])]
        if cells:
            rows.append(cells)
    if not rows:
        return ""
    width = max(len(row) for row in rows)
    rows = [row + [""] * (width - len(row)) for row in rows]
    header = rows[0]
    out = ["| " + " | ".join(header) + " |", "| " + " | ".join(["---"] * width) + " |"]
    for row in rows[1:]:
        out.append("| " + " | ".join(row) + " |")
    return "\n\n" + "\n".join(out) + "\n\n"


def clean_spaces(text: str) -> str:
    text = text.replace("\xa0", " ")
    text = re.sub(r"[ \t\r\f\v]+", " ", text)
    text = re.sub(r" *\n *", "\n", text)
    return text.strip()


def extract_article(html: str) -> tuple[str, str]:
    soup = BeautifulSoup(html, "html.parser")
    article = (
        soup.select_one("div.document div.body")
        or soup.select_one("main")
        or soup.select_one("article")
        or soup.body
    )
    if article is None:
        return "", ""
    for selector in [
        ".headerlink",
        ".toctree-wrapper",
        ".sphinxsidebar",
        ".related",
        ".footer",
        ".edit-on-github",
        "nav",
        "form",
    ]:
        for tag in article.select(selector):
            tag.decompose()
    title_tag = article.find(["h1", "h2"])
    title = clean_spaces(title_tag.get_text(" ", strip=True)) if title_tag else ""
    markdown = node_text(article)
    markdown = re.sub(r"\n{3,}", "\n\n", markdown).strip() + "\n"
    return title, markdown


def maybe_copy_old(url: str, dest: Path) -> bool:
    if not OLD.exists():
        return False
    legacy = url.replace(BASE, "").replace("/", "_").replace(".html", "")
    legacy = re.sub(r"[^a-zA-Z0-9_\-]", "_", legacy)
    if legacy.startswith("_"):
        legacy = "page_" + legacy
    old_file = OLD / f"{legacy}.md"
    if old_file.exists() and old_file.stat().st_size > 100:
        text = old_file.read_text(encoding="utf-8", errors="ignore")
        dest.write_text(text, encoding="utf-8")
        return True
    return False


def crawl_one(url: str) -> dict:
    dest = OUT / "pages" / filename_for(url)
    if dest.exists() and dest.stat().st_size > 100:
        return {"url": url, "file": str(dest), "status": "exists", "bytes": dest.stat().st_size}
    if maybe_copy_old(url, dest):
        return {"url": url, "file": str(dest), "status": "copied_old", "bytes": dest.stat().st_size}
    for attempt in range(1, 4):
        try:
            response = fetch(url)
            title, markdown = extract_article(response.text)
            if len(markdown.strip()) < 80:
                raise ValueError("empty article body")
            body = f"# Source: {url}\n\n"
            if title and not markdown.lstrip().startswith("# "):
                body += f"# {title}\n\n"
            body += markdown
            dest.write_text(body, encoding="utf-8")
            return {"url": url, "file": str(dest), "status": "fetched", "bytes": dest.stat().st_size, "title": title}
        except Exception as exc:
            if attempt == 3:
                return {"url": url, "file": str(dest), "status": "failed", "error": repr(exc)}
            time.sleep(1.5 * attempt)
    return {"url": url, "file": str(dest), "status": "failed", "error": "unknown"}


def main() -> int:
    (OUT / "pages").mkdir(parents=True, exist_ok=True)
    print("discovering urls...")
    sitemap_urls = discover_from_sitemap()
    index_urls = [] if len(sitemap_urls) >= 1000 else discover_from_index()
    urls = sorted(set(sitemap_urls + index_urls + failed_from_old_log()))
    urls = [url for url in urls if url.startswith(BASE) and url.endswith(".html")]
    (OUT / "urls.txt").write_text("\n".join(urls) + "\n", encoding="utf-8")
    print(f"urls: {len(urls)}")

    results: list[dict] = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=MAX_WORKERS) as pool:
        future_to_url = {pool.submit(crawl_one, url): url for url in urls}
        for i, future in enumerate(concurrent.futures.as_completed(future_to_url), 1):
            result = future.result()
            results.append(result)
            if i % 50 == 0 or result["status"] == "failed":
                counts = {}
                for row in results:
                    counts[row["status"]] = counts.get(row["status"], 0) + 1
                print(f"{i}/{len(urls)} {counts}")

    results = sorted(results, key=lambda row: row["url"])
    failures = [row for row in results if row["status"] == "failed"]
    (OUT / "manifest.json").write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
    (OUT / "failed.json").write_text(json.dumps(failures, ensure_ascii=False, indent=2), encoding="utf-8")
    summary = {
        "base": BASE,
        "url_count": len(urls),
        "page_files": len(list((OUT / "pages").glob("*.md"))),
        "failed": len(failures),
        "statuses": {},
    }
    for row in results:
        summary["statuses"][row["status"]] = summary["statuses"].get(row["status"], 0) + 1
    (OUT / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
