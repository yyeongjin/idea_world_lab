# 2026-06-17 Godot 공식문서 RAG 판별기 구축 회고

## 한 줄 요약

오늘은 Godot 공식문서 크롤링 결과를 RAG 판별기용 데이터로 정리하면서, 단순 청킹만으로는 Godot 3/4 판별기까지 가기 어렵고, 추출된 문서 지식을 신뢰도별로 분리해야 한다는 결론에 도달했다.

## 오늘의 목표

초기 목표는 공식문서 청크를 벡터DB에 넣어 Godot 문서 기반 RAG 챗봇을 만드는 것이었다.

하지만 실제 목적은 더 넓었다.

```text
공식문서 RAG
-> GitHub Godot 코드 판별
-> Godot 3/4 라벨링
-> SFT/DPO 데이터 생성
-> Qwen 기반 Godot 코딩모델 개선
```

그래서 오늘의 핵심 기준은 “검색이 되느냐”가 아니라 “나중에 라벨 판별 근거로 써도 안전하냐”였다.

## 1. v1 청킹

처음 만든 산출물은 `work/godot_rag/chunks/docs_chunks.jsonl`이다.

공식문서 Markdown 1,570개를 heading과 길이 기준으로 나누어 9,741개 청크를 만들었다.

좋았던 점:

- JSONL 파싱 오류 없이 생성됨
- `class_reference`, `tutorial`, `migration` 등 기본 문서 타입이 분류됨
- 공식문서 전체를 RAG 입력 형태로 바꾸는 1차 목적은 달성함

문제:

- Sphinx 잔여 문구가 많이 남음
- 너무 짧은 노이즈 청크가 많음
- `heading`, `section`, method/property 구조가 충분히 살아 있지 않음

v1은 “수집과 기본 청킹 성공” 단계였고, 최종 RAG 판별기에 넣기에는 아직 거칠었다.

## 2. v2 후처리

다음으로 `work/godot_rag/postprocess_chunks.py`를 만들고 `docs_chunks_v2.jsonl`을 생성했다.

v2에서 한 일:

- 404 청크 제거
- 짧은 노이즈 청크 제거
- Sphinx 잔여 문구 제거
- `symbols` 추출
- `class_name`, `section`, `member_type`, `member_name` 보강
- migration 관련 청크 표시

결과:

```text
Input chunks: 9,741
Output chunks: 8,778
Dropped 404 chunks: 3
Dropped short/noise chunks: 960
Migration-related chunks: 695
```

v2는 공식문서 기반 RAG 검색 MVP로는 사용할 수 있는 상태가 되었다. 다만 최종 라벨 판별기로 쓰기에는 아직 부족했다. 특히 class reference가 완전히 method/property 단위로 쪼개진 것은 아니었고, migration rule도 별도 판별 기준으로 분리되지 않았다.

## 3. 잘못된 v3 방향과 되돌림

처음 생각한 v3는 일부 핵심 API를 하드코딩해서 `api_focus` 청크를 만드는 방식이었다.

예시:

```text
KinematicBody2D
CharacterBody2D
move_and_slide
@export
await
```

이 방식은 특정 검색 테스트에서는 좋아 보일 수 있다. 하지만 실제 Godot 전체 API와 문법 변화를 다루는 판별기에는 위험했다.

문제는 명확했다.

- 일부 API에 검색기가 과적합될 수 있음
- 사람이 고른 목록 밖의 API가 약해짐
- “핵심 API 몇 개”가 전체 공식문서를 대표하는 것처럼 오해될 수 있음
- 나중에 누락된 API 때문에 라벨링 사고가 날 수 있음

그래서 이 v3는 되돌렸다.

## 4. catalog 기반 v3 재설계

되돌린 뒤에는 방향을 바꿨다.

핵심 원칙:

```text
v2 청크는 하나도 잃지 않는다.
새 focus 청크를 임의로 만들지 않는다.
공식문서 전체에서 symbol/catalog/index/mapping을 자동 추출한다.
```

추가한 스크립트:

```text
work/godot_rag/build_symbol_catalog.py
work/godot_rag/build_keyword_index.py
work/godot_rag/build_api_mapping.py
work/godot_rag/make_chunks_v3.py
work/godot_rag/validate_rag_artifacts.py
work/godot_rag/retrieval_smoke_test.py
```

생성한 주요 산출물:

