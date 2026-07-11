<!-- multilingual-docs: source=docs/ko/README.md lang=fr hash=a65af907e1a97d5b16db490b5344b03248bb45d40365370443357e8326c8ce7e -->

# Docs Index

Ce répertoire rassemble les enregistrements du projet et les documents de conception Godot LLM/RAG.

## Structure
```text
docs/
├── database/         Base de données locale, schéma, documents de préparation d'injection
├── research-notes/   Recherche, notes de conception, structure de génération de données
├── roadmaps/         Feuilles de route de développement à long terme et diagrammes de structure
├── retrospectives/   Rétrospectives par date
├── meetings/         Enregistrements de réunions/conversations
└── asset_contact_sheets/ Images de vérification des assets
```
## 2026-06-17 Documentation liée à Godot RAG
```text
docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md
docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md
docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md
docs/roadmaps/2026-06-17-godot-llm-roadmap.md
docs/retrospectives/2026-06-17-godot-rag-judge.md
```
## 2026-06-21 Architecture RAG de la documentation officielle Godot
```text
docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md
docs/roadmaps/images/2026-06-21-initial-rag-classifier-architecture.png
docs/retrospectives/2026-06-21.md
```
## 2026-06-22 Configuration de la base de données locale Godot RAG
```text
docs/database/2026-06-22-local-postgres-setup.md
infra/postgres/docker-compose.yml
infra/postgres/init/
docs/retrospectives/2026-06-22.md
```
## 2026-06-30 Débogueur de validation Qwen
```text
tools/qwen-validation-debugger/
docs/roadmaps/2026-06-30-validation-debug-strategy.md
docs/retrospectives/2026-06-30.md
docs/roadmaps/images/2026-06-30-validation-debugger-current-separate-view.png
docs/roadmaps/images/2026-06-30-validation-debugger-dual-target-verification.png
```
## Critères de rédaction

- `research-notes` : consigner les conceptions non encore confirmées, les résultats de recherche, les comparaisons d’alternatives.
- `roadmaps` : décrire le flux de développement majeur traversant plusieurs étapes.
- `retrospectives` : résumer chaque jour le travail réellement effectué, les jugements, les échecs et les tâches suivantes.
- Les chemins du code exécuté et des livrables doivent correspondre aux chemins réels sous `work/godot_rag/` ou `outputs/`.
