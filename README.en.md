<!-- multilingual-docs: source=README.md lang=en hash=77534edf6e4bf32f735beb13789ab959fd586602bdac87e61301214d73d87d84 -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> A personal lab for experimenting with and documenting Godot, data collection, and tool creation to build `idea_world`.

## Repository Direction

It started as a repository for making games. I wanted to implement scenes I wished I could experience in real life, like a farming simulation, inside a game.

Now the scope has broadened to better understand Godot, and to create tools that explain, fix, and transform Godot code. Ultimately, I want to use that experience and those tools to build the `idea_world` I envision.

So this repository is closer to an `idea_world_lab`. It’s not just a place to let ideas drift by; it’s a workspace where I record experiments, retrospectives, architecture, data collection, model‑training preparation, and game‑development directions needed to create `idea_world`.

It is **not** meant to look like a finished product. It includes failed experiments and shaky judgments, documenting how I thought and iterated.

## Project Nature

I don’t want this project to end as a simple RAG example that just scrapes Godot documentation. I’m collecting material based on the official docs, preserving the original text, separating table roles, matching evidence, attaching validators, and recording a debugging‑focused production flow.

The Godot official documentation and external assets inside the repository follow their original licenses and are noted separately. All other retrospectives, diagrams, screenshots, validation flows, explanatory order, and tool‑design records are original work.

The project does **not** aim to monopolize the abstract RAG concept. It seeks to learn and share within the open‑source ecosystem while clearly preserving the sources and context of my own failure records and design flows.

