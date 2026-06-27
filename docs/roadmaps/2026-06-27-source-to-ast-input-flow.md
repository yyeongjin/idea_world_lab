# 소스코드 입력을 AST 분석과 Retriever 검색으로 넘기는 흐름

작성일: 2026년 6월 27일

## 목적

이 문서는 `docs/roadmaps/2026-06-26-source-to-ast-input-flow.md`를 다시 읽고, 같은 주제를 27일 기준으로 일관되게 다시 쓴 문서다.

26일 문서는 중요한 요소를 많이 담고 있었지만, 문서 전체에서 다음 경계가 흔들렸다.

- `# <relative/path>`로 펼친 파일 경계 표시와 실제 Retriever 검색 입력
- 파일 경로, chunk id, chunk order 같은 추적 메타데이터와 검색 query
- `.gd` 파일을 AST Parser로 넘기는 흐름과 AST 이후 조각을 Retriever에 넘기는 흐름
- direct chunk와 AST chunk의 공통점과 차이
- LLM에 넘기는 입력과 Retriever에 넘기는 입력

27일 기준으로 다시 고정할 원칙은 다음이다.

```text
상대경로는 추적한다.
코드 조각은 검색한다.
검색 결과는 검증한다.
프로젝트 판단은 조각 판단을 누적한 뒤 한다.
```

## 전체 흐름

```text
user prompt + source input
  -> input package
  -> repository/file expansion
  -> include/exclude decision
  -> chunk generation
     -> .gd files: AST chunks
     -> allowed non-.gd files: direct chunks
     -> excluded files: excluded_files
  -> ChunkTrace creation
  -> RetrieverQuery creation from chunk content
  -> Retriever vector/keyword search
  -> LLM judgment
  -> Validator
  -> accumulated project result
```

핵심은 `ChunkTrace`와 `RetrieverQuery`를 분리하는 것이다.

| 객체 | 목적 | Retriever 검색 조건 여부 |
| --- | --- | --- |
| `ChunkTrace` | 파일 경로, chunk id, 순서, 원본 해시를 추적 | 아님 |
| `RetrieverQuery` | 코드 조각에서 검색어와 embedding 입력을 생성 | 맞음 |

## 입력 패키지

사용자 입력은 먼저 `analysis_request`로 묶는다.

```text
analysis_request
  user_prompt
  source_origin
  project_id
  input_kind
  files[]
```

`files[]`는 붙여넣기 입력이든 GitHub/로컬 프로젝트 입력이든 같은 방식으로 다룬다.

```text
source_file
source_kind
source_text
source_sha256
```

각 항목의 의미는 다음과 같다.

| 항목 | 설명 |
| --- | --- |
| `user_prompt` | 사용자가 묻는 내용. 예: 설명, Godot 3/4 판별, Godot 4 변환 |
| `source_origin` | `github`, `local_directory`, `uploaded_file`, `pasted_snippet` |
| `project_id` | 프로젝트 단위 집계에 쓰는 ID |
| `source_file` | 프로젝트 루트 기준 상대경로. 붙여넣기는 `pasted://snippet-<id>.gd`처럼 임시 경로 |
| `source_kind` | `gdscript`, `scene`, `project_config`, `resource`, `markdown`, `binary`, `unknown` |
| `source_text` | 텍스트 파일의 원문 |
| `source_sha256` | 원문 텍스트 해시 |

여기서 `source_file`은 검색어가 아니다. 이후 UI, 로그, 재시작, 디버깅, 결과 연결을 위한 추적 값이다.

## 상대경로 전개

프로젝트 입력은 먼저 사람이 확인 가능한 형태로 펼친다.

```text
# <relative/path>
<file content>
```

예:

```text
# project.godot
config_version=5

[application]
config/name="Mini Dodge"
run/main_scene="res://player.tscn"

[input]
move_right={
"deadzone": 0.5,
"events": []
}
move_left={
"deadzone": 0.5,
"events": []
}

# player.gd
extends Area2D

signal hit

@export var speed = 400
var screen_size

func _ready():
	screen_size = get_viewport_rect().size
	hide()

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

func start(pos):
	position = pos
	show()
	$CollisionShape2D.disabled = false

# player.tscn
[gd_scene load_steps=3 format=3 uid="uid://mini"]

[ext_resource type="Script" path="res://player.gd" id="1"]

[node name="Player" type="Area2D"]
script = ExtResource("1")
```

