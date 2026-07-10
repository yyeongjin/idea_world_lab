<!-- multilingual-docs: source=docs/ko/README.md lang=en hash=a65af907e1a97d5b16db490b5344b03248bb45d40365370443357e8326c8ce7e -->

# Docs Index

This directory gathers project records and Godot LLM/RAG design documents.

## Structure
```text
docs/
├── database/         Local DB, schema, injection preparation documents
├── research-notes/   Research, design notes, data generation structure
├── roadmaps/         Long‑term development roadmaps and diagrams
├── retrospectives/   Retrospectives by date
├── meetings/         Meeting/conversation records
└── asset_contact_sheets/ Asset verification images
```
## 2026-06-17 Godot RAG Related Documents
```text
docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md
docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md
docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md
docs/roadmaps/2026-06-17-godot-llm-roadmap.md
docs/retrospectives/2026-06-17-godot-rag-judge.md
```
## 2026-06-21 Godot Official Documentation RAG Architecture
```text
docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md
docs/roadmaps/images/2026-06-21-initial-rag-classifier-architecture.png
docs/retrospectives/2026-06-21.md
```
## 2026-06-22 Setting Up Godot RAG Local DB
```text
docs/database/2026-06-22-local-postgres-setup.md
infra/postgres/docker-compose.yml
infra/postgres/init/
docs/retrospectives/2026-06-22.md
```
## 2026-06-30 Qwen Validation Debugger
```text
tools/qwen-validation-debugger/
docs/roadmaps/2026-06-30-validation-debug-strategy.md
docs/retrospectives/2026-06-30.md
docs/roadmaps/images/2026-06-30-validation-debugger-current-separate-view.png
docs/roadmaps/images/2026-06-30-validation-debugger-dual-target-verification.png
```
## Writing Criteria

- `research-notes`: Write designs, research results, and alternative comparisons that are not yet finalized.
- `roadmaps`: Write the large development flow that spans multiple stages.
- `retrospectives`: Summarize what was actually done, decisions, failures, and next tasks on a daily basis.
- Match the paths of executable code and deliverables to the actual locations in `work/godot_rag/` or `outputs/`.
