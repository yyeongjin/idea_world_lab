<!-- multilingual-docs: source=README.md lang=en hash=d783f14e3a1dbba21bbf2f2e592918d77c016b2cda79f9323e7638e6c5bb270b -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> A personal lab experimenting and documenting Godot, data collection, and tool creation to build `idea_world`.

## Repository Direction

It started as a repository for making games. I wanted to implement scenes I wished to experience in real life, like a farming simulation, inside a game.

Now the scope has broadened to better understand Godot, and to create tools that explain, fix, and transform Godot code. Ultimately, I want to build the `idea_world` I envision using those experiences and tools.

Therefore this repository is closer to an `idea_world_lab`. It is not just a place to let ideas drift by, but a workspace where I record experiments, retrospectives, architecture, data collection, model‑training preparation, and game‑development directions needed to create `idea_world`.

It is not meant to look like a finished product. It includes failed experiments and shaky judgments, documenting how I thought and iterated.

## Project Nature

This project does not want to end as a simple RAG example that merely copies Godot documentation. It records a production flow that gathers material based on the official docs, preserves the original text, separates table roles, matches sources, attaches validators, and uses a debugger to confirm failures.

The Godot official documentation and external assets inside the repository follow their original licenses and are noted separately. All other retrospectives, diagrams, screenshots, validation flows, explanatory order, and tool‑design records are original work.

The project does not aim to monopolize the abstract RAG concept itself. It seeks to learn and share within the open‑source ecosystem while clearly preserving the sources and context of my own failure records and design flows.