이 전개는 디버깅 표현이다.

```text
맞음:
  "# <relative/path>"는 파일 경계와 원본 위치 추적에 사용한다.

틀림:
  "# <relative/path>"를 Retriever 검색어로 사용한다.
```

## End-to-end 추적 예시

이 문서에서 가장 중요한 부분은 실제로 어느 줄이 다음 단계로 넘어가는지 추적하는 것이다.

예시 입력은 다음과 같다. 왼쪽의 `E###`은 설명용 라인 번호다. 실제 파일 본문에 들어가는 문자는 아니다.

```text
E001 # project.godot
E002 config_version=5
E003
E004 [application]
E005 config/name="Mini Dodge"
E006 run/main_scene="res://player.tscn"
E007
E008 # player.gd
E009 extends Area2D
E010
E011 signal hit
E012
E013 @export var speed = 400
E014 var screen_size
E015
E016 func _ready():
E017 	screen_size = get_viewport_rect().size
E018 	hide()
E019
E020 func _process(delta):
E021 	var velocity = Vector2.ZERO
E022 	if Input.is_action_pressed(&"move_right"):
E023 		velocity.x += 1
E024 	if Input.is_action_pressed(&"move_left"):
E025 		velocity.x -= 1
E026
E027 	if velocity.length() > 0:
E028 		velocity = velocity.normalized() * speed
E029 		$AnimatedSprite2D.play()
E030 	else:
E031 		$AnimatedSprite2D.stop()
E032
E033 	position += velocity * delta
E034 	position = position.clamp(Vector2.ZERO, screen_size)
E035
E036 func start(pos):
E037 	position = pos
E038 	show()
E039 	$CollisionShape2D.disabled = false
E040
E041 # player.tscn
E042 [gd_scene load_steps=3 format=3 uid="uid://mini"]
E043
E044 [ext_resource type="Script" path="res://player.gd" id="1"]
E045
E046 [node name="Player" type="Area2D"]
E047 script = ExtResource("1")
```

### 1. 파일 블록 분리

먼저 `# <relative/path>` 헤더를 기준으로 파일 블록을 나눈다.

```text
file_block[0]
  source_file: "project.godot"
  header_line: E001
  body_lines: E002-E006

file_block[1]
  source_file: "player.gd"
  header_line: E008
  body_lines: E009-E039

file_block[2]
  source_file: "player.tscn"
  header_line: E041
  body_lines: E042-E047
```

여기서 헤더 라인 `E008 # player.gd`는 추적용이다. AST Parser나 Retriever 검색어로 들어가지 않는다.

### 2. AST Parser 입력

`.gd` 파일이므로 `player.gd`의 body만 AST Parser로 들어간다.

```text
ast_parse_input
  source_file: "player.gd"
  source_body_from_expanded_lines: E009-E039
  source_text: |
    extends Area2D

    signal hit

    @export var speed = 400
    var screen_size

    func _ready():
    	screen_size = get_viewport_rect().size
    	hide()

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

    func start(pos):
    	position = pos
    	show()
    	$CollisionShape2D.disabled = false
```

AST Parser 입력에는 `# player.gd` 헤더가 없다. 경로는 `source_file` 메타데이터로만 붙는다.

### 3. AST Parser 출력

AST Parser는 `source_text`에서 함수와 선언을 순서대로 잘라낸다.

