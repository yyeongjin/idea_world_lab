# Godot stable docs crawl

Source base: https://docs.godotengine.org/en/stable

Collected files:

- `pages/`: one Markdown file per collected documentation page
- `manifest.json`: URL, local file path, status, and byte size
- `urls.txt`: collected source URLs
- `searchindex_urls.txt`: URLs reconstructed from the official Sphinx search index
- `missing_from_searchindex.txt`: should be empty when the search index is fully covered
- `extra_not_in_searchindex.txt`: pages collected from the earlier crawl that were not in the current search index
- `failed.json`: failed fetches, currently empty
- `summary.json`: crawl counts

Final verification:

- Search index target pages: 1568
- Collected pages: 1570
- Missing from search index: 0
- Failed fetches: 0
- Empty Markdown files: 0
