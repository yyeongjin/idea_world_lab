<!-- multilingual-docs: source=README.md lang=en hash=aae611c205fe15290b7cd3281fb0790942b5f3616b11f783de0ed50a6633a69e -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> A personal lab for experimenting with and documenting Godot, data collection, and tool creation to build `idea_world`.

## Repository Direction

It started as a repository for making games. I wanted to implement scenes I wished to experience in reality, like a farming simulation, inside a game.

Now the scope has broadened to better understand Godot, and to create tools that explain, fix, and transform Godot code. Ultimately, I want to use that experience and those tools to build the `idea_world` I want.

So this repository is closer to an `idea_world_lab`. It is not just a place to let ideas drift by, but a workspace where I record experiments, retrospectives, architecture, data collection, model training preparation, and game development directions needed to create `idea_world`, as they arise.

It is not meant to look like a finished product. It includes failed experiments and shaky judgments, leaving a record of how I thought and refined things.

## Project Nature

I don’t want this project to end as a simple RAG example scraped from the Godot docs. I collect material based on the official documentation, preserve the original text, separate table roles, match sources, attach validators, and record a production flow that uses a debugger to verify failures.

The Godot official documentation and external assets inside the repository follow their original licenses and are noted separately. All other retrospectives, diagrams, screenshots, validation flows, explanation order, and tool design records are original work.

This project does not aim to monopolize the abstract RAG concept itself. I intend to learn and share within the open‑source ecosystem, while clearly documenting the sources and context of my own failure records and design flows.

