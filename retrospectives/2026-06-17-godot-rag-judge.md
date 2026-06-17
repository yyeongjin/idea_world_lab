# Godot 공식문서 기반 RAG 판별기 구축 회고

날짜: 2026-06-17

오늘은 Godot 4 공식문서를 기반으로 RAG 판별기용 문서 청크와 메타데이터 구조를 설계하고 검토했다. 처음 목표는 단순히 공식문서를 청킹해서 벡터DB에 넣는 것이었지만, 작업을 진행하면서 단순 청킹만으로는 Godot 3/4 문법 판별기까지 이어지기 어렵다는 점을 확인했다.

처음에는 `docs_chunks.jsonl`을 생성했다. 공식문서 Markdown 파일을 heading과 길이 기준으로 분할했고, 총 1,570개 문서에서 9,741개의 청크가 만들어졌다. 이 단계에서는 문서가 정상적으로 분할되는지 확인하는 것이 목적이었다. 결과적으로 JSONL 파싱 자체는 안정적이었고, class reference, tutorial, migration 등의 기본 문서 타입도 어느 정도 분류되었다. 하지만 Sphinx 잔여 문구, 짧은 노이즈 청크, 구조가 비어 있는 청크가 많다는 문제가 있었다.

그다음 `docs_chunks_v2.jsonl`을 만들었다. v2에서는 404 문서와 너무 짧은 청크를 제거하고, 기본 메타데이터를 정리했다. 최종적으로 8,778개의 청크가 남았다. v2는 공식문서 기반 RAG의 기본 데이터셋으로는 충분히 사용할 수 있는 상태라고 판단했다. 다만 method/property 단위 구조화가 완벽하지 않고, migration rule이나 문법 변화가 명시적인 판별 기준으로 분리된 상태는 아니었다.

이후 v3를 고민하면서 중요한 문제를 발견했다. 처음 만든 v3 방식은 일부 핵심 API를 하드코딩한 뒤 해당 API 주변 문맥을 `api_focus` 청크로 만드는 방식이었다. 이 방식은 검색 성능을 빠르게 높일 수는 있지만, 특정 API에 검색기가 과적합될 수 있다는 위험이 있었다. 예를 들어 `KinematicBody2D`, `CharacterBody2D`, `move_and_slide`, `@export`, `await` 같은 일부 키워드만 강하게 보강하면, Godot 전체 API와 문법 변화를 균형 있게 다루기 어렵다. 결국 해당 v3는 되돌리는 판단을 했다.

그 후 방향을 바꿔, 공식문서 전체에서 symbol catalog를 자동 생성하고, 그 catalog를 기반으로 keyword index와 v3 메타데이터를 만드는 방식을 시도했다. 특정 API를 사람이 하드코딩하는 대신, 공식문서 전체에서 class, method, property, annotation, signal, constant, migration mapping 등을 자동으로 뽑아내려는 구조였기 때문이다. 이 방향으로 `build_symbol_catalog.py`, `build_keyword_index.py`, `build_api_mapping.py`, `make_chunks_v3.py`를 추가했고, `docs_chunks_v3.jsonl`을 생성했다.

이번 v3의 핵심은 v2 청크를 절대 잃지 않는 것이었다. 그래서 v3는 새 청크를 임의로 추가하거나 기존 청크를 제거하지 않고, v2의 `chunk_id` 집합을 그대로 보존한 채 `qualified_symbols`, `retrieval_keys`, `related_api_mappings`, `search_text`를 덧붙이는 방식으로 만들었다. 실제 검증 결과 v2 청크 8,778개와 v3 청크 8,778개의 `chunk_id` 집합이 완전히 일치했다.

오늘 생성된 주요 산출물은 다음과 같다.

```text
work/godot_rag/catalog/symbol_catalog.jsonl
work/godot_rag/catalog/keyword_index.json
work/godot_rag/catalog/api_mapping.jsonl
work/godot_rag/chunks/docs_chunks_v3.jsonl
work/godot_rag/validation/validation_report.json
work/godot_rag/validation/retrieval_smoke_test.json
```

정합성 검증도 따로 수행했다. `validate_rag_artifacts.py`는 v2/v3 청크 수와 `chunk_id` 집합 일치 여부, catalog/index/mapping의 참조 무결성, `search_text` 존재 여부, 예전 하드코딩 방식의 `api_focus` 필드 잔존 여부를 확인한다. 결과는 `status: pass`였다.

검증 숫자는 다음과 같았다.

```text
v2 chunks: 8,778
v3 chunks: 8,778
v2 unique chunk_id: 8,778
v3 unique chunk_id: 8,778
symbol catalog entries: 134,922
keyword index keys: 192,257
api mapping records: 144
v3 chunks with symbols: 8,768
v3 chunks with qualified symbols: 8,767
v3 chunks with api mappings: 1,900
v3 migration-related chunks: 2,392
```

