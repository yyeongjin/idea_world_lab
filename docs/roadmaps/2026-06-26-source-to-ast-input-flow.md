# 소스코드 입력을 AST 분석으로 넘기는 흐름

작성일: 2026년 6월 26일

## 목적

이 문서는 `docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md`의 앞단을 보강한다.

기준 로드맵에서는 이미 다음 흐름을 정리했다.

```text
project source
  -> AST/code chunks
  -> official docs JSONL retrieval
  -> on-demand LLM verification
  -> score DB
  -> classified filesystem
```

여기서는 사용자가 프롬프트와 소스코드를 넣었을 때, 그 입력을 AST Parser에 어떤 형태로 넘길지 정리한다.

## 핵심 원칙

프롬프트와 소스코드는 같은 입력 묶음에 들어오지만 역할은 다르다.

| 입력 | 역할 |
| --- | --- |
| 사용자 프롬프트 | 분석 의도, 질문 유형, 기대 출력 방향 |
| 소스코드 | AST Parser가 실제로 파싱할 대상 |
| 파일 경로/프로젝트 정보 | 분석 단위 식별, 프로젝트 단위 분류를 위한 메타데이터 |

AST Parser는 소스코드를 파싱한다. 프롬프트는 AST 문법 분석 대상이 아니다.

다만 프롬프트는 이후 단계에서 어떤 조각을 우선 볼지, 어떤 Retriever를 사용할지, Qwen 3.6에 어떤 검증 요청을 만들지 결정하는 데 사용한다.

## 입력 패키지

사용자 입력은 먼저 하나의 분석 요청으로 묶는다.

```text
analysis_request
  prompt
  source
  source_kind
  project_id
  source_file
  source_sha256
  source_origin
```

각 항목의 의미는 다음과 같다.

| 항목 | 설명 |
| --- | --- |
| `prompt` | 사용자가 입력한 질문. 예: “이 코드가 뭔 뜻이야?”, “Godot 4로 변환 필요해?” |
| `source` | 원본 소스코드 텍스트. 가능한 한 그대로 보존한다. |
| `source_kind` | `gdscript`, `scene`, `resource`, `project_config`, `markdown`, `unknown` 등 입력 종류 |
| `project_id` | GitHub repo 또는 로컬 프로젝트를 구분하기 위한 ID |
| `source_file` | 프로젝트 안의 파일 경로. 단일 코드 붙여넣기라면 임시 경로를 둔다. |
| `source_sha256` | 원본 소스 텍스트의 해시. 붙여넣기와 파일 입력 모두 요청 생성 시점에 계산한다. |
| `source_origin` | `github`, `local_directory`, `uploaded_file`, `pasted_snippet` 등 출처 |

이 단계에서는 출력 JSONL 스키마나 score DB 컬럼을 확정하지 않는다. 목적은 AST Parser와 이후 Retriever/LLM 단계가 같은 입력을 같은 기준으로 추적할 수 있게 만드는 것이다.

## 단일 소스코드 붙여넣기

사용자가 웹 UI 또는 CLI에 프롬프트와 소스코드를 직접 넣는 경우다.

예:

```text
prompt: 이거 Godot 4로 변환 필요해?
source: extends KinematicBody2D ...
```

처리 흐름:

1. 입력을 `analysis_request`로 묶는다.
2. `source_origin`은 `pasted_snippet`으로 둔다.
3. `source_file`은 실제 파일 경로가 없으므로 `pasted://snippet-<id>.gd` 같은 임시 식별자를 둔다.
4. `source_sha256`은 붙여넣은 원문 코드 기준으로 즉시 계산한다.
5. `source_kind`는 확장자 힌트, 코드 내용, 사용자가 지정한 언어를 기준으로 추정한다.
6. AST Parser에는 `source`, `source_kind`, `source_file`, `source_sha256`을 넘긴다.
7. 프롬프트는 Parser에 섞지 않고 `analysis_request.prompt`로 보관한다.

## 프로젝트 디렉터리 입력

GitHub repo 또는 로컬 폴더를 분석하는 경우다.

처리 흐름:

1. 프로젝트 루트를 `project_id`로 묶는다.
2. 파일시스템을 훑어 Godot 관련 파일 후보를 찾는다.
3. 각 파일을 하나의 `analysis_request`로 만든다.
4. 파일마다 원본 텍스트, 경로, 해시, 파일 종류를 보존한다.
5. AST Parser는 파일 단위로 호출한다.
6. Parser 출력은 프로젝트 단위 집계를 위해 다시 `project_id` 아래로 묶는다.

