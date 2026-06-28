# Retriever 검색 대안 분해 문서

작성일: 2026년 6월 28일

이 디렉토리는 [Retriever 검색 대안 ChatGPT 원문 메모](../2026-06-28-retrieval-alternatives-chatgpt-note.md)를 보기 쉽게 다시 나눈 문서 묶음이다.

원문 메모는 그대로 보존한다. 이 README에는 공통 맥락, 현재 방식, 모델 후보, 선택 가이드를 합쳤다. 하위 문서는 대안별 문서만 둔다.

## 대안 문서

- [대안 A: PostgreSQL full-text 유지](02-option-a-current-full-text.md)
- [대안 B: BM25 only](03-option-b-bm25-only.md)
- [대안 C: embedding only](04-option-c-embedding-only.md)
- [대안 D: BM25 + embedding 병렬](05-option-d-bm25-embedding.md)
- [대안 E: Qwen query profile 생성](06-option-e-qwen-query-profile.md)
- [대안 F: BM25 + embedding + reranker + validator](07-option-f-reranker-validator.md)

## 현재 전제

현재 기준은 다음과 같다.

```text
1. zip 안에는 markdown 원본, 스키마, 디버거, 설계 문서가 있다.
2. 로컬에는 이미 markdown -> JSONL -> DB 변환본이 들어가 있다.
3. 지금 볼 수 있는 것은 변환 전 markdown과 DB 스키마/검색 흐름이다.
4. PoC는 zip 안 markdown을 JSONL chunk처럼 쪼개서, 로컬 DB에 들어갔을 법한 검색 대상을 시뮬레이션해야 한다.
5. 필요한 것은 코드 뼈대가 아니라, chunk가 들어갔을 때 각 검색 방식이 어떻게 점수를 만들고 왜 성공/실패하는지 추적하는 것이다.
```

## JSONL/DB 기준

문서 기준 산출물은 다음이다.

```text
work/godot_rag/jsonl/docs_chunks.jsonl
work/godot_rag/jsonl/api_mapping.jsonl
work/godot_rag/jsonl/label_prototypes.jsonl
work/godot_rag/jsonl/ingest_report.jsonl
```

DB는 JSONL 한 줄을 통째로 `payload jsonb`에 넣는 구조가 아니라, JSONL 필드가 테이블 컬럼으로 펼쳐지는 구조로 이해한다.

### docs_chunks

```text
chunk_id
doc_version
source_url
source_file
source_sha256
doc_type
symbol
section_path
heading
content
code_blocks
language_tags
godot_version_tags
api_symbols
token_count
metadata
embedding
search_tsv
```

### api_mapping

```text
mapping_id
source_api
target_api
change_type
godot_from
godot_to
confidence
evidence_chunk_ids
match_terms
notes
negative_patterns
```

### label_prototypes

```text
prototype_id
label
task_type
input_pattern
expected_finding
recommended_action
evidence_mapping_ids
evidence_chunk_ids
severity
validator_rules
embedding
search_tsv
```

## 기준 chunk

대안 비교에서 기준으로 삼은 chunk는 다음 Godot 코드다.

```gdscript
func _process(delta):
	var velocity = Vector2.ZERO
	if Input.is_action_pressed(&"move_right"):
		velocity.x += 1
	if Input.is_action_pressed(&"move_left"):
		velocity.x -= 1

	if velocity.length() > 0:
		velocity = velocity.normalized() * speed
		$AnimatedSprite2D.play()
	else:
		$AnimatedSprite2D.stop()

	position += velocity * delta
	position = position.clamp(Vector2.ZERO, screen_size)
```

강한 토큰:

```text
animatedsprite2d
is_action_pressed
move_left
move_right
normalized
clamp
screen_size
vector2
zero
```

약한 토큰:

```text
func
var
if
else
velocity
position
delta
x
0
1
```

검색 입력은 계속 `chunkText` 그대로 유지한다. 검색 전에 Godot API signal을 필수로 추출해서 별도 query로 바꾸는 방식은 기본 설계의 핵심으로 두지 않는다. 필요하다면 나중에 보조 점수 정도로만 검토한다.

## 현재 `/api/retrieve` 방식

현재 프로젝트의 `/api/retrieve`는 BM25가 아니다.

흐름은 다음에 가깝다.

```text
chunkText
  -> plainto_tsquery('simple', chunkText)
  -> search_tsv @@ query
  -> ts_rank_cd(...)
```

PostgreSQL의 `ts_rank_cd`는 full-text ranking 함수다. BM25처럼 term frequency, inverse document frequency, field length normalization을 조합하는 검색 엔진식 BM25 자체와는 다르게 봐야 한다.

`plainto_tsquery(raw_chunk)`는 입력 chunk에서 토큰을 뽑아 query를 만든다. 기준 chunk는 다음처럼 긴 query가 될 수 있다.

```text
func & process & delta & var & velocity & vector2 & zero
& input & is_action_pressed & move_right & move_left
& length & normalized & speed & animatedsprite2d
& play & stop & position & clamp & screen_size
```

이 방식은 한 row 안에 너무 많은 토큰을 요구할 수 있다.

공식문서 chunk가 다음처럼 나뉘어 있으면 문제가 생긴다.

```text
chunk A:
  Input.is_action_pressed
  velocity.normalized
  AnimatedSprite2D.play/stop

chunk B:
  AnimatedSprite2D 설명
  position.clamp
  screen_size
```

둘 다 관련 있지만, 하나의 row에 모든 토큰이 동시에 들어있지는 않을 수 있다.

