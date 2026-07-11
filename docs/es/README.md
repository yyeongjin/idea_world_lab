<!-- multilingual-docs: source=docs/ko/README.md lang=es hash=a65af907e1a97d5b16db490b5344b03248bb45d40365370443357e8326c8ce7e -->

# Docs Index

Este directorio reúne los registros del proyecto y la documentación de diseño de Godot LLM/RAG.

## Estructura
```text
docs/
├── database/         Base de datos local, esquema, documento de preparación de inyección
├── research-notes/   Notas de investigación, diseño, estructura de generación de datos
├── roadmaps/         Hoja de ruta de desarrollo a largo plazo y diagramas estructurales
├── retrospectives/   Retrospectivas por fecha
├── meetings/         Registros de reuniones/conversaciones
└── asset_contact_sheets/ Imágenes para verificación de activos
```
## 2026-06-17 Documentación relacionada con Godot RAG
```text
docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md
docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md
docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md
docs/roadmaps/2026-06-17-godot-llm-roadmap.md
docs/retrospectives/2026-06-17-godot-rag-judge.md
```
## 2026-06-21 Arquitectura RAG de la documentación oficial de Godot
```text
docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md
docs/roadmaps/images/2026-06-21-initial-rag-classifier-architecture.png
docs/retrospectives/2026-06-21.md
```
## 2026-06-22 Configuración de DB local de Godot RAG
```text
docs/database/2026-06-22-local-postgres-setup.md
infra/postgres/docker-compose.yml
infra/postgres/init/
docs/retrospectives/2026-06-22.md
```
## 2026-06-30 Depurador de Validación Qwen
```text
tools/qwen-validation-debugger/
docs/roadmaps/2026-06-30-validation-debug-strategy.md
docs/retrospectives/2026-06-30.md
docs/roadmaps/images/2026-06-30-validation-debugger-current-separate-view.png
docs/roadmaps/images/2026-06-30-validation-debugger-dual-target-verification.png
```
## Criterios de redacción

- `research-notes`: Escribe diseños aún no confirmados, resultados de investigaciones, comparaciones de alternativas.
- `roadmaps`: Describe el gran flujo de desarrollo que atraviesa varias etapas.
- `retrospectives`: Resume diariamente lo que se hizo, decisiones, fallos y próximas tareas.
- Ajusta las rutas del código ejecutable y los artefactos a las rutas reales en `work/godot_rag/` o `outputs/`.
