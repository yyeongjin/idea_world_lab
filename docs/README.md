# Docs Index

이 디렉토리는 프로젝트 기록과 Godot LLM/RAG 설계 문서를 모아둔다.

## 구조

```text
docs/
├── database/         로컬 DB, 스키마, 주입 준비 문서
├── research-notes/   조사, 설계 메모, 데이터 생성 구조
├── roadmaps/         장기 개발 로드맵과 구조도
├── retrospectives/   날짜별 회고
├── meetings/         회의/대화 기록
└── asset_contact_sheets/ 에셋 확인용 이미지
```

## 2026-06-17 Godot RAG 관련 문서

```text
docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md
docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md
docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md
docs/roadmaps/2026-06-17-godot-llm-roadmap.md
docs/retrospectives/2026-06-17-godot-rag-judge.md
```

## 2026-06-21 Godot 공식문서 RAG 아키텍처

```text
docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md
docs/roadmaps/images/2026-06-21-initial-rag-classifier-architecture.png
docs/retrospectives/2026-06-21.md
```

## 2026-06-22 Godot RAG 로컬 DB 세팅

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

## 작성 기준

- `research-notes`: 아직 확정되지 않은 설계, 조사 결과, 대안 비교를 적는다.
- `roadmaps`: 여러 단계를 관통하는 큰 개발 흐름을 적는다.
- `retrospectives`: 하루 단위로 실제로 한 일, 판단, 실패, 다음 작업을 정리한다.
- 실행 코드와 산출물 경로는 `work/godot_rag/` 또는 `outputs/`의 실제 경로와 맞춰 적는다.