추가로 `retrieval_smoke_test.py`도 만들었다. 아직 임베딩을 만들기 전이므로 lexical/keyword 기반의 간단한 검색 테스트지만, 대표 질의 5개가 모두 상위 결과를 반환하는지 확인했다.

```text
KinematicBody2D Godot 4 replacement
CharacterBody2D move_and_slide velocity
yield await Godot 4
export var @export Godot 4
onready var @onready Godot 4
```

결과는 5개 질의 모두 통과였다. 특히 `KinematicBody2D -> CharacterBody2D`처럼 migration 문서의 old/new table에서 직접 나온 근거는 `api_mapping.jsonl`에 evidence chunk와 함께 들어갔다. 다만 smoke test를 확인하는 과정에서 `Type -> EditorSceneFormatImporterFBX2GLTF`처럼 일반 표 컬럼이 API처럼 잡힐 수 있는 문제도 발견했고, `Type` 같은 일반 단어를 mapping 후보에서 제외하도록 보정했다.

오늘의 핵심 인사이트는 여기서 나왔다. 문제는 “많이 뽑은 것” 자체가 아니라, 뽑은 것들을 같은 신뢰도로 취급하는 것이었다. 공식문서에서 누락 없이 정보를 수집하려면 넓게 뽑는 전략이 필요하다. 하지만 분류기에 사용하려면 그 정보를 반드시 등급화해야 한다. `CharacterBody2D`, `move_and_slide`, `FileAccess`, `@export`, `await` 같은 실제 API나 문법 요소와, `Returns`, `See`, `Tip`, `MIT`, `Software` 같은 문서 일반 단어가 같은 symbol 필드에 들어가면 keyword index가 오염되고, 나중에 GitHub 코드 판별에서 false positive가 발생할 수 있다.

따라서 앞으로의 v3는 단순히 더 많은 symbol을 붙이는 방식이 아니라, 공식문서 지식을 신뢰도별로 분리하는 방식이어야 한다. class reference 구조에서 직접 나온 class, method, property, signal, constant는 `trusted_api_symbol`로 분류한다. GDScript 문법 문서와 migration 문서에서 확인되는 `@export`, `@onready`, `await`, `yield`, `export var`, `onready var` 같은 문법 요소는 `syntax_symbol`로 분류한다. migration 문서에서 old/new 관계가 명시된 항목은 `api_mapping`으로 분리한다. 본문이나 tutorial에서 regex로 발견된 단어는 바로 trusted로 올리지 않고 `candidate_mention` 또는 `mentioned_symbol`로만 둔다.

오늘의 결론은 명확하다. 현재 v2는 유지할 수 있는 안전한 기본 청크셋이다. 현재 v3도 RAG 검색 MVP와 벡터DB 구축용으로는 의미가 있다. 하지만 최종 RAG 판별기에는 이 상태만으로 부족하다. 진짜 최종 v3는 “하드코딩된 API focus 청크”도 아니고, “본문에서 API처럼 보이는 단어를 전부 symbol로 넣는 것”도 아니다. 진짜 v3는 v2 청크 위에 `trusted_api_catalog`, `syntax_catalog`, `api_mapping`, `mention_index`, `keyword_index`를 분리해서 얹는 구조여야 한다.

다음 작업은 바로 라벨링이 아니라, symbol catalog의 신뢰도 분리다. 구체적으로는 `trusted_api_symbol`, `syntax_symbol`, `api_mapping`, `candidate_mention`, `rejected_term`을 분리하는 후처리 로직을 설계해야 한다. 그 다음에 keyword index와 vector index를 만들고, hybrid retrieval로 검색 테스트를 해야 한다. 라벨 결정은 LLM이 아니라 Python pipeline이 `api_mapping`, `syntax_symbol`, `trusted_api_symbol`을 기준으로 수행해야 하며, LLM은 수정 코드 생성, 설명 생성, SFT/DPO 데이터 생성 보조로만 사용해야 한다.

작업 말미에는 GitHub push를 고려해 산출물 관리 방식도 점검했다. `docs_chunks_v3.jsonl`은 약 189MB라 GitHub 단일 파일 제한에 걸릴 수 있다. 그래서 전체 파일은 로컬에서 재구성 가능한 형태로 두고, 저장소에는 `docs_chunks_v3.part-*.jsonl` 분할 파일을 올리는 방식으로 정리했다. 이는 데이터 누락을 피하면서도 원격 저장소에 안정적으로 업로드하기 위한 현실적인 조치다.

오늘 작업은 답을 완성한 날은 아니지만, 잘못된 방향으로 갈 수 있는 큰 위험을 발견한 날이었다. 특히 “공식문서에 명시된 것을 누락 없이 뽑아라”라는 지시가 AI 코드에서는 “문서 안에서 API처럼 보이는 단어를 전부 뽑아라”로 구현될 수 있다는 점을 확인했다. 앞으로는 단순히 많이 추출하는 것이 아니라, 추출한 정보를 어떤 신뢰도로 사용할지 분리하는 것이 핵심이다.