Licenses and external source references are organized separately in [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## The Game I Originally Wanted to Make

The first game that came to mind was a farming simulation. I wanted to capture the calm I felt in Stardew Valley, the sensation of living quietly on a farm, and implement a life that is hard to pursue in reality inside a game.

Now I am first building Godot models and tools that will help make that game better, rather than focusing on game production itself. The direction hasn’t disappeared; it has expanded into foundational work for the game.

## Current Interests

- Collecting Godot official documentation and converting to JSONL
- Organizing evidence for Godot 3 → Godot 4 migration
- Designing datasets for Godot code explanation / transformation
- Experimenting with Retriever, Validator, LLM call flows
- Creating tools and models that can later be linked back to game production

## Development / Automation Flow

- **LLM**: Experiments based on Qwen 3.6 35B. Validating Godot doc classification, code explanation, and migration data generation flows
- **AI PR Review**: Separate from the CodeRabbit GitHub App, importing the qwen‑code workflow and customizing it to my taste for PR comments
- **AI PR Review API**: Initially stopped due to cost, now retrying by switching to the OpenRouter free tier using openai/gpt‑oss‑120b:free
- **Static CI**: GitHub Actions + ESLint
- **Code Score**: Automatic evaluation with CodeFactor A–F
- **Assets**: Reviewing free/CC0 assets such as Sprout Lands, FarmLands, SpriteCook, Kenney, etc.

## Development Log

<details open>
<summary>August 2026</summary>

### August 1, 2026

- Abandoned the plan to automatically generate tags for search engines and removed the ad‑hoc tag display that was derived from filenames and categories
- Kept the article body unchanged, and organized it so that today’s low‑value keywords are excluded from the search index and sitemap
- In Source Flow Debugger, split 6 actual Godot files into 146 chunks and cross‑checked the provenance and original text of SQLite JSONL search results
- Kept only 891 URLs with search exposure value in the sitemap, and set the story posts and date‑grouped pages to `noindex, follow` and excluded them from the sitemap
- Retrospective: [docs/ko/retrospectives/2026-08-01.md](docs/en/retrospectives/2026-08-01.md)

</details>

<details>
<summary>July 2026</summary>

### July 30, 2026

- Felt extreme self‑doubt about progress after watching only data collection and chunk search for the past two months; ended up mostly watching AWS MLA Udemy videos this week
- On the 24th, changed the empty site’s front page to a list of development‑log entries by date, and adjusted the mobile month list so it folds instead of stretching sideways
- From the 28th to the 29th, split the actual `hexagonal_map` file into 134 chunks, inspected SQLite JSONL search, and compiled a report comparing BM25 return results with the original SQLite text
- Today I continued reviewing SQLite search results based on collected data and source chunks, verifying that the retrieved JSONL matches the SQLite originals
- Retrospective: [docs/retrospectives/2026-07-30.md](docs/en/retrospectives/2026-07-30.md)

### July 23, 2026

- Changed the domain root to a fixed page that reads the README introduction so that the latest‑date archive does not appear in search results like the site’s main page.
- Organized the site‑name structured data, canonical tag, language‑specific hreflang, and favicon at the domain root to make the site’s source and identity clearer in search results.
- Excluded date archives from the search index and sitemap, and modified individual posts so that search metadata is automatically generated from the title, category, and summary read from the document.
- Added a search‑metadata audit script that checks all individual posts and the sitemap for nine languages without manually registering document paths.
- Separated the Vercel production deployment from the self‑hosted Mac translation work and configured it to run in GitHub‑hosted Actions.
- Configured `main` with code‑only changes to be deployed immediately, and when README or docs change, the multilingual translation pipeline builds and deploys the latest `main` automatically after finishing.
- Re‑verified the SHA‑256 of the committed SQLite and the 1,570 original Markdown files, the three tables and FTS5 row counts, and inspected actual JSONL search using automatically generated queries from record contents.
- All dynamic samples—60 `docs_chunks`, 60 `api_mapping`, and 2 `label_prototypes`—were re‑searched with BM25 rank 1; the single `api_mapping` entry with an incorrect SHA‑256 was excluded from search candidates.
- Imported the `2d/hexagonal_map` project from the MIT‑licensed `godotengine/godot-demo-projects` repository commit `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0`, split its six actual files into 134 chunks, and tested SQLite JSONL search in the Source Flow Debugger GUI.
- Verified that the “Manually editing project.godot” chunk in project settings, the 2D movement and `CharacterBody2D` chunk in movement, and the `TileMapLayer` chunk in scenes appear in the top results.
- Improved the structure table to return records only when there is a matching `source_api`, `target_api`, or prototype reference, excluding records that only share negative patterns or decomposed common words.
- The Qwen endpoint was temporarily unavailable, so this run only examined SQLite search results; re‑testing Qwen version detection will be done after the endpoint is restored.
- Since `record_embeddings` currently has 0 entries, we verified SQLite lexical/BM25 search; the full F‑strategy end‑to‑end test that connects embedding, reranker, and Qwen validator will be performed after the actual index is created.
- Retrospective: [docs/retrospectives/2026-07-23.md](docs/en/retrospectives/2026-07-23.md)

### July 21, 2026

- Using the Markdown → JSONL Converter, processed 1,422 of the 1,550 official‑document JSONL items.
- Continued execution of the `Qwen Validation Debugger` from item 46 to 50, and reviewed the generated code, Godot 3/4 engine checks, and JSONL validation results.
- Completed common code and JSONL validation for the item 50 debug log; item 48’s dynamic scene‑resource loading created a fixed resource path for a non‑existent model, which the engine kept rejecting.
- When retrying, passed the previous engine diagnosis and improved the debugger to use a different stable seed for each generation round without manually registering syntax or answers per item.
- Loaded the current JSONL of the 8501 collector into `outputs/godot-rag-sqlite/godot-rag.sqlite3` and cross‑checked the 1,570 original URLs, domains, SHA‑256 hashes, and record sources from `pages.zip`.
- Configured SQLite with `docs_chunks`, `api_mapping`, `label_prototypes`, original provenance, and an FTS5 search index, and enabled snapshot creation with the same builder even before the full collection finished.
- Compared SQLite and vector‑DB dumps of the collected JSONL for a Git‑ready format, preserved original records and provenance, and chose SQLite for reproducible sharing without a separate server.
- Initially added SQLite to Git only as a baseline artifact while keeping the Source Flow Debugger’s F‑strategy pointing at PostgreSQL, which caused consistency issues because the same JSONL had to be reflected separately in SQLite and PostgreSQL.
- Consolidated the F‑strategy’s baseline data and execution repository into a single committed SQLite, removing PostgreSQL connection settings and migration paths.
- After reading BM25 candidates from SQLite FTS5, calculated Okapi BM25 in Node; stored embeddings together with model, dimension, record‑content SHA‑256, and Float32 vectors in the same SQLite `record_embeddings` table, re‑indexing only changed records.
- Modified the Source Flow Debugger to directly read the committed SQLite’s revision, record count, and embedding count without a separate DB URL, and linked stored vectors to Node for cosine‑similarity search.
- Because vector‑DB dumps depend on the embedding model, dimension, and index implementation, they are not kept as separate baseline data; when needed, they are regenerated as derived indexes from the same SQLite.

### July 18, 2026

- Using the Markdown → JSONL Converter, processed 1,383 of the 1,550 official‑document JSONL items.
- Configured the F‑strategy that connects `BM25 + embedding + reranker + Qwen direct‑evidence validator` in the Source Flow Debugger.
- Added PostgreSQL search‑schema migration and embedding‑indexing scripts, and made search candidates and reranker results viewable in the debugger.
- Ran synthetic‑data E2E tests for the `Qwen Validation Debugger` from items 36 to 45.
- Ensured that common‑code candidates pass all actual Godot 3/4 engine checks to remain shared; otherwise they are split into version‑specific code.
- Directly inspected generated code and the `docs_chunks`, `api_mapping`, `label_prototypes` JSONL in each chunk, confirming that expected results of Godot 3/4 cross‑validation match actual responses.
- Generated “irrelevant” JSONL in test items with the fewest overlapping title tokens, and improved the structure checker to reject explanation comments and reference symbols not present in the code.
- Updated API notation checking to base validation on the actual target code’s identifiers and call structure, even when argument descriptions are included.
- Did not register per‑item syntax or answers in the prompt; instead, used only the observed structures in generated code and JSONL as validation criteria.
- Retrospective: [docs/retrospectives/2026-07-18.md](docs/en/retrospectives/2026-07-18.md)

### July 17, 2026

- Using the Markdown → JSONL Converter, processed up to 1,328 official‑document JSONL items.
- Generated a favicon.
- Improved the SEO algorithm.
- Retrospective: [docs/retrospectives/2026-07-17.md](docs/en/retrospectives/2026-07-17.md)

### July 15, 2026

- Worked on the bus heading to Seoul today.
- Reviewed classification, synthetic code generation, JSONL creation, and validation flow from the beginning based on the `Qwen Validation Debugger` code analysis document written on July 13.
- Identified the following issues during analysis:
  - The description of the `common`/`separate` classification stage was carried directly into the code generation input, allowing incorrect version syntax to be mixed into the factual basis of the next generation stage.
  - Because we did not verify whether the generated synthetic code was parsed by the actual Godot engine, Godot 4‑specific syntax could appear in Godot 3 code and still proceed to the next stage.
  - It was difficult to guarantee that independently generated version‑specific code would maintain the same functionality, input flow, target, and results.
  - Insufficient constraints on JSONL response field types and nested structures could produce forms that differ from the existing schema.
  - When generating negative JSONL, the current code could be included, causing the model to reuse direct evidence from the current code.
  - If a slot had a different version or lacked direct evidence before the change, the model’s judgment could produce an incorrect **yes**.
  - Limited retry handling and structured response constraints were lacking for distinguishing HTTP 429, 502, 503, 504, connection termination, and request timeouts.
- Decided that, rather than fixing only partial prompt tweaks, we need to re‑establish the fundamental flow, so we created a new document defining the input, generation, inspection, schema, and judgment order for synthetic data E2E.
- Restated the purpose of the `Qwen Validation Debugger` as verifying E2E with synthetic data before building the actual Retriever and validator.
- Separated classification results from synthetic code generation inputs so that the classification model’s description does not get incorrectly mixed into Godot 3/4 code generation.
- Improved the process so that generated synthetic code is not only handed to Qwen’s self‑judgment but also immediately checked with the actual Godot 3/4 engine using `--check-only --script`.
- Modified negative JSONL generation to dynamically select other test items so the current code is not copied, and added a check after generation to see if the current code’s direct evidence overlaps.
- Updated the existing JSONL schema to validate required fields, types, enums, and the presence of additional fields, and moved judgments that can be determined solely from version and direct string evidence to be handled before the model call.
- Design and test records: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/en/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Connected the `ideaworldlab.com` purchased from Cloudflare to a Vercel project and completed DNS verification and HTTPS certificate issuance.
- Configured SEO/GEO foundations so that pages parsed from README and docs are automatically reflected in canonical, hreflang, sitemap, robots, Open Graph, and JSON‑LD without manually registering each document.
- Registered a dynamic sitemap containing Korean, English, Japanese, Chinese, Portuguese (Brazil), Spanish, French, German, Russian, and `x-default` in Google Search Console, confirming that 1,074 pages for `ideaworldlab.com` are correctly recognized.
- Registered with Google, Bing, Naver, and Yandex.
- Baidu was excluded from this search‑engine registration round because site registration requires a Chinese phone number and regional information.
- Retrospective: [docs/retrospectives/2026-07-15.md](docs/en/retrospectives/2026-07-15.md)

### July 13, 2026

- Increased the amount of official documentation JSONL collected by the Markdown → JSONL Converter from 1,260 to 1,281 items.
- Continued logging in the `Qwen Validation Debugger` from entry 33 up to entry 35.
- Burnout hit hard as search‑engine registration, debugging program updates, fatigue, and dissatisfaction with the website design overlapped, prompting a need to change the workspace and workflow.
- Authored a code‑structure analysis document to distinguish whether issues stem from prompts, code, or generation in the `Qwen Validation Debugger`: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/en/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Today only organized the `Qwen Validation Debugger`.
- Retrospective: [docs/retrospectives/2026-07-13.md](docs/en/retrospectives/2026-07-13.md)

### July 12, 2026

- Deployed the multilingual development diary app to production on Vercel.
- Deployment link: [https://ideaworldlab.com](https://ideaworldlab.com)
- Started with the Vercel default domain and later replaced the official link with a custom domain.
- Increased the amount of official documentation JSONL collected by the Markdown → JSONL Converter from 1,230 to 1,260 items.
- Introduced an automatic translation pipeline on the 11th.
- Retrospective: [docs/retrospectives/2026-07-12.md](docs/en/retrospectives/2026-07-12.md)

### July 10, 2026

- Proceeded with converting official documentation to JSONL using the Markdown → JSONL Converter, increasing the collection from 1,180 to 1,230 items.
- Found that the multilingual translation pipeline is delayed more than expected, confirming that stabilization may take a long time.
- Tested the multilingual document synchronization pipeline in a private repo, and established the following criteria.

Document structure criteria:

- Use the Korean document as the reference document.
- Multilingual documents are placed in `docs/<lang>/...`.
- Sub‑paths that were directly under `docs/` are considered Korean reference documents and are moved under `docs/ko/...`.
- Language codes use standard codes such as `ja`, `zh`, `pt-BR` rather than arbitrary codes like `jp`, `ch`.
- The root `README.md` remains the root document.
- Translated READMEs are also handled relative to the root.
- Ensure that modifications to `README.md` do not incorrectly propagate as file changes inside `docs/`.
- Existing language folders such as `docs/en`, `docs/ja` must not become nested like `docs/ko/en`.
- When testing compressed files, only extract and apply changes to `README` and `docs`.

Link and path criteria:

- Update README and internal docs links to match the target language. For example, a Korean README link `docs/ko/...` becomes `docs/en/...` in the English README.
- Relative paths between documents inside `docs` are also changed according to the target language.
- Keep image paths, sub‑directory links, and relative paths intact during translation/synchronization.
- Language links in the README should be presented so that users feel they are moving to or switching to the document in that language.

Automatic synchronization criteria:

- When a file is added to `docs/ko`, create corresponding files in the other languages.
- When a file is deleted from `docs/ko`, delete the corresponding files in the other languages.
- When a specific file in `docs/ko` is modified, only the corresponding files in other languages are regenerated.
- Do not translate the entire set from scratch each time.
- Do not re‑translate languages/files that have already succeeded.
- Do not delete successfully generated outputs even if some translations fail.
- Remove only the failed target files and regenerate them on the next run.
- Skip language folders that already match by comparing file counts or simple version files.
- Use simple version identifiers like `v1` or a number rather than complex JSON/hashes.

Translation processing criteria:

- Test translations with the actual API.
- Do not use mock‑success handling.
- Determine chunk size based on the model’s official context/output limits.
- Prioritize truncating output so that the actual translation does not exceed `max_tokens` rather than the input context.
- Inspect each chunk immediately after translation.
- Queue any failed regions detected during the immediate post‑translation check.
- For queued failures, increase depth, split further, and re‑translate/re‑inspect.
- Avoid a structure where all chunks are combined and inspected only once at the end.

Inspection criteria:

- Verify that no Korean text remains in the translation result.
- Check that whitespace has not been lost.
- Ensure the Markdown structure is preserved.
- Confirm that code fences, links, images, and headings are retained.
- Do not judge languages like Chinese solely by length reduction.
- Read the output to ensure there are no oddities compared with the source.

Failure‑log criteria:

- Distinguish failure causes such as `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, empty responses, etc.
- Log response headers, body, latency, model name, input size, and token usage.
- Prevent a single failure from halting the entire pipeline or deleting outputs.
- If failures repeat, analyze the cause first.

NVIDIA API usage criteria:

- Test the translation pipeline using the NVIDIA API.
- `gpt-oss-120b` accepts up to 128k input context, but NVIDIA API policy caps output at roughly 4,096 tokens.
- Even if large inputs can be provided, output limits may cause truncation, so set chunk size based on the 4,096‑token output limit.
- Attempt up to 40 calls per minute; if errors occur, apply back‑off and retry policies.

Hard‑coding criteria:

- Use structural rules such as `docs/<lang>`, markers, link regexes, and code‑fence parsing.
- Do not arbitrarily change or remove specific words.
- Do not arbitrarily remove `example.com`.
- Do not register each document file individually by path.
- Do not forcefully replace linguistic expressions or particular sentences/words.

Operational criteria:

- Review both GitHub Actions and Mac self‑hosted runner.
- When running on a Mac, ensure the flow automatically commits/pushes after completion.
- Provide progress visibility similar to GitHub Actions.
- Log which language/file/chunk is being processed.
- Clearly record branch name, run URL, failure cause, and current progress.

Separate from translation, I recently discovered an interesting document.

- Checked out [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- It appears you can get text responses and even generate images with a `curl` request without an API key.
- It seems possible to experiment lightly without worrying about creating an API key or incurring charges.
- I’ve already built something fun with it and plan to use it more before releasing it later.

- Refactored the version‑separated JSONL slot structure of the `Qwen Validation Debugger`
  - `docs_chunks` serves as code‑explanation evidence, so we keep separate slots for Godot 3 code and Godot 4 code explanations/unrelated explanations.
  - Instead of creating separate JSONL files for `api_mapping` and `label_prototypes` for Godot 3 and Godot 4, we now place both Godot 3 and Godot 4 code together to generate a `3 → 4` conversion‑evidence JSONL.
  - The expected validation value for the `3 → 4` conversion‑evidence JSONL is `Yes` for Godot 3 code and `No` for Godot 4 code.
  - The expected validation value for unrelated conversion JSONL is `No` for both Godot 3 and Godot 4 code.
- Retrospective: [docs/retrospectives/2026-07-10.md](docs/en/retrospectives/2026-07-10.md)

### July 8, 2026

- Proceeded with the official documentation JSONL conversion using the Markdown → JSONL Converter, increasing the collection from 1,074 to 1,180 items
- Worked with an SSAFY peer early in the morning, discussing AI-related philosophy, astronomy, and various hypotheses, which felt like my thinking broadened considerably
- While talking with the SSAFY peer about “Is AI not the same as humans?”, I considered AI learning and human learning side by side
  - The process of a baby learning the world through senses like sight, hearing, and smell seemed like SFT, and a parent correcting repeated words could be seen as DPO
  - Imagined that if we built an AI simulation, we could include a childhood AI, a trained AI, and descendant/extinction/birth events, as well as natural events like Earth formation, evolution, meteor impacts, and earthquakes
  - If all AIs shared the same philosophy and safety rules, they might converge to an average or collapse, so an ecosystem of AIs with different philosophies and capabilities might be needed
  - Age‑related memory decline or dementia can be likened to AI hallucinations, and journaling/reading/context grasp feels like continuous learning and memory correction for humans as well
- Briefly checked the reference material shared by the SSAFY peer
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): A page for trying out the Docusaurus documentation site directly in the browser
  - DesignCompass’s Meta Astryx article: An article about Meta’s publicly released React + StyleX‑based design system. It was interesting that the design system was crafted to be understandable and usable by AI coding agents
- As the README grew, I judged that Qwen PR Review might miss the actual code‑review context while reading the README body
- Modified the Qwen PR Review workflow to exclude `README.md` from the review input
- Recorded entries 23 through 32 with the `Qwen Validation Debugger`
- Retrospective: [docs/retrospectives/2026-07-08.md](docs/en/retrospectives/2026-07-08.md)

### July 7, 2026

- While translating yesterday, an idea suddenly came up: what if I operated my retrospectives, failure logs, and thought processes as a Vercel‑hosted site in nine languages?
- It’s still a post‑translation‑tool consideration, so I’m leaving it as an idea note for now
- Proceeded with the official documentation JSONL conversion using the Markdown → JSONL Converter, increasing the collection from 1,040 to 1,074 items
- Continued with the `Qwen Validation Debugger` only up to entry 23 after entry 22
- Retrospective: [docs/retrospectives/2026-07-07.md](docs/en/retrospectives/2026-07-07.md)

### July 6, 2026

- Decided to create a Godot model and, based on that, develop games, so we will record daily keywords in [docs/story/README.md](docs/en/story/README.md)
- Proceeded with the official documentation JSONL conversion using the Markdown → JSONL Converter, increasing the collection from 950 to 1,040 items
- Recorded entries 11 through 22 with the `Qwen Validation Debugger` after entry 10
- Tried to run the translation system via a GitHub workflow, but due to quota limits and long processing times, switched to local execution on a MacBook. However, occasional empty responses during chunk‑by‑chunk translation caused a brief pause in deployment
- Retrospective: [docs/retrospectives/2026-07-06.md](docs/en/retrospectives/2026-07-06.md)

### July 5, 2026

- After strongly licensing the repository on July 4, I couldn’t sleep and felt uneasy, so I organized my thoughts
- I wrote `idea_world` as a hobby repository, but it seemed mismatched with the strong warning notice
- Used this opportunity to reflect and write a retrospective
- Proceeded with the official documentation JSONL conversion using the Markdown → JSONL Converter, increasing the collection from 850 to 950 items
- Most NVIDIA free‑endpoint models have a response `max_tokens` limit of around 4,096, which I confirmed as a constraint during translation pipeline testing
- Retrospective: [docs/retrospectives/2026-07-05.md](docs/en/retrospectives/2026-07-05.md)

### July 4, 2026

- Because I’m strongly attached to my work, I created a license file to protect the repository’s code, documentation, and data
- Applied the root license to my original work, and added a separate notice in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) so that Godot documentation and external assets follow their own original licenses
- At the time, I was worried that my work might be repackaged under a different name, but on July 5 I decided to tone down the wording and reorganize it around attribution and notices
- I plan to perform a large‑scale document cleanup that consolidates accumulated roadmaps, retrospectives, observation logs, and implementation records
- Referencing the GitHub official documentation translation flow, I temporarily placed README multilingual link candidates in nine languages:
  - English, Korean, Japanese, Simplified Chinese, Brazilian Portuguese, Spanish, French, German, Russian
- The translation pipeline tested on July 3 worked reasonably well for four languages; expanding to all nine will require additional testing
- Retrospective: [docs/retrospectives/2026-07-04.md](docs/en/retrospectives/2026-07-04.md)

### July 3, 2026

- Saw on Instagram Reels that NVIDIA provides model APIs at `https://build.nvidia.com/models`
  - As of today, the “Free Endpoint” filter captures 78 free endpoints
  - The exact free‑service scope, call limits, and model‑specific usage conditions still need verification
  - I will review how to incorporate this into the Godot documentation/data‑processing flow
- Because a large amount of documentation has accumulated, I plan to build an automatic translation system
  - First, we need to consider a workflow that can organize official docs, retrospectives, and design documents in multiple languages
  - The related automatic translation flow is already being tested in a private repo to some extent
  - A translation pipeline using NVIDIA’s free model API is partially successful via GitHub workflow secrets
  - Once fully stabilized, it will be adopted, though translation/synchronization can take a considerable amount of time
- Proceeded with the official documentation JSONL conversion using the Markdown → JSONL Converter, increasing the collection from 737 to 850 items
- Using the `Qwen Validation Debugger` created on June 30, validated up to entry 10 out of 50 test items
  - In entry 1, I observed a case where a different code‑explanation candidate in `docs_chunks` was judged as “yes” as if it were evidence
  - Entries 3, 4, 7 showed that migration evidence based on Godot 3 was also being marked “yes” for Godot 4‑style code
  - Entry 8 revealed that a `docs_chunks` candidate on a similar topic was marked “yes” even though it differed from the actual code behavior
  - Rather than blocking specific strings, I recorded a direction to refine the validation prompt so it more accurately assesses the relationship between current code and JSONL candidates
- Retrospective: [docs/retrospectives/2026-07-03.md](docs/en/retrospectives/2026-07-03.md)

### July 2, 2026

- No separate retrospective
- Collected official documentation JSONL using the Markdown → JSONL Converter, increasing from 655 to 737 items
- For the time being, I plan to post short daily collection logs rather than large implementations
- Collection is performed only when RunPod is running

</details>

<details>
<summary>June 2026</summary>

### June 30, 2026

- It was World Cup season, so I couldn’t sleep well while watching the World Cup and couldn’t do much work
- The Markdown → JSONL conversion at `localhost:8501` is currently confirmed to be at about 655 items
- Today I focused on simply creating and polishing a validation test debugging tool rather than large collection/training
- Established a strategy for the validation test debugging tool and implemented a separate web tool called `Qwen Validation Debugger`
  - Execution path is `tools/qwen-validation-debugger`
  - Local run command is `npm run validation-debug:debug`
  - Base address is `http://127.0.0.1:8520/`
- On June 28, I manually created Godot code chunks and JSONL with the Qwen chatbot and performed “yes”/“no” validation
  - This method proved feasible, but as the number of items grows, copying/pasting and result comparison become overwhelming
  - In particular, all three tables `docs_chunks`, `api_mapping`, `label_prototypes` need to be tested, requiring 6 slots for common syntax and 12 slots for version‑separated cases, making manual management rapidly complex
- The tool loads a sample of 50 Godot test items, and for each item Qwen first labels whether it is common syntax or Godot 3/4 separated
  - If it is common syntax, one common code is generated
  - If there is a version difference, both a Godot 3 code and a Godot 4 code are generated
  - Afterwards, JSONL slots for each table are automatically assembled
- Re‑confirmed that `docs_chunks`, `api_mapping`, and `label_prototypes` cannot be lumped together under a single “yes/no”
  - `docs_chunks` serve as code‑explanation evidence, so they are “yes” when they match the code directly
  - `api_mapping` and `label_prototypes` are migration‑source evidence, so they are often “no” when the code is already applied to Godot 4 or is common syntax
  - Therefore the slot names are divided into `Explanation Evidence`, `Irrelevant Explanation`, `Conversion Needed`, `Already Applied`, `Common/Unnecessary`, `Irrelevant Conversion`
- The biggest change while building the tool was separating the `JSONL generation criteria code` from the `validation target code`
  - Initially, JSONL created from Godot 3 code was validated only against Godot 3 code, and JSONL from Godot 4 code was validated only against Godot 4 code
  - In practice, we also need to verify whether a Godot 3‑based JSONL attached to Godot 4 code should yield “no”
  - Thus each slot now has separate `Godot 3 code validation` and `Godot 4 code validation` buttons, and results are saved individually
- After creating the tool, development productivity changed noticeably
  - Previously I had to request code and JSONL from Qwen each time, paste them back into a prompt for validation, and compare the expected response mentally
  - Now item selection, labeling, code generation, JSONL generation, Godot 3/4 cross‑validation, and raw prompt/response inspection all happen on a single screen
  - Rather than just producing a lot quickly, the biggest benefit is that I no longer get confused about which criteria were used for generation and which code was used for validation
  - When repeating the 50 test items, the amount of state the person has to remember is reduced, allowing faster identification of failure patterns
- With this tool I can directly see on the screen which prompts are sent, the order in which bulk JSONL creation/validation is invoked, and how the validation prompt and request prompt themselves are composed
  - Expected responses are fixed according to labeling and slot nature, so the “yes”/“no” basis does not become ambiguous
  - Because response results appear per slot instantly, it is much quicker to see which code‑JSONL combination failed
  - Even if a case fails due to the prompt, the used prompt remains on screen, making later prompt adjustments easy
- Having built the tool to a reasonable extent, I plan to slow the tempo a bit moving forward and, rather than pushing quantity, gradually refine the validation criteria
- Documentation: [Qwen Validation Debugger Strategy and Implementation Log](docs/en/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospective: [docs/retrospectives/2026-06-30.md](docs/en/retrospectives/2026-06-30.md)

### June 28, 2026

- Today the goal is to decide which flow to choose among various search/validation alternatives
  - While keeping `chunkText` as the input unchanged, we need to determine how to combine BM25, PostgreSQL full-text search, embedding, reranker, and Qwen direct‑evidence validator
  - Initially it was not a final design; we had gathered the pros and cons of each search method obtained via ChatGPT and the `yes`/`no` response flow as material for judgment
  - Afterwards, based on simulations for each alternative and a comprehensive comparison table, we decided to adopt strategy F first
  - Strategy F connects `BM25 + embedding + reranker + Qwen direct‑evidence validator`
  - In other words, we keep `chunkText` as the search input, gather a broad set of candidates with BM25 and embedding, reorder them with the reranker, and finally have Qwen verify whether the retrieved JSONL directly matches the current code chunk
  - The next validation will be done with Qwen testing 50 items per table for `docs_chunks`, `api_mapping`, and `label_prototypes`
  - For each table we will insert about 50 samples divided into relevant and irrelevant cases, and check how the responses differ for cases that should yield `yes` versus those that should yield `no`
  - This test is not only to see whether the search works, but also to confirm whether the Qwen direct‑evidence validator accepts or discards the retrieved JSONL as direct evidence for the actual code chunk
  - Because it is being done manually, the amount of actual testing is much larger than expected
  - We created 50 Godot test items, and each item requires checking all three tables: `docs_chunks`, `api_mapping`, `label_prototypes`
  - If it is a common function/syntax, we create one Godot code chunk, then produce expected `yes`/`no` data for `docs_chunks`, expected `yes`/`no` data for `api_mapping`, and expected `yes`/`no` data for `label_prototypes`; after that we put the prompt + test code + six data items together to see how the response pattern varies
  - If it is not a common function, we have to create separate code for Godot 3 and Godot 4, effectively doubling the workload
  - To later summarize the results with a classification metric such as F1‑score, we must manually record the true/false outcome for every case
  - Therefore we judged that completing all 50 items in a single day is impossible, and set today’s target to **5 items**
  - After completing the 5 items, we will shift from simply increasing the number of tests to first analyzing the `yes`/`no` response patterns observed so far
  - In practice we processed 5 out of the 50 items
  - Even with only 5 items, we observed that the response flow differs between JSONL generated for Godot 3 and JSONL generated for Godot 4
  - Especially for code with version differences, using a Godot 3‑based JSONL to check Godot 4 code can still produce a `yes` because of common strings or migration evidence, and conversely, using a Godot 4‑based JSONL to check Godot 3 code can yield ambiguous results when source/target strings are mixed
  - Hence, from the next test onward we should not only check whether the six responses are `yes`/`no`, but first separate whether the issue is common syntax or version difference, then record raw responses by separating the `JSONL generation version` from the `code version being checked`
  - This process revealed that we need to adjust not only the verification prompt but also the prompting strategy and dataset collection strategy
  - Going forward, when creating JSONL we should further separate the collection/generation criteria so that common syntax, Godot 3‑specific evidence, Godot 4‑specific evidence, and bidirectional migration evidence do not get mixed
  - Meanwhile, the official documentation Markdown → JSONL conversion continues, and as of today about 600 of the total 1,570 Markdown files have been converted to JSONL
  - Test record document: [Qwen Godot Code JSONL Evidence Matching Test Checklist](docs/en/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Schema reference: [Qwen Test JSONL Schema and Usage](docs/en/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Research memo: [Retriever Search Alternative ChatGPT Memo](docs/en/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Example breakdown document: [Retriever Search Alternative Breakdown Document](docs/en/observations/2026-06-28-retrieval-alternatives/README.md)
  - Detailed documents per alternative: [A Current full‑text](docs/en/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/en/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/en/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/en/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/en/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/en/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospective: [docs/retrospectives/2026-06-28.md](docs/en/retrospectives/2026-06-28.md)

### June 27, 2026

- After rereading the [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/en/roadmaps/2026-06-26-source-to-ast-input-flow.md) written on the 26th, I judged that the overall consistency of the document was lacking  
  - Rather than adding new content, I think a document that reorganizes the same topic as of the 27th is needed  
  - So I created a new [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/en/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- The initially written 27th document contained many object and structure descriptions, making it difficult to trace how the input actually flows  
  - Then I readjusted the document direction based on PR feedback  
  - Modified it to explicitly state, for each expanded input line `# <relative path>`, which file and line go into the AST Parser  
  - Using actual line ranges such as E020‑E034 in `player.gd`, I organized the flow where that portion of the text leads to Retriever search and LLM judgment  
  - File paths are for tracing only, and I fixed the rule that only the `chunkText` of code/text fragments goes into Retriever search
- `docs_chunks`, `api_mapping`, `label_prototypes` are searched in the same way without special treatment, and the search candidates are re‑validated by the LLM
- Today’s work aimed to lock down, in documentation, how input and output connect at each point before actual implementation, so that the AI does not arbitrarily change ranges or flow into abstract structural explanations  
  - Roadmap: [Line‑tracking flow from source input to AST and Retriever](docs/en/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Implemented a `Source Flow Debugger` web tool to verify the documented flow  
  - Ran it locally at `http://127.0.0.1:8010/` to directly inspect Godot project input  
  - Split the project input expanded by `# <relative path>` back into file units, treating `.gd` as AST‑type chunks and `.godot`/`.tscn` as direct chunks  
  - Confirmed that a small Godot project is broken down into `5 files`, `14 chunks`, `AST 9`, `Direct 5`  
  - Excluded documentation files such as [README.md](README.md) from source‑analysis mode, and displayed the exclusion fact and reason on screen
- Added debugging UI per chunk  
  - Placed `docs_chunks search`, `api_mapping search`, `label_prototypes search`, `Validate JSONL` buttons under each chunk  
  - Instead of a global table checkbox, searches are performed for each table right below the current chunk  
  - Retriever input shows only `{ "chunkText": "..." }` after removing file path, line number, and prompt  
  - Qwen verification is used only in the `prompt + chunkText + retrieved JSONL` step
- Fixed issues discovered while actually using the web debugger  
  - Removed the problem where sample Godot code was automatically inserted on page load  
  - Cleared the upload input value on click so that re‑uploading the same file/folder triggers the browser `change` event again  
  - Added `cache-control: no-store` to static file responses to prevent old JS from persisting during development  
  - Guarded `client.end()` calls so that cleanup works safely even if client creation/connection fails in the PostgreSQL search path
- Recorded the actual implementation results in a separate document with screenshots  
  - Implementation log: [Source Flow Debugger implementation log](docs/en/roadmaps/2026-06-27-source-flow-debugger-implementation.md)  
  - Screenshots: [Source Flow Debugger Godot analysis view](docs/en/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- As of now, chunk‑level decomposition is considered reasonably successful; the next key focus is how to actually perform DB searches  
  - Need to verify which JSONL candidates return from `docs_chunks`, `api_mapping`, `label_prototypes` using only `chunkText`  
  - Must determine how Qwen verification decides relevance and discards candidates based on the retrieved JSONL
- Before adding DB search, I used GPT to create demo Godot chunks and related/unrelated JSONL to experiment with matching prompts  
  - Initially I asked “Does this JSONL contain content that corresponds to the source code? Answer only yes/no,” but both related and unrelated JSONL were answered “yes”  
  - Then I limited “yes” to cases where at least one of `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code`, `before_code` directly matches the actual SOURCE_CODE string/API call  
  - By avoiding broad word similarity or the LLM’s prior Godot knowledge and looking only at the string evidence in the JSONL, related JSONL returned “yes” and unrelated returned “no”  
  - This experiment showed that the Qwen verification step after DB search should first judge whether the retrieved JSONL contains a string directly matching the current chunk, rather than relying on “plausible semantic similarity”  
  - Observation log: [JSONL collection status‑based test repository selection observation log](docs/en/observations/2026-06-27-jsonl-repository-selection-observation.md)  
  - Observation log: [JSONL evidence‑matching prompt observation](docs/en/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)  
  - Retrospective: [docs/retrospectives/2026-06-27.md](docs/en/retrospectives/2026-06-27.md)
- Tomorrow I will create several demo sets of Godot chunks with related/unrelated JSONL and repeatedly test how Qwen derives “yes”/“no” based on evidence

### June 26, 2026

- Based on [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/en/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), I organized the flow that passes prompts and source‑code input to the AST Parser  
  - Prompts are separated from AST syntax analysis and directed toward analysis intent and Retriever/LLM judgment  
  - The AST Parser receives source code, file path, file type, original hash, and other source metadata  
  - Retriever should search the vector DB based on APIs, symbols, identifiers, and prompt intent words extracted from code fragments, not on file paths  
  - The document written today needs to be reviewed again tomorrow, especially to ensure that the boundaries of AST fragments, direct chunks, Retriever queries, and trace metadata remain consistent throughout the document  
  - Roadmap: [Flow that passes source code input to AST analysis](docs/en/roadmaps/2026-06-26-source-to-ast-input-flow.md)  
  - Retrospective: [docs/retrospectives/2026-06-26.md](docs/en/retrospectives/2026-06-26.md)

### June 25, 2026

- Reorganized the roles of `docs_chunks`, `api_mapping`, and `label_prototypes` in the Godot source‑code analysis pipeline
  - `docs_chunks` is used in the data flow for generating code explanations. It searches official‑document chunks based on AST/code fragments and prompts, discards irrelevant evidence, and creates explanation JSONL.
  - `api_mapping` stores how function names, class names, and symbol names changed from Godot 3 to Godot 4.
  - `label_prototypes` stores transformation patterns for cases where not only the name changed but the usage style, argument composition, and call pattern changed as a whole.
- Organized a structure that analyzes a GitHub project or local filesystem by AST/code‑fragment units, calls the necessary Retriever, and then invokes Qwen 3.6 on demand
  - Official‑document Markdown is classified according to content type and saved as JSONL in one or more of: `docs_chunks` for explanatory text, `api_mapping` for name/symbol changes, `label_prototypes` for usage/call‑pattern changes.
  - For each fragment, Retriever search results, LLM verification results, and Validator‑pass results are stored in a JSONL/score‑DB flow.
  - The columns, aggregation method, and classification labels of the score DB have not been decided yet; for now it is fixed as a storage for pre‑classification judgment results.
  - Later, the classified filesystem will be used as source material for designing SFT and DPO.
  - While documenting the LLM classification method, we discovered that, contrary to the original requirement, the LLM was sending only the first 3,000 characters of the Markdown instead of the whole document, and we fixed it to transmit the entire Markdown as originally requested.
  - This work reaffirmed that documentation is not merely a record but a process for verifying the actual behavior of code.
  - During Markdown → JSONL conversion, after the RunPod server stopped unexpectedly, we observed whether the existing progress persisted when the Streamlit app was relaunched.
  - After restarting the app, the file that was being processed returned to `pending`, and when restarted again the existing classification results were reused, allowing processing to continue from the same file.
  - For long‑running conversion jobs, we noted that an early‑warning notification setting is needed to detect RunPod server shutdown or unresponsiveness.
  - Roadmap: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/en/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Roadmap: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/en/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Roadmap: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/en/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Observation log: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/en/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Retrospective: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/en/retrospectives/2026-06-25-source-analysis-scoring.md)

### June 22, 2026

- Added a local PostgreSQL setup for the Godot official‑document RAG classifier
  - Documented how to run a `pgvector/pgvector:pg16` container using Docker Compose.
  - Aligned the DB payload columns with the field names of `docs_chunks.jsonl`, `api_mapping.jsonl`, and `label_prototypes.jsonl`.
  - Defined tables `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` and keyword/exact‑search indexes.
  - Kept the embedding column open; the actual vector index will be created in a separate migration after the embedding model dimensions are finalized.
  - DB setup documentation: [docs/database/2026-06-22-local-postgres-setup.md](docs/en/database/2026-06-22-local-postgres-setup.md)
- Recorded a retrospective of the Markdown → JSONL conversion and local DB ingestion preparation process
  - Described the workflow of converting official‑document Markdown to intermediate JSONL for preview/verification before loading into the DB.
  - Explained why the conversion results are split into `docs_chunks`, `api_mapping`, and `label_prototypes` and structured for easy insertion into local PostgreSQL.
  - Retrospective: [docs/retrospectives/2026-06-22.md](docs/en/retrospectives/2026-06-22.md)
- Documented the reason for making the repository public and then private again, and reflected on the decision to publish
  - Although I felt insecure about my current skill level and found publishing burdensome, I concluded that sharing the record can help others and also accelerate my own growth.
  - Also outlined a plan to run a local LLM endpoint on an Oracle Cloud 24 GB VRAM instance and attach it to GitHub workflow/PR review automation.
  - Because I lost access to the Oracle Cloud account and found RunPod setup cumbersome, I postponed LLM‑based PR review automation for later.
- Decided to focus today on converting roughly 1,500 official‑document Markdown files to JSONL and loading them into the local DB
  - Converting a single file takes longer than expected, so it is still uncertain whether all 1,500 can be finished today.
  - Based on current logs, 39 files are `done` and 4 are `deferred` (total 43 files) after about 1 hour 9 minutes of processing.
  - The average speed is about 1.6 minutes per file, so converting all 1,570 files is estimated to require roughly 42 hours of compute time.
- Since tomorrow and the day after are likely unavailable, I outlined the verification plan for the subsequent work
  - Plan to inject the already generated JSONL into local PostgreSQL and verify that it is searchable.
  - According to the workflow in [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/en/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), a small‑scale test will be run from a Python script: source code → AST Parser → Retriever → evidence JSONL → Qwen 3.6 API call.
  - Periodically check how Qwen 3.6 responds based on the Retriever evidence.

### June 21, 2026

- Felt the need to rewrite the entire Godot LLM/RAG/SWE Agent architecture
  - So far, partial work and deliverables have emerged first, shaking the overall baseline
  - Decided to first reorganize the whole architecture into a single view, then design each step’s detailed architecture separately
  - Plan to separate the flow that runs from data collection, official‑document analysis, chunking, RAG, labeling, SFT/DPO, to the SWE Agent into stages and re‑define it
- Organized the Godot official‑document RAG classifier schema and architecture as the main roadmap document
  - Defined the criteria for converting the Markdown sources in `outputs/godot_docs_full/pages` to JSONL
  - Documented draft PostgreSQL tables `docs_chunks`, `api_mapping`, `label_prototypes` and their indexing strategy
  - Recorded the separation of responsibilities and injection order for the AST Parser, Retriever, Validator, and Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/en/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Logged a retrospective of the questions asked to Qwen about implementing a Markdown → JSONL converter
  - Summarized that beyond a simple CLI converter, we need web upload, API‑key entry, conversion diff checking, schema validation, and multi‑table routing
  - Noted that a single Markdown file can map simultaneously to `docs_chunks`, `api_mapping`, and `label_prototypes`
  - Retrospective: [docs/retrospectives/2026-06-21.md](docs/en/retrospectives/2026-06-21.md)

### June 20, 2026

- Decided to consider defensive criteria to avoid collecting malicious data during the data‑collection process
  - Since AI‑generated code or documents may contain ASCII‑code transformations, Unicode confusable characters, invisible control characters, obfuscated strings, etc., we need to think about how to detect and normalize them at the collection stage
  - Concluded that establishing criteria for filtering malicious/contaminated/obfuscated data is more important than simply gathering a large amount of GitHub data
- Work may be delayed a bit due to a conditioning issue

### June 18, 2026

- Yesterday I drank about a liter of coffee at a café, and today I felt very unwell and couldn’t code properly
- Removed all outputs created on June 17 for the Godot RAG chunking/post‑processing baseline
  - Deleted v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1 catalog/index/mapping outputs
  - Also deleted the draft scripts for chunking/post‑processing/validation and the initial RAG chat/index draft
  - Left `work/godot_rag/` empty for now, to avoid using incorrect outputs as a baseline
- Recorded the reason for the cleanup as a retrospective
  - Determined that the problem was proceeding with chunking before sufficiently analyzing the original official‑document structure
  - The goal of using the entire Godot official documentation was corrupted by the LLM’s arbitrarily chosen “MVP core API” and hard‑coded/over‑engineered directions
  - Noted that, without my instruction, ChatGPT/Codex would arbitrarily narrow the scope or assume an answer before a step was finished and produce the next output
  - Concluded that when the provenance of LLM‑generated content, regex candidates, official‑document evidence, and user‑approved rules gets mixed, it cannot be used as a basis for labeler/RAG discriminators
- Re‑documented the current architecture’s shortcomings
  - Static‑analysis layer is weak
  - No GDScript AST/parser‑based validation
  - Godot project dependency graph is weak
  - Execution/syntax validation is weak
  - Label taxonomy is still coarse
  - Distinguishing provenance between LLM‑generated content and verified answers is weak
  - Data leakage/duplicate‑removal design is weak
- Reset the next work direction to the original analysis of `godot_docs_full`
  - Instead of immediately rebuilding the RAG or catalog, we will first analyze `outputs/godot_docs_full/pages` itself
  - Need to verify what Markdown structure each class reference, migration, and tutorial document uses
  - Must redesign which chunk granularity to use—page‑level, section‑level, or API‑member‑level—according to the Godot official‑document structure
  - Decided that a validation‑report standard should be defined before chunking
- Development retrospective: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/en/retrospectives/2026-06-18-godot-rag-reset.md)

### June 17, 2026

- Reorganized the Godot 4 coding model direction from simple Q&A learning to a SWE‑agent trajectory learning perspective
  - Determined that small instruction Q&A alone cannot handle project‑level requests such as “make a map”
  - Summarized that a real coding agent needs a trajectory that includes repository navigation, relevant file selection, code modification, testing/validation, and patch generation
  - Recorded related keywords `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`
  - Listed reference cases: SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset
- Documented the entire Godot LLM development roadmap with images and text
  - Structured the overall flow as `data -> first‑stage RAG chatbot -> SFT -> DPO -> SWE Agent`
  - Divided the process from Stage 0 preparation to Stage 6 continuous improvement, covering data collection/structuring, first‑stage RAG chatbot, data labeling, model training, SWE Agent development, and operation/re‑training
  - The core idea is to first make the first‑stage RAG chatbot a Godot documentation expert, use that chatbot to label/process GitHub data, and then expand to model training and the SWE Agent
- Added a note on the Godot RAG judge‑based data generation architecture
  - Organized it so that the LLM does not make the final label decision; labeling and verification are handled by the system pipeline
  - Designed the LLM to serve only as a generation assistant for modified code, explanations, SFT Q&A, DPO bad answers, patch drafts, etc.
  - Recorded the flow from symbol extraction, search, label scoring, to JSONL assembly/validation based on an API‑mapping DB, official‑documentation vector DB, and label‑prototype DB
  - Categorized the target generated datasets into eight types: version classification, API mapping, migration fix, instruction SFT, DPO preference, repo explorer, patch generation, metadata verification
- Summarized the MVP development flow from the Godot RAG judge to the Qwen 3.6 coding model in a separate note
  - Documented the process from preparing the original `godot_docs_full.zip` documents, first‑stage chunking with `chunk_docs.py`, Godot‑specific post‑processing, to building a local search infrastructure
  - Described the structure where the system decides labels by combining a Vector DB, Keyword Index, Reranker, API Mapping DB, and Label Prototype DB
  - After structuring GitHub data and running the RAG judge, the LLM’s role is limited to generation assistance such as modified code, explanations, and QA samples
  - In the first Qwen 3.6 SFT, the goal is to prioritize Godot 4 reasoning, basic GDScript output, and rejection of Godot 3 APIs, then continue with DPO and SWE extensions
- Organized GitHub contribution graph handling by setting Git author/email
  - Changed the global Git config to `yyeongjin <appsky1888@gmail.com>`
  - Noted that the existing `main` history had mixed author/committer emails (local host, Naver, GitHub noreply, etc.)
  - Unified the `main` history’s author/committer to `yyeongjin <appsky1888@gmail.com>` and pushed the change to the remote
  - Saved the pre‑rewrite state in a local backup branch `backup/before-author-email-rewrite-2026-06-17`
- Documentation
  - Research note: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/en/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Research note: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/en/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Research note: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/en/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/en/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Development retrospective: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/en/retrospectives/2026-06-17-godot-rag-judge.md)

### June 14, 2026

- Re‑examined questions about the Godot 4 dataset/RAG pipeline while on a bus to Seoul
  - Previously imagined crawling the official Godot documentation, converting GitHub projects to `md` and `jsonl` formats, and using a RAG chatbot to decide whether a project is Godot 3 or 4
  - Became uncertain whether the entire project context and the retrieved official documentation snippets could fit into the model’s input context at once
- Considered the input‑context limits of a RAG chatbot
  - A single GitHub project includes a README, directory structure, multiple `.gd` files, scene files, and resource paths
  - Adding RAG‑retrieved official docs would further enlarge the input, so designing a selection strategy for which files and doc fragments to include is more important than simply gathering many documents
- Questioned the shape of the question/answer dataset
  - Requests like “make a map” may not be solvable with a single answer code snippet
  - In practice, several inference steps are needed: understanding project structure, identifying assets, analyzing existing code style, reviewing Godot 4 syntax, deciding which files to modify, etc.
  - Thus, it is unclear whether an instruction dataset should contain only the final code or also preserve the exploration and decision‑making process
- Worried that Python weighting might become dominant again during chunk‑level processing
  - Even if asked “make a map with Godot 4”, the model might revert to Python‑centric pre‑training weights while reading the project and docs in chunks
  - Felt the need to strongly inject Godot 4 context at the beginning of prompts and to filter more aggressively during data preprocessing so that Godot 3 code or Python‑style answers do not mix in
- Today’s summary
  - RAG or crawling alone is not the solution; the key is designing what context the model reads and how it makes decisions for real requests
  - Plan to split project context by file/role/dependency, and to include not only final answers but also, when needed, the exploration and judgment flow in the instruction data
  - To prevent dilution of Godot 4 context during inference, prompts, tags, filtering, and preferred‑data criteria need to be designed more strongly
- Development retrospective: [docs/retrospectives/2026-06-14.md](docs/en/retrospectives/2026-06-14.md)

### June 12, 2026

- Decided to write a development retrospective again after a long time  
  - Because I wanted to leave only perfect records, I ended up postponing documentation  
  - To meaningfully record the attempts and concerns of the past ~10 days, I organized the research and architecture design process for creating a Godot‑specific coding model  
- Conducted an experiment to deploy a Qwen‑series model on a local PC to reduce RunPod costs  
  - Tried to run a 9B model on WSL in an RTX 3060 environment  
  - However, network speed and response latency were severe, and even the reasoning stage before generating an actual answer took more than 5 minutes, so the local deployment experiment was halted  
- Investigated dataset collection methods for training a Godot‑specific model  
  - Checked the dataset referenced by Hugging Face’s [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset)  
  - Analyzed how the dataset was created using Gemini  
  - The core idea was to merge a GitHub repository’s [README.md](README.md), `.gd` files, and project structure into a single text, then use the `project.godot` configuration file and GDScript syntax differences to classify Godot 3/4 versions  
  - Notably, by leveraging version‑specific clues such as `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, we discovered that even non‑mainstream languages without JSON‑based dependency files can be version‑filtered  
- Watched a fine‑tuning video about the classic programming language OPL to understand the fine‑tuning workflow  
  - Reference: https://www.youtube.com/watch?v=5wGD92ktQL4  
  - Felt that collecting a dataset and turning it into a trainable form are separate challenges  
- Asked an SSAFY coach how to efficiently collect data for a specific version of a non‑mainstream language  
  - Received the answer that the current Godot dataset is closer to a raw code dataset than an assistant‑training Q&A dataset  
  - Concluded that to build a chatbot‑style product, it is better to generate question/answer pairs with an LLM and process them into an instruction dataset rather than feeding raw data directly  
  - Without this step, a request like “design a map” would likely yield a Python‑centric answer that the base model has heavily learned, which is undesirable  
- Evaluated the instruction‑dataset candidate [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)  
  - Determined it is mostly Python‑centric and not suitable for direct use as Godot 4‑specific training data  
  - Considered the question “Can we get Godot answers without explicitly mentioning Godot?” but concluded that because the base model’s Python weights dominate, explicitly providing the context `Godot` in the prompt increases the chance of a correct answer  
- Consulted a senior at school about RAG and prompting strategies  
  - Received advice that, rather than injecting all data into the model, building a markdown‑document‑based vector search structure and guiding the system to retrieve needed information may be more realistic  
  - Since re‑indexing large documents is costly and time‑consuming, a retrieval/prompting‑based approach may be more appropriate at the current stage than full‑scale training  
- Designed an initial architecture for creating a Godot‑specific coding model

- Initially thought of a simple structure like `dataset collection -> question/answer dataset creation -> model training`
  - However, there was an issue that accurate filtering and answer data generation required a thorough understanding of the changes from Godot 3 to 4
  - Decided that if not careful, Godot 3 code, Python code, and legacy APIs could get mixed into the answer data, so rethought the architecture
- Designed a structure that places an official‑document‑based RAG chatbot at the front for classifying and converting Godot 3/4 versions
  - Crawled the Godot official migration documents and Godot 4 documentation to build a RAG chatbot, and envisioned using this chatbot to classify whether the collected data belongs to Godot 3 or 4
  - Then planned a flow that processes only the data identified as Godot 4 into an instruction dataset
- Gained additional insights on SFT/DPO training directions through ChatGPT
  - In SFT, tasks such as Godot 3/4 classification, Godot 3 → 4 conversion, Godot 4 code generation, Godot 4 error fixing, and Godot 3 API rejection/correction can be created
  - In DPO/Preference, the preference data can be organized as `bad answer = answer containing Godot 3 code`, `good answer = pure Godot 4 code answer`
- Used [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) to crawl the official Godot documentation
  - Starting document: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Crawled and documented nearly 1,500 pages, including the Godot 4 official docs, Godot 3 → 4 migration docs, Godot 4 class reference, and Godot 4 tutorial docs
  - Although it seemed like a large amount, it was judged to be about 3% of the total model context size
- Consulted a senior at school about disk I/O bottlenecks in the data storage and training pipeline
  - Received advice that it is better to handle data acquisition and preprocessing/post‑processing in near‑real‑time, while performing training in batch mode, rather than running fine‑tuning in real time
  - Decided to consider metric‑based batch processing that triggers reinforcement learning or fine‑tuning when the dataset exceeds a certain size
  - Concluded that because re‑indexing costs cannot be completely eliminated structurally, the stability of the data acquisition and processing pipeline is more important than real‑time training
- Current overall plan
  - Crawl official documents to build a RAG knowledge base based on Godot 4
  - Collect GitHub Godot projects and merge README, project structure, and GDScript files on a per‑repository basis
  - Perform first‑stage filtering using `project.godot` settings and differences between Godot 3/4 syntax
  - Use the RAG chatbot to further determine Godot 3/4 status, legacy API usage, and suitability for Godot 4
  - Generate instruction/response data from the data refined for Godot 4
  - Train a Godot 4 coding model with SFT and DPO/Preference data
- Reflection
  - Because I wanted to leave only the finished results over the past 10 days, I ended up not recording the process
  - However, I realized that failed experiments, stuck points, and mid‑process judgment changes are the crucial records for guiding the next steps
  - Going forward, I will focus less on leaving only perfect outcomes and more on consistently documenting the flow of attempts and decisions to keep improving

- Development Retrospective: [docs/retrospectives/2026-06-12.md](docs/en/retrospectives/2026-06-12.md)

### June 2, 2026

- Decided to try a new Godot assistant model [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - However, this model lacks image interpretation ability, so we will have Codex take on the auxiliary role of directly checking and interpreting asset images
  - Codex will store asset paths, pixel sizes, purposes, duplication status, and cautions in English in [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md)
  - The plan is for Qwen to refer to the documented asset descriptions rather than opening PNGs directly when selecting assets during Godot coding
- Investigated Reddit MCP candidates via `web-search-mcp` in Qwen and added [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Experimenting with attaching the Reddit search/investigation flow to MCP to make it easier to find community examples or Godot‑related problem‑solving material
- Checked the reference project [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) for running models locally
  - Will review whether it can be used as a reference for simplifying model execution setup on local GPU/server environments
- Looked at [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) as a fine‑tuning/learning experiment candidate
  - May try it later if we need to adapt/tune the model based on collected Godot work patterns or failure cases
- `qwen2.5-coder` showed different response behavior depending on vLLM vs. llama.cpp execution
  - In llama.cpp, Qwen Code’s tool calling was not properly linked, resulting in output like `<function=glob>` text
  - vLLM has a higher likelihood of supporting tool calling due to its execution style, but in our current experiments neither produced stable code fixes
  - The current model/serving combo lacked the ability to grasp the overall project context and make corrections, but we will treat this as a fine‑tuning/environment‑alignment task rather than giving up on turning it into a Godot coding tool
  - The goal is to make Qwen a coding agent that performs actual code modifications, not just a limited assistant
- Will explore additional insights on AlphaEvolve as suggested by the coach and decide whether to incorporate it into the project’s experimentation/optimization flow if needed
- Development retrospective: [docs/retrospectives/2026-06-02.md](docs/en/retrospectives/2026-06-02.md)

### June 1, 2026

- Ran the Godot project and checked the map generation results
  - Today’s actual project work centered on running Godot to view the map state
  - The model could not reliably interpret images and screen results, making it hard to judge map improvements
- Custom web‑search MCP in a private repository
  - Adjusted `web-search-mcp` to match the desired search flow and output
  - Tools other than Qwen Code had poorer usability with web‑search MCP than expected, feeling frustrating
- Qwen Code, Codex, OpenCode comparison test
  - Qwen Code frequently repeated answers and retried plans
  - Codex and OpenCode showed limits in understanding Godot context and interpreting images
  - Some tools failed while planning, and sub‑agents for research queried the filesystem, breaking the flow
- Godot‑specific model experiment
  - Used Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` model on RunPod
  - Reference: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Several models tend to suggest code patterns from older Godot versions rather than the latest, prompting a specialized model trial
  - However, this specialized model has few parameters and weak context understanding, so it was not as stable as hoped
- AI tool usage reflection
  - Qwen Code seems unlikely to overcome repetitive issues without careful tuning, regardless of the model used
  - Godot work is hard to consider complete without verification on an actual running screen
  - I feel this area may not be a good fit for me
  - Starting tomorrow, I will gather the necessary Godot work patterns myself and attempt fine‑tuning
- Development retrospective: [docs/retrospectives/2026-06-01.md](docs/en/retrospectives/2026-06-01.md)
- Meeting minutes: [docs/meetings/2026-06-01.md](docs/en/meetings/2026-06-01.md)

</details>

<details>
<summary>May 2026</summary>

### May 29, 2026

- Organized Qwen Code automation environment
  - Aligned the original `qwen-code` `.github` workflow and `.qwen` configuration paths and applied them to the `test/ci-verify` branch
  - The `.qwen` directory is ignored, so forced inclusion with `git add -f .qwen`
  - Verified GitHub Actions setup for Qwen PR reviews, issue triage, and follow‑up bot
  - Adjusted the repository guard for `QwenLM/qwen-code` in the Qwen automation workflow to match the current repo
- Summarized RunPod self‑hosted Qwen API integration method
  - Requires `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL` as GitHub Actions secrets
  - `QWEN_CODE_BOT_TOKEN` and `CI_BOT_PAT` are for GitHub PAT usage, not model API keys
- CI cleanup
  - Removed SDK Python checks and E2E Tests workflow that assumed the original Qwen Code structure
  - The current project lacks `packages/sdk-python`, `npm run build`, `npm run bundle`, `test:e2e` directories, so keeping the original CI would cause failures
  - Simplified `Idea World CI` to focus on `npm ci` + `npm run lint` for this repository
  - After successful manual lint check and Qwen PR Review execution in PR #3, completed squash merge
- Investigated web‑search MCP
  - Checked `web-search-mcp` that provides `bing`, `brave`, `duckduckgo` searches
  - Reference: https://github.com/mrkrsl/web-search-mcp
  - Plan to fork later and customize the result format to fit Qwen Code flow
- Issue discovered while using Qwen 3.6 model
  - Misinterpreted the need to sync the `.github` workflow as a simple copy of some `.qwen` files
  - Confirmed that even simple directory sync tasks require prior verification of source/target diffs
  - Search capability improved, but separate verification is needed for interpreting search results in the context of code work
- After 2 PM, an internet outage cut off the RunPod Qwen server, halting further automated verification
- Development retrospective: [docs/retrospectives/2026-05-29.md](docs/en/retrospectives/2026-05-29.md)

### May 28, 2026

- Create project
- Organize farming‑game concept
- Collect and download game assets (132 PNGs)
  - Clone GitHub repos: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Sources: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - Asset categories: characters (26), tiles (19), objects (36), ui (31)
  - All available for commercial use
- Set up CI/CD pipeline: GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9 flat config migration (`.eslintrc.json` → `eslint.config.js`)
  - Fixed reviewdog `fail_level` bug (`errors` → `error`)
  - CodeRabbit AI PR review — all checks passed (5/5 ✅)
  - Integrated CodeFactor — automatic code scoring (A~F)
- AI tool integration: CodeRabbit + Qwen Code (RunPod self‑hosted)
- LLM: Development using Qwen 3.6 35B (RunPod)
- Development retrospective: [docs/retrospectives/2026-05-28.md](docs/en/retrospectives/2026-05-28.md)

</details>

## Asset Structure
```
assets/
├── characters/    - characters, animal sprites
├── tiles/         - tileset (ground, water, buildings, environment)
├── objects/       - furniture, crops, trees, tools
├── ui/            - buttons, dialog boxes, icons, mouse cursor
├── music/         - BGM (unsorted)
└── sfx/           - sound effects (unsorted)
```
## Preparation of Godot Official Documentation RAG Data

For the Godot 3/4 detector and future Qwen‑based Godot coding model training, we built separate RAG data based on the official documentation. The goal is that the LLM does not arbitrarily decide labels; instead, it creates label candidates based on evidence chunks and system rules from the official documents, while the LLM only assists with explanation/modification code/training data generation.

The related documents are collected at the following locations.

- [docs/README.md](docs/en/README.md): Documentation directory index
- `docs/research-notes/`: Design memos and data generation structure
- `docs/roadmaps/`: Overall development roadmap
- `docs/retrospectives/`: retrospectives by date
- `work/godot_rag/`: currently empty. RAG chunking/post‑processing artifacts have been removed
- `outputs/godot_docs_full/`: Results of crawling the Godot official documentation

Related retrospectives:

- [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/en/retrospectives/2026-06-17-godot-rag-judge.md)
- [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/en/retrospectives/2026-06-18-godot-rag-reset.md)

### Source Data

The original official documentation to be used for RAG is located at the following path.
```text
outputs/godot_docs_full/pages
```
`outputs/godot_docs_stable` is an intermediate recovery folder and is not used as RAG baseline data.

Final collection verification:
```text
Official search index target pages: 1568
Collected markdown pages: 1570
Missing pages: 0
Failed fetches: 0
```
The reason there are two more is because the URL‑encoded aliases of `@GDScript` and `@GlobalScope` were collected together.

### Chunking Status

The RAG chunking/post‑processing/catalog deliverables created on June 17 were removed from the baseline on June 18.

Removed scope:
```text
v1 docs_chunks.jsonl  
v2 docs_chunks_v2.jsonl  
v3/v3.1 catalog/index/mapping deliverable  
Chunking/post‑processing/validation draft script  
Initial chat/index draft
```
Reason for removal:
```text
The chunking was performed without sufficiently analyzing the structure of the original official documentation.  
Assigning chunking and post‑processing to the LLM made intermediate judgments opaque.  
Some APIs were treated as core MVPs or hard‑coded, causing the overall document‑based RAG purpose to become unstable.  
As a result, it became difficult to separately verify chunk quality, metadata, and catalog reliability.
```
The next task is not to create a new chunk immediately, but to first analyze the actual structure of the original documents in `outputs/godot_docs_full/pages`.
