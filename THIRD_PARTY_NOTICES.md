# Third-Party Notices

This repository contains original work by Jo Yeongjin / yyeongjin together with references to, copies of, or previews of third-party material.

The root `LICENSE` applies only to original work owned by Jo Yeongjin / yyeongjin. Third-party material remains under its original license or terms. This file is a notice inventory so that external material is not accidentally relicensed under the repository's non-commercial share-alike license.

## License Split

| Scope | Applies to | License / terms |
| --- | --- | --- |
| Original Idea World Lab work | Original README text, retrospectives, roadmaps, architecture notes, prompts, scripts, schemas, original diagrams, original screenshots of local tools, original JSONL experiments, and original documentation | `Idea World Lab Non-Commercial Share-Alike License 1.0` |
| Third-party material | Godot documentation, Godot Engine material, external game assets, external asset previews/contact sheets, third-party screenshots, third-party examples, third-party model/provider names | Original upstream license or terms only |
| Mixed files | Files that combine original notes with external material references or previews | Original notes are under the root license; embedded/referenced third-party material remains under its own license |

## Known Third-Party Material

| Material / source | Local paths or usage | Upstream license / terms | Attribution / notice | Status |
| --- | --- | --- | --- | --- |
| Godot official documentation | `outputs/godot_docs_full/`, `outputs/godot_docs_full/pages/`, generated notes derived from Godot docs | Godot docs repository states that, except for `classes/`, content is `CC BY 3.0`; `classes/` files are derived from the Godot main source repository and distributed under `MIT` | Attribute documentation content to `Juan Linietsky, Ariel Manzur and the Godot community`; preserve MIT notice for class reference material | Notice added; generated derivatives should keep source URL and license metadata |
| Godot Engine | References in docs, examples, code notes, and migration analysis | MIT / Expat license | Include Godot copyright/license notice when redistributing Godot Engine code or binaries | Notice added |
| Kenney game assets | Assets noted in `assets/README.md`, if present in `assets/` | Kenney support page describes game assets on asset pages as public domain / `CC0` | Attribution not required by CC0, but crediting `Kenney` is appreciated; verify per asset page if used | Source group listed; per-file verification should be completed before release reuse |
| SpriteCook free game assets | `assets/tiles/farm/index.json` and any SpriteCook-origin assets, if present | SpriteCook GitHub organization lists `spritecook-free-game-assets` as `CC0-1.0` | Attribution not required for CC0, but keep source URL for traceability | Source group listed; per-file verification should be completed before release reuse |
| OpenGameArt assets | Any assets sourced from OpenGameArt | OpenGameArt assets are licensed per submission, commonly `CC0`, `CC-BY`, `CC-BY-SA`, `OGA-BY`, GPL variants, or multiple choices | Must follow each asset page: title, author, license, source URL, change notice, and any author-specific attribution notice | Per-file verification required |
| Sprout Lands / Cup Nooble / itch.io assets | `assets/characters/free_character_spritesheet_by-cupnooble.png`, `assets/ui/Sprout Lands - UI Pack - Basic pack/`, and any itch.io-origin assets | License varies by asset/page/creator | Must record creator, source URL, license URL, attribution requirement, and redistribution permission per asset | Pending verification; do not treat as covered by root license |
| CraftPix files | `assets/**/craftpix-*/https___img.craftpix.net_2025_11_discord_welcome_1.png` | CraftPix / page-specific terms may apply | Current files appear to be community/banner images, not gameplay sprites; keep source and terms before any reuse | Pending verification; not covered by root license |
| CC-BY-SA top-down tileset | `assets/tiles/topdown_tileset/pixel_art_top_down_tileset/` | Local `CC-BY-SA-4.0.txt` | Preserve attribution, license notice, change notice, and share-alike obligations for adapted material | Local license file present |
| Asset contact sheets | `docs/asset_contact_sheets/*.png` | Composite previews of external assets; each source asset keeps its original license | Contact sheets are original preview layouts, but included third-party images remain under their upstream asset licenses | Notice added |

## Required Per-Asset Tracking Fields

For every external asset kept in this repository, track the following fields in `assets/ASSET_LABELS.md` or a dedicated asset inventory:

| Field | Meaning |
| --- | --- |
| `path` | Local repository path |
| `source_url` | Original download or source page |
| `creator` | Original author, studio, or uploader |
| `license` | Exact license name or terms label |
| `license_url` | URL to the license or source terms |
| `attribution_required` | `yes`, `no`, or `unknown` |
| `redistribution_allowed` | `yes`, `no`, or `unknown` |
| `commercial_allowed_by_upstream` | `yes`, `no`, or `unknown` |
| `changes_made` | Any rename, crop, contact-sheet generation, conversion, or other modification |
| `verification_status` | `verified`, `needs_review`, or `remove_before_public_release` |

## Current Policy

- The root `LICENSE` applies to original Idea World Lab work and does not override upstream third-party licenses.
- External assets without clear source/license evidence should be treated as `needs_review`.
- External assets marked `needs_review` should not be used in releases, paid content, model training datasets, or public redistribution bundles until their source and license are confirmed.
- CC-BY and CC-BY-SA material must keep attribution, source URL, license notice, and change notices.
- CC-BY-SA adapted material must respect share-alike requirements and must not receive additional restrictions that conflict with CC-BY-SA.
- CC0 assets should still keep source URLs for provenance even when attribution is not required.

## Reference Sources

- Godot docs repository: https://github.com/godotengine/godot-docs
- Godot Engine license page: https://godotengine.org/license/
- Creative Commons BY-SA 4.0 legal code: https://creativecommons.org/licenses/by-sa/4.0/legalcode.en
- Kenney support / asset license FAQ: https://kenney.nl/support
- SpriteCook GitHub organization: https://github.com/SpriteCook
- OpenGameArt FAQ: https://opengameart.org/content/faq