```text
ast_parse_output
  source_file: "player.gd"
  chunks:
    - chunk_id: "player.gd:class_extends:1"
      chunk_order: 1
      expanded_line_range: E009-E009
      chunk_kind: "class_extends"
      chunk_text: "extends Area2D"
      symbol_candidates: ["Area2D"]
      api_call_candidates: []

    - chunk_id: "player.gd:signal:hit"
      chunk_order: 2
      expanded_line_range: E011-E011
      chunk_kind: "signal"
      chunk_text: "signal hit"
      symbol_candidates: ["hit"]
      api_call_candidates: []

    - chunk_id: "player.gd:function:_ready"
      chunk_order: 3
      expanded_line_range: E016-E018
      chunk_kind: "function"
      chunk_text: |
        func _ready():
        	screen_size = get_viewport_rect().size
        	hide()
      symbol_candidates: []
      api_call_candidates:
        - "get_viewport_rect"
        - "hide"

    - chunk_id: "player.gd:function:_process"
      chunk_order: 4
      expanded_line_range: E020-E034
      chunk_kind: "function"
      chunk_text: |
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
      symbol_candidates:
        - "Vector2"
        - "AnimatedSprite2D"
      api_call_candidates:
        - "Input.is_action_pressed"
        - "Vector2.ZERO"
        - "velocity.normalized"
        - "position.clamp"
```

### 4. Retriever 입력

Retriever에는 `player.gd` 전체도, `# player.gd` 헤더도, `source_file`도 검색어로 들어가지 않는다.

`player.gd:function:_process` chunk의 경우 Retriever 입력은 다음 조각이다.

```text
retriever_input_source
  from_chunk_id: "player.gd:function:_process"
  from_expanded_lines: E020-E034
  chunk_text: |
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
  api_call_candidates:
    - "Input.is_action_pressed"
    - "Vector2.ZERO"
    - "velocity.normalized"
    - "position.clamp"
  symbol_candidates:
    - "Vector2"
    - "AnimatedSprite2D"
  prompt_terms:
    - "Godot 3"
    - "Godot 4"
    - "migration"
```

이 입력으로 `RetrieverQuery`를 만든다.

```text
retriever_query
  query_text: "Input.is_action_pressed Vector2.ZERO velocity.normalized position.clamp Vector2 AnimatedSprite2D _process Godot 3 Godot 4 migration"
  embedding_text: |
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

    Input.is_action_pressed Vector2.ZERO velocity.normalized position.clamp
    Vector2 AnimatedSprite2D
    Godot 3 Godot 4 migration
```

`ChunkTrace`는 옆에 따로 들고만 있다.

```text
chunk_trace
  source_file: "player.gd"
  chunk_id: "player.gd:function:_process"
  chunk_order: 4
  expanded_line_range: E020-E034
```

### 5. Retriever JSONL 응답 예시

Retriever는 `retriever_query.embedding_text`를 embedding해서 vector DB를 검색하고, `retriever_query.query_text`로 keyword/trigram 보조 검색을 한다.

응답은 후보 근거 JSONL로 본다. 아래는 형식 예시다.

```jsonl
{"table":"docs_chunks","record_id":"docs:class:Input:is_action_pressed","score":0.91,"title":"Input.is_action_pressed","content":"Returns true while the named input action is pressed.","metadata":{"doc_version":"4.x","symbol":"Input.is_action_pressed","source_url":"https://docs.godotengine.org/..."}}
{"table":"docs_chunks","record_id":"docs:class:Vector2:ZERO","score":0.86,"title":"Vector2.ZERO","content":"Zero vector constant used as a default 2D vector value.","metadata":{"doc_version":"4.x","symbol":"Vector2.ZERO","source_url":"https://docs.godotengine.org/..."}}
{"table":"docs_chunks","record_id":"docs:class:Node2D:position","score":0.74,"title":"Node2D.position","content":"Position of the node, relative to its parent.","metadata":{"doc_version":"4.x","symbol":"position","source_url":"https://docs.godotengine.org/..."}}
{"table":"label_prototypes","record_id":"prototype:godot4-input-polling","score":0.70,"title":"Godot 4 input polling example","content":"A function using Input.is_action_pressed with Vector2.ZERO is likely valid Godot 4 movement code when paired with typed strings or StringName actions.","metadata":{"label":"godot4_valid_api","needs_migration":false}}
```

이 JSONL은 정답이 아니다. LLM이 다시 관련성을 검증할 후보 근거다.

### 6. LLM 판단 입력

LLM에는 다음 조합이 들어간다.