초기 대상 파일은 기준 로드맵과 동일하다.

| 파일 | AST/조각화 방향 |
| --- | --- |
| `.gd` | GDScript AST, 함수, 클래스, signal, 변수, API 호출 후보 |
| `.tscn` | scene node type, script reference, resource reference, exported property |
| `.tres` | resource type, script class, material/shader/resource 단서 |
| `project.godot` | Godot 버전 힌트, autoload, renderer, feature, input map |
| README/문서 | 프로젝트 설명, 버전 단서, 튜토리얼/샘플 여부 |

## 프로젝트 소스 평문 전개

프로젝트 단위 입력은 먼저 파일별 평문 묶음으로 펼친다. 이 평문은 LLM에 그대로 한 번에 넣기 위한 최종 프롬프트가 아니라, 파일 경계와 상대 경로를 잃지 않기 위한 중간 표현이다.

기본 형태:

```text
# project.godot
; original project.godot content

# scripts/player.gd
extends KinematicBody2D

func _physics_process(delta):
    move_and_slide(velocity)

# scenes/player.tscn
[gd_scene load_steps=2 format=3]
...
```

규칙:

- 파일 헤더는 `# <relative/path>` 형태로 둔다.
- 상대 경로는 프로젝트 루트 기준이다.
- 파일 본문은 가능한 한 원문 그대로 둔다.
- 이 평문 묶음은 파일 경계 확인과 디버깅에 사용한다.
- 실제 AST Parser에는 이 전체 평문을 한 번에 넘기지 않고, 헤더로 나뉜 각 파일을 다시 `analysis_request`로 만든 뒤 파일 단위로 넘긴다.

이렇게 하면 사용자가 제공한 “프로젝트 소스 전체”를 사람이 읽을 수 있는 형태로 남기면서도, Parser와 Retriever 단계에서는 파일/조각 단위 추적을 유지할 수 있다.

## 예시 프로젝트 기준 확인 계획

AST Parser에서 Retriever로 넘기는 흐름은 추상 예시만으로는 확인하기 어렵다. 따라서 실제 Godot 예시 프로젝트 하나를 기준으로 파일 트리, 평문 전개, AST/code chunk 분리, Retriever 요청 반복 흐름을 먼저 확인한다.

초기 확인용 예시 프로젝트는 다음처럼 둔다.

| 항목 | 값 |
| --- | --- |
| repository | `godotengine/godot-demo-projects` |
| example path | `2d/dodge_the_creeps` |
| 선택 이유 | Godot 공식 데모이고, `.gd`, `.tscn`, `project.godot`, README, 에셋 참조가 함께 있어 프로젝트 입력 흐름을 작게 확인하기 좋다. |
| 저장 기준 | 예시 소스는 레포에 커밋하지 않는다. 문서에는 트리와 처리 계획만 남긴다. |

확인 대상 트리 초안:

```text
2d/dodge_the_creeps
  project.godot
  README.md
  main.gd
  main.tscn
  player.gd
  player.tscn
  mob.gd
  mob.tscn
  hud.gd
  hud.tscn
  art/*
  fonts/*
```

이 프로젝트를 입력으로 받으면 먼저 사람이 확인 가능한 평문 묶음으로 펼친다.

```text
# project.godot
; original project.godot content

# main.gd
; original main.gd content

# main.tscn
; original main.tscn content

# player.gd
; original player.gd content

# player.tscn
; original player.tscn content

# mob.gd
; original mob.gd content

# mob.tscn
; original mob.tscn content

# hud.gd
; original hud.gd content

# hud.tscn
; original hud.tscn content
```

에셋 파일 자체는 초기에 AST Parser 대상으로 삼지 않는다. 다만 `.tscn`, `.tres`, `.import`, `project.godot` 안에서 참조되는 경로는 프로젝트 문맥으로 기록할 수 있다.

이 예시 프로젝트에서 확인할 반복 전송 흐름은 다음과 같다.

1. 프로젝트 루트를 하나의 `project_id`로 잡는다.
2. Godot 관련 텍스트 파일을 상대 경로 기준으로 수집한다.
3. 각 파일을 `# <relative/path>` 헤더가 붙은 평문 블록으로 펼친다.
4. 각 평문 블록을 다시 파일 단위 `analysis_request`로 만든다.
5. 각 `analysis_request`에서 `source_sha256`을 계산한다.
6. AST Parser가 파일별로 `ast_parse_output.chunks[]`를 만든다.
7. 각 chunk를 기준으로 Retriever 요청을 만든다.
8. Retriever 결과와 chunk를 묶어 LLM 판단 요청을 반복한다.
9. 모든 필요한 파일/chunk 요청이 정상 응답해야 프로젝트 단위 판단 후보로 올린다.