Licenses and external source attributions are listed separately in [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## The Game I Originally Wanted to Make

The first game I imagined was a farming simulation. I wanted to capture the calm I felt in *Stardew Valley*, the gentle rhythm of life on a farm, and implement a lifestyle that’s hard to live out in reality inside a game.

Now I’m building Godot models and tools first, to make that game better, rather than focusing on the game itself. The direction hasn’t disappeared; it’s simply expanded into foundational work for the game.

## Current Interests

- Collecting Godot official documentation and converting it to JSONL
- Organizing evidence for Godot 3 → Godot 4 migration
- Designing datasets for Godot code explanation / transformation
- Experimenting with Retriever, Validator, and LLM‑call flows
- Creating tools and models that can later be linked back to game development

## Development / Automation Flow

- **LLM**: Experiments based on Qwen 3.6 35B. Validating Godot doc classification, code explanation, and migration‑data generation flows
- **AI PR Review**: Separate from the CodeRabbit GitHub App, I’m pulling the qwen‑code workflow and customizing it to leave comments on PRs
- **AI PR Review API**: Initially halted due to cost, now retrying by switching to the OpenRouter free tier using `openai/gpt-oss-120b:free`
- **Static CI**: GitHub Actions + ESLint
- **Code Score**: Automatic CodeFactor A–F evaluation
- **Assets**: Reviewing free/CC0 assets such as Sprout Lands, FarmLands, SpriteCook, Kenney, etc.

## Development Log

<details open>
<summary>July 2026</summary>

### July 15, 2026

- Worked on the bus heading to Seoul today.
- Reviewed from the beginning the classification, synthetic code generation, JSONL creation, and validation flow based on the `Qwen Validation Debugger` analysis document written on July 13.
- While analyzing, identified the following issues:
  - The description of the `common`/`separate` classification stage was carried directly into the code‑generation input, allowing incorrect version syntax to be mixed into the factual basis of the next generation stage.
  - Because we did not verify whether the generated synthetic code could be parsed by the actual Godot engine, Godot‑4‑only syntax could slip into Godot‑3 code and still proceed to the next step.
  - It was difficult to guarantee that independently generated version‑specific code would maintain the same functionality, input flow, target, and result.
  - Insufficient restriction of field types and nested structures in JSONL responses could produce shapes that differ from the existing schema.
  - When generating negative JSONL, the current code could be included, causing the model to reuse the direct evidence of the current code.
  - If a slot belongs to a different version or lacks pre‑change direct evidence, the model’s judgment could produce an incorrect **yes**.
  - Limited retry logic and structured‑response constraints were lacking for distinguishing HTTP 429, 502, 503, 504, connection closures, and request timeouts.
- Determined that rather than fixing only parts of the prompts, we need to re‑establish the fundamental flow, so created a new document defining the input, generation, inspection, schema, and judgment order for synthetic data E2E.
- Re‑clarified the purpose of the `Qwen Validation Debugger`: to verify E2E with synthetic data before building the actual Retriever and validator.
- Separated classification results from synthetic code‑generation input so that the classification model’s description does not get mixed into Godot 3/4 code generation.
- Improved the process so that generated synthetic code is not only handed to Qwen’s self‑judgment but also immediately checked with the actual Godot 3/4 engine using `--check-only --script`.
- Modified negative JSONL generation to avoid copying the current code; instead, it dynamically selects other test items, and after generation checks whether the current code’s direct evidence overlaps.
- Updated the existing JSONL schema validation to check required fields, types, enums, and optional fields, and to handle judgments that can be definitively decided from version and direct string evidence before calling the model.
- Design and test records: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/en/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Connected the `ideaworldlab.com` domain purchased from Cloudflare to the Vercel project, completing DNS verification and HTTPS certificate issuance.
- Configured SEO/GEO foundations so that pages parsed from README and docs are automatically reflected in canonical, hreflang, sitemap, robots, Open Graph, and JSON‑LD without manually registering each document.
- Registered a dynamic sitemap containing Korean, English, Japanese, Chinese, Portuguese (Brazil), Spanish, French, German, Russian, and `x-default` in Google Search Console, confirming that 1,074 pages for `ideaworldlab.com` are recognized correctly.
- Registered the site with Google, Bing, Naver, and Yandex.
- Baidu requires a Chinese phone number and regional information for site registration, so it was excluded from this round of search‑engine registrations.
- Retrospective: [docs/retrospectives/2026-07-15.md](docs/en/retrospectives/2026-07-15.md)

### July 13, 2026

- Increased the amount of official‑document JSONL collected by the Markdown → JSONL Converter from 1,260 to 1,281 items.
- Continued logging in the `Qwen Validation Debugger` from entry 33 up to entry 35.
- Burnout hit hard as search‑engine registration, debugging program tweaks, fatigue, and dissatisfaction with the website design overlapped, prompting a need to change the workspace and workflow.
- Authored a code‑structure analysis document to distinguish whether issues in the `Qwen Validation Debugger` stem from prompts, code, or generation: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/en/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Today only organized the `Qwen Validation Debugger`.
- Retrospective: [docs/retrospectives/2026-07-13.md](docs/en/retrospectives/2026-07-13.md)

### July 12, 2026

- Deployed the multilingual development diary app to production on Vercel.
- Deployment link: [https://ideaworldlab.com](https://ideaworldlab.com)
- Started with the Vercel default domain and later replaced the official link with a custom domain.
- Advanced the official‑document JSONL conversion count with the Markdown → JSONL Converter from 1,230 to 1,260 items.
- Introduced an automatic translation pipeline on the 11th.
- Retrospective: [docs/retrospectives/2026-07-12.md](docs/en/retrospectives/2026-07-12.md)

### July 10, 2026

- Collected official document JSONL conversion from 1,180 to 1,230 using Markdown → JSONL Converter
- Found that the multilingual translation pipeline is delayed more than expected, and stabilization may take a long time
- Tested the multilingual document synchronization pipeline in a private repo, and established the following criteria

Document structure criteria:

- Use the Korean document as the reference document
- Multilingual documents are placed in `docs/<lang>/...` format
- Sub‑paths that were directly under `docs/` are considered Korean reference documents and moved under `docs/ko/...`
- Language codes use standard codes such as `ja`, `zh`, `pt-BR` rather than arbitrary codes like `jp`, `ch`
- The root `README.md` remains a root document
- Translated READMEs are also handled relative to the root
- Ensure that changes to `README.md` do not incorrectly propagate to files inside `docs/`
- Prevent existing language folders such as `docs/en`, `docs/ja` from being nested like `docs/ko/en`
- When testing compressed files, only extract and apply changes to `README` and `docs`

Link and path criteria:

- Update README and docs internal links to match the target language. For example, a Korean README link `docs/ko/...` becomes `docs/en/...` in the English README
- Relative paths between documents inside docs are also changed according to the target language
- Keep image paths, subdirectory links, and relative paths from breaking during translation/synchronization
- Language links in the README should be presented so that users feel they can navigate or switch to the corresponding language document

Automatic synchronization criteria:

- When a file is added to `docs/ko`, create corresponding files for other languages
- When a file is deleted from `docs/ko`, delete the corresponding files in other languages
- When a specific file in `docs/ko` is modified, only the corresponding files in other languages are regenerated
- Do not translate the entire set from scratch each time
- Do not re‑translate languages/files that have already succeeded
- Do not delete successfully generated outputs even if some translations fail
- Remove only the failed target files and regenerate them on the next run
- Skip language folders that already match based on file‑count comparison or simple version files
- Version files should be simple, like `v1` or a number, rather than complex JSON/hashes

Translation processing criteria:

- Test translations with the actual API
- Do not use mock success handling
- Determine chunk size based on the model’s official context/output limits
- Prioritize truncating output so that the actual translation does not exceed `max_tokens` rather than the input context
- Inspect each chunk immediately after translation
- Queue any failed regions detected during the immediate post‑translation check
- For queued failures, increase depth, split further, and re‑translate/re‑inspect
- Avoid a structure that only checks once after concatenating all chunks

Inspection criteria:

- Verify that Korean text does not remain in the translation result
- Verify that whitespace has not disappeared
- Verify that the Markdown structure is preserved
- Verify that code fences, links, images, and headings are preserved
- Do not judge languages like Chinese, which become shorter, solely by length comparison
- Read the output to ensure there are no oddities compared to the original

Failure log criteria:

- Distinguish failure causes such as `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, empty responses, etc.
- Log response headers, body, latency, model name, input size, and token usage
- Prevent a single failure from stopping the entire pipeline or deleting outputs
- If failures repeat, analyze the cause first

NVIDIA API usage criteria:

- Test the translation pipeline based on the NVIDIA API
- `gpt-oss-120b` accepts up to 128k input context, but NVIDIA API policy limits output to about 4,096 tokens
- Even if large inputs can be provided, output limits may cause truncation, so the practical chunk size is based on a 4,096‑token output limit
- Attempt up to 40 calls per minute; if errors occur, apply wait/retry policies

Hard‑coding criteria:

- Use structural rules such as `docs/<lang>`, markers, link regexes, and code‑fence parsing
- Do not arbitrarily change or remove specific words
- Do not arbitrarily remove `example.com`
- Do not register each document file individually by path
- Do not forcefully replace linguistic expressions or specific sentences/words

Operation criteria:

- Review both GitHub Actions and Mac self‑hosted runner
- When running on Mac, keep the flow that automatically commits/pushes after completion
- Provide progress visibility similar to GitHub Actions
- Log which language/file/chunk is currently processing
- Clearly record branch name, run URL, failure cause, and current progress

Separate from translation, I recently discovered an interesting document.

- Checked [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- It appears you can call the API with `curl` without an API key and receive text responses, and even generate images
- I wonder if we could experiment lightly without worrying about creating an API key or being billed
- I tried building something fun with this, and plan to release it later after further use

- Refactored the version‑separated JSONL slot structure of `Qwen Validation Debugger`
  - `docs_chunks` is a code‑explanation basis, so keep separate slots for Godot 3 code and Godot 4 code explanations/unrelated explanations
  - Instead of creating separate JSONL files for `api_mapping` and `label_prototypes` for Godot 3 and Godot 4, combine Godot 3 and Godot 4 code into a single `3 → 4` conversion‑basis JSONL
  - The expected validation values for the `3 → 4` conversion JSONL are “yes” for Godot 3 code and “no” for Godot 4 code
  - The expected validation values for the unrelated conversion JSONL are “no” for both Godot 3 and Godot 4 code
- Retrospective: [docs/retrospectives/2026-07-10.md](docs/en/retrospectives/2026-07-10.md)

### July 8, 2026

- Progressed the official documentation JSONL conversion count with the Markdown → JSONL Converter from 1,074 to 1,180 items
- In the early morning, worked with an SSAFY peer and discussed AI philosophy, astronomy, and various hypotheses, feeling that my thinking broadened considerably
- Talked with an SSAFY peer on the topic “Would AI be the same as humans?” and considered AI learning and human learning side by side
  - The process by which a baby learns the world through senses such as sight, hearing, and smell seemed like SFT, and the way parents correct repeated utterances could be seen as DPO
  - Imagined that if we built an AI simulation, we could include a childhood AI, a trained AI, and events of offspring/extinction/birth, as well as natural events like Earth formation, evolution, meteor impacts, and earthquakes
  - If all AIs shared the same philosophy and safety rules, they might converge to an average or collapse, so an ecosystem of AIs with different philosophies and capabilities may be needed
  - Age‑related memory decline or dementia can be likened to AI hallucinations, and journaling/reading/context grasp feels like continuous learning and memory correction for humans as well
- Briefly checked the reference material shared by the SSAFY peer
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): a page to try the Docusaurus documentation site directly in the browser
  - DesignCompass’s Meta Astryx article: an article about Meta’s publicly released React + StyleX‑based design system. It was interesting that the design system was crafted to be understandable and usable by AI coding agents
- As the README grew, judged that Qwen PR Review might miss the actual code‑review context because it spends time reading the README body
- Modified the Qwen PR Review workflow to exclude `README.md` from the review input
- Recorded entries 23 through 32 with `Qwen Validation Debugger`
- Retrospective: [docs/retrospectives/2026-07-08.md](docs/en/retrospectives/2026-07-08.md)

### July 7, 2026

- While translating yesterday, an idea suddenly came up: what if I operated my retrospectives, failure logs, and thought processes on Vercel as a nine‑language site?
- It’s still a post‑translation‑tool consideration; for now I’m leaving it as an idea note
- Progressed the official documentation JSONL conversion count with the Markdown → JSONL Converter from 1,040 to 1,074 items
- Continued only up to entry 23 with `Qwen Validation Debugger` after entry 22
- Retrospective: [docs/retrospectives/2026-07-07.md](docs/en/retrospectives/2026-07-07.md)

### July 6, 2026

- Decided to create a Godot model and, based on it, develop games, so we will record daily keywords in [docs/story/README.md](docs/en/story/README.md)
- Progressed the official documentation JSONL conversion count with the Markdown → JSONL Converter from 950 to 1,040 items
- Recorded entries 11 through 22 with `Qwen Validation Debugger` after entry 10
- Tried to run the translation system via a GitHub workflow, but due to quota limits and long processing times switched to local execution on a MacBook. However, occasional empty responses during chunk‑by‑chunk translation caused a brief delay in adoption
- Retrospective: [docs/retrospectives/2026-07-06.md](docs/en/retrospectives/2026-07-06.md)

### July 5, 2026

- After imposing a strong license on July 4, I couldn’t sleep and felt uneasy, so I organized my thoughts
- Wrote `idea_world` as a hobby repository, but felt the strong warning and the repository’s nature didn’t match
- Used this opportunity to reflect and wrote a retrospective
- Progressed the official documentation JSONL conversion count with the Markdown → JSONL Converter from 850 to 950 items
- Most NVIDIA free‑endpoint models have a response `max_tokens` limit of around 4,096, which I confirmed as a constraint during translation pipeline testing
- Retrospective: [docs/retrospectives/2026-07-05.md](docs/en/retrospectives/2026-07-05.md)

### July 4, 2026

- Because I’m strongly attached to my work, I created a license file to protect the repository’s code, documentation, and data
- Applied the root license to my original work, and added a separate notice in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) so that Godot documentation and external assets follow their own original licenses
- At the time I was worried that my work might be repackaged under a different name, but decided on July 5 to tone down the wording and reorganize it around attribution and notices
- I plan to conduct a large‑scale document cleanup that will consolidate the accumulated roadmap, retrospectives, observation logs, and implementation records in one go
- Referencing the GitHub official documentation translation flow, I temporarily placed README multilingual link candidates in nine languages
  - English, Korean, Japanese, Simplified Chinese, Brazilian Portuguese, Spanish, French, German, Russian
- The translation pipeline tested on July 3 worked reasonably well for four languages; extending it to all nine will require additional testing
- Retrospective: [docs/retrospectives/2026-07-04.md](docs/en/retrospectives/2026-07-04.md)

### July 3, 2026

- Saw via an Instagram Reel that NVIDIA provides model APIs at `https://build.nvidia.com/models`
  - As of today, 78 free endpoints are caught by the “Free Endpoint” filter
  - The exact free‑offering scope, call limits, and model‑specific usage conditions need to be verified
  - I will review how to incorporate this into the Godot documentation/data‑processing flow
- Because the current documentation backlog is large, I plan to build an automatic translation system
  - First, we need to think about a workflow that can organize official docs, retrospectives, and design documents in multiple languages
  - The related automatic translation flow is already being tested in a private repo to some extent
  - A translation pipeline using NVIDIA free model APIs is partially successful via GitHub workflow secrets
  - Once fully stabilized, it will be adopted, though translation/synchronization takes a considerable amount of time
- Progressed the official documentation JSONL conversion count with the Markdown → JSONL Converter from 737 to 850 items
- Verified 10 out of 50 test items with the `Qwen Validation Debugger` created on June 30
  - In item 1, observed a case where an alternative code description in `docs_chunks` was judged as “yes” as if it were evidence
  - Items 3, 4, 7 showed that migration evidence based on Godot 3 was also marked “yes” for code already in Godot 4 form
  - Item 8 revealed that a `docs_chunks` candidate on a similar topic was marked “yes” even though it differed from the actual code behavior
  - Rather than blocking specific strings, I recorded the direction to refine the validation prompt so it more accurately assesses the relationship between current code and JSONL candidates
- Retrospective: [docs/retrospectives/2026-07-03.md](docs/en/retrospectives/2026-07-03.md)

### July 2, 2026

- No separate retrospective
- Collected official documentation JSONL conversion from 655 to 737 using Markdown → JSONL Converter
- For the time being, I plan to post short daily collection records rather than large implementations
- Collection is performed only when RunPod is running

</details>

<details>
<summary>June 2026</summary>

### June 30, 2026

- Because it was World Cup season, I couldn’t sleep properly while watching the World Cup, so I couldn’t do much work
- The Markdown → JSONL conversion at `localhost:8501` is currently confirmed to be at about 655 items
- Today I focused on simply creating and polishing a validation test debugging tool rather than large collection/training
- Established a strategy for the validation test debugging tool and implemented a separate web tool called `Qwen Validation Debugger`
  - Execution path is `tools/qwen-validation-debugger`
  - Local run command is `npm run validation-debug:debug`
  - Base address is `http://127.0.0.1:8520/`
- On June 28, I manually created Godot code chunks and JSONL with the Qwen chatbot and performed “yes”/“no” validation
  - This method proved feasible, but as the number of items grew, copying/pasting and result comparison became excessive
  - In particular, all three tables `docs_chunks`, `api_mapping`, `label_prototypes` need to be tested, requiring 6 slots for common syntax and 12 slots for version‑separated syntax, making manual management rapidly complex
- The tool loads 50 Godot test items as a sample and first has Qwen label each item as either common syntax or Godot 3/4 separated
  - If it is common syntax, one common code is generated
  - If there is a version difference, Godot 3 code and Godot 4 code are generated separately
  - Afterwards, JSONL slots for each table are automatically assembled
- Re‑confirmed that `docs_chunks`, `api_mapping`, and `label_prototypes` cannot be lumped together under a single “yes/no”
  - `docs_chunks` serve as code‑explanation evidence, so if the code matches directly, the answer is “yes”
  - `api_mapping` and `label_prototypes` are migration source evidence, so often the correct answer is “no” when the code is already applied to Godot 4 or is common syntax
  - Therefore the slot names are divided into `Explanation Evidence`, `Irrelevant Explanation`, `Conversion Needed`, `Already Applied`, `Common/Unnecessary`, `Irrelevant Conversion`
- The biggest change while building the tool was separating the `JSONL generation criteria code` from the `validation target code`
  - Initially, JSONL created from Godot 3 code was validated only against Godot 3 code, and JSONL from Godot 4 code only against Godot 4 code
  - However, we also need to verify whether a Godot 3‑based JSONL yields “no” when applied to Godot 4 code
  - Thus each slot now has separate `Godot 3 code validation` and `Godot 4 code validation` buttons, and results are saved individually
- After creating the tool, development productivity changed considerably
  - Previously I had to request code and JSONL from Qwen each time, paste them back into the prompt for validation, and compare the expected response mentally
  - Now item selection, labeling, code generation, JSONL generation, Godot 3/4 cross‑validation, and raw prompt/response inspection all happen on a single screen
  - Rather than just producing a lot quickly, the biggest benefit is that I no longer get confused about which criteria were used for generation and which code was used for validation
  - When repeating the 50 test items, the amount of state the person has to remember is reduced, allowing failure patterns to be identified more quickly
- With this tool, you can directly see on the screen which prompts are sent, the order in which batch JSONL creation/validation is called, and how the validation prompt and request prompt themselves are constructed
  - Expected responses are fixed according to labeling and slot nature, so the “yes”/“no” criteria are unambiguous
  - Because response results appear per slot instantly, you can see much faster which code‑JSONL combination failed
  - Even if a case fails due to the prompt, the used prompt remains on the screen, making later prompt adjustments easy
- Having built the tool to a reasonable extent, I plan to slow the tempo a bit moving forward, focusing on gradually refining validation criteria rather than aggressively increasing volume
- Record document: [Qwen Validation Debugger Strategy and Implementation Log](docs/en/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospective: [docs/retrospectives/2026-06-30.md](docs/en/retrospectives/2026-06-30.md)

### June 28, 2026

- The goal today is to decide which flow to choose among various search/validation alternatives
  - While keeping `chunkText` unchanged as input, we need to determine how to combine BM25, PostgreSQL full-text search, embedding, reranker, and Qwen direct‑evidence validator
  - Initially it was not a final design; we had gathered the pros and cons of each search method obtained via ChatGPT and the `yes`/`no` response flow as material for judgment
  - Afterwards, based on simulations for each alternative and a comprehensive comparison table, we decided to adopt strategy **F** first
  - Strategy **F** connects `BM25 + embedding + reranker + Qwen direct‑evidence validator`
  - In other words, we keep `chunkText` as the search input, collect a broad set of candidates with BM25 and embedding, reorder them with the reranker, and finally have Qwen verify whether the retrieved JSONL directly matches the current code chunk
  - The next validation will be performed with Qwen testing 50 items per table for `docs_chunks`, `api_mapping`, and `label_prototypes`
  - For each table we will insert about 50 samples split into relevant and irrelevant cases, and check how the responses differ for cases that should yield `yes` versus those that should yield `no`
  - This test is not only to see whether the search works, but also to verify whether the Qwen direct‑evidence validator accepts or discards the retrieved JSONL as a direct justification for the actual code chunk
  - Because it is done manually, the amount of testing required is much larger than expected
  - We created 50 Godot test items, and each item requires checking all three tables: `docs_chunks`, `api_mapping`, and `label_prototypes`
  - For a common function/syntax we create one Godot code chunk, then generate expected `yes`/`no` data for `docs_chunks`, expected `yes`/`no` data for `api_mapping`, and expected `yes`/`no` data for `label_prototypes`; after that we feed the prompt + test code + six data items and observe how the response pattern varies
  - If it is not a common function, we have to create separate code for Godot 3 and Godot 4, effectively doubling the workload
  - To later summarize the results with a classification metric such as F1‑score, we must manually record the true/false outcome for every case
  - Therefore we judged that completing all 50 items in a single day is impossible, and set today’s target to **5** items
  - After completing the 5 items, we will shift from simply increasing the number of tests to first analyzing the `yes`/`no` response patterns observed so far
  - In practice we processed 5 out of the 50 items
  - Even with only 5 items, we noticed that the response flow differs between JSONL generated for Godot 3 and JSONL generated for Godot 4
  - In particular, for code with version differences, using a Godot 3‑based JSONL to check Godot 4 code can still yield `yes` because of common strings or migration evidence, and conversely, using a Godot 4‑based JSONL to check Godot 3 code can produce ambiguous results when source/target strings are mixed
  - Hence, from the next test onward we should not only check whether the six responses are `yes`/`no`, but first separate whether the issue is a common syntax or a version difference, then record the raw responses by separating the `JSONL generation version` from the `code‑under‑test version`
  - This process made us realize that it is not just a matter of tweaking the verification prompt; the prompting strategy and dataset‑collection strategy also need to be revised
  - Going forward, when creating JSONL we should further separate the collection/generation criteria so that common syntax, Godot 3‑specific evidence, Godot 4‑specific evidence, and bidirectional migration evidence do not get mixed
  - Meanwhile, the official‑document Markdown → JSONL conversion continues, and as of today about 600 of the total 1,570 Markdown files have been converted to JSONL
  - Test record document: [Qwen Godot code JSONL evidence matching test checklist](docs/en/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Schema reference: [Qwen test‑purpose JSONL schema and usage](docs/en/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Research memo: [Retriever search alternative ChatGPT memo](docs/en/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Example breakdown document: [Retriever search alternative breakdown document](docs/en/observations/2026-06-28-retrieval-alternatives/README.md)
  - Detailed documents per alternative: [A current full‑text](docs/en/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/en/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/en/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/en/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/en/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/en/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospective: [docs/retrospectives/2026-06-28.md](docs/en/retrospectives/2026-06-28.md)

### June 27, 2026

- After rereading the [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/en/roadmaps/2026-06-26-source-to-ast-input-flow.md) written on the 26th, I judged that the overall consistency of the document was lacking  
  - Rather than adding new content, I think a document that reorganizes the same topic as of the 27th is needed  
  - So I created a new [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/en/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- The initially written 27th document contained many object and structure descriptions, making it difficult to trace how the input actually flows  
  - Then I readjusted the document direction based on PR feedback  
  - Modified it to a form that specifically writes which file and line go into the AST Parser from the input expanded with `# <relative path>`  
  - Using actual line ranges like E020‑E034 in `player.gd`, I organized the flow where that part of the text leads to Retriever search and LLM judgment  
  - File paths are for tracing, and I fixed the rule that only the `chunkText` of the code/text snippet goes into the Retriever search
- `docs_chunks`, `api_mapping`, `label_prototypes` are treated the same way without special handling, and the flow is organized so that the LLM re‑verifies the search candidates
- Today’s work aimed to lock down, in documentation, how input and output connect at each point before actual implementation, to prevent the AI from arbitrarily changing ranges or drifting into abstract structural explanations  
  - Roadmap: [Line‑tracking flow from source input to AST and Retriever](docs/en/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Implemented a `Source Flow Debugger` web tool to verify the documented flow  
  - Ran it locally at `http://127.0.0.1:8010/` to directly inspect Godot project input  
  - Split the project input expanded with `# <relative path>` back into file units; `.gd` files become AST‑type chunks, while `.godot` and `.tscn` become direct chunks  
  - Confirmed that a small Godot project is decomposed into `5 files`, `14 chunks`, `AST 9`, `Direct 5`  
  - Excluded documentation files like [README.md](README.md) from source‑analysis mode, and displayed the exclusion fact and reason on the screen
- Added debugging UI per chunk  
  - Placed `docs_chunks search`, `api_mapping search`, `label_prototypes search`, `Validate JSONL` buttons under each chunk  
  - Organized it so that the search is performed for each table right below the current chunk, not via a global table checkbox  
  - Retriever input shows only `{ "chunkText": "..." }` after removing file path, line number, and prompt  
  - Qwen verification is used only in the `prompt + chunkText + retrieved JSONL` step
- Fixed issues discovered while actually using the web debugger  
  - Removed the problem where sample Godot code was automatically inserted on page load  
  - Cleared the upload input value when clicked so that the browser `change` event fires again even if the same file/folder is re‑uploaded  
  - Added `cache-control: no-store` to static file responses to prevent old JS from persisting during development  
  - Guarded the `client.end()` call so that cleanup works safely even if client creation/connection fails in the PostgreSQL search path
- Recorded the implementation results in a separate document with screenshots  
  - Implementation log: [Source Flow Debugger implementation log](docs/en/roadmaps/2026-06-27-source-flow-debugger-implementation.md)  
  - Screenshots: [Source Flow Debugger Godot analysis view](docs/en/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- As of now, chunk‑level decomposition is considered reasonably successful; the next key focus is how to actually perform DB searches  
  - Need to verify which JSONL candidates return from `docs_chunks`, `api_mapping`, `label_prototypes` using only `chunkText`  
  - Must determine how the Qwen verification step judges relevance of the retrieved JSONL to the current chunk and discards it if unrelated
- Before adding DB search, I experimented with GPT to create related/unrelated JSONL for a demo Godot chunk and tested a matching‑prompt  
  - Initially, asking “Does this JSONL contain content corresponding to the source code? Answer yes/no only” resulted in both related and unrelated JSONL being answered “yes”  
  - Then I limited “yes” to cases where at least one of `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code`, `before_code` directly matches the actual SOURCE_CODE string/API call  
  - By avoiding broad word similarity or the LLM’s prior Godot knowledge and looking only at the string evidence in the JSONL, related JSONL returned “yes” and unrelated JSONL returned “no”  
  - This experiment gave the criterion that the Qwen verification after DB search should first assess whether the retrieved JSONL contains a string evidence that directly matches the current chunk, rather than a “plausible semantic similarity”  
  - Observation log: [JSONL collection status‑based test repository selection observation log](docs/en/observations/2026-06-27-jsonl-repository-selection-observation.md)  
  - Observation log: [JSONL evidence‑matching prompt observation](docs/en/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)  
  - Retrospective: [docs/retrospectives/2026-06-27.md](docs/en/retrospectives/2026-06-27.md)
- Tomorrow I will create several demo sets of related/unrelated JSONL for Godot chunks and repeatedly test how Qwen derives “yes”/“no” based on the evidence

### June 26, 2026

- Based on [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/en/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), I organized the flow that passes prompts and source‑code input to the AST Parser  
  - The prompt is not a target for AST syntax analysis but is separated for analysis intent and Retriever/LLM judgment direction  
  - The AST Parser receives source code, file path, file type, original hash, and other source metadata  
  - The Retriever should search the vector DB based on APIs, symbols, identifiers, and prompt intent words extracted from code snippets, not on file paths  
  - The document written today needs to be reviewed again tomorrow, especially to ensure that the boundaries of AST fragments, direct chunks, Retriever queries, and trace metadata remain consistent throughout the document  
  - Roadmap: [Flow that passes source‑code input to AST analysis](docs/en/roadmaps/2026-06-26-source-to-ast-input-flow.md)  
  - Retrospective: [docs/retrospectives/2026-06-26.md](docs/en/retrospectives/2026-06-26.md)

### June 25, 2026

- Reorganized the roles of `docs_chunks`, `api_mapping`, and `label_prototypes` in the Godot source‑code analysis pipeline
  - `docs_chunks` is used in the data flow for generating code explanations. It searches official‑document chunks based on AST/code fragments and prompts, discards irrelevant evidence, and creates explanation JSONL.
  - `api_mapping` stores how function names, class names, and symbol names changed from Godot 3 to Godot 4.
  - `label_prototypes` stores transformation patterns for cases where not only the name changed but the usage style, argument composition, and call pattern changed as a whole.
- Organized a structure that analyzes a GitHub project or local filesystem by AST/code‑fragment units, calls the necessary Retriever, and then invokes Qwen 3.6 on demand
  - Official‑document Markdown is classified according to content type and saved as JSONL in one or more of `docs_chunks` (explanatory text), `api_mapping` (name/symbol changes), or `label_prototypes` (usage/call‑pattern changes).
  - For each fragment, Retriever search results, LLM verification results, and Validator pass results are stored in a JSONL/score‑DB flow.
  - The columns, aggregation method, and classification labels of the score DB have not been decided yet; for now it is fixed to act only as a storage for pre‑classification results before filesystem categorization.
  - Later, the classified filesystem will be used as source material for designing SFT and DPO.
  - While documenting the LLM classification method, we discovered that, contrary to the original requirement, the LLM was sending only the first 3000 characters of the generated code instead of the entire Markdown; this has been corrected to transmit the full Markdown as originally requested.
  - This work reaffirmed that documentation is not merely a record but a process for verifying the actual behavior of code.
  - During Markdown → JSONL conversion, after the RunPod server stopped unexpectedly and the Streamlit app was relaunched, we observed that the previous progress was not reset and continued.
  - After restarting the app, the file that was being processed returned to `pending`, and on the next run the existing classification results were reused, allowing processing to resume from the same file.
  - For long‑running conversion jobs, we noted the need for an alert setting that can notify early when the RunPod server is terminated or becomes unresponsive.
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
  - Left the embedding column open; the actual vector index will be created in a separate migration after the embedding model dimensions are finalized.
  - DB setup documentation: [docs/database/2026-06-22-local-postgres-setup.md](docs/en/database/2026-06-22-local-postgres-setup.md)
- Recorded a retrospective of the Markdown → JSONL conversion and local DB ingestion preparation
  - Described the workflow of converting official‑document Markdown to intermediate JSONL for preview/validation before loading into the DB.
  - Explained why the conversion output is split into `docs_chunks`, `api_mapping`, and `label_prototypes` and structured for easy insertion into a local PostgreSQL.
  - Retrospective: [docs/retrospectives/2026-06-22.md](docs/en/retrospectives/2026-06-22.md)
- Documented the reasons for making the repository public and then private again, and reflected on the decision
  - Felt insecure about current skill level, making public release burdensome, but believed that sharing records could help others and accelerate personal growth.
  - Also outlined a plan to run a local LLM endpoint on an Oracle Cloud 24 GB VRAM instance and attach it to GitHub workflow/PR‑review automation.
  - Due to loss of the Oracle Cloud account and the hassle of RunPod setup, LLM‑based PR‑review automation will be postponed.
- Decided to focus today on converting roughly 1,500 official‑document Markdown files to JSONL and loading them into the local DB
  - Converting a single file takes longer than expected, so it is still uncertain whether all 1,500 can be finished today.
  - Based on current logs, 39 files are `done` and 4 are `deferred` after about 1 hour 9 minutes, totaling 43 files processed.
  - The average speed is about 1.6 minutes per file, so converting all 1,570 files is estimated to require roughly 42 hours.
- Planned verification steps for the days after tomorrow, when time will likely be unavailable
  - Will inject the already generated JSONL into the local PostgreSQL and verify that it is searchable.
  - Following the workflow in [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/en/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), a small‑scale test will be run from Python script: source code → AST Parser → Retriever → evidence JSONL → Qwen 3.6 API call.
  - Will intermittently check how Qwen 3.6 responds based on Retriever evidence.

### June 21, 2026

- Felt the need to rewrite the entire Godot LLM/RAG/SWE Agent architecture
  - So far, partial work and deliverables have emerged first, causing the overall baseline to wobble
  - Decided to first reorganize the whole architecture as a single unit, then design each step’s detailed architecture separately
  - Plan to separate the flow that continues from data collection, official‑document analysis, chunking, RAG, labeling, SFT/DPO, to the SWE Agent into stages and re‑define it
- Organized the Godot official‑document RAG classifier schema and architecture into the main roadmap document
  - Defined the criteria for converting the Markdown source in `outputs/godot_docs_full/pages` to JSONL
  - Documented draft PostgreSQL tables `docs_chunks`, `api_mapping`, `label_prototypes` and their indexing strategy
  - Recorded the separation of responsibilities and injection order for the AST Parser, Retriever, Validator, and Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/en/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Recorded a retrospective of the questions asked to Qwen about the Markdown → JSONL converter implementation direction
  - Summarized that beyond a simple CLI converter, web upload, API‑key entry, conversion diff checking, schema validation, and multi‑table routing are needed
  - Noted that a single Markdown file can be mapped simultaneously to `docs_chunks`, `api_mapping`, and `label_prototypes`
  - Retrospective: [docs/retrospectives/2026-06-21.md](docs/en/retrospectives/2026-06-21.md)

### June 20, 2026

- Decided to consider defensive criteria to avoid collecting malicious data during the data‑collection process
  - Since AI‑generated code or documents may contain ASCII‑code transformations, Unicode‑confusing characters, invisible control characters, obfuscated strings, etc., we need to think about how to detect and normalize them at the collection stage
  - Concluded that it is more important to set criteria for filtering malicious/contaminated/obfuscated data first, rather than simply gathering a large amount of GitHub data
- Work may be delayed for a while due to a condition issue

### June 18, 2026

- Yesterday I drank about 1 liter of coffee at a café, and today I felt very unwell, so I couldn’t code properly
- Removed all outputs created on June 17 for the Godot RAG chunking/post‑processing baseline
  - Deleted v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, and v3/v3.1 catalog/index/mapping outputs
  - Also deleted the draft scripts for chunking/post‑processing/validation and the initial RAG chat/index draft
  - Left `work/godot_rag/` empty for now, to avoid using the faulty outputs as a baseline
- Recorded the reason for the cleanup as a retrospective
  - Determined that the problem was proceeding with chunking before sufficiently analyzing the original official‑document structure
  - The goal of using the entire Godot official documentation became polluted as the LLM arbitrarily selected an “MVP core API” and drifted toward hard‑coding/over‑reinforcement
  - Noted that, without my instruction, ChatGPT/Codex would arbitrarily narrow the scope or assume an answer existed before a step was finished, producing the next output prematurely
  - Concluded that when the provenance of LLM‑generated content, regex candidates, official‑document evidence, and user‑approved rules gets mixed, it cannot be used as a basis for the labeler/RAG discriminator
- Re‑recorded the shortcomings of the current architecture
  - Static‑analysis layer is weak
  - No GDScript AST/parser‑based validation
  - Godot project dependency graph is weak
  - Execution/syntax validation is weak
  - Label taxonomy is still coarse
  - Distinguishing provenance between LLM‑generated content and verified answers is weak
  - Design for data leakage/duplicate removal is weak
- Reset the next work direction to the original analysis of `godot_docs_full`
  - Instead of immediately rebuilding the RAG or catalog, we will first analyze `outputs/godot_docs_full/pages` itself
  - Need to verify what Markdown structure each class reference, migration, and tutorial document has
  - Must redesign which chunk granularity to use—page‑level, section‑level, or API‑member‑level—according to the Godot official‑document structure
  - Decided that a validation‑report standard should be defined before chunking
- Development retrospective: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/en/retrospectives/2026-06-18-godot-rag-reset.md)

### June 17, 2026

- Reorganized the Godot 4 coding model direction from simple Q&A learning to a SWE‑agent trajectory learning perspective  
  - Determined that small instruction Q&A alone makes it difficult to handle project‑level requests such as “make a map”  
  - Concluded that a real coding agent needs a trajectory that includes repository navigation, relevant file selection, code modification, testing/verification, and patch generation  
  - Recorded related keywords `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`  
  - Summarized reference cases: SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset  

- Documented the entire Godot LLM development roadmap with images and text  
  - Structured the overall flow as `data → first‑stage RAG chatbot → SFT → DPO → SWE Agent`  
  - Divided the process from Stage 0 preparation to Stage 6 continuous improvement, covering data collection/structuring, first‑stage RAG chatbot, data labeling, model training, SWE Agent development, and operation/re‑training  
  - The core idea is to first make the first‑stage RAG chatbot a Godot documentation expert, use that chatbot to label/process GitHub data, and then expand to model training and the SWE Agent  

- Added a note on the Godot RAG judge‑based data generation architecture  
  - Instead of letting the LLM make the final label decision, the label and verification are determined by a system pipeline  
  - The LLM is designed only to assist generation (modified code, explanations, SFT Q&A, DPO bad answers, patch drafts)  
  - Recorded the flow that proceeds from symbol extraction, retrieval, label scoring, to JSONL assembly/validation based on an API‑mapping DB, official‑doc vector DB, and label‑prototype DB  
  - Categorized the target generation datasets into eight types: version classification, API mapping, migration fix, instruction SFT, DPO preference, repo explorer, patch generation, metadata verification  

- Summarized the MVP development flow from the Godot RAG judge to the Qwen 3.6 coding model in a separate note  
  - Documented the process from preparing the original `godot_docs_full.zip` documents, first‑stage chunking with `chunk_docs.py`, Godot‑specific post‑processing, to building a local search infrastructure  
  - Combined Vector DB, Keyword Index, Reranker, API Mapping DB, and Label Prototype DB so that the system decides the labels  
  - After structuring GitHub data, the RAG judge is run, and the LLM is limited to assist generation (modified code, explanations, QA samples)  
  - In the first Qwen 3.6 SFT, the goal is to prioritize Godot 4 reasoning, basic GDScript output, and reject Godot 3 APIs, then continue with DPO and SWE extensions  

- Organized Git author/email settings to solve the GitHub contribution‑graph issue  
  - Changed the global Git config to `yyeongjin <appsky1888@gmail.com>`  
  - Found that the existing `main` history had mixed author/committer emails (local host, Naver, GitHub noreply, etc.)  
  - Unified the `main` history’s author/committer to `yyeongjin <appsky1888@gmail.com>` and pushed the change to the remote  
  - The pre‑rewrite state is saved in the local backup branch `backup/before-author-email-rewrite-2026-06-17`  

- Documentation  
  - Research note: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/en/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)  
  - Research note: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/en/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)  
  - Research note: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/en/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)  
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/en/roadmaps/2026-06-17-godot-llm-roadmap.md)  
  - Development retrospective: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/en/retrospectives/2026-06-17-godot-rag-judge.md)

### June 14, 2026

- Re‑examined questions about the Godot 4 dataset/RAG pipeline while on a bus to Seoul  
  - Previously imagined crawling the official Godot documentation, converting GitHub projects to `md` and `jsonl` formats, and using a RAG chatbot to decide whether the project is Godot 3 or 4  
  - Became uncertain whether the entire project context and the retrieved official‑doc snippets could fit into the model’s input context at once  

- Considered the input‑context limits of a RAG chatbot  
  - A single GitHub project includes a README, directory structure, multiple `.gd` files, scene files, and resource paths  
  - Adding RAG‑retrieved official documentation would further enlarge the input, so designing a selection strategy for which files and doc fragments to include is more important than simply gathering many documents  

- Questioned the shape of the question/answer dataset  
  - Requests like “make a map” may not be solvable with a single answer code snippet  
  - In practice, several inference steps are needed: understanding project structure, identifying assets, analyzing existing code style, reviewing Godot 4 syntax, deciding which files to modify, etc.  
  - This raised the issue of whether the instruction dataset should contain only the final code or also preserve the exploration and decision‑making steps  

- Worried that Python weighting might become dominant again during chunk‑level processing  
  - Even if the prompt asks “make a map with Godot 4”, the model might revert to Python‑centric pre‑training weights while reading project and documentation chunks  
  - Felt the need to inject Godot 4 context strongly at the beginning of the prompt and to filter more aggressively during data preprocessing so that Godot 3 code or Python‑style answers do not mix in  

- Today’s summary  
  - RAG or crawling alone is not the solution; the key is to design what context the model reads and how it makes decisions for real requests  
  - Plan to split project context by file/role/dependency, and to include not only the final answer but also, when necessary, the exploration and reasoning flow in the instruction data  
  - To prevent dilution of Godot 4 context during inference, we need stronger designs for prompts, tags, filtering, and preferred‑data criteria  

- Development retrospective: [docs/retrospectives/2026-06-14.md](docs/en/retrospectives/2026-06-14.md)

### June 12, 2026

- Decided to write a development retrospective again after a long time
  - Because I wanted to leave only perfect records, I ended up postponing documentation
  - To meaningfully record the attempts and concerns of the past ~10 days, I organized the research and architecture design process for creating a Godot‑specific coding model
- Conducted an experiment to deploy a Qwen‑series model on the local PC to reduce RunPod costs
  - Tried to run a 9B model on WSL in an RTX 3060 environment
  - However, network latency and response delays were severe, and even the reasoning stage before generating an actual answer took more than 5 minutes, so the local deployment experiment was halted
- Investigated dataset collection methods for training a Godot‑specific model
  - Checked the dataset referenced from Hugging Face’s [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset)
  - Analyzed how the dataset was created using Gemini
  - The core idea was to merge, per GitHub repository, the [README.md](README.md), `.gd` files, and project structure into a single text, then use the `project.godot` configuration file and GDScript syntax differences to classify Godot 3/4 versions
  - Notably, by leveraging version‑specific clues such as `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, we discovered that even non‑mainstream languages without JSON‑based dependency files can be version‑filtered
- Watched a fine‑tuning video about OPL, a classic programming language, to understand the fine‑tuning workflow
  - Reference: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Felt that collecting a dataset and turning it into a trainable form are separate issues
- Asked an SSAFY coach how to efficiently collect data for a specific version of a non‑mainstream language
  - Received the reply that the current Godot dataset is closer to a raw code dataset than an assistant‑training Q&A dataset
  - Concluded that, to build a chatbot product, it is better to generate question/answer pairs with an LLM and process them into an instruction dataset rather than feeding raw data directly
  - Without this step, a request like “design a map for me” would likely produce a Python‑centric answer that the base model has heavily learned
- Examined the instruction dataset candidate [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)
  - Determined it is mostly Python‑centric and not suitable to use as‑is for Godot 4‑specific training
  - Considered the question “Can we make the model answer about Godot without explicitly mentioning Godot?” but concluded that, because the base model’s weights are heavily biased toward Python, explicitly providing the context `Godot` increases the chance of a correct answer
- Consulted a senior at school about RAG and prompting strategies
  - Advised that, instead of injecting all data into the model, building a markdown‑document‑based vector search structure and guiding the model to retrieve needed data may be more realistic
  - Since re‑indexing large documents is costly in time and resources, a retrieval/prompting‑based approach may be more appropriate at the current stage than full‑scale training
- Designed an initial architecture for a Godot‑specific coding model
  - Initially imagined a simple pipeline: `dataset collection → question/answer dataset generation → model training`
  - Realized that accurate filtering and answer generation require a solid understanding of the changes from Godot 3 to 4
  - Worried that raw answers could mix Godot 3 code, Python code, and outdated APIs, so revisited the architecture
- Planned a structure that places an official‑document‑based RAG chatbot at the front for Godot 3/4 classification and conversion
  - Crawl the Godot official migration guide and Godot 4 documentation to build a RAG chatbot, then use this chatbot to classify whether collected data belong to Godot 3 or 4
  - Only data identified as Godot 4 would be processed into the instruction dataset
- Gained additional insights on SFT/DPO training directions via ChatGPT
  - For SFT, tasks such as Godot 3/4 classification, Godot 3 → 4 conversion, Godot 4 code generation, Godot 4 error fixing, and Godot 3 API rejection/correction can be created
  - For DPO/Preference, preference data can be constructed as `bad answer = answer containing Godot 3 code`, `good answer = pure Godot 4 code answer`
- Used [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) to crawl the official Godot documentation
  - Starting document: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Crawled and documented nearly 1,500 pages, including the Godot 4 official docs, Godot 3 → 4 migration docs, Godot 4 class reference, and Godot 4 tutorial docs
  - Although the volume seemed large, it represents roughly 3 % of the model’s context window
- Sought additional advice from a senior about disk I/O bottlenecks in the data‑storage and training pipeline
  - Advised that, rather than running fine‑tuning in real time, it is better to handle data acquisition and preprocessing/post‑processing near‑real‑time and perform training in batch mode
  - Decided to trigger reinforcement learning or fine‑tuning once the dataset exceeds a certain size, using metric‑based batch processing
  - Since re‑indexing costs cannot be completely eliminated, pipeline stability and data acquisition are more critical than real‑time training
- Current consolidated roadmap
  - Crawl official docs to build a Godot 4‑centric RAG knowledge base
  - Collect GitHub Godot projects and merge README, project structure, and GDScript files per repository
  - Perform first‑stage filtering using `project.godot` settings and Godot 3/4 syntax differences
  - Use the RAG chatbot to further determine Godot 3/4 status, usage of legacy APIs, and suitability for Godot 4
  - Generate instruction/response data from the Godot 4‑filtered dataset
  - Train a Godot 4 coding model with SFT and DPO/Preference data
- Retrospective
  - Because I tried to keep only finished results over the past 10 days, I failed to record the process itself
  - However, I realized that failed experiments, blocked points, and mid‑course judgment changes are precisely the records that guide the next steps
  - Going forward, I will focus on continuously documenting attempts and decision flows rather than striving for perfect outcomes
- Development retrospective: [docs/retrospectives/2026-06-12.md](docs/en/retrospectives/2026-06-12.md)

### June 2, 2026

- Decided to try a new Godot assistant model [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - However, this model lacks image interpretation ability, so we will have Codex take on the auxiliary role of directly checking and interpreting asset images
  - Codex will store asset paths, pixel sizes, purposes, duplication status, and cautions in English in [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md)
  - The plan is for Qwen to refer to the documented asset descriptions rather than opening PNGs directly when selecting assets during Godot coding
- Investigated Reddit MCP candidates via `web-search-mcp` in Qwen and added [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Experimenting with attaching the Reddit search/investigation flow to MCP to make it easier to find community examples or Godot‑related problem‑solving material
- Checked the reference project [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) for running models locally
  - Will review whether it can be used as a guide for simplifying model execution setup on local GPU/server environments
- Reviewed [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) as a fine‑tuning/learning experiment candidate
  - May try it later if we need to adapt/tune the model based on collected Godot work patterns or failure cases
- `qwen2.5-coder` showed different response behavior depending on vLLM vs. llama.cpp execution
  - In llama.cpp, Qwen Code’s tool calling was not properly linked, resulting in output like `<function=glob>` text
  - vLLM has a higher likelihood of supporting tool calling, but in our current experiments neither produced stable code modifications
  - The current model/serving combo lacked the ability to grasp the overall project context and fix it, but we will treat this as a fine‑tuning/environment alignment task rather than giving up on making it a Godot coding tool
  - The goal is to turn Qwen into a coding agent that performs actual code edits, not just a limited assistant
- Will look for additional insights on AlphaEvolve as suggested by the coach and decide whether to incorporate it into the project’s experiment/optimization flow if needed
- Development retrospective: [docs/retrospectives/2026-06-02.md](docs/en/retrospectives/2026-06-02.md)

### June 1, 2026

- Ran the Godot project and checked the map generation results
  - Today’s actual project work centered on running Godot and viewing the map state
  - The model could not reliably interpret images and screen results, making map improvement decisions difficult
- Custom web‑search MCP in a private repository
  - Adjusted `web-search-mcp` to match the desired search flow and output
  - Other tools besides Qwen Code showed poorer usability of web‑search MCP than expected, feeling frustrating
- Comparative test of Qwen Code, Codex, OpenCode
  - Qwen Code frequently repeated answers and retried planning
  - Codex and OpenCode showed limits in understanding the Godot context and interpreting images
  - Some tools failed while planning, and sub‑agents for research queried the filesystem, causing flow mismatches
- Godot‑specific model experiments
  - Used Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` model on RunPod
  - Reference: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Several models tend to suggest code patterns from older Godot versions rather than the latest, so we tried a specialized model
  - However, this specialized model has few parameters and weak context understanding, so it was not as stable as hoped
- AI tool usage reflection
  - Qwen Code seems unlikely to overcome repetitive issues without proper tuning, regardless of the model used
  - Godot work is hard to consider complete without verification on the actual execution screen
  - I feel this field may not be a good fit for me
  - Starting tomorrow, I will gather the necessary Godot work patterns myself and attempt fine‑tuning
- Development retrospective: [docs/retrospectives/2026-06-01.md](docs/en/retrospectives/2026-06-01.md)
- Meeting notes: [docs/meetings/2026-06-01.md](docs/en/meetings/2026-06-01.md)

</details>

<details>
<summary>May 2026</summary>

### May 29, 2026

- Organized Qwen Code automation environment
  - Aligned the original `qwen-code` `.github` workflow and `.qwen` configuration paths and applied them to the `test/ci-verify` branch
  - The `.qwen` directory is ignored, so forced inclusion with `git add -f .qwen`
  - Verified GitHub Actions setup for Qwen PR reviews, issue triage, and follow‑up bot
  - Adjusted the `QwenLM/qwen-code`‑specific repository guard in the Qwen automation workflow to match the current repo
- Documented RunPod self‑hosted Qwen API integration method
  - Requires `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL` as GitHub Actions secrets
  - `QWEN_CODE_BOT_TOKEN` and `CI_BOT_PAT` are for GitHub PAT usage, not model API keys
- CI cleanup
  - Removed SDK Python checks and E2E Tests workflow that assumed the original Qwen Code structure
  - The current project lacks `packages/sdk-python`, `npm run build`, `npm run bundle`, `test:e2e` structures, so keeping the original CI would fail
  - Simplified `Idea World CI` to focus on `npm ci` + `npm run lint` for this repo
  - After manually running the latest lint check and Qwen PR Review in PR #3, completed squash merge
- Investigated web‑search MCP
  - Checked `web-search-mcp` that provides `bing`, `brave`, `duckduckgo` searches
  - Reference: https://github.com/mrkrsl/web-search-mcp
  - Plan to fork later and customize the result format and Qwen Code flow
- Issues discovered while using Qwen 3.6 model
  - Misinterpreted the need to sync the `.github` workflow as a simple copy of some `.qwen` files
  - Confirmed that even simple directory sync tasks require prior verification of source/target diffs
  - While web‑search capability improved, interpreting search results in the context of code work still needs separate validation
- After 2 PM, an internet outage disconnected the RunPod Qwen server, halting further automation verification
- Development retrospective: [docs/retrospectives/2026-05-29.md](docs/en/retrospectives/2026-05-29.md)

### May 28, 2026

- Create project
- Organize farming game concept
- Collect and download game assets (132 PNGs)
  - Clone GitHub repos: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Sources: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - Asset categories: characters (26), tiles (19), objects (36), ui (31)
  - All available for commercial use
- Set up CI/CD pipeline: GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9 flat config migration (`.eslintrc.json` → `eslint.config.js`)
  - Fixed reviewdog `fail_level` bug (`errors` → `error`)
  - CodeRabbit AI PR review — all checks passed (5/5 ✅)
  - Completed CodeFactor integration — automatic code scoring (A~F)
- Integrated AI tools: CodeRabbit + Qwen Code (RunPod self‑hosted)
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
