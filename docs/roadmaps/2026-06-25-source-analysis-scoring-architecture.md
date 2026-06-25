# Godot 소스 분석 점수화 아키텍처

작성일: 2026년 6월 25일

## 목적

Godot 공식문서 RAG를 이용해 GitHub 소스코드를 프로젝트 단위로 분류하고, 이후 SFT/DPO 데이터 생성으로 이어지는 흐름을 정리한다.

이번 정리의 핵심은 `docs_chunks`, `api_mapping`, `label_prototypes`의 사용 경계를 세 장의 흐름도로 다시 고정하는 것이다. `docs_chunks`는 코드 설명 생성, `api_mapping`은 Godot 3 -> 4 함수명/심볼 변환, `label_prototypes`는 Godot 3 -> 4 코드 예시와 파일시스템 분류 점수화에 사용한다.

## 현재 결론

초기 공식문서 수집 단계에서 준비할 핵심 테이블은 다음 세 개다.

| 테이블 | 역할 |
| --- | --- |
| `docs_chunks` | Godot 4 공식문서 본문 근거. 코드 설명 요청, 문법/API 존재 여부 확인, 정상 Godot 4 코드 판별에 사용한다. |
| `api_mapping` | Godot 3 -> Godot 4 변경 근거. 마이그레이션 요청, 구버전 API 감지, 대체 API 제안에 사용한다. |
| `label_prototypes` | Godot 3 -> Godot 4 코드 예시와 분류 prototype 근거. AST 조각별 LLM 판단 결과를 score DB에 반영할 때 사용하는 보조 검색 테이블이다. |

| 항목 | 정리 |
| --- | --- |
| 기존 혼란 | 처음에는 `label_prototypes`가 어떤 흐름에서 쓰이는지 경계가 흐렸다. |
| 새 경계 | 세 번째 흐름도인 Godot 3 -> Godot 4 코드 예시 생성 흐름을 다시 보면서, `label_prototypes`를 코드 예시/검증 prototype 근거로 정리했다. |
| 현재 우선순위 | 원래 계획대로 세 테이블을 유지하되, 각 요청 유형에 맞는 Retriever를 분리해서 호출한다. |

## 최종 분석 단위

입력은 GitHub 프로젝트 또는 로컬 프로젝트 디렉터리다.

분석기는 파일시스템을 훑고, Godot 관련 파일을 AST 또는 코드 조각 단위로 쪼갠다.

초기 대상:

| 파일 | 용도 |
| --- | --- |
| `.gd` | GDScript AST/라인/함수 단위 분석 |
| `.tscn`, `.tres` | 씬/리소스 안의 class, script, node type 단서 추출 |
| `project.godot` | 프로젝트 버전, feature, renderer, autoload 등 프로젝트 단서 추출 |
| README/문서 | 프로젝트 설명과 Godot 버전 힌트 보조 |

## On-demand LLM 호출 흐름

LLM은 상시 켜두는 것이 아니라, 필요한 AST/코드 조각마다 온디맨드로 호출한다.

각 AST 조각은 다음 근거와 함께 LLM에 전달된다.

```text
AST/code chunk
+ docs_chunks 검색 결과
+ api_mapping 검색 결과
+ label_prototypes 검색 결과
+ 출력 JSONL 스키마
+ 프로젝트/파일 고유 ID
```

LLM은 다음을 판단한다.

| 판단 항목 | 의미 |
| --- | --- |
| `detected_version` | `godot3`, `godot4`, `mixed`, `unknown` 중 하나 |
| `needs_migration` | Godot 3 -> 4 변환 필요 여부 |
| `meaning` | 코드 조각이 의미하는 동작 설명 |
| `migration` | 변환이 필요한 경우 source/target API와 근거 |
| `evidence` | 참조한 `docs_chunks`, `api_mapping` ID |
| `confidence` | 조각 단위 신뢰도 |

## 코드 설명 생성 데이터 흐름

![코드 설명 생성 데이터 흐름](../diagrams/godot-rag-source-analysis/code-explanation-data-flow.png)

코드 설명 생성에서는 `docs_chunks`가 핵심 근거다.

흐름:

1. 사용자가 “이거 뭔 뜻이야?”와 소스코드를 입력한다.
2. AST Parser가 코드를 조각으로 나눈다.
3. Retriever가 `docs_chunks`에서 관련 공식문서를 검색한다.
4. Qwen 3.6이 프롬프트, 소스코드 조각, 검색 근거가 서로 관련 있는지 검증한다.
5. 관련 없는 검색 결과는 폐기한다.
6. 관련 있는 근거와 코드 조각을 다시 Qwen 3.6에 전달해 설명 JSONL을 생성한다.
7. Validator가 응답을 검증한다.
8. 검증된 결과를 score DB에 저장한다.
9. 프로젝트/파일 단위 점수를 계산해 Godot 4 디렉터리 또는 DPO 후보 소스로 분류한다.

## Godot 3 -> Godot 4 함수명 변환 흐름

![Godot 3에서 Godot 4 함수명 변환 흐름](../diagrams/godot-rag-source-analysis/godot3-to-godot4-function-flow.png)

마이그레이션에서는 `api_mapping`이 핵심 근거다.

흐름:

1. 사용자가 “이거 변환 필요해?”와 소스코드를 입력한다.
2. AST Parser가 Godot API 후보 심볼을 추출한다.
3. Retriever가 `api_mapping`에서 source API, target API, change type을 검색한다.
4. Qwen 3.6이 검색 결과가 해당 코드 조각과 실제로 관련 있는지 검증한다.
5. 관련 없는 mapping은 폐기한다.
6. 관련 있는 mapping만 이용해 Godot 3 -> 4 마이그레이션 JSONL을 생성한다.
7. Validator가 변환 응답을 검증한다.
8. score DB에 프로젝트 고유 ID, 파일 경로, Retriever 폐기율, 최종 분류를 함께 저장한다.
9. Godot 3으로 판단된 프로젝트/파일은 별도 디렉터리와 DPO 후보 저장소로 분리한다.