```text
llm_judgment_request
  user_prompt: "이 프로젝트가 Godot 3인지 Godot 4인지 확인하고, 필요한 경우 변환 근거를 찾아줘."
  chunk_text: |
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
  retrieved_jsonl: |
    {"table":"docs_chunks","record_id":"docs:class:Input:is_action_pressed","score":0.91,"title":"Input.is_action_pressed","content":"Returns true while the named input action is pressed.","metadata":{"doc_version":"4.x","symbol":"Input.is_action_pressed","source_url":"https://docs.godotengine.org/..."}}
    {"table":"docs_chunks","record_id":"docs:class:Vector2:ZERO","score":0.86,"title":"Vector2.ZERO","content":"Zero vector constant used as a default 2D vector value.","metadata":{"doc_version":"4.x","symbol":"Vector2.ZERO","source_url":"https://docs.godotengine.org/..."}}
    {"table":"label_prototypes","record_id":"prototype:godot4-input-polling","score":0.70,"title":"Godot 4 input polling example","content":"A function using Input.is_action_pressed with Vector2.ZERO is likely valid Godot 4 movement code when paired with typed strings or StringName actions.","metadata":{"label":"godot4_valid_api","needs_migration":false}}
  debug_trace:
    source_file: "player.gd"
    chunk_id: "player.gd:function:_process"
    expanded_line_range: E020-E034
```

LLM은 파일 경로를 보고 판단하는 것이 아니라, `chunk_text`와 `retrieved_jsonl`의 관련성을 검증한다.

### 7. LLM JSONL 응답 예시

LLM 응답도 JSONL 검증 대상으로 본다.

```jsonl
{"chunk_id":"player.gd:function:_process","detected_version":"godot4","needs_migration":false,"judgment":"valid_godot4_movement_code","accepted_evidence":["docs:class:Input:is_action_pressed","docs:class:Vector2:ZERO","prototype:godot4-input-polling"],"rejected_evidence":[],"reason":"The chunk uses Godot 4-compatible Input.is_action_pressed, Vector2.ZERO, and position.clamp patterns. No Godot 3-only migration pattern was found in the provided evidence."}
```

### 8. 누적 상태

마지막으로 조각 단위 결과를 프로젝트 결과로 누적한다.

```text
chunk_result
  source_file: "player.gd"
  chunk_id: "player.gd:function:_process"
  expanded_line_range: E020-E034
  retriever_query_hash: "hash-of-query"
  retrieved_jsonl_hash: "hash-of-retrieved-jsonl"
  llm_response_hash: "hash-of-llm-jsonl"
  status: "done"
```

중단되면 이 단위로 이어서 처리한다. 이미 완료된 chunk는 다시 검색하지 않고, 실패하거나 pending인 chunk만 재시도한다.

## 포함과 제외

파일은 먼저 포함/제외 결정을 거친다.

| 파일 | 처리 |
| --- | --- |
| `.gd` | AST Parser 대상 |
| `project.godot` | direct chunk 대상 |
| `.tscn`, `.tres` | direct chunk 대상 |
| `.import`, `.uid` | 필요 시 direct chunk 대상 |
| `.md`, `LICENSE`, 일반 설명 문서 | 소스코드 분석 모드에서는 기본 제외 후보 |
| 이미지, 오디오, 폰트 | 원본 bytes 제외. 참조 관계만 추적 |

제외된 파일도 사라지면 안 된다.

```text
excluded_files
  - source_file: "README.md"
    source_kind: "markdown"
    reason: "source-analysis mode excludes prose documents"
  - source_file: "icon.webp"
    source_kind: "binary"
    reason: "binary bytes are not sent to Retriever or LLM"
```

제외 목록은 웹 UI와 로그에서 확인 가능해야 한다.

## 조각 생성

포함된 파일은 조각으로 나눈다.

```text
included file
  -> .gd
     -> AST Parser
     -> AST chunks
  -> non-.gd text/config
     -> direct chunker
     -> direct chunks
```

### AST chunk

`.gd` 파일은 AST Parser가 처리한다.

```text
player.gd
  -> class_extends chunk
  -> signal chunk
  -> export_variable chunk
  -> function _ready chunk
  -> function _process chunk
  -> function start chunk
```

예:

```text
ast_chunk
  chunk_kind: "function"
  chunk_text: |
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
  symbol_candidates:
    - "Vector2"
    - "AnimatedSprite2D"
  api_call_candidates:
    - "Input.is_action_pressed"
    - "Vector2.ZERO"
    - "velocity.normalized"
    - "position.clamp"
  reference_candidates: []
```

