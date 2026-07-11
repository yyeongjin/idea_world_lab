<!-- multilingual-docs: source=docs/ko/README.md lang=ru hash=a65af907e1a97d5b16db490b5344b03248bb45d40365370443357e8326c8ce7e -->

# Docs Index

Эта директория собирает записи проекта и документы по проектированию Godot LLM/RAG.

## Структура
```text
docs/
├── database/         Локальная БД, схема, документы подготовки внедрения
├── research-notes/   Исследования, проектные заметки, структура генерации данных
├── roadmaps/         Долгосрочная дорожная карта разработки и схема
├── retrospectives/   Ретроспектива по датам
├── meetings/         Записи встреч/разговоров
└── asset_contact_sheets/ Изображения для проверки ассетов
```
## 2026-06-17 Документация по Godot RAG
```text
docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md
docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md
docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md
docs/roadmaps/2026-06-17-godot-llm-roadmap.md
docs/retrospectives/2026-06-17-godot-rag-judge.md
```
## 2026-06-21 Официальная документация Godot RAG архитектура
```text
docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md
docs/roadmaps/images/2026-06-21-initial-rag-classifier-architecture.png
docs/retrospectives/2026-06-21.md
```
## 2026-06-22 Настройка локальной БД Godot RAG
```text
docs/database/2026-06-22-local-postgres-setup.md
infra/postgres/docker-compose.yml
infra/postgres/init/
docs/retrospectives/2026-06-22.md
```
## 2026-06-30 Проверка отладки Qwen
```text
tools/qwen-validation-debugger/
docs/roadmaps/2026-06-30-validation-debug-strategy.md
docs/retrospectives/2026-06-30.md
docs/roadmaps/images/2026-06-30-validation-debugger-current-separate-view.png
docs/roadmaps/images/2026-06-30-validation-debugger-dual-target-verification.png
```
## Критерии составления

- `research-notes`: Записывайте ещё не утверждённый дизайн, результаты исследований, сравнение альтернатив.
- `roadmaps`: Описывайте крупный поток разработки, охватывающий несколько этапов.
- `retrospectives`: Сводите в единый список ежедневные выполненные задачи, решения, неудачи и последующие действия.
- Путь к исполняемому коду и артефактам должен соответствовать реальному пути `work/godot_rag/` или `outputs/`.