## Godot 3 -> Godot 4 코드 예시 생성 흐름

![Godot 3에서 Godot 4 코드 예시 생성 흐름](../diagrams/godot-rag-source-analysis/godot3-to-godot4-code-example-flow.png)

코드 예시 변환에서는 `label_prototypes`가 핵심 검색 테이블이다.

`label_prototypes`는 “이런 코드 조각과 프롬프트가 들어왔을 때 어떤 예시/분류/검증 응답을 만들어야 하는가”를 저장한다. Retriever는 AST 조각과 프롬프트 일부를 이용해 관련 prototype을 검색하고, Qwen 3.6은 검색된 prototype이 실제 코드와 관련 있는지 먼저 검증한다.

예시:

| 입력 패턴 | prototype 판단 | 이후 활용 |
| --- | --- | --- |
| `Color8(...)` | `godot3`, `needs_migration=true` | `Color.from_rgba8(...)` 변환 예시 |
| `extends KinematicBody2D` | `godot3`, `needs_migration=true` | `CharacterBody2D` migration 후보 |
| `extends CharacterBody2D` | `godot4`, `needs_migration=false` | 코드 설명 생성 후보 |
| `yield(signal, ...)` | `godot3`, `needs_migration=true` | `await` 기반 변환 후보 |

이 흐름의 결과는 score DB에 저장된다. `docs_chunks`, `api_mapping`, `label_prototypes`와 score DB 검증 결과는 파일시스템을 분류하는 단계에서만 사용한다. 분류가 끝난 뒤에는 분류된 파일시스템을 기반으로 SFT와 DPO를 설계할 소스로 만들 예정이다.

## Score DB

AST 조각별 LLM 판단은 최종적으로 score DB에 저장한다.

score DB는 단순 결과 저장소가 아니라 프로젝트 단위 분류 기준이다.

필수 컬럼 후보:

| 컬럼 | 설명 |
| --- | --- |
| `project_id` | GitHub repo 또는 로컬 프로젝트의 고유 ID |
| `source_file` | 분석한 파일 경로 |
| `chunk_id` | AST/코드 조각 ID |
| `detected_version` | `godot3`, `godot4`, `mixed`, `unknown` |
| `needs_migration` | 마이그레이션 필요 여부 |
| `docs_hit_ids` | 사용된 `docs_chunks` ID |
| `api_mapping_ids` | 사용된 `api_mapping` ID |
| `retriever_rejected_count` | 검색됐지만 관련 없다고 폐기된 근거 수 |
| `retriever_accepted_count` | 최종 판단에 사용된 근거 수 |
| `confidence` | 조각 단위 신뢰도 |
| `llm_response_json` | 검증된 원본 LLM JSON 응답 |
| `created_at` | 저장 시각 |

프로젝트 단위 집계 예시:

| 집계 항목 | 의미 |
| --- | --- |
| Godot 3 score | 구버전 API, migration 필요 응답, Godot 3 syntax 단서 합산 |
| Godot 4 score | Godot 4 공식문서 근거, 정상 설명 응답, Godot 4 syntax 단서 합산 |
| Unknown score | docs/API mapping 양쪽에서 근거가 부족한 코드 비율 |
| Retriever 폐기율 | 검색 결과가 코드와 관련 없다고 버려진 비율 |

최종 파일시스템 분류:

```text
project source
  -> AST/code chunks
  -> docs/api retrieval
  -> on-demand LLM judgment
  -> score DB
  -> godot3 directory / godot4 directory / DPO candidate pool
```

## SFT와 DPO 생성

score DB에 충분한 검증 결과가 쌓이면 먼저 프로젝트/파일시스템을 Godot 3, Godot 4, mixed, unknown, DPO 후보 풀로 분류한다. 이 분류가 끝나면 score DB의 역할은 끝난다. 이후에는 분류된 파일시스템을 기반으로 SFT와 DPO를 설계할 소스로 만들 예정이다.

SFT 후보:

| 입력 | 출력 |
| --- | --- |
| Godot 4 코드 조각 + 관련 docs 근거 | 코드 설명 JSONL 또는 자연어 설명 |
| Godot 3 코드 조각 + api_mapping 근거 | Godot 4 migration JSONL |
| 프로젝트 일부 + 파일 역할 | repo-level explanation 또는 수정 계획 |

DPO 후보:

| chosen | rejected |
| --- | --- |
| Godot 4 공식문서와 일치하는 설명/코드 | Godot 3 API가 섞인 답변 |
| api_mapping 근거를 citation한 migration | 근거 없이 임의 변환한 답변 |
| 관련 없는 Retriever 결과를 폐기한 응답 | 검색 결과를 무비판적으로 사용한 응답 |

## Git 업로드 안전 기준

이번 문서화에서는 웹 UI, 로컬 변환 스크립트, AST 분석 스크립트, API 키, JSONL 산출물, 테스트 소스코드는 올리지 않는다.

업로드 허용:

- 아키텍처 문서
- 흐름도 이미지
- 공개해도 되는 회고/로드맵 텍스트

업로드 금지:

- Streamlit 웹앱 코드
- Markdown -> JSONL 변환 실험 스크립트
- Retriever/AST 분석 실험 스크립트
- API key, endpoint, `.env`
- 수집한 전체 Markdown 원본 zip
- AST/code chunk 분석 결과
- JSONL 중간 산출물
- 테스트용으로 클론한 외부 Godot 프로젝트 소스