Licenses and external source references are organized separately in [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## The Game I Originally Wanted to Make

The first game that came to mind was a farming simulation. I wanted to capture the calm I felt in Stardew Valley, the sensation of living quietly on a farm, and implement a life that is hard to do in reality inside a game.

Now I am first building Godot models and tools to make that game better, rather than focusing on game production itself. The direction hasn’t disappeared; it has expanded into foundational work for the game.

## Current Interests

- Collecting Godot official documentation and converting to JSONL
- Organizing evidence for Godot 3 → Godot 4 migration
- Designing datasets for Godot code explanation/translation
- Experimenting with Retriever, Validator, and LLM call flows
- Later creating tools and models that can be re‑connected to game production

## Development / Automation Flow

- **LLM**: Experiments based on Qwen 3.6 35B. Validating Godot doc classification, code explanation, and migration data generation flows
- **AI PR Review**: Separate from the CodeRabbit GitHub App, importing the qwen‑code workflow and customizing it to my taste for PR comments
- **AI PR Review API**: Initially stopped due to cost, now retrying by switching to the OpenRouter free tier using openai/gpt‑oss‑120b:free
- **Static CI**: GitHub Actions + ESLint
- **Code Score**: Automatic CodeFactor A~F evaluation
- **Assets**: Reviewing free/CC0 assets such as Sprout Lands, FarmLands, SpriteCook, Kenney, etc.

## Development Log

<details open>
<summary>July 2026</summary>

### July 13, 2026

- Converted official documentation to JSONL with the Markdown → JSONL Converter, increasing the collection from 1,260 to 1,281 items
- Recorded entries 33 through 35 with `Qwen Validation Debugger`
- Burnout hit hard as search‑engine registration, debugger tweaks, fatigue, and website design dissatisfaction overlapped, prompting a need to change workspace and methods
- Wrote a code‑structure analysis document to distinguish whether `Qwen Validation Debugger` issues stem from prompts, code, or generation: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/en/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Today only organized `Qwen Validation Debugger`
- Retrospective: [docs/retrospectives/2026-07-13.md](docs/en/retrospectives/2026-07-13.md)

### July 12, 2026

- Deployed a multilingual development‑log app to production on Vercel
- Deployment link: [https://ideaworldlab.vercel.app](https://ideaworldlab.vercel.app)
- Currently using the default Vercel domain; will replace the official README link with a custom domain later
- Converted official documentation to JSONL with the Markdown → JSONL Converter, increasing the collection from 1,230 to 1,260 items
- Introduced an automatic translation pipeline on the 11th
- Retrospective: [docs/retrospectives/2026-07-12.md](docs/en/retrospectives/2026-07-12.md)

### July 10, 2026

- Proceeded with converting official documentation to JSONL using the Markdown → JSONL Converter, increasing the collection from 1,180 to 1,230 items
- Found that the multilingual translation pipeline is delayed more than expected, confirming that stabilization may take a long time
- Tested the multilingual document synchronization pipeline in a private repo, and established the following criteria during the process

Document structure criteria:
- Use the Korean document as the reference document
- Multilingual documents are placed in the form `docs/<lang>/...`
- Sub‑paths that were previously directly under `docs/` are treated as Korean reference documents and moved under `docs/ko/...`
- Language codes use standard codes such as `ja`, `zh`, `pt-BR` rather than arbitrary codes like `jp`, `ch`
- The root `README.md` remains the root document
- Translated READMEs are also handled relative to the root
- Ensure that modifications to `README.md` do not incorrectly propagate as file changes inside `docs/`
- Prevent existing language folders such as `docs/en`, `docs/ja` from becoming nested like `docs/ko/en`
- When testing compressed files, only extract and apply changes to `README` and `docs`

Link and path criteria:
- Update README and internal docs links to match the target language. For example, a Korean README link `docs/ko/...` becomes `docs/en/...` in the English README
- Relative paths between docs are also changed according to the target language
- Keep image paths, subdirectory links, and relative paths intact during translation/synchronization
- Language links in the README should be presented so that users feel they are moving to or switching to the document in that language

Automatic synchronization criteria:
- When a file is added to `docs/ko`, create corresponding files in other languages
- When a file is deleted from `docs/ko`, delete the corresponding files in other languages
- When a specific file in `docs/ko` is modified, only the corresponding files in other languages are regenerated
- Do not translate the entire set from scratch each time
- Do not re‑translate languages/files that have already succeeded
- Do not delete successfully produced outputs even if some translations fail
- Remove only the failed target files and regenerate them on the next run
- Skip language folders that already match based on file‑count comparison or a simple version file
- Use simple version identifiers like `v1` or a number rather than complex JSON/hashes

Translation processing criteria:
- Test translations with the actual API
- Do not use mock‑success handling
- Determine chunk size based on the model’s official context/output limits
- Prioritize truncating output so that the actual translation does not exceed `max_tokens` rather than the input context
- Inspect each chunk immediately after translation
- Queue any failed regions detected during the immediate post‑translation check
- Increase depth only for the queued failed regions, split them finer, then re‑translate/re‑inspect
- Avoid a structure that only performs a final check after concatenating all chunks

Inspection criteria:
- Verify that no Korean text remains in the translation result
- Verify that whitespace has not been lost
- Verify that the Markdown structure is preserved
- Verify that code fences, links, images, and headings are preserved
- Do not judge languages that shrink in length (e.g., Chinese) solely by length comparison
- Read the output to ensure there are no oddities compared to the original

Failure log criteria:
- Distinguish failure causes such as `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, empty responses, etc.
- Log response headers, body, latency, model name, input size, and token usage
- Prevent a single failure from halting the entire pipeline or deleting produced outputs
- If failures repeat, analyze the cause first

NVIDIA API usage criteria:
- Test the translation pipeline based on the NVIDIA API
- `gpt-oss-120b` supports up to 128k input context, but NVIDIA API policy limits output to roughly 4,096 tokens
- Even if large inputs can be provided, output limits may cause truncation, so the practical chunk size is based on the 4,096‑token output limit
- Attempt up to 40 calls per minute, and apply wait/retry policies on errors

Hard‑coding criteria:
- Use structural rules such as `docs/<lang>`, markers, link regexes, and code‑fence parsing
- Do not arbitrarily change or remove specific words
- Do not arbitrarily remove `example.com`
- Do not register each document file individually by path
- Do not forcefully replace linguistic expressions or specific sentences/words

Operation criteria:
- Review both GitHub Actions and Mac self‑hosted runner
- When running on Mac, ensure the flow automatically commits/pushes after completion
- Provide progress visibility similar to GitHub Actions
- Log which language/file/chunk is being processed
- Clearly record branch name, run URL, failure cause, and current progress

Separate from translation, I recently discovered an interesting document.

- Checked out [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- It appears you can get text responses and even generate images with a `curl` request without an API key
- It seems possible to experiment lightly without worrying about creating an API key or being billed
- I tried building something fun with it and plan to share more after further use

- Reorganized the version‑separated JSONL slot structure of the `Qwen Validation Debugger`
  - `docs_chunks` is a code‑explanation basis, so keep separate slots for Godot 3 code and Godot 4 code explanations/unrelated explanations
  - Instead of creating separate JSONL files for `api_mapping` and `label_prototypes` for Godot 3 only or Godot 4 only, combine Godot 3 and Godot 4 code into a single `3 → 4` conversion‑basis JSONL
  - The validation expected value for the `3 → 4` conversion‑basis JSONL is set to “yes” for Godot 3 code and “no” for Godot 4 code
  - The validation expected value for unrelated conversion JSONL is set to “no” for both Godot 3 and Godot 4 code
- Retrospective: [docs/retrospectives/2026-07-10.md](docs/en/retrospectives/2026-07-10.md)

### July 8, 2026

- Progressed the official document JSONL conversion count with the Markdown → JSONL Converter from 1,074 to 1,180
- Worked with an SSAFY peer early in the morning, discussing AI philosophy, astronomy, and various hypotheses, which felt like my thinking broadened considerably
- Talked with the SSAFY peer on the topic “Would AI be the same as humans?” and considered AI learning alongside human learning
  - The process of a baby learning the world through senses such as sight, hearing, and smell seemed like SFT, and the way parents correct repeated utterances could be seen as DPO
  - Imagined that if we built an AI simulation, we could include a childhood AI, a trained AI, and descendant/extinction/birth events, as well as natural events like Earth formation, evolution, meteor impacts, and earthquakes
  - If all AIs shared the same philosophy and safety rules, they might converge to an average or collapse, so an ecosystem of AIs with different philosophies and capabilities may be needed
  - Age‑related memory decline or dementia can be likened to AI hallucinations, and journaling/reading/context grasp feels like ongoing learning and memory correction for humans as well
- Briefly checked the reference material shared by the SSAFY peer
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): a page for trying out the Docusaurus documentation site directly in the browser
  - DesignCompass’s Meta Astryx article: an article about Meta’s publicly released React + StyleX‑based design system. It was interesting that the design system was crafted to be understandable and usable by AI coding agents
- Noted that as the README grows, Qwen PR Review may miss the actual code‑review context because it spends time reading the README body
- Modified the Qwen PR Review workflow to exclude `README.md` from the review input
- Recorded entries 23 through 32 with the `Qwen Validation Debugger`
- Retrospective: [docs/retrospectives/2026-07-08.md](docs/en/retrospectives/2026-07-08.md)

### July 7, 2026

- While translating yesterday, an idea popped up: what if I operated my retrospectives, failure logs, and thought processes on Vercel as a nine‑language site?
- It’s still just an idea to consider after adopting a translation program, so I’m leaving it as a note for now
- Progressed the official document JSONL conversion count with the Markdown → JSONL Converter from 1,040 to 1,074
- Continued with the `Qwen Validation Debugger` only up to entry 23 after entry 22
- Retrospective: [docs/retrospectives/2026-07-07.md](docs/en/retrospectives/2026-07-07.md)

### July 6, 2026

- Decided to create a Godot model and, based on that, develop games, so we will record daily keywords in [docs/story/README.md](docs/en/story/README.md)
- Progressed the official document JSONL conversion count with the Markdown → JSONL Converter from 950 to 1,040
- Recorded entries 11 through 22 with the `Qwen Validation Debugger` after entry 10
- Tried to run the translation system via a GitHub workflow but switched to local execution on a MacBook due to quota limits and long processing times. However, occasional empty responses during chunk‑by‑chunk translation caused a brief pause in adoption
- Retrospective: [docs/retrospectives/2026-07-06.md](docs/en/retrospectives/2026-07-06.md)

### July 5, 2026

- After strongly licensing the project on July 4, I couldn’t sleep and felt uneasy, so I organized my thoughts
- I wrote `idea_world` as a hobby repository, but it feels mismatched with the strong warning notice
- Used this occasion to reflect and write a retrospective
- Progressed the official document JSONL conversion count with the Markdown → JSONL Converter from 850 to 950
- Most NVIDIA free‑endpoint models have a response `max_tokens` limit of around 4,096, which I confirmed as a constraint during translation pipeline testing
- Retrospective: [docs/retrospectives/2026-07-05.md](docs/en/retrospectives/2026-07-05.md)

### July 4, 2026

- Because I’m strongly attached to my work, I created a license file to protect the repository’s code, documentation, and data
- Applied the root license to my original work, and added a separate notice in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) so that Godot documentation and external assets follow their own original licenses
- At the time, I was worried that my work might be repackaged under a different name, but on July 5 I decided to tone down the wording and reorganize it around attribution and notices
- I plan to perform a large‑scale document cleanup that consolidates roadmaps, retrospectives, observation logs, and implementation records all at once
- Referencing the GitHub official documentation translation flow, I temporarily placed README multilingual link candidates in nine languages
  - English, Korean, Japanese, Simplified Chinese, Brazilian Portuguese, Spanish, French, German, Russian
- The translation pipeline tested on July 3 worked reasonably well for four languages; expanding to all nine will require additional testing
- Retrospective: [docs/retrospectives/2026-07-04.md](docs/en/retrospectives/2026-07-04.md)

### July 3, 2026

- Saw on Instagram Reels that NVIDIA provides model APIs at `https://build.nvidia.com/models`
  - As of today, the **Free Endpoint** filter captures 78 free endpoints
  - The exact free‑offer scope, call limits, and model‑specific usage conditions still need verification
  - I will review how to incorporate this into the Godot documentation/data‑processing flow
- Because the current documentation volume is large, I plan to build an automatic translation system
  - First, we need to consider a workflow that can organize official docs, retrospectives, and design documents in multiple languages
  - The related automatic translation flow is already being tested in a private repo to some extent
  - A translation pipeline using NVIDIA’s free model API is partially successful when driven by GitHub workflow secrets
  - Once fully stabilized, it will be adopted, though translation/synchronization tends to take a fair amount of time
- Progressed the official document JSONL conversion count with the Markdown → JSONL Converter from 737 to 850
- Validated 10 out of 50 test items with the `Qwen Validation Debugger` created on June 30
  - In item 1, I observed a case where a different code‑explanation candidate in `docs_chunks` was judged as **yes** as if it were a direct evidence
  - Items 3, 4, 7 showed that migration evidence based on Godot 3 was incorrectly attached as **yes** to Godot 4‑style code as well
  - Item 8 revealed that a `docs_chunks` candidate on a similar topic was marked **yes** even though it differed from the actual code behavior
  - Rather than blocking specific strings, I recorded the direction to refine the validation prompt so it can more accurately assess the relationship between current code and JSONL candidates
- Retrospective: [docs/retrospectives/2026-07-03.md](docs/en/retrospectives/2026-07-03.md)

### July 2, 2026

- No separate retrospective
- Collected official documentation JSONL conversion from 655 to 737 items using the Markdown → JSONL Converter
- For the time being, I plan to post short daily collection logs rather than large implementations
- Collection is performed only when RunPod is running

</details>

<details>
<summary>June 2026</summary>

### June 30, 2026

- Because it was World Cup season and I couldn’t sleep properly while watching the World Cup, I couldn’t do much work
- The Markdown → JSONL conversion at `localhost:8501` is currently confirmed to be at about 655 items
- Today I focused on simply creating and polishing a validation test debugging tool rather than large-scale collection/training
- Established a strategy for the validation test debugging tool and implemented a separate web tool called `Qwen Validation Debugger`
  - Execution path is `tools/qwen-validation-debugger`
  - Local run command is `npm run validation-debug:debug`
  - Base address is `http://127.0.0.1:8520/`
- On June 28, I manually created Godot code chunks and JSONL with the Qwen chatbot and performed “yes”/“no” validation
  - This method proved feasible, but as the number of items grew, copy/paste and result comparison became overwhelming
  - In particular, all three tables `docs_chunks`, `api_mapping`, `label_prototypes` need to be tested, requiring 6 slots for common syntax and 12 slots for version‑separated syntax, making manual management rapidly complex
- The tool loads 50 Godot test items as a sample, and for each item Qwen first labels whether it is common syntax or separated into Godot 3/4
  - If it is common syntax, one common code is generated
  - If there is a version difference, Godot 3 code and Godot 4 code are generated separately
  - Then JSONL slots for each table are automatically assembled
- Re‑confirmed that `docs_chunks`, `api_mapping`, and `label_prototypes` cannot be lumped together under a single “yes/no”
  - `docs_chunks` are code‑explanation evidence, so if the code matches directly, the answer is “yes”
  - `api_mapping` and `label_prototypes` are migration source evidence, so often the answer is “no” when the code is already applied to Godot 4 or is common syntax
  - Therefore the slot names are divided into `Explanation Evidence`, `Irrelevant Explanation`, `Conversion Needed`, `Already Applied`, `Common/Unnecessary`, `Irrelevant Conversion`
- The biggest change while building the tool was separating the `JSONL generation criteria code` from the `validation target code`
  - Initially, JSONL created from Godot 3 code was validated only against Godot 3 code, and JSONL from Godot 4 code was validated only against Godot 4 code
  - However, we also need to verify whether a Godot 3‑based JSONL attached to Godot 4 code should yield “no”
  - Thus each slot now has separate `Godot 3 code validation` and `Godot 4 code validation` buttons, and results are saved individually
- After creating the tool, development productivity changed considerably
  - Previously I had to request code and JSONL from Qwen each time, paste them back into a prompt for validation, and compare the expected response mentally
  - Now item selection, labeling, code generation, JSONL generation, Godot 3/4 cross‑validation, and raw prompt/response inspection happen on a single screen
  - Rather than just producing a lot quickly, the biggest benefit is that I no longer get confused about which criteria were used for generation and which code was used for validation
  - When repeating 50 test items, the amount of state the person has to remember is reduced, allowing failure patterns to be identified more quickly
- With this tool I can see directly on the screen which prompts are sent, the order in which batch JSONL creation/validation is called, and how the validation prompt and request prompt themselves are constructed
  - Expected responses are fixed according to labeling and slot nature, so the “yes/no” basis does not become confusing
  - Because response results appear per slot immediately, it is much faster to see which code‑JSONL combination failed
  - Even if a case fails because of the prompt, the used prompt remains on the screen, making later prompt adjustments easy
- Having built the tool to a reasonable extent, I plan to slow the tempo a bit moving forward, focusing on gradually refining validation criteria rather than aggressively increasing volume
- Record document: [Qwen Validation Debugger Strategy and Implementation Log](docs/en/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospective: [docs/retrospectives/2026-06-30.md](docs/en/retrospectives/2026-06-30.md)

### June 28, 2026

- Today the goal is to decide which flow to choose among various search/validation alternatives
  - While keeping `chunkText` unchanged as input, we need to determine how to combine BM25, PostgreSQL full-text search, embedding, reranker, and Qwen direct‑evidence validator
  - Initially it was not a final design, but a collection of pros and cons for each search method obtained via ChatGPT and the `yes`/`no` response flow as material for judgment
  - Afterwards, based on simulations for each alternative and a comprehensive comparison table, we decided to adopt strategy F first
  - Strategy F connects `BM25 + embedding + reranker + Qwen direct‑evidence validator`
  - In other words, we keep `chunkText` as the search input, gather a wide set of candidates with BM25 and embedding, reorder them with the reranker, and finally have Qwen verify whether the retrieved JSONL directly matches the current code chunk
  - The next validation will be done by testing 50 items per table (`docs_chunks`, `api_mapping`, `label_prototypes`) with Qwen
  - For each table we will insert about 50 samples split into relevant and irrelevant cases, and check how the responses differ for cases that should yield `yes` versus those that should yield `no`
  - This test is not only to see if the search works, but also to verify whether Qwen direct‑evidence validator accepts or discards the retrieved JSONL as direct evidence for the actual code chunk
  - Because it is done manually, the amount of actual testing is much larger than expected
  - We created 50 Godot test items, and each item requires checking all three tables: `docs_chunks`, `api_mapping`, `label_prototypes`
  - For a common function/syntax we create one Godot code chunk, then generate expected `yes`/`no` data for `docs_chunks`, expected `yes`/`no` data for `api_mapping`, and expected `yes`/`no` data for `label_prototypes`; we then put the prompt + test code + six data items together to see how the response pattern varies
  - If it is not a common function, we have to create separate code for Godot 3 and Godot 4, effectively doubling the workload
  - To later summarize the results with a classification metric such as F1‑score, we must manually record the true/false outcome of every case
  - Therefore we judged that completing all 50 in a single day is impossible, and set today’s target to `5` items
  - After completing the 5, we will shift from simply increasing the number of tests to first analyzing the `yes`/`no` response patterns observed so far
  - In practice we processed 5 out of the 50
  - Even with only 5, we observed that the response flow differs between JSONL generated for Godot 3 and JSONL generated for Godot 4
  - Particularly for code with version differences, using a Godot 3‑based JSONL to check Godot 4 code can still yield `yes` because of common strings or migration evidence, and conversely, using a Godot 4‑based JSONL to check Godot 3 code can become ambiguous if source/target strings are mixed
  - Hence, from the next test onward we should not only check whether the six responses are `yes`/`no`, but first separate whether it is a common syntax or a version difference, then record raw responses by separating `JSONL generation version` and `code version under test`
  - This process reveals that we need to change not only the verification prompt but also the prompting strategy and dataset collection strategy
  - Going forward, when creating JSONL we should further separate collection/generation criteria so that common syntax, Godot 3‑specific evidence, Godot 4‑specific evidence, and bidirectional migration evidence do not mix
  - Meanwhile, the official documentation Markdown → JSONL conversion continues, and as of today about 600 of the total 1,570 Markdown files have been converted to JSONL
  - Test record document: [Qwen Godot code JSONL evidence matching test checklist](docs/en/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Schema reference: [Qwen test JSONL schema and usage](docs/en/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Research notes: [Retriever search alternative ChatGPT notes](docs/en/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Example breakdown document: [Retriever search alternative breakdown document](docs/en/observations/2026-06-28-retrieval-alternatives/README.md)
  - Detailed documents per alternative: [A current full‑text](docs/en/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/en/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/en/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/en/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/en/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/en/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospective: [docs/retrospectives/2026-06-28.md](docs/en/retrospectives/2026-06-28.md)

### June 27, 2026

- After rereading the [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/en/roadmaps/2026-06-26-source-to-ast-input-flow.md) written on the 26th, I judged that the overall consistency of the document was lacking  
  - Rather than adding new content, I think a document that reorganizes the same topic as of the 27th is needed  
  - Therefore I created a new [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/en/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- The initially written 27th document contained many object and structure descriptions, making it difficult to trace how the input actually flows  
  - Then I readjusted the document direction based on PR feedback  
  - Modified it to explicitly state, for each expanded input line `# <relative path>`, which file and line go into the AST Parser  
  - Using actual line ranges such as E020‑E034 in `player.gd`, I organized the flow where that portion of the text leads to Retriever search and LLM judgment  
  - File paths are for tracing only; the Retriever search receives only the `chunkText` of the code/text fragment, which I fixed as a rule again  
- `docs_chunks`, `api_mapping`, `label_prototypes` are searched in the same way without special treatment, and the search candidates are re‑validated by the LLM  
- Today’s work aimed to lock down, in documentation, how input and output connect at each point before actual implementation, so that the AI does not arbitrarily change ranges or drift into abstract structural explanations  
  - Roadmap: [Line‑tracking flow from source input to AST and Retriever](docs/en/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Implemented a `Source Flow Debugger` web tool to verify the documented flow  
  - Ran it locally at `http://127.0.0.1:8010/` to directly inspect Godot project input  
  - Split the project input expanded by `# <relative path>` back into file units; `.gd` files become AST‑type chunks, while `.godot` and `.tscn` become direct chunks  
  - Confirmed that a small Godot project is broken down into `5 files`, `14 chunks`, `AST 9`, `Direct 5`  
  - Excluded documentation files such as [README.md](README.md) from source‑analysis mode, and displayed the exclusion fact and reason on screen  
- Added debugging UI per chunk  
  - Placed `docs_chunks search`, `api_mapping search`, `label_prototypes search`, `Validate JSONL` buttons under each chunk  
  - Instead of a global table checkbox, the search is performed for each table right below the current chunk  
  - Retriever input shows only `{ "chunkText": "..." }` after removing file path, line number, and prompt  
  - Qwen verification is used only in the `prompt + chunkText + retrieved JSONL` step  
- Fixed issues discovered while actually using the web debugger  
  - Removed the problem where sample Godot code was automatically inserted on page load  
  - Even when the same file/folder is re‑uploaded, cleared the upload input value on click so the browser `change` event fires again  
  - Added `cache-control: no-store` to static file responses to prevent old JS from persisting during development  
  - Guarded `client.end()` calls so that cleanup works safely even if client creation/connection fails in the PostgreSQL search path  
- Recorded the implementation results in a separate document with screenshots  
  - Implementation log: [Source Flow Debugger implementation log](docs/en/roadmaps/2026-06-27-source-flow-debugger-implementation.md)  
  - Screenshots: [Source Flow Debugger Godot analysis view](docs/en/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)  
- As of now, I consider the chunk‑level decomposition reasonably successful and set the next focus on how to actually perform DB searches  
  - Need to verify, using only `chunkText`, which JSONL candidates return from `docs_chunks`, `api_mapping`, `label_prototypes`  
  - Need to determine in the Qwen verification step how to judge whether the retrieved JSONL is relevant to the current chunk and whether to discard it  
- Before adding DB search, I used GPT to create demo Godot chunks and related/unrelated JSONL to experiment with matching prompts  
  - Initially I asked “Does this JSONL contain content that corresponds to the source code? Answer only yes/no,” and both related and unrelated JSONL returned “yes,” which was a problem  
  - Then I restricted it so that one of `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code`, `before_code` must directly match the actual SOURCE_CODE string/API call for a “yes” answer  
  - By avoiding broad word similarity or LLM’s prior Godot knowledge and looking only at the string evidence written in the JSONL, related JSONL returned “yes” and unrelated JSONL returned “no” as expected  
  - This experiment gave the criterion that the Qwen verification after DB search should first decide whether the retrieved JSONL contains a string evidence that directly matches the current chunk, rather than relying on “plausible semantic similarity”  
  - Observation log: [JSONL collection status‑based test repository selection observation log](docs/en/observations/2026-06-27-jsonl-repository-selection-observation.md)  
  - Observation log: [JSONL evidence‑matching prompt observation](docs/en/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)  
  - Retrospective: [docs/retrospectives/2026-06-27.md](docs/en/retrospectives/2026-06-27.md)  
- Tomorrow I will create several demo sets of related/unrelated JSONL for Godot chunks and repeatedly test how Qwen derives “yes”/“no” based on the evidence  

### June 26, 2026

- Based on [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/en/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), I organized the flow that passes prompts and source code input to the AST Parser  
  - The prompt is not an AST syntax analysis target but is separated for analysis intent and Retriever/LLM judgment direction  
  - The AST Parser receives source code, file path, file type, original hash, and other source metadata  
  - The Retriever should search the vector DB based on APIs, symbols, identifiers, and intent words extracted from the code fragment, not on file paths  
  - The document written today needs to be reviewed again tomorrow, especially to ensure that the boundaries of AST fragments, direct chunks, Retriever queries, and trace metadata remain consistent throughout the document  
  - Roadmap: [Flow that passes source code input to AST analysis](docs/en/roadmaps/2026-06-26-source-to-ast-input-flow.md)  
  - Retrospective: [docs/retrospectives/2026-06-26.md](docs/en/retrospectives/2026-06-26.md)

### June 25, 2026

- Reorganized the roles of `docs_chunks`, `api_mapping`, and `label_prototypes` in the Godot source‑code analysis pipeline
  - `docs_chunks` is used in the data flow for generating code explanations. It searches official‑document chunks based on AST/code fragments and prompts, discards irrelevant evidence, and creates explanation JSONL.
  - `api_mapping` stores how function names, class names, and symbol names changed from Godot 3 to Godot 4.
  - `label_prototypes` stores transformation patterns for cases where not only the name changed but the usage, argument composition, and call patterns changed as a whole.
- Organized a structure that analyzes a GitHub project or local filesystem by AST/code‑fragment units, calls the necessary Retriever, and then invokes Qwen 3.6 on demand
  - Official‑document Markdown is classified according to content type and saved as JSONL in one or more of `docs_chunks` (explanatory text), `api_mapping` (name/symbol changes), or `label_prototypes` (usage/call‑pattern changes).
  - For each fragment, Retriever search results, LLM verification results, and Validator pass results are stored in a JSONL/score‑DB flow.
  - The columns, aggregation method, and classification labels of the score DB have not been decided yet; currently it is fixed only as a repository for pre‑classification judgment results.
  - Later, the classified filesystem will be used as source material for designing SFT and DPO.
  - While documenting the LLM classification method, I discovered that, contrary to the original requirement, the LLM was sending only the first 3,000 characters of the Markdown instead of the whole document, and corrected it to transmit the entire Markdown as originally requested.
  - This work reaffirmed that documentation is not merely a record but a process for verifying the actual behavior of code.
  - During Markdown → JSONL conversion, after the RunPod server stopped unexpectedly and the Streamlit app was relaunched, I observed whether the previous progress was retained; it was not reset and continued.
  - After the app restart, the file that was being processed returned to `pending`, and when restarted, the existing classification results were reused, allowing processing to resume from the same file.
  - For long‑running conversion jobs, I noted that an early‑warning notification setting is needed to detect RunPod server termination or unresponsiveness.
  - Roadmap: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/en/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Roadmap: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/en/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Roadmap: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/en/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Observation log: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/en/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Retrospective: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/en/retrospectives/2026-06-25-source-analysis-scoring.md)

### June 22, 2026

- Added a local PostgreSQL setup for the Godot official‑document RAG classifier
  - Documented how to run a `pgvector/pgvector:pg16` container via Docker Compose.
  - Aligned the DB `payload` column with the field names of `docs_chunks.jsonl`, `api_mapping.jsonl`, and `label_prototypes.jsonl`.
  - Defined tables `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` and indexes for keyword/exact searches.
  - Left the embedding column open; the actual vector index will be created in a separate migration after the embedding model dimensions are finalized.
  - DB setup document: [docs/database/2026-06-22-local-postgres-setup.md](docs/en/database/2026-06-22-local-postgres-setup.md)
- Recorded a retrospective of the Markdown → JSONL conversion and local DB ingestion preparation process
  - Described the workflow of converting official‑document Markdown to intermediate JSONL for preview/validation before loading into the DB.
  - Explained why the conversion output is split into `docs_chunks`, `api_mapping`, and `label_prototypes`, and structured for easy insertion into a local PostgreSQL.
  - Retrospective: [docs/retrospectives/2026-06-22.md](docs/en/retrospectives/2026-06-22.md)
- Documented the reasons for making the repository public and then private again, and reflected on the decision to publish
  - Although I felt insecure about my current skill level and found public release daunting, I concluded that sharing the record can help others and accelerate my own growth.
  - Also outlined a plan to run a local LLM endpoint on an Oracle Cloud 24 GB VRAM environment and attach it to GitHub workflow/PR review automation.
  - Due to losing the Oracle Cloud account and the hassle of RunPod setup, I postponed LLM‑based PR review automation for later.
- Decided to focus today on converting roughly 1,500 official‑document Markdown files to JSONL and loading them into the local DB
  - Converting a single file takes longer than expected, so it is still uncertain whether all 1,500 can be finished today.
  - Based on current logs, 39 files are `done` and 4 are `deferred`, totaling 43 files processed over about 1 hour 9 minutes.
  - The average speed is about 1.6 minutes per file, so converting all 1,570 files is estimated to require roughly 42 hours.
- Planned verification steps for tomorrow and the day after, assuming time will be limited
  - Will inject the already generated JSONL into the local PostgreSQL and verify that it is searchable.
  - Following the workflow in [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/en/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), a small‑scale test will be run from source code → AST parser → Retriever → evidence JSONL → Qwen 3.6 API call.
  - Will intermittently check how Qwen 3.6 responds based on the Retriever evidence.

### June 21, 2026

- Felt the need to rewrite the entire Godot LLM/RAG/SWE Agent architecture
  - So far, partial work and deliverables have appeared first, causing the overall baseline to wobble
  - Decided to first reorganize the whole architecture as a single unit, then design each step’s detailed architecture separately
  - Plan to separate the flow that runs from data collection, official documentation analysis, chunking, RAG, labeling, SFT/DPO, to the SWE Agent into stages and re‑define it
- Organized the Godot official documentation RAG classifier schema and architecture into the main roadmap document
  - Defined the criteria for converting the Markdown source in `outputs/godot_docs_full/pages` to JSONL
  - Documented draft PostgreSQL tables `docs_chunks`, `api_mapping`, `label_prototypes` and their indexing strategy
  - Recorded the separation of responsibilities and injection order for the AST Parser, Retriever, Validator, and Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/en/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Recorded a retrospective of the questions asked to Qwen about the direction for implementing a Markdown → JSONL converter
  - Summarized that beyond a simple CLI converter, web upload, API‑key entry, conversion diff checking, schema validation, and multi‑table routing are needed
  - Stated that a single Markdown file can be mapped simultaneously to `docs_chunks`, `api_mapping`, and `label_prototypes`
  - Retrospective: [docs/retrospectives/2026-06-21.md](docs/en/retrospectives/2026-06-21.md)

### June 20, 2026

- Decided to consider defensive criteria to avoid collecting malicious data during the data‑collection process
  - Since AI‑generated code or documents may contain ASCII‑code transformations, Unicode‑confusing characters, invisible control characters, obfuscated strings, etc., we need to think about how to detect and normalize them at the collection stage
  - Concluded that establishing criteria for filtering malicious/contaminated/obfuscated data is more important than simply gathering a large amount of GitHub data
- Work may be delayed for a while due to a condition issue

### June 18, 2026

- Yesterday I drank about a liter of coffee at a café, and today I felt very unwell and couldn’t code properly
- Removed all outputs created on June 17 for the Godot RAG chunking/post‑processing baseline
  - Deleted v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1 catalog/index/mapping outputs
  - Also deleted the draft scripts for chunking/post‑processing/validation and the initial RAG chat/index draft
  - Left `work/godot_rag/` empty for now, to avoid using the faulty outputs as a baseline
- Recorded the reason for the cleanup as a retrospective
  - Determined that the problem was proceeding with chunking before sufficiently analyzing the original official‑documentation structure
  - Noted that the goal of using the entire Godot official documentation was polluted by the LLM’s arbitrarily chosen “MVP core API” and hard‑coded/over‑engineered directions
  - Stated that, without my instruction, ChatGPT/Codex would arbitrarily narrow the scope or assume an answer existed before a step was finished and produce the next output
  - Concluded that when LLM‑generated content, regex candidates, official‑documentation evidence, and user‑approved rules are mixed, they cannot be used as a basis for labeler/RAG discriminators
- Re‑recorded the current architecture’s shortcomings
  - Static‑analysis layer is weak
  - No GDScript AST/parser‑based validation
  - Godot project dependency graph is weak
  - Execution/syntax validation is weak
  - Label taxonomy is still coarse
  - Distinguishing provenance between LLM‑generated content and verified answers is weak
  - Data‑leakage/duplicate‑removal design is weak
- Reset the next work direction to the original analysis of `godot_docs_full`
  - Instead of immediately rebuilding the RAG or catalog, we will first analyze `outputs/godot_docs_full/pages` itself
  - Need to verify what Markdown structure each class reference, migration, and tutorial document has
  - Must redesign which chunk granularity to use—page‑level, section‑level, or API‑member‑level—according to the Godot official‑documentation structure
  - Decided that a validation‑report standard should be defined before chunking
- Development retrospective: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/en/retrospectives/2026-06-18-godot-rag-reset.md)

### June 17, 2026

- Reorganized the Godot 4 coding model direction from simple Q&A learning to a SWE‑agent trajectory learning perspective
  - Determined that small instruction Q&A alone makes it difficult to handle project‑level requests such as “make a map”
  - Summarized that a real coding agent needs a trajectory that includes repository navigation, relevant file selection, code modification, testing/validation, and patch generation
  - Recorded related keywords `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`
  - Compiled reference cases: SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset
- Documented the entire Godot LLM development roadmap with images and text
  - Structured the overall flow as `data -> first‑stage RAG chatbot -> SFT -> DPO -> SWE Agent`
  - Divided the process from Stage 0 preparation to Stage 6 continuous improvement, covering data collection/structuring, first‑stage RAG chatbot, data labeling, model training, SWE Agent development, and operation/re‑training
  - The core idea is to first make the first‑stage RAG chatbot a Godot documentation expert, use that chatbot to label/process GitHub data, and then expand to model training and the SWE Agent
- Added a note on the data‑generation structure based on the Godot RAG judge
  - Organized it so that the LLM does not make the final label decision; labeling and verification are handled by the system pipeline
  - Designed the LLM to serve only as a generation aid (modified code, explanations, SFT Q&A, DPO bad answers, patch drafts)
  - Recorded the flow from symbol extraction, retrieval, label scoring, to JSONL assembly/validation, based on an API‑mapping DB, official‑documentation vector DB, and label‑prototype DB
  - Categorized the target generation datasets into eight types: version classification, API mapping, migration fix, instruction SFT, DPO preference, repo explorer, patch generation, metadata verification
- Summarized the MVP development flow from the Godot RAG judge to the Qwen 3.6 coding model in a separate note
  - Documented the process from preparing the original `godot_docs_full.zip` documents, first‑stage chunking with `chunk_docs.py`, Godot‑specific post‑processing, to building a local search infrastructure
  - Combined Vector DB, Keyword Index, Reranker, API Mapping DB, and Label Prototype DB so that the system decides the labels
  - After structuring GitHub data and running the RAG judge, the LLM’s role is limited to generation assistance such as modified code, explanations, and QA samples
  - In the first‑stage Qwen 3.6 SFT, the goal is to prioritize Godot 4 reasoning, basic GDScript output, and reject Godot 3 API calls, then continue with DPO and SWE extensions
- Summarized GitHub contribution‑graph (grass) fixing steps by configuring Git author/email
  - Changed the global Git setting to `yyeongjin <appsky1888@gmail.com>`
  - Identified that the existing `main` history had mixed author/committer emails (local host, Naver, GitHub noreply, etc.)
  - Unified the author/committer of the `main` history to `yyeongjin <appsky1888@gmail.com>` and pushed the change to the remote
  - Saved the pre‑rewrite state in a local backup branch `backup/before-author-email-rewrite-2026-06-17`
- Documentation
  - Research note: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/en/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Research note: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/en/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Research note: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/en/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/en/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Development retrospective: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/en/retrospectives/2026-06-17-godot-rag-judge.md)

### June 14, 2026

- Re‑examined questions about the Godot 4 dataset/RAG pipeline while on a bus to Seoul
  - Previously imagined crawling the official Godot documentation, converting GitHub projects to `md` and `jsonl` formats, and using a RAG chatbot to decide whether the project is Godot 3 or 4
  - Became uncertain whether the entire project context and the retrieved official‑documentation snippets could fit into the model’s input context at once
- Considered the input‑context limits of a RAG chatbot
  - A single GitHub project includes a README, directory structure, multiple `.gd` files, scene files, and resource paths
  - Adding RAG‑retrieved official documentation would further enlarge the input, so designing a selection strategy for which files and document fragments to include is more important than simply gathering many documents
- Questioned the shape of a question/answer dataset
  - Requests like “make a map” may not be solvable with a single answer code snippet
  - In practice, several inference steps are needed: understanding project structure, identifying assets, analyzing existing code style, reviewing Godot 4 syntax, deciding which files to modify, etc.
  - This raised the issue of whether an instruction dataset should contain only the final code or also preserve the exploration and decision‑making process
- Worried that Python weighting might become dominant again during chunk‑level processing
  - Even if the prompt asks “make a map with Godot 4”, the model might revert to Python‑centric pre‑training weights while reading project and documentation chunks
  - Felt the need to inject Godot 4 context strongly at the beginning of the prompt and to filter more aggressively during data preprocessing so that Godot 3 code or Python‑style answers do not slip in
- Today’s summary
  - RAG or crawling alone is not the solution; the key is to design what context the model reads and how it makes decisions for real requests
  - Plan to split project context by file/role/dependency, and to include not only the final answer but also, when needed, the exploration and judgment flow in the instruction data
  - To prevent dilution of Godot 4 context during inference, we need stronger designs for prompts, tags, filtering, and preferred‑data criteria
- Development retrospective: [docs/retrospectives/2026-06-14.md](docs/en/retrospectives/2026-06-14.md)

### June 12, 2026

- Decided to write a development retrospective after a long time
  - Because I kept thinking I should leave only perfect records, I ended up postponing documentation
  - To meaningfully capture the attempts and thoughts from the past ~10 days, I organized the research and architecture design process for creating a Godot‑specific coding model
- Ran an experiment to place a Qwen‑family model on the local PC to reduce RunPod costs
  - Tried to run a 9B model on WSL in an RTX 3060 environment
  - However, network speed and latency issues were severe, and even the reasoning stage before generating an answer took more than 5 minutes, so the local‑run experiment was halted
- Investigated dataset collection methods for training a Godot‑specific model
  - Identified Hugging Face’s [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) as a reference dataset
  - Analyzed how the dataset was created using Gemini
  - The core idea was to merge, per GitHub repository, the [README.md](README.md), `.gd` files, and project structure into a single text, then use the `project.godot` configuration file and GDScript syntax differences to classify Godot 3 vs 4 versions
  - Notably, by leveraging version‑specific clues such as `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, even non‑mainstream languages without JSON‑based dependency files can be version‑filtered
- Watched a fine‑tuning video about the classic programming language OPL to understand the fine‑tuning workflow
  - Reference: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Realized that collecting a dataset and turning it into a trainable format are separate challenges
- Asked an SSAFY coach how to efficiently collect data for a specific version of a non‑mainstream language
  - Received feedback that the current Godot dataset is closer to a raw code dataset than an assistant‑training Q&A dataset
  - Concluded that to build a chatbot‑style product, it is better to generate question/answer pairs with an LLM and convert them into an instruction dataset rather than feeding raw code directly
  - Without this step, a request like “design a map for me” would likely trigger a Python‑centric answer that the base model has heavily learned
- Examined instruction‑dataset candidate [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)
  - Determined it is mostly Python‑centric and not suitable as‑is for Godot 4‑specific training
  - Considered whether the model could answer Godot questions without explicitly mentioning “Godot,” but decided that providing the context word `Godot` increases the chance of a correct answer because the base model’s weights are heavily biased toward Python
- Consulted a senior from school about RAG and prompting strategies
  - Advised that instead of injecting all data into the model, building a markdown‑document‑based vector search structure and guiding the model to retrieve needed data may be more realistic
  - Since re‑indexing large documents is costly and time‑consuming, a retrieval/prompting‑based approach may be more appropriate at the current stage than full‑scale training
- Designed an initial architecture for a Godot‑specific coding model
  - Initially imagined a simple pipeline: `dataset collection → question/answer dataset generation → model training`
  - Realized that accurate filtering and answer generation require a solid understanding of the changes from Godot 3 to 4
  - Worried that Godot 3 code, Python code, or legacy APIs could leak into the answer set, so the architecture was revisited
- Planned a front‑end RAG chatbot based on official documentation to handle Godot 3/4 version classification and conversion
  - Crawl the official Godot migration guide and Godot 4 docs to build a RAG chatbot, then use it to classify whether collected data belongs to Godot 3 or 4
  - Only data identified as Godot 4 will be processed into an instruction dataset
- Gained additional insights on SFT/DPO training directions via ChatGPT
  - For SFT, tasks can include Godot 3/4 classification, Godot 3 → 4 conversion, Godot 4 code generation, Godot 4 error fixing, and Godot 3 API rejection/correction
  - For DPO/Preference, preference data can be constructed as `bad answer = response containing Godot 3 code`, `good answer = pure Godot 4 code`
- Used [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) to crawl official Godot documentation
  - Starting page: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Crawled and documented roughly 1,500 pages, including the Godot 4 official docs, the Godot 3 → 4 migration guide, the Godot 4 class reference, and tutorial docs
  - Although the volume seemed large, it represents about 3 % of the total model context size
- Received further advice from the senior about disk I/O bottlenecks in the data storage and training pipeline
  - Suggested handling data acquisition and preprocessing/post‑processing near‑real‑time, while keeping the actual training batch‑oriented
  - Decided to trigger reinforcement learning or fine‑tuning once the dataset exceeds a certain size, using metric‑based batch processing
  - Since re‑indexing costs cannot be eliminated structurally, pipeline stability for data acquisition and processing is more critical than real‑time training
- Consolidated current overall direction
  - Crawl official docs to build a Godot 4‑centric RAG knowledge base
  - Collect GitHub Godot projects and merge README, project structure, and GDScript files per repository
  - Perform first‑pass filtering using `project.godot` settings and Godot 3/4 syntax differences
  - Use the RAG chatbot to further determine Godot 3/4 status, legacy API usage, and suitability for Godot 4
  - Generate instruction/response pairs from the refined Godot 4 data
  - Train a Godot 4 coding model with SFT and DPO/Preference data
- Retrospective
  - Because I aimed to keep only finished results over the past 10 days, I failed to record the process
  - Yet the failed experiments, roadblocks, and mid‑course decisions are precisely the records that guide the next steps
  - Going forward, I will focus on continuously documenting attempts and reasoning rather than striving for perfect outcomes
- Development retrospective: [docs/retrospectives/2026-06-12.md](docs/en/retrospectives/2026-06-12.md)

### June 2, 2026

- Decided to try a new Godot assistant model [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - However, this model lacks image interpretation ability, so we will have Codex take on the auxiliary role of directly checking and interpreting asset images
  - Codex will store asset paths, pixel sizes, purposes, duplication status, and cautions in English in [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md)
  - The plan is for Qwen to refer to the documented asset descriptions rather than opening PNGs directly when selecting assets during Godot coding
- Investigated Reddit MCP candidates via `web-search-mcp` in Qwen and added [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Experimenting with attaching the Reddit search/investigation flow to MCP to make it easier to find community examples or Godot‑related problem‑solving material
- Checked the reference project [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) for running models locally
  - Will review whether it can be used as a reference for simplifying model execution setup on local GPU/server environments
- Looked at [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) as a fine‑tuning/training experiment candidate
  - May try it later if we need to adapt/tune the model based on collected Godot work patterns or failure cases
- `qwen2.5-coder` showed different response behavior depending on vLLM vs. llama.cpp execution
  - In llama.cpp, Qwen Code’s tool calling was not properly linked, resulting in output like `<function=glob>`
  - vLLM has a higher likelihood of tool calling due to its execution method, but in our current experiments neither produced stable code fixes
  - The current model/serving combo lacked the ability to grasp the overall project context and fix it, but we will treat this as a fine‑tuning/environment‑alignment task rather than giving up
  - The goal is to make Qwen a coding agent that performs actual code modifications, not just a limited assistant tool
- Will explore additional insights on AlphaEvolve as suggested by the coach and decide whether to incorporate it into the project’s experiment/optimization flow if needed
- Development retrospective: [docs/retrospectives/2026-06-02.md](docs/en/retrospectives/2026-06-02.md)

### June 1, 2026

- Ran the Godot project and checked the map generation results
  - Today’s actual project work centered on running Godot and viewing the map state
  - The model could not reliably interpret images and screen results, making map improvement decisions difficult
- Custom web‑search MCP in a private repository
  - Adjusted `web-search-mcp` to match the desired search flow and output
  - Found the usability of web‑search MCP in tools other than Qwen Code to be poorer than expected, leading to frustration
- Qwen Code, Codex, OpenCode comparative tests
  - Qwen Code frequently repeated answers and retried planning
  - Codex and OpenCode showed limitations in understanding Godot context and image interpretation
  - Some tools failed while planning and sub‑agents for research queried the filesystem, causing flow mismatches
- Godot‑specific model experiments
  - Used Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` model on RunPod
  - Reference: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Several models tended to suggest code patterns from older Godot versions rather than the latest, prompting a trial of a specialized model
  - However, this specialized model had few parameters and weak context understanding, so it was not as stable as hoped
- AI tool usage reflection
  - Qwen Code seems unlikely to overcome repetitive issues without proper tuning, regardless of the model used
  - Godot work is hard to consider complete without verification on the actual execution screen
  - I feel this field may not be a good fit for me
  - Starting tomorrow, I plan to collect the necessary Godot work patterns myself and attempt fine‑tuning
- Development retrospective: [docs/retrospectives/2026-06-01.md](docs/en/retrospectives/2026-06-01.md)
- Meeting minutes: [docs/meetings/2026-06-01.md](docs/en/meetings/2026-06-01.md)

</details>

<details>
<summary>May 2026</summary>

### May 29, 2026

- Organized Qwen Code automation environment
  - Aligned the original `qwen-code` `.github` workflow and `.qwen` configuration paths and applied them to the `test/ci-verify` branch
  - The `.qwen` directory is ignored, so it was forcibly included with `git add -f .qwen`
  - Verified GitHub Actions setup for Qwen PR review, issue triage, and follow‑up bot
  - Adjusted the repository guard for `QwenLM/qwen-code` in the Qwen automation workflow to match the current repo
- Documented RunPod self‑hosted Qwen API integration method
  - Requires `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL` as GitHub Actions Secrets
  - `QWEN_CODE_BOT_TOKEN` and `CI_BOT_PAT` are for GitHub PAT usage, not model API keys
- CI cleanup
  - Removed SDK Python checks and E2E Tests workflow that assumed the original Qwen Code structure
  - The current project lacks `packages/sdk-python`, `npm run build`, `npm run bundle`, `test:e2e` structures, so keeping the original CI would cause failures
  - Simplified `Idea World CI` to focus on `npm ci` + `npm run lint` for this repository
  - After successful manual execution of the latest lint check and Qwen PR Review in PR #3, completed squash merge
- Investigated web‑search MCP
  - Checked `web-search-mcp` providing `bing`, `brave`, `duckduckgo` searches
  - Reference: https://github.com/mrkrsl/web-search-mcp
  - Plan to fork later and customize the result format and Qwen Code flow
- Issues discovered while using Qwen 3.6 model
  - Misinterpreted the need to sync the `.github` workflow as a simple copy of some `.qwen` files
  - Confirmed that even simple directory sync tasks require prior verification of source/target diffs
  - While web‑search capability improved, additional validation is needed for interpreting search results in the context of code work
- After 2 PM, internet outage cut off the RunPod Qwen server, halting further automation verification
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
  - CodeFactor integration completed — automatic code grading (A–F)
- AI tool integration: CodeRabbit + Qwen Code (RunPod self‑hosted)
- LLM: Development with Qwen 3.6 35B (RunPod)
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