### Direct chunk

AST Parser 대상이 아닌 포함 파일은 직접 조각화한다.

예:

```text
direct_chunk
  chunk_kind: "project_application"
  chunk_text: |
    [application]
    config/name="Mini Dodge"
    run/main_scene="res://player.tscn"
  symbol_candidates: []
  api_call_candidates: []
  reference_candidates:
    - "res://player.tscn"
```

```text
direct_chunk
  chunk_kind: "scene_ext_resource"
  chunk_text: |
    [ext_resource type="Script" path="res://player.gd" id="1"]
  symbol_candidates:
    - "Script"
  api_call_candidates: []
  reference_candidates:
    - "res://player.gd"
```

AST chunk와 direct chunk는 생성 방식만 다르다. 이후 Retriever query를 만드는 단계에서는 같은 입력 형태로 맞춘다.

## ChunkTrace

각 조각은 추적 정보를 가진다.

```python
from dataclasses import dataclass


@dataclass(frozen=True)
class ChunkTrace:
    project_id: str
    source_file: str
    source_sha256: str
    chunk_id: str
    chunk_order: int
    chunk_kind: str
    span: tuple[int, int] | None = None
```

예:

```text
ChunkTrace
  project_id: "local:mini-dodge"
  source_file: "player.gd"
  source_sha256: "sha256-of-player-gd"
  chunk_id: "player.gd:function:_process"
  chunk_order: 4
  chunk_kind: "function"
  span: (10, 24)
```

`ChunkTrace`는 다음에 쓴다.

- 웹 UI에서 현재 처리 중인 파일과 chunk 표시
- 중단 후 재시작 시 완료된 chunk 재사용
- LLM 응답을 원본 파일과 줄 범위에 연결
- 검색 결과가 어떤 chunk에서 나온 것인지 디버깅
- 프로젝트 단위 집계 시 파일별 결과 묶기

`ChunkTrace`는 Retriever 검색 조건이 아니다.

## RetrieverQuery

Retriever는 `RetrieverQuery`만 받는다.

```python
from dataclasses import dataclass, field
import re


@dataclass(frozen=True)
class RetrieverQuery:
    query_text: str
    query_terms: list[str]
    embedding_text: str
    raw_chunk_text: str
    symbol_candidates: list[str] = field(default_factory=list)
    api_call_candidates: list[str] = field(default_factory=list)
    reference_candidates: list[str] = field(default_factory=list)
    prompt_terms: list[str] = field(default_factory=list)


IDENTIFIER_RE = re.compile(r"[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)?")


def unique_keep_order(values: list[str]) -> list[str]:
    seen: set[str] = set()
    result: list[str] = []
    for value in values:
        value = value.strip()
        if value and value not in seen:
            seen.add(value)
            result.append(value)
    return result


def extract_identifiers(chunk_text: str) -> list[str]:
    return unique_keep_order(IDENTIFIER_RE.findall(chunk_text))


def extract_prompt_terms(user_prompt: str) -> list[str]:
    prompt = user_prompt.lower()
    terms: list[str] = []
    if "godot 3" in prompt or "godot3" in prompt:
        terms.append("Godot 3")
    if "godot 4" in prompt or "godot4" in prompt:
        terms.append("Godot 4")
    if "변환" in user_prompt or "마이그레이션" in user_prompt or "migration" in prompt:
        terms.extend(["migration", "deprecated", "renamed"])
    if "설명" in user_prompt or "뜻" in user_prompt or "explain" in prompt:
        terms.extend(["description", "usage"])
    return terms


def build_retriever_query(
    *,
    user_prompt: str,
    chunk_text: str,
    symbol_candidates: list[str],
    api_call_candidates: list[str],
    reference_candidates: list[str],
) -> RetrieverQuery:
    prompt_terms = extract_prompt_terms(user_prompt)
    query_terms = unique_keep_order(
        api_call_candidates
        + symbol_candidates
        + reference_candidates
        + extract_identifiers(chunk_text)
        + prompt_terms
    )
    embedding_text = "\n".join(
        [
            chunk_text,
            " ".join(api_call_candidates),
            " ".join(symbol_candidates),
            " ".join(reference_candidates),
            " ".join(prompt_terms),
        ]
    )
    return RetrieverQuery(
        query_text=" ".join(query_terms),
        query_terms=query_terms,
        embedding_text=embedding_text,
        raw_chunk_text=chunk_text,
        symbol_candidates=symbol_candidates,
        api_call_candidates=api_call_candidates,
        reference_candidates=reference_candidates,
        prompt_terms=prompt_terms,
    )
```