즉 프로젝트 하나는 다음처럼 여러 요청으로 쪼개진다.

```text
dodge_the_creeps/project.godot
  -> analysis_request
  -> ast_parse_output.chunks[]
  -> retrieval_request per chunk

dodge_the_creeps/main.gd
  -> analysis_request
  -> ast_parse_output.chunks[]
  -> retrieval_request per chunk

dodge_the_creeps/player.gd
  -> analysis_request
  -> ast_parse_output.chunks[]
  -> retrieval_request per chunk

...
```

이때 한 파일이나 한 chunk가 실패했다고 프로젝트 전체를 바로 확정하지 않는다. 실패한 요청은 pending 또는 retry 대상으로 남기고, 정상 응답한 chunk만 누적한다. 프로젝트 단위 판단은 필요한 반복 요청들이 충분히 응답한 뒤에만 수행한다.

## 반복 요청 흐름

프로젝트 하나는 LLM 요청 한 번으로 판정하지 않는다.

프로젝트 입력은 다음처럼 여러 요청으로 나뉜다.

```text
project
  -> file requests
  -> AST/code chunks
  -> retrieval requests
  -> LLM judgment requests
  -> project-level aggregation
```

각 단계의 반복 단위는 다음과 같다.

| 단계 | 반복 단위 |
| --- | --- |
| 파일 스캔 | 프로젝트 안의 파일 |
| AST Parser | 파일 |
| Retriever | AST/code chunk |
| Qwen 3.6 판단 | AST/code chunk + 검색 근거 |
| 프로젝트 분류 | chunk 판단 결과 전체 |

따라서 프로젝트 하나가 참/거짓으로 끝나는 것이 아니라, 프로젝트 안의 여러 파일과 여러 AST 조각이 각각 정상적으로 처리되어야 한다. 최종 프로젝트 판단은 모든 필요한 조각의 Retriever/LLM/Validator 결과가 모인 뒤에만 할 수 있다.

Qwen 3.6은 온디맨드로 구동하는 전제이므로, 한 번의 큰 요청으로 끝내기보다 AST/code chunk 단위로 여러 번 호출하는 방향이 맞다. 이때 이미 완료된 chunk는 재사용하고, 실패하거나 중단된 chunk만 다시 요청한다.

## AST Parser에 넘기는 데이터

AST Parser에는 프롬프트를 직접 넣지 않는다.

Parser 입력은 다음처럼 최소화한다.

```text
ast_parse_input
  project_id
  source_file
  source_kind
  source_text
  source_sha256
```

이렇게 분리하는 이유는 다음과 같다.

- 같은 소스코드를 여러 프롬프트로 다시 분석할 수 있다.
- 프롬프트가 바뀌어도 AST 파싱 결과는 재사용할 수 있다.
- Parser가 “질문 의도” 때문에 소스 구조를 다르게 해석하지 않게 한다.
- 이후 Retriever/LLM 단계에서만 프롬프트를 사용해 판단 방향을 바꿀 수 있다.

## AST Parser 출력

Parser는 소스 전체를 바로 LLM에 넘기기보다, 추적 가능한 조각 목록을 만든다.

```text
ast_parse_output
  project_id
  source_file
  source_sha256
  parse_status
  chunks[]
```

각 chunk는 다음 정보를 가진다.

```text
chunk
  chunk_id
  source_file
  span
  node_kind
  symbol_candidates
  api_call_candidates
  code_text
  surrounding_context
```

| 항목 | 설명 |
| --- | --- |
| `chunk_id` | 프로젝트/파일/범위 기반의 결정적 ID |
| `span` | line/column 또는 byte offset 범위 |
| `node_kind` | function, class, call, signal, property, scene_node 등 |
| `symbol_candidates` | 클래스명, 타입명, 메서드명 후보 |
| `api_call_candidates` | Godot API 호출 후보 |
| `code_text` | 해당 조각의 원문 코드 |
| `surrounding_context` | 판단에 필요한 주변 코드. 전체 파일이 아니라 필요한 범위만 둔다. |

## 프롬프트와 AST 조각 결합

프롬프트는 Parser 뒤에서 다시 결합한다.

```text
analysis_request.prompt
+ ast chunk
+ project/file metadata
-> retrieval_request
```

예:

