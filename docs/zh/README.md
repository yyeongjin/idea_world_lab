<!-- multilingual-docs: source=docs/ko/README.md lang=zh hash=a65af907e1a97d5b16db490b5344b03248bb45d40365370443357e8326c8ce7e -->

# Docs Index

这个目录收集了项目记录和 Godot LLM/RAG 设计文档。

## 结构
```text
docs/
├── database/         本地数据库、模式、注入准备文档
├── research-notes/   调查、设计备忘、数据生成结构
├── roadmaps/         长期开发路线图和结构图
├── retrospectives/   按日期回顾
├── meetings/         会议/对话记录
└── asset_contact_sheets/ 用于资产确认的图像
```
## 2026-06-17 Godot RAG 相关文档
```text
docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md
docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md
docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md
docs/roadmaps/2026-06-17-godot-llm-roadmap.md
docs/retrospectives/2026-06-17-godot-rag-judge.md
```
## 2026-06-21 Godot 官方文档 RAG 架构
```text
docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md
docs/roadmaps/images/2026-06-21-initial-rag-classifier-architecture.png
docs/retrospectives/2026-06-21.md
```
## 2026-06-22 Godot RAG 本地数据库 设置
```text
docs/database/2026-06-22-local-postgres-setup.md
infra/postgres/docker-compose.yml
infra/postgres/init/
docs/retrospectives/2026-06-22.md
```
## 2026-06-30 Qwen 验证调试器
```text
tools/qwen-validation-debugger/
docs/roadmaps/2026-06-30-validation-debug-strategy.md
docs/retrospectives/2026-06-30.md
docs/roadmaps/images/2026-06-30-validation-debugger-current-separate-view.png
docs/roadmaps/images/2026-06-30-validation-debugger-dual-target-verification.png
```
## 编写标准

- `research-notes`: 记录尚未确定的设计、调查结果、备选方案比较。
- `roadmaps`: 记录贯穿多个阶段的大开发流程。
- `retrospectives`: 按天整理实际完成的工作、判断、失败、下一步任务。
- 执行代码和产出物路径请与实际的 `work/godot_rag/` 或 `outputs/` 路径保持一致。