이 함수에는 `source_file`, `chunk_id`, `chunk_order`, `source_sha256`, `project_id`를 넣지 않는다.

## Retriever 검색

Retriever는 코드 조각에서 만든 `embedding_text`를 embedding하고, PostgreSQL/pgvector에서 검색한다. `query_text`는 keyword/trigram 보조 검색에만 쓴다.

```python
from dataclasses import dataclass


@dataclass(frozen=True)
class RetrievalHit:
    table_name: str
    record_id: str
    score: float
    title: str
    content: str
    metadata: dict


def retrieve_for_query(db, embedder, query: RetrieverQuery, limit_per_table: int = 5) -> list[RetrievalHit]:
    query_embedding = embedder.embed_query(query.embedding_text)
    hits: list[RetrievalHit] = []
    for table_name in ["docs_chunks", "api_mapping", "label_prototypes"]:
        hits.extend(search_table(db, table_name, query, query_embedding, limit_per_table))
    hits.sort(key=lambda hit: hit.score, reverse=True)
    return hits


def search_table(db, table_name: str, query: RetrieverQuery, query_embedding: list[float], limit: int) -> list[RetrievalHit]:
    rows = db.fetch_all(
        """
        select
          table_name,
          id::text as record_id,
          title,
          content,
          metadata,
          1 - (embedding <=> %(query_embedding)s::vector) as vector_score,
          ts_rank(search_tsv, websearch_to_tsquery('simple', %(query_text)s)) as text_score,
          similarity(search_text, %(query_text)s) as trigram_score
        from godot_rag.dynamic_retrieval_view
        where table_name = %(table_name)s
          and (
            embedding is not null
            or search_tsv @@ websearch_to_tsquery('simple', %(query_text)s)
            or search_text %% %(query_text)s
          )
        order by
          embedding <=> %(query_embedding)s::vector asc,
          ts_rank(search_tsv, websearch_to_tsquery('simple', %(query_text)s)) desc,
          similarity(search_text, %(query_text)s) desc
        limit %(limit)s
        """,
        {
            "table_name": table_name,
            "query_embedding": query_embedding,
            "query_text": query.query_text,
            "limit": limit,
        },
    )
    return [
        RetrievalHit(
            table_name=row["table_name"],
            record_id=row["record_id"],
            score=float(row["vector_score"] or 0) + float(row["text_score"] or 0) + float(row["trigram_score"] or 0),
            title=row["title"],
            content=row["content"],
            metadata={
                **row["metadata"],
                "query_text": query.query_text,
                "query_terms": query.query_terms,
            },
        )
        for row in rows
    ]
```

이 코드에서 검색 조건은 `query_embedding`과 `query_text`다. 파일 경로는 없다.

## Trace 결합

검색 이후 orchestrator가 trace를 다시 붙인다.

```python
def retrieve_with_trace(db, embedder, trace: ChunkTrace, query: RetrieverQuery) -> dict:
    hits = retrieve_for_query(db, embedder, query)
    return {
        "trace": trace,
        "retriever_query": query,
        "hits": hits,
    }
```

이 함수는 검색 함수가 아니다. 검색 결과를 UI, 로그, LLM 입력과 연결하기 위한 조립 함수다.

## dynamic_retrieval_view

세 테이블은 같은 Retriever 인터페이스로 검색한다.

```text
dynamic_retrieval_view
  table_name
  id
  title
  content
  embedding
  search_text
  search_tsv
  metadata
```

중요한 점은 `search_text`에 프로젝트 파일 경로를 기본 검색어처럼 넣지 않는 것이다. 출처 경로는 `metadata`에 남긴다.

