<!-- multilingual-docs: source=docs/ko/README.md lang=ja hash=a65af907e1a97d5b16db490b5344b03248bb45d40365370443357e8326c8ce7e -->

# Docs Index

このディレクトリはプロジェクトの記録と Godot LLM/RAG 設計文書を集めています。

## 構造
```text
docs/
├── database/         ローカル DB、スキーマ、注入準備文書
├── research-notes/   調査、設計メモ、データ生成構造
├── roadmaps/         長期開発ロードマップと構成図
├── retrospectives/   日付別の振り返り
├── meetings/         会議/対話記録
└── asset_contact_sheets/ アセット確認用画像
```
## 2026-06-17 Godot RAG に関する文書
```text
docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md
docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md
docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md
docs/roadmaps/2026-06-17-godot-llm-roadmap.md
docs/retrospectives/2026-06-17-godot-rag-judge.md
```
## 2026-06-21 Godot 公式ドキュメント RAG アーキテクチャ
```text
docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md
docs/roadmaps/images/2026-06-21-initial-rag-classifier-architecture.png
docs/retrospectives/2026-06-21.md
```
## 2026-06-22 Godot RAG ローカル DB 設定
```text
docs/database/2026-06-22-local-postgres-setup.md
infra/postgres/docker-compose.yml
infra/postgres/init/
docs/retrospectives/2026-06-22.md
```
## 2026-06-30 Qwen バリデーションデバッガ
```text
tools/qwen-validation-debugger/
docs/roadmaps/2026-06-30-validation-debug-strategy.md
docs/retrospectives/2026-06-30.md
docs/roadmaps/images/2026-06-30-validation-debugger-current-separate-view.png
docs/roadmaps/images/2026-06-30-validation-debugger-dual-target-verification.png
```
## 作成基準

- `research-notes`: まだ確定していない設計、調査結果、代替案比較を記す。
- `roadmaps`: 複数の段階にまたがる大きな開発フローを記す。
- `retrospectives`: 1日単位で実際に行ったこと、判断、失敗、次の作業を整理する。
- 実行コードと成果物のパスは `work/godot_rag/` または `outputs/` の実際のパスに合わせて記す。