원문 메모에서는 strict raw AND 성격의 검색이 다음처럼 실패할 수 있다고 본다.

```text
strict raw AND hits: 0
```

현재 방식은 PoC의 기준선으로는 볼 수 있지만, 최종 검색 전략으로 유지하기에는 약하다. 다음 단계에서는 현재 방식과 BM25를 분리해서 비교해야 한다.

## 모델 후보

### voyage-code-3

현재 프로젝트에 가장 잘 맞는 embedding 후보로 언급됐다.

이유:

```text
query가 자연어 질문이 아니라 GDScript code chunk다.
검색 대상 JSONL에도 code_blocks, API 이름, 문서 설명이 섞여 있다.
```

장점:

- code retrieval에 강하다.
- 긴 chunk 처리에 유리하다.
- code -> docs 검색에 적합하다.

단점:

- 외부 API 의존이 있다.
- 비용이 든다.
- Godot 특화 모델은 아니다.

메모 기준 추천:

```text
voyage-code-3 1024 float
```

### OpenAI text-embedding-3-large

범용 고품질 embedding 후보.

장점:

- 범용 semantic retrieval에 강하다.
- 문서 설명 검색에 안정적이다.
- OpenAI ecosystem과 붙이기 쉽다.

단점:

- code retrieval 전용은 아니다.
- 기본 차원이 커서 저장/인덱스 비용이 커질 수 있다.
- GDScript chunk -> JSONL 검색에는 voyage-code-3보다 덜 직접적일 수 있다.

메모 기준 추천도:

```text
2순위
```

### Gemini Embedding

범용/다국어 semantic retrieval 후보.

장점:

- 문서 설명형 retrieval에 좋다.
- 차원 축소 선택지가 있다.
- 다국어 문서 검색에 강점이 있을 수 있다.

단점:

- code retrieval 전용 선택지는 아니다.
- API 코드 정확성보다 의미 유사성에 가깝다.
- Godot migration exact 판단에는 단독 사용 위험이 있다.

### Jina embeddings v4

복잡한 문서, multimodal, visually rich document retrieval에 강점이 있는 후보.

장점:

- 문서 검색 폭이 넓다.
- multimodal/복합 문서에 강하다.
- code adapter 계열도 검토 가능하다.

단점:

- 현재 프로젝트는 markdown/code 중심이다.
- 이미지/표 retrieval이 핵심이 아니다.
- 지금 단계에서는 과한 선택일 수 있다.

메모 기준 추천도:

```text
지금 당장은 우선순위 낮음
```

### rerank-2.5

reranker 후보로 언급됐다.

역할:

```text
BM25와 embedding이 가져온 후보를 raw chunk와 함께 다시 비교한다.
관련도 점수로 후보를 재정렬한다.
```

이 프로젝트에서 기대하는 효과:

- 2D movement와 3D movement false positive를 낮춘다.
- `AnimatedSprite2D`, `Vector2`, `screen_size`, `position.clamp` 같은 직접 문맥을 더 잘 반영한다.
- BM25와 embedding이 각각 가져온 후보를 최종 후보로 정리한다.

주의:

- reranker는 validator가 아니다.
- 직접근거 검증은 Qwen direct-evidence validator가 다시 해야 한다.

## 선택지 요약

| 대안 | 흐름 | 장점 | 위험 |
| --- | --- | --- | --- |
| A | PostgreSQL full-text 유지 | 이미 구현됨 | 긴 chunk에서 0건 가능, BM25 아님 |
| B | BM25 only | 투명함, 문자열/API에 강함 | 3D movement 같은 false positive |
| C | embedding only | 의미 검색 가능 | API/버전 정확도 약함 |
| D | BM25 + embedding | 현실적인 균형 | 점수 결합 튜닝 필요 |
| E | Qwen query profile | 하드코딩 감소, 의도 요약 가능 | hallucination, 비용, 검색 전 오염 |
| F | BM25 + embedding + reranker + validator | 품질 최우선 | 비용, latency, 단계 많음 |

## 현재 임시 판단

원문 메모의 결론은 다음에 가깝다.

```text
입력은 chunkText 하나만 유지한다.

1차 검색은 BM25로 한다.
  이유: 코드/API 문자열 검색에 투명하고 강하다.

2차 검색은 voyage-code-3 embedding으로 한다.
  이유: query가 코드 chunk라서 code retrieval 모델이 맞다.

3차 정렬은 rerank-2.5로 한다.
  이유: BM25와 embedding이 가져온 비슷한 후보 중 진짜 chunk와 맞는 JSONL을 위로 올리기 위해서다.

마지막 검증은 Qwen direct-evidence validator로 한다.
  이유: JSONL 안에 chunk와 직접 맞는 문자열/패턴 근거가 없으면 버려야 하기 때문이다.
```

한 줄 요약:

```text
raw chunk 그대로 입력
  -> BM25 + code embedding 병렬 후보 생성
  -> reranker 재정렬
  -> Qwen 직접근거 검증
```

## 다음에 실제로 비교할 것

- 현재 PostgreSQL full-text 방식이 기준 chunk에서 몇 건을 반환하는지
- BM25가 `first_2d_game`을 실제로 상위에 올리는지
- BM25 only에서 3D movement false positive가 얼마나 섞이는지
- embedding only가 어떤 설명형 문서를 추가로 가져오는지
- BM25 + embedding union에서 중복과 점수를 어떻게 합칠지
- reranker가 2D/3D 후보를 제대로 재정렬하는지
- Qwen direct-evidence validator가 관련 없는 JSONL을 실제로 `아니오`로 버리는지