```sql
create or replace view godot_rag.dynamic_retrieval_view as
select
  'docs_chunks' as table_name,
  id,
  coalesce(payload->>'title', payload->>'symbol', source_file) as title,
  coalesce(payload->>'content', '') as content,
  embedding,
  concat_ws(
    ' ',
    payload->>'doc_type',
    payload->>'symbol',
    payload->>'section_path',
    payload->>'content',
    payload->>'api_symbols'
  ) as search_text,
  search_tsv,
  payload || jsonb_build_object('source_file', source_file, 'source_url', payload->>'source_url') as metadata
from godot_rag.docs_chunks
union all
select
  'api_mapping' as table_name,
  id,
  concat_ws(' -> ', payload->>'old_symbol', payload->>'new_symbol') as title,
  concat_ws(' ', payload->>'description', payload->>'rationale') as content,
  embedding,
  concat_ws(
    ' ',
    payload->>'old_symbol',
    payload->>'new_symbol',
    payload->>'change_type',
    payload->>'description',
    payload->>'before_code',
    payload->>'after_code'
  ) as search_text,
  search_tsv,
  payload || jsonb_build_object('source_file', source_file, 'source_url', payload->>'source_url') as metadata
from godot_rag.api_mapping
union all
select
  'label_prototypes' as table_name,
  id,
  coalesce(payload->>'label', payload->>'name', source_file) as title,
  concat_ws(' ', payload->>'expected_response', payload->>'explanation') as content,
  embedding,
  concat_ws(
    ' ',
    payload->>'label',
    payload->>'input_pattern',
    payload->>'prompt_pattern',
    payload->>'before_code',
    payload->>'after_code',
    payload->>'expected_response',
    payload->>'explanation'
  ) as search_text,
  search_tsv,
  payload || jsonb_build_object('source_file', source_file) as metadata
from godot_rag.label_prototypes;
```

## LLM 판단 입력

LLM에는 다음이 들어간다.

```text
llm_judgment_request
  user_prompt
  chunk_text
  retrieved_hits
  output_contract
```

필요하면 trace를 함께 붙일 수 있지만, trace는 판단 근거가 아니라 응답 연결용 메타데이터다.

```text
llm_debug_metadata
  source_file: "player.gd"
  chunk_id: "player.gd:function:_process"
  chunk_order: 4
```

LLM이 판단해야 하는 것은 파일 경로가 아니라 현재 코드 조각과 검색된 근거의 관련성이다.

```text
판단할 것:
  - 현재 코드 조각이 Godot 3 API를 쓰는지
  - Godot 4 기준으로 유효한지
  - migration 근거가 있는지
  - 검색된 docs_chunks/api_mapping/label_prototypes hit가 이 코드 조각과 실제로 관련 있는지
```

## 중단과 재개

중단과 재개는 `ChunkTrace` 기준으로 처리한다.

```text
done:
  project_id
  source_file
  source_sha256
  chunk_id
  chunk_order
  retriever_query_hash
  llm_response_hash

pending:
  project_id
  source_file
  chunk_id
  reason
```

RunPod, 로컬 서버, Streamlit이 중간에 멈추면 완료된 chunk는 재사용하고, 실패하거나 처리 중이던 chunk만 다시 요청한다.

## 최종 계약

```text
ChunkTrace:
  source_file, chunk_id, chunk_order, source_sha256
  -> 추적용
  -> Retriever 검색 조건 아님

RetrieverQuery:
  chunk_text, api candidates, symbol candidates, reference candidates, prompt terms
  -> vector DB 검색용
  -> keyword/trigram 보조 검색용

RetrieverHit:
  docs_chunks/api_mapping/label_prototypes 후보 근거
  -> LLM이 다시 관련성 검증

LLM judgment:
  prompt + chunk_text + retrieved_hits
  -> JSONL 응답 후보
  -> Validator 검증
```

27일 문서에서는 이 계약을 기준으로 26일 문서의 흐름을 다시 배치했다. 구현 단계에서는 이 문서의 객체 경계를 먼저 지키고, 이후 UI와 스크립트는 그 경계가 깨지지 않는지 디버깅 화면으로 보여줘야 한다.