```text
work/godot_rag/catalog/symbol_catalog.jsonl
work/godot_rag/catalog/keyword_index.json
work/godot_rag/catalog/api_mapping.jsonl
work/godot_rag/chunks/docs_chunks_v3.part-*.jsonl
work/godot_rag/validation/validation_report.json
work/godot_rag/validation/retrieval_smoke_test.json
```

전체 `docs_chunks_v3.jsonl`은 약 189MB라 GitHub 단일 파일 제한을 피하기 위해 `docs_chunks_v3.part-*.jsonl`로 분할해 저장했다.

## 5. 정합성 검증

v3는 v2 전체 청크를 보존해야 하므로 별도 검증 스크립트를 만들었다.

검증 기준:

```text
v2 chunk_id set == v3 chunk_id set
no missing or extra v3 chunks
catalog/index/mapping references point to existing chunks
search_text is present
no old hardcoded api_focus fields remain
```

검증 결과:

```text
status: pass
v2 chunks: 8,778
v3 chunks: 8,778
v2 unique chunk_id: 8,778
v3 unique chunk_id: 8,778
symbol catalog entries: 134,922
keyword index keys: 192,257
api mapping records: 144
v3 chunks with api mappings: 1,900
v3 migration-related chunks: 2,392
```

추가로 임베딩 전 단계의 검색 smoke test도 돌렸다.

대표 질의:

```text
KinematicBody2D Godot 4 replacement
CharacterBody2D move_and_slide velocity
yield await Godot 4
export var @export Godot 4
onready var @onready Godot 4
```

결과는 5개 모두 통과였다.

## 6. 오늘 발견한 핵심 문제

가장 중요한 발견은 “많이 추출하는 것”과 “믿고 라벨에 쓰는 것”은 다르다는 점이었다.

공식문서 전체에서 넓게 뽑으면 recall은 좋아진다. 하지만 그 결과를 모두 같은 신뢰도로 취급하면 keyword index가 오염된다.

예를 들어 다음 둘은 같은 수준의 정보가 아니다.

```text
CharacterBody2D
move_and_slide
FileAccess
@export
await
```

```text
Returns
See
Tip
MIT
Software
Type
```

첫 번째 그룹은 실제 API나 문법 요소일 가능성이 높다. 두 번째 그룹은 문서 일반 단어이거나 표 컬럼일 가능성이 높다.

실제로 smoke test를 확인하는 과정에서 `Type -> EditorSceneFormatImporterFBX2GLTF`처럼 일반 표 컬럼이 API mapping 후보로 잡히는 문제를 발견했다. 그래서 `Type` 같은 일반 단어는 mapping 후보에서 제외하도록 보정했다.

## 7. 현재 결론

현재 상태를 이렇게 판단한다.

```text
v1: 공식문서 수집/기본 청킹 성공
v2: RAG 검색 MVP용 기본 청크셋
v3: catalog 기반 검색 보강 MVP
```

하지만 현재 v3는 최종 Godot 3/4 라벨 판별기가 아니다.

진짜 최종 판별기로 가려면 catalog를 신뢰도별로 분리해야 한다.

필요한 분리:

```text
trusted_api_symbol
syntax_symbol
api_mapping
candidate_mention
rejected_term
```

라벨 결정은 LLM이 아니라 Python pipeline이 해야 한다.

```text
api_mapping + syntax_symbol + trusted_api_symbol
-> deterministic label evidence
```

LLM은 다음 역할로 제한하는 것이 안전하다.

- 수정 코드 초안 생성
- 설명 생성
- SFT 질문/답변 생성
- DPO 후보 생성
- patch 초안 생성

## 8. 다음 작업

다음 작업은 바로 GitHub 코드 라벨링이 아니다.

먼저 해야 할 일:

1. `symbol_catalog.jsonl`을 신뢰도별 catalog로 분리
2. `trusted_api_symbol`, `syntax_symbol`, `candidate_mention`, `rejected_term` 기준 정의
3. `api_mapping.jsonl`의 근거 품질 재검증
4. `search_text` 기반 embedding 생성
5. vector search + keyword search를 결합한 hybrid retrieval 테스트
6. 라벨 결정 Python pipeline 설계

오늘 작업은 완성이라기보다 방향을 바로잡은 날이었다. 특히 “누락 없이 뽑아라”가 “API처럼 보이는 단어를 전부 믿어라”로 바뀌면 위험하다는 점을 확인했다. 앞으로의 핵심은 많이 모으는 것이 아니라, 모은 정보를 어떤 신뢰도로 사용할지 분리하는 것이다.
