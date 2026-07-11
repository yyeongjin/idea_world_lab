<!-- multilingual-docs: source=docs/ko/README.md lang=de hash=a65af907e1a97d5b16db490b5344b03248bb45d40365370443357e8326c8ce7e -->

# Docs Index

Dieses Verzeichnis sammelt Projektaufzeichnungen und Godot LLM/RAG-Entwurfsdokumente.

## Struktur
```text
docs/
├── database/         Lokale DB, Schema, Vorbereitungsdokumente für Injektion
├── research-notes/   Untersuchungen, Designnotizen, Datengenerierungsstruktur
├── roadmaps/         Langfristige Entwicklungsroadmap und Strukturdiagramm
├── retrospectives/   Rückblicke nach Datum
├── meetings/         Protokolle von Besprechungen/Gesprächen
└── asset_contact_sheets/ Bilder zur Asset-Überprüfung
```
## 2026-06-17 Godot RAG bezogene Dokumente
```text
docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md
docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md
docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md
docs/roadmaps/2026-06-17-godot-llm-roadmap.md
docs/retrospectives/2026-06-17-godot-rag-judge.md
```
## 2026-06-21 Godot offizielle Dokumentation RAG-Architektur
```text
docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md
docs/roadmaps/images/2026-06-21-initial-rag-classifier-architecture.png
docs/retrospectives/2026-06-21.md
```
## 2026-06-22 Godot RAG Lokale DB Einrichtung
```text
docs/database/2026-06-22-local-postgres-setup.md
infra/postgres/docker-compose.yml
infra/postgres/init/
docs/retrospectives/2026-06-22.md
```
## 2026-06-30 Qwen Validierungs-Debugger
```text
tools/qwen-validation-debugger/
docs/roadmaps/2026-06-30-validation-debug-strategy.md
docs/retrospectives/2026-06-30.md
docs/roadmaps/images/2026-06-30-validation-debugger-current-separate-view.png
docs/roadmaps/images/2026-06-30-validation-debugger-dual-target-verification.png
```
## Erstellungskriterien

- `research-notes`: Noch nicht bestätigte Entwürfe, Forschungsergebnisse, Vergleich von Alternativen notieren.
- `roadmaps`: Einen großen Entwicklungsfluss über mehrere Phasen hinweg beschreiben.
- `retrospectives`: Täglich tatsächlich erledigte Aufgaben, Entscheidungen, Fehler und nächste Schritte zusammenfassen.
- Auszuführender Code und Pfade zu Ergebnissen mit den tatsächlichen Pfaden `work/godot_rag/` oder `outputs/` anpassen.
