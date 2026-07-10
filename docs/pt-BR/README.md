<!-- multilingual-docs: source=docs/ko/README.md lang=pt-BR hash=a65af907e1a97d5b16db490b5344b03248bb45d40365370443357e8326c8ce7e -->

# Docs Index

Este diretório reúne registros do projeto e documentos de design do Godot LLM/RAG.

## Estrutura
```text
docs/
├── database/         Documentação local de DB, esquema, preparação de injeção
├── research-notes/   Pesquisa, notas de design, estrutura de geração de dados
├── roadmaps/         Roteiro de desenvolvimento de longo prazo e diagramas de estrutura
├── retrospectives/   Retrospectivas por data
├── meetings/         Registros de reuniões/conversas
└── asset_contact_sheets/ Imagens para verificação de assets
```
## 2026-06-17 Documentação relacionada ao Godot RAG
```text
docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md
docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md
docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md
docs/roadmaps/2026-06-17-godot-llm-roadmap.md
docs/retrospectives/2026-06-17-godot-rag-judge.md
```
## 2026-06-21 Arquitetura RAG da documentação oficial do Godot
```text
docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md
docs/roadmaps/images/2026-06-21-initial-rag-classifier-architecture.png
docs/retrospectives/2026-06-21.md
```
## 2026-06-22 Configuração do DB local do Godot RAG
```text
docs/database/2026-06-22-local-postgres-setup.md
infra/postgres/docker-compose.yml
infra/postgres/init/
docs/retrospectives/2026-06-22.md
```
## 2026-06-30 Depurador de Validação Qwen
```text
tools/qwen-validation-debugger/
docs/roadmaps/2026-06-30-validation-debug-strategy.md
docs/retrospectives/2026-06-30.md
docs/roadmaps/images/2026-06-30-validation-debugger-current-separate-view.png
docs/roadmaps/images/2026-06-30-validation-debugger-dual-target-verification.png
```
## Critérios de Redação

- `research-notes`: Anote projetos ainda não confirmados, resultados de pesquisa e comparações de alternativas.
- `roadmaps`: Descreva o grande fluxo de desenvolvimento que atravessa várias etapas.
- `retrospectives`: Resuma diariamente o que foi realmente feito, decisões, falhas e próximas tarefas.
- Os caminhos do código executável e dos artefatos devem ser escritos de acordo com os caminhos reais em `work/godot_rag/` ou `outputs/`.