| 프롬프트 의도 | 우선 Retriever |
| --- | --- |
| “이 코드가 뭔 뜻이야?” | `docs_chunks` |
| “Godot 4로 변환 필요해?” | `api_mapping`, `label_prototypes` |
| “이 코드가 Godot 3이야 4야?” | `docs_chunks`, `api_mapping`, `label_prototypes` 모두 후보 |

이 단계에서도 특정 테이블만 특별 취급하지 않는다. 프롬프트와 AST 조각의 성격에 따라 필요한 공식문서 JSONL 근거를 찾는다.

## LLM에 넘기는 단위

Qwen 3.6에는 원본 프로젝트 전체를 한 번에 넘기지 않는다.

LLM 호출 단위는 다음 묶음이다.

```text
llm_judgment_request
  prompt
  project_id
  source_file
  chunk_id
  chunk_code
  surrounding_context
  retrieved_evidence
  judgment_contract
```

여기서 `judgment_contract`는 아직 최종 JSONL 스키마가 아니다. 현재 단계에서는 LLM이 무엇을 판단해야 하는지 알려주는 요청 계약이다.

`retrieved_evidence`는 아직 최종 저장 스키마가 아니라 검색 결과 묶음을 가리키는 추상 필드다. 이후 저장 단계에서는 근거 종류에 따라 `docs_chunks` 근거 ID, `api_mapping` 근거 ID, `label_prototypes` 근거 ID처럼 분리될 수 있다. 이 문서에서는 “검색된 공식문서 JSONL 근거 묶음”이라는 의미로만 사용한다.

예:

```text
판단할 것:
- 이 코드 조각이 Godot 3 API를 쓰는지
- Godot 4 기준으로 유효한지
- 마이그레이션 근거가 있는지
- 검색된 공식문서 근거가 실제 코드와 관련 있는지
```

## 재사용 경계

같은 소스코드라도 프롬프트가 다르면 Retriever/LLM 판단은 달라질 수 있다.

반대로 같은 소스코드라면 AST Parser 결과는 재사용할 수 있다.

| 단계 | 재사용 기준 |
| --- | --- |
| AST parse | `source_sha256`, `source_kind`, Parser version |
| chunk 생성 | `source_sha256`, chunking version |
| Retriever 검색 | prompt intent, chunk symbols, retrieval version |
| LLM 판단 | prompt, chunk, evidence, model, prompt version |

이 경계를 지키면 “소스 구조 분석”과 “질문 의도에 따른 판단”이 섞이지 않는다.

## 중단/재개 관점

분석 요청이 길어질 수 있으므로 각 단계는 재개 가능해야 한다.

최소 저장 단위:

- 파일 스캔 완료 여부
- 파일별 AST parse 상태
- chunk 생성 상태
- chunk별 Retriever 검색 상태
- chunk별 LLM 판단 상태
- Validator 통과 여부

RunPod 또는 로컬 앱이 중간에 멈추면 처리 중이던 chunk만 다시 pending으로 되돌리고, 완료된 파일과 chunk는 재사용한다.

## 아직 확정하지 않는 것

이 문서에서는 다음을 확정하지 않는다.

다만 의존 순서는 기록한다.

| 순서 | 항목 | 이유 | 현재 추적 위치 |
| --- | --- | --- | --- |
| 1 | AST Parser 구현체 | 어떤 parser를 쓰는지에 따라 chunk 구조와 실패 복구 방식이 달라진다. | 이 문서의 `AST Parser에 넘기는 데이터`, `AST Parser 출력` |
| 2 | 최종 JSONL 응답 스키마 | LLM 판단 결과를 어떤 JSONL로 검증할지 정해야 Validator를 붙일 수 있다. | `docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md` |
| 3 | score DB 컬럼 | JSONL 응답과 Retriever 근거 ID가 정리된 뒤 저장 컬럼을 정할 수 있다. | `docs/retrospectives/2026-06-25-source-analysis-scoring.md` |
| 4 | 파일시스템 분류 라벨 | score DB에 어떤 판단 결과가 쌓이는지 본 뒤 프로젝트 라벨을 정한다. | `docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md` |
| 5 | SFT/DPO 생성 규칙 | 분류된 파일시스템이 쌓인 뒤 별도 설계한다. | `docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md` |

현재 확정하는 것은 하나다.

```text
프롬프트와 소스코드는 하나의 분석 요청으로 묶되,
AST Parser에는 소스코드와 파일 메타데이터만 넘기고,
프롬프트는 Parser 이후 Retriever/LLM 판단 단계에서 사용한다.
```
