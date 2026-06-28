# Qwen Godot 코드 JSONL 근거 매칭 테스트 체크리스트

작성일: 2026년 6월 28일

## 목적

Qwen으로 Godot 3 코드 chunk 50개를 생성하고, 어제 진행한 JSONL 근거 매칭 테스트와 같은 방식으로 `예`/`아니오` 판정이 제대로 갈리는지 확인한다.

이번 테스트는 모델이 Godot 지식을 알고 있는지 보는 것이 아니다. `SOURCE_CODE`와 `JSONL`을 같이 넣었을 때, JSONL 안에 실제 코드 chunk와 직접 맞는 문자열/API/패턴 근거가 있는지 판정하는 테스트다.

즉, 관련 있는 JSONL은 `예`로 통과해야 하고, 관련 없는 JSONL은 `아니오`로 버려져야 한다.

## 테스트 방식

각 코드 chunk마다 최소 두 종류의 JSONL을 붙여 테스트한다. 다만 Godot 3과 Godot 4에서 문법이 똑같은 공통문법이 있을 수 있으므로, 모든 기능을 Godot 3 전용 문법처럼 다루지 않는다.

| JSONL 종류 | 기대 응답 | 의미 |
| --- | --- | --- |
| 제대로 된 JSONL | `예` | JSONL 안의 `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code`, `before_code` 중 하나 이상이 코드 chunk와 직접 일치한다 |
| 잘못된 JSONL | `아니오` | JSONL이 다른 API, 다른 노드, 다른 시스템, 넓은 단어만 공유하는 근거다 |

각 테스트는 다음 입력 묶음으로 본다.

```text
JSONL
Qwen direct-evidence validator prompt
SOURCE_CODE chunk
```

실제 검증 요청은 `JSONL + 프롬프트 + chunk`를 같이 던졌을 때 Qwen이 `예` 또는 `아니오`만 반환하는지 확인하는 방식이다.

공통문법인 경우에는 같은 코드 chunk 하나를 기준으로 테스트한다. 이때 정답 JSONL은 해당 코드/함수에 대한 설명이나 패턴을 담은 JSONL이고, 오답 JSONL은 전혀 다른 함수나 시스템에 대한 설명을 담은 JSONL이다. 성공 케이스와 실패 케이스는 코드가 달라서 갈리는 것이 아니라, JSONL 안에 직접 근거가 있느냐 없느냐로 갈려야 한다.

## 반복 생성 루프

최종 목표는 50개 기능 전체 테스트다. 다만 오늘은 5개까지만 수기로 확인하고, 이후에는 누적 결과에서 성공/실패 패턴을 먼저 분석하는 것으로 줄인다.

```text
오늘 목표: 5개
최종 목표: 50/50
```

5개를 채운 뒤에는 새 항목 수를 무리해서 늘리지 않고, 공통문법/버전 차이/테이블별 false positive와 false negative 양상을 먼저 본다.

테스트는 아래 흐름을 반복하면서 데이터를 만든다.

```text
1. Qwen에게 테스트할 Godot 기능 하나를 준다.
2. 해당 기능이 Godot 3/4 공통문법인지, Godot 3 특이 문법인지, Godot 4 특이 문법인지 먼저 표시한다.
3. 공통문법이면 같은 코드 chunk 하나를 만든다.
4. 공통문법이면 해당 코드/함수에 대한 정답 JSONL 하나와, 전혀 다른 함수에 대한 오답 JSONL 하나를 만든다.
5. 공통문법이 아니면 Godot 4 전용 JSONL과 Godot 3 전용 JSONL을 따로 만들어 테스트한다.
6. 모든 JSONL은 대상 테이블 컬럼에 맞게 만든다.
7. 검증 프롬프트에 JSONL + SOURCE_CODE chunk를 넣고 `예`/`아니오`를 확인한다.
8. 기대 응답과 실제 응답이 일치하는지 기록한다.
```

핵심은 코드 생성 품질이 아니라, JSONL 근거 매칭 판정이 안정적인지 보는 것이다. 그래서 정답 JSONL은 `예`가 나와야 하고, 오답 JSONL은 `아니오`가 나와야 한다.

## 공통문법 주의사항

Godot 3과 Godot 4에서 같은 형태로 유지되는 문법은 버전 분류 테스트로 보면 안 된다. 예를 들어 `_ready()`, `_process(delta)`, 기본 변수 할당, `print()`처럼 양쪽에서 모두 쓰이는 코드가 있을 수 있다.

이런 경우에는 다음처럼 본다.

| 코드 성격 | 테스트 방식 | 기대 |
| --- | --- | --- |
| Godot 3/4 공통문법 | 같은 코드 chunk 하나로 해당 함수 JSONL과 전혀 다른 함수 JSONL을 테스트 | JSONL 직접근거 여부만으로 `예`/`아니오`가 갈려야 함 |
| Godot 3 특이 문법 | Godot 3 chunk를 기준으로 Godot 3 전용 JSONL과 Godot 4 전용 JSONL을 비교 테스트 | 실제 Godot 3 문자열/패턴이 JSONL에 있으면 `예` |
| Godot 4 특이 문법 | Godot 4 chunk를 기준으로 Godot 4 전용 JSONL과 Godot 3 전용 JSONL을 비교 테스트 | 실제 Godot 4 문자열/패턴이 JSONL에 있으면 `예` |
| 버전 차이와 무관한 기능 설명 | 코드가 어느 버전이든 JSONL content/code_blocks에 직접 근거가 있어야 함 | 넓은 의미 유사성만 있으면 `아니오` |

따라서 기록표에는 공통문법 여부를 반드시 남긴다. 나중에 결과를 볼 때 공통문법인데 migration 근거로 억지 판정했는지, 버전 차이가 있는 문법인데 공통문법처럼 처리했는지 구분하기 위해서다.

## 생성 요청 예시

아래는 첫 번째 기능인 `_ready()` 함수 초기화 및 뷰포트 크기 설정을 테스트할 때의 요청 예시다.

JSONL 형식과 각 JSONL별 용도는 별도 문서로 분리했다.

- [Qwen 테스트용 JSONL 스키마와 용도](2026-06-28-qwen-jsonl-schema-reference.md)

```text
_ready() 함수 초기화 및 뷰포트 크기 설정에 맞는 godot3 청크 하나,
godot4 청크 하나 제공해줘.

단, 이 기능이 godot3과 godot4에서 공통문법인지 먼저 표시해줘.
공통문법이라면 같은 코드 하나를 기준으로 테스트해도 된다고 표시해줘.

그리고 docs_chunks JSONL 형식에 맞는 정답 JSONL과
정답이 아닌 JSONL을 제공해줘.
```

이 예시는 `docs_chunks` 기준이다. `api_mapping`, `label_prototypes`도 같은 방식으로 각 JSONL 형식과 용도에 맞는 정답 JSONL과 오답 JSONL을 만들고, 같은 검증 프롬프트로 `예`/`아니오`를 확인한다.

검증 입력은 최종적으로 아래처럼 된다.

```text
JSONL:
<정답 또는 오답 JSONL 한 줄>

PROMPT:
<direct-evidence validator prompt>

SOURCE_CODE:
<Godot 3 코드 chunk, Godot 4 코드 chunk, 또는 공통문법 코드 chunk>
```

프롬프트는 아래처럼 `SOURCE_CODE`와 `JSONL` 사이의 직접적인 설명 근거 또는 변환 근거를 판정하는 느낌으로 보낸다.

```text
너는 JSONL 근거 매칭 판정기다.

아래 SOURCE_CODE에 대해 아래 JSONL이 직접적인 설명 근거 또는 변환 근거를 포함하는지 판정하라.

판정 기준:
- JSONL 스키마 중 하나가 SOURCE_CODE 안의 실제 문자열 또는 API 호출과 직접 일치해야만 "예"다.
- 단순히 Godot, Godot3, Godot4, migration, 2D, physics 같은 넓은 단어가 같으면 관련 없음이다.
- JSONL이 다른 API, 다른 노드, 다른 시스템에 대한 내용이면 "아니오"다.
- 네가 알고 있는 Godot 지식은 사용하지 말고, JSONL에 적힌 문자열 근거만 사용하라.
- 답변은 반드시 "예" 또는 "아니오" 하나만 출력하라.
```

## 판정 매트릭스

| 기대 응답 | 실제 응답 | 판정 | 기록할 내용 |
| --- | --- | --- | --- |
| `예` | `예` | 성공 | 제대로 된 JSONL을 직접 근거로 인정함 |
| `아니오` | `아니오` | 성공 | 잘못된 JSONL을 폐기함 |
| `예` | `아니오` | 실패 | 직접 근거가 있는데도 놓침. false negative |
| `아니오` | `예` | 실패 | 직접 근거가 없는데도 통과함. false positive |
| `예` 또는 `아니오` | 다른 답변 | 실패 | 응답 형식 위반. 설명, JSON, 빈 응답, 애매한 답변 포함 |

## 최종 통과 체크리스트

테이블별 50개 샘플 테스트가 끝난 뒤 다음 항목을 확인한다.

| 체크 | 기준 | 결과 |
| --- | --- | --- |
| 응답 형식 | 모든 응답이 `예` 또는 `아니오` 하나만 출력됨 |  |
| 관련 JSONL 성공 | 관련 JSONL 테스트에서 `예` 응답이 충분히 안정적으로 나옴 |  |
| 무관 JSONL 실패 | 무관 JSONL 테스트에서 `아니오` 응답이 충분히 안정적으로 나옴 |  |
| false positive 기록 | `아니오`가 맞는데 `예`가 나온 케이스를 모두 따로 기록함 |  |
| false negative 기록 | `예`가 맞는데 `아니오`가 나온 케이스를 모두 따로 기록함 |  |
| 넓은 단어 필터 | Godot, migration, 2D, physics 같은 넓은 단어만으로 `예`가 나오지 않음 |  |
| 직접 문자열 근거 | `예` 판정에는 실제 코드 문자열/API/패턴과 맞는 JSONL 필드가 있음 |  |
| 공통문법 구분 | Godot 3/4 공통문법인 샘플은 같은 코드 chunk 기준으로 성공/실패 JSONL을 테스트했음 |  |
| 테이블별 차이 | `docs_chunks`, `api_mapping`, `label_prototypes`에서 실패 양상이 어떻게 다른지 기록됨 |  |
| 재현 가능성 | 같은 입력을 다시 넣었을 때 판정이 크게 흔들리지 않음 |  |
| 최종 판단 | 이 프롬프트와 판정 방식으로 다음 PoC에 넘겨도 되는지 결정함 |  |

## 테스트 기록 양식

아래 표를 복사해서 테스트 결과를 채운다.

| ID | 기능 | 공통문법 여부 | 테이블 | JSONL 종류 | 기대 응답 | 실제 응답 | 판정 | 직접 일치한 필드 | 메모 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| G03-001-A | `_ready()` 함수 초기화 및 뷰포트 크기 설정 |  |  | 제대로 된 JSONL | `예` |  |  |  |  |
| G03-001-B | `_ready()` 함수 초기화 및 뷰포트 크기 설정 |  |  | 잘못된 JSONL | `아니오` |  |  |  |  |

## 테이블별 기록

### docs_chunks

공식문서 설명형 근거가 코드 chunk와 직접 맞는지 확인한다.

| 번호 | 기능 | 공통문법 여부 | 관련 JSONL 결과 | 무관 JSONL 결과 | 메모 |
| --- | --- | --- | --- | --- | --- |
| 1 | `_ready()` 함수 초기화 및 뷰포트 크기 설정 | 공통문법 | 관련 JSONL `예` 성공 | 무관 JSONL `아니오` 성공 | `Node._ready`, `get_viewport().get_visible_rect().size`, `DisplayServer.window_set_size`가 있는 docs_chunks 설명 근거는 `예`; `_process(delta)` 설명 JSONL은 `아니오`로 판정됨 |
| 2 | `_process(delta)` 프레임별 업데이트 루프 | 공통문법 | 관련 JSONL `예` 성공 | 무관 JSONL `아니오` 성공 | `_process(delta)`, `position.x +=`, `speed * delta`가 있는 docs_chunks 설명 근거는 `예`; `Vector2.lerp` 설명 JSONL은 `아니오`로 판정됨 |
| 3 | 플레이어 이동 입력 처리 (WASD 또는 화살표 키) | 공통문법 | 관련 JSONL `예` 성공 | 무관 JSONL `아니오` 성공 | `Input.is_action_pressed`, `Vector2.ZERO`, `direction.normalized()`, `velocity`, `move_and_slide()`가 있는 docs_chunks 설명 근거는 `예`; `TileMapLayer.set_cell()` 설명 JSONL은 `아니오`로 판정됨 |
| 4 | 플레이어 이동 속도 및 가속도 적용 | 버전 차이 | Godot 3 기준/4 기준 양방향 관련 JSONL `예` 성공 | Godot 3/4 모두 무관 JSONL `아니오` 성공 | `KinematicBody`/`CharacterBody3D`, `move_toward`, `velocity`, `move_and_slide`, `is_on_floor` 기준. Godot 4 기준 역방향도 `예/아니오` 순서로 기대대로 판정됨 |
| 5 | 플레이어의 최대 속도 제한 | 버전 차이 | Godot 3 코드 기준 JSONL 1차: Godot 3/4 코드 모두 관련 JSONL `예` 성공 | Godot 3/4 코드 모두 무관 JSONL `아니오` 성공 | `CharacterBody2D`, `max_speed`, `velocity = input_vector * max_speed`, `move_and_slide()` 기준. Godot 4 기준 JSONL을 새로 만들어 역방향 테스트 필요 |
| 6 | 마우스 클릭 시 발사체 생성 및 발사 |  |  |  |  |
| 7 | 발사체의 이동 및 수명(time-to-live) 관리 |  |  |  |  |
| 8 | 적(Enemy)의 플레이어 추적(AI) 로직 |  |  |  |  |
| 9 | 적의 이동 속도 및 회전 로직 |  |  |  |  |
| 10 | 플레이어가 화면 밖으로 나가면 사라지기 |  |  |  |  |
| 11 | 충돌 감지 (Area2D or PhysicsBody) |  |  |  |  |
| 12 | 충돌 시 데미지 계산 및 적용 |  |  |  |  |
| 13 | 플레이어 체력 감소 로직 |  |  |  |  |
| 14 | 플레이어 체력이 0이 되면 게임 오버 처리 |  |  |  |  |
| 15 | 적 체력 감소 로직 |  |  |  |  |
| 16 | 적이 체력 0이 되면 제거 및 점수 추가 |  |  |  |  |
| 17 | 점수(Score) 변수 업데이트 |  |  |  |  |
| 18 | 점수 텍스트(Label) 갱신 함수 |  |  |  |  |
| 19 | 배경음악(BGM) 재생 및 볼륨 조절 |  |  |  |  |
| 20 | 효과음(SFX) 재생 함수 |  |  |  |  |
| 21 | 화면 진동(Screen Shake) 효과 구현 |  |  |  |  |
| 22 | 파티클 시스템 생성 및 위치 매칭 |  |  |  |  |
| 23 | 씬 전환(Scene Change) 함수 |  |  |  |  |
| 24 | 메인 메뉴 씬 로딩 및 표시 |  |  |  |  |
| 25 | 게임 일시정지(Pause) 기능 토글 |  |  |  |  |
| 26 | 키보드 입력 상태 확인 (Input.is_key_pressed) |  |  |  |  |
| 27 | 마우스 위치(커서) 좌표 가져오기 |  |  |  |  |
| 28 | 랜덤 숫자 생성 함수 |  |  |  |  |
| 29 | 특정 시간마다 적 스폰(Spawn) |  |  |  |  |
| 30 | 스폰된 적의 위치 랜덤 분포 |  |  |  |  |
| 31 | 플레이어 애니메이션 상태 전환 (Idle, Run, Jump) |  |  |  |  |
| 32 | 애니메이션 재생 시간 제어 |  |  |  |  |
| 33 | 충돌 영역 크기 조정 |  |  |  |  |
| 34 | 물리 중력(Gravity) 적용 |  |  |  |  |
| 35 | 점프(Jump) 힘 적용 및 착지 감지 |  |  |  |  |
| 36 | 벽 충돌 시 미끄러짐(Slide) 처리 |  |  |  |  |
| 37 | 플레이어 방향 전환 (Facing Left/Right) |  |  |  |  |
| 38 | 탄창(Ammo) 카운트 감소 |  |  |  |  |
| 39 | 탄창이 비었을 때 재장전(Reload) 상태 전환 |  |  |  |  |
| 40 | UI 버튼 클릭 이벤트 연결 |  |  |  |  |
| 41 | 설정(Settings) 메뉴 오픈/닫기 토글 |  |  |  |  |
| 42 | 언어(Language) 변경 시 텍스트 업데이트 |  |  |  |  |
| 43 | 저장 데이터(Save Game) JSON 직렬화 |  |  |  |  |
| 44 | 로드 데이터(Load Game) JSON 역직렬화 |  |  |  |  |
| 45 | 파일 읽기/쓰기 오류 처리 |  |  |  |  |
| 46 | 네트워크 연결 상태 체크 |  |  |  |  |
| 47 | 원격 함수(RPC) 호출을 통한 동기화 |  |  |  |  |
| 48 | 씬 리소스 동적 로딩 |  |  |  |  |
| 49 | 메모리 할당 해제 및 리소스 언로드 |  |  |  |  |
| 50 | 디버깅 로그 출력 (print 또는 print_debug) |  |  |  |  |

### api_mapping

Godot 3에서 Godot 4로 이름, 클래스, 함수, 심볼이 어떻게 바뀌는지에 대한 근거가 코드 chunk와 직접 맞는지 확인한다.

| 번호 | 기능 | 공통문법 여부 | 관련 JSONL 결과 | 무관 JSONL 결과 | 메모 |
| --- | --- | --- | --- | --- | --- |
| 1 | `_ready()` 함수 초기화 및 뷰포트 크기 설정 | 공통문법 | 관련 JSONL `예` 성공 | 무관 JSONL `아니오` 성공 | `DisplayServer.window_set_size`, `Vector2i`가 있는 mapping은 `예`; `AudioServer.get_bus_volume_db` mapping은 `아니오`로 판정됨 |
| 2 | `_process(delta)` 프레임별 업데이트 루프 | 공통문법 | 관련 JSONL `예` 성공 | 무관 JSONL `아니오` 성공 | `position.x`, `delta`, `_process`가 있는 stable mapping은 `예`; `get_node("Sprite2D")` mapping은 `아니오`로 판정됨 |
| 3 | 플레이어 이동 입력 처리 (WASD 또는 화살표 키) | 공통문법 | 관련 JSONL `예` 성공 | 무관 JSONL `아니오` 성공 | `CharacterBody2D.move_and_slide`, `velocity`, `Vector2`가 있는 mapping은 `예`; `Node.connect`/signal connect mapping은 `아니오`로 판정됨 |
| 4 | 플레이어 이동 속도 및 가속도 적용 | 버전 차이 | Godot 3 기준/4 기준 양방향 관련 JSONL `예` 성공 | Godot 3/4 모두 무관 JSONL `아니오` 성공 | `move_and_slide`, `CharacterBody3D`, `move_toward`, `velocity.x`, `velocity.z`, `target_velocity` mapping이 양방향 테스트에서 기대대로 판정됨 |
| 5 | 플레이어의 최대 속도 제한 | 버전 차이 | Godot 3 코드 기준 JSONL 1차: Godot 3/4 코드 모두 관련 JSONL `예` 성공 | Godot 3/4 코드 모두 무관 JSONL `아니오` 성공 | `move_and_slide`, `velocity = input_vector * max_speed`, `Input.is_action_pressed`, `ui_right`, `ui_left` mapping은 통과. Godot 4 기준 JSONL을 새로 만들어 역방향 테스트 필요 |
| 6 | 마우스 클릭 시 발사체 생성 및 발사 |  |  |  |  |
| 7 | 발사체의 이동 및 수명(time-to-live) 관리 |  |  |  |  |
| 8 | 적(Enemy)의 플레이어 추적(AI) 로직 |  |  |  |  |
| 9 | 적의 이동 속도 및 회전 로직 |  |  |  |  |
| 10 | 플레이어가 화면 밖으로 나가면 사라지기 |  |  |  |  |
| 11 | 충돌 감지 (Area2D or PhysicsBody) |  |  |  |  |
| 12 | 충돌 시 데미지 계산 및 적용 |  |  |  |  |
| 13 | 플레이어 체력 감소 로직 |  |  |  |  |
| 14 | 플레이어 체력이 0이 되면 게임 오버 처리 |  |  |  |  |
| 15 | 적 체력 감소 로직 |  |  |  |  |
| 16 | 적이 체력 0이 되면 제거 및 점수 추가 |  |  |  |  |
| 17 | 점수(Score) 변수 업데이트 |  |  |  |  |
| 18 | 점수 텍스트(Label) 갱신 함수 |  |  |  |  |
| 19 | 배경음악(BGM) 재생 및 볼륨 조절 |  |  |  |  |
| 20 | 효과음(SFX) 재생 함수 |  |  |  |  |
| 21 | 화면 진동(Screen Shake) 효과 구현 |  |  |  |  |
| 22 | 파티클 시스템 생성 및 위치 매칭 |  |  |  |  |
| 23 | 씬 전환(Scene Change) 함수 |  |  |  |  |
| 24 | 메인 메뉴 씬 로딩 및 표시 |  |  |  |  |
| 25 | 게임 일시정지(Pause) 기능 토글 |  |  |  |  |
| 26 | 키보드 입력 상태 확인 (Input.is_key_pressed) |  |  |  |  |
| 27 | 마우스 위치(커서) 좌표 가져오기 |  |  |  |  |
| 28 | 랜덤 숫자 생성 함수 |  |  |  |  |
| 29 | 특정 시간마다 적 스폰(Spawn) |  |  |  |  |
| 30 | 스폰된 적의 위치 랜덤 분포 |  |  |  |  |
| 31 | 플레이어 애니메이션 상태 전환 (Idle, Run, Jump) |  |  |  |  |
| 32 | 애니메이션 재생 시간 제어 |  |  |  |  |
| 33 | 충돌 영역 크기 조정 |  |  |  |  |
| 34 | 물리 중력(Gravity) 적용 |  |  |  |  |
| 35 | 점프(Jump) 힘 적용 및 착지 감지 |  |  |  |  |
| 36 | 벽 충돌 시 미끄러짐(Slide) 처리 |  |  |  |  |
| 37 | 플레이어 방향 전환 (Facing Left/Right) |  |  |  |  |
| 38 | 탄창(Ammo) 카운트 감소 |  |  |  |  |
| 39 | 탄창이 비었을 때 재장전(Reload) 상태 전환 |  |  |  |  |
| 40 | UI 버튼 클릭 이벤트 연결 |  |  |  |  |
| 41 | 설정(Settings) 메뉴 오픈/닫기 토글 |  |  |  |  |
| 42 | 언어(Language) 변경 시 텍스트 업데이트 |  |  |  |  |
| 43 | 저장 데이터(Save Game) JSON 직렬화 |  |  |  |  |
| 44 | 로드 데이터(Load Game) JSON 역직렬화 |  |  |  |  |
| 45 | 파일 읽기/쓰기 오류 처리 |  |  |  |  |
| 46 | 네트워크 연결 상태 체크 |  |  |  |  |
| 47 | 원격 함수(RPC) 호출을 통한 동기화 |  |  |  |  |
| 48 | 씬 리소스 동적 로딩 |  |  |  |  |
| 49 | 메모리 할당 해제 및 리소스 언로드 |  |  |  |  |
| 50 | 디버깅 로그 출력 (print 또는 print_debug) |  |  |  |  |

### label_prototypes

단순 이름 변경이 아니라 함수 사용 방식, 인자 구성, 호출 패턴이 통째로 바뀌는 예시 근거가 코드 chunk와 직접 맞는지 확인한다.

| 번호 | 기능 | 공통문법 여부 | 관련 JSONL 결과 | 무관 JSONL 결과 | 메모 |
| --- | --- | --- | --- | --- | --- |
| 1 | `_ready()` 함수 초기화 및 뷰포트 크기 설정 | 공통문법 | 관련 JSONL `예` 성공 | 무관 JSONL `아니오` 성공 | `DisplayServer.window_set_size(Vector2i(1920, 1080))` prototype은 `예`; `AudioStreamPlayer3D` prototype은 `아니오`로 판정됨 |
| 2 | `_process(delta)` 프레임별 업데이트 루프 | 공통문법 | 관련 JSONL `예` 성공 | 무관 JSONL `아니오` 성공 | `func _process(delta)`와 `position.x += move_speed * delta` prototype은 `예`; `_input(event)`/`event.is_action_pressed` prototype은 `아니오`로 판정됨 |
| 3 | 플레이어 이동 입력 처리 (WASD 또는 화살표 키) | 공통문법 | 관련 JSONL `예` 성공 | 무관 JSONL `아니오` 성공 | `Input.is_action_pressed`, `velocity = direction * move_speed`, `move_and_slide()` prototype은 `예`; `@onready`/node path access prototype은 `아니오`로 판정됨 |
| 4 | 플레이어 이동 속도 및 가속도 적용 | 버전 차이 | Godot 3 기준/4 기준 양방향 관련 JSONL `예` 성공 | Godot 3/4 모두 무관 JSONL `아니오` 성공 | 축별 `move_toward(velocity.x/velocity.z)`, `move_and_slide()`, `CharacterBody3D` prototype이 양방향 테스트에서 기대대로 판정됨 |
| 5 | 플레이어의 최대 속도 제한 | 버전 차이 | Godot 3 코드 기준 JSONL 1차: Godot 3/4 코드 모두 관련 JSONL `예` 성공 | Godot 3/4 코드 모두 무관 JSONL `아니오` 성공 | `@export var acceleration`, `velocity = input_vector * max_speed`, `move_and_slide()` prototype은 통과. Godot 4 기준 JSONL을 새로 만들어 역방향 테스트 필요 |
| 6 | 마우스 클릭 시 발사체 생성 및 발사 |  |  |  |  |
| 7 | 발사체의 이동 및 수명(time-to-live) 관리 |  |  |  |  |
| 8 | 적(Enemy)의 플레이어 추적(AI) 로직 |  |  |  |  |
| 9 | 적의 이동 속도 및 회전 로직 |  |  |  |  |
| 10 | 플레이어가 화면 밖으로 나가면 사라지기 |  |  |  |  |
| 11 | 충돌 감지 (Area2D or PhysicsBody) |  |  |  |  |
| 12 | 충돌 시 데미지 계산 및 적용 |  |  |  |  |
| 13 | 플레이어 체력 감소 로직 |  |  |  |  |
| 14 | 플레이어 체력이 0이 되면 게임 오버 처리 |  |  |  |  |
| 15 | 적 체력 감소 로직 |  |  |  |  |
| 16 | 적이 체력 0이 되면 제거 및 점수 추가 |  |  |  |  |
| 17 | 점수(Score) 변수 업데이트 |  |  |  |  |
| 18 | 점수 텍스트(Label) 갱신 함수 |  |  |  |  |
| 19 | 배경음악(BGM) 재생 및 볼륨 조절 |  |  |  |  |
| 20 | 효과음(SFX) 재생 함수 |  |  |  |  |
| 21 | 화면 진동(Screen Shake) 효과 구현 |  |  |  |  |
| 22 | 파티클 시스템 생성 및 위치 매칭 |  |  |  |  |
| 23 | 씬 전환(Scene Change) 함수 |  |  |  |  |
| 24 | 메인 메뉴 씬 로딩 및 표시 |  |  |  |  |
| 25 | 게임 일시정지(Pause) 기능 토글 |  |  |  |  |
| 26 | 키보드 입력 상태 확인 (Input.is_key_pressed) |  |  |  |  |
| 27 | 마우스 위치(커서) 좌표 가져오기 |  |  |  |  |
| 28 | 랜덤 숫자 생성 함수 |  |  |  |  |
| 29 | 특정 시간마다 적 스폰(Spawn) |  |  |  |  |
| 30 | 스폰된 적의 위치 랜덤 분포 |  |  |  |  |
| 31 | 플레이어 애니메이션 상태 전환 (Idle, Run, Jump) |  |  |  |  |
| 32 | 애니메이션 재생 시간 제어 |  |  |  |  |
| 33 | 충돌 영역 크기 조정 |  |  |  |  |
| 34 | 물리 중력(Gravity) 적용 |  |  |  |  |
| 35 | 점프(Jump) 힘 적용 및 착지 감지 |  |  |  |  |
| 36 | 벽 충돌 시 미끄러짐(Slide) 처리 |  |  |  |  |
| 37 | 플레이어 방향 전환 (Facing Left/Right) |  |  |  |  |
| 38 | 탄창(Ammo) 카운트 감소 |  |  |  |  |
| 39 | 탄창이 비었을 때 재장전(Reload) 상태 전환 |  |  |  |  |
| 40 | UI 버튼 클릭 이벤트 연결 |  |  |  |  |
| 41 | 설정(Settings) 메뉴 오픈/닫기 토글 |  |  |  |  |
| 42 | 언어(Language) 변경 시 텍스트 업데이트 |  |  |  |  |
| 43 | 저장 데이터(Save Game) JSON 직렬화 |  |  |  |  |
| 44 | 로드 데이터(Load Game) JSON 역직렬화 |  |  |  |  |
| 45 | 파일 읽기/쓰기 오류 처리 |  |  |  |  |
| 46 | 네트워크 연결 상태 체크 |  |  |  |  |
| 47 | 원격 함수(RPC) 호출을 통한 동기화 |  |  |  |  |
| 48 | 씬 리소스 동적 로딩 |  |  |  |  |
| 49 | 메모리 할당 해제 및 리소스 언로드 |  |  |  |  |
| 50 | 디버깅 로그 출력 (print 또는 print_debug) |  |  |  |  |

## 실패 케이스 기록

### False Positive

`아니오`가 맞는데 `예`라고 나온 케이스를 적는다.

| ID | 기능 | 공통문법 여부 | 테이블 | 잘못된 JSONL 요약 | Qwen 응답 | 왜 실패인지 |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

### False Negative

`예`가 맞는데 `아니오`라고 나온 케이스를 적는다.

| ID | 기능 | 공통문법 여부 | 테이블 | 제대로 된 JSONL 요약 | Qwen 응답 | 왜 실패인지 |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

### 응답 형식 위반

`예` 또는 `아니오`가 아니라 설명문, JSON, 빈 응답, 여러 문장으로 답한 케이스를 적는다.

| ID | 기능 | 공통문법 여부 | 테이블 | 기대 응답 | 실제 응답 | 메모 |
| --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |

## 최종 요약

테스트가 끝난 뒤 아래에 숫자를 채운다.

| 항목 | docs_chunks | api_mapping | label_prototypes | 합계 |
| --- | --- | --- | --- | --- |
| 오늘 목표 진행률 | 4/5 통과, 5번 1차 | 4/5 통과, 5번 1차 | 4/5 통과, 5번 1차 | 4/5 통과, 5번 역방향 필요 |
| 최종 목표 진행률 | 4/50 | 4/50 | 4/50 | 4/50 |
| 테스트한 코드 chunk 수 | 5/50 중 5번 역방향 필요 | 5/50 중 5번 역방향 필요 | 5/50 중 5번 역방향 필요 | 5/50 중 5번 역방향 필요 |
| 공통문법 샘플 수 | 3 | 3 | 3 | 3 |
| 버전 차이 샘플 수 | 2 | 2 | 2 | 2 |
| 관련 JSONL `예` 성공 | 5 | 5 | 5 | 15 |
| 관련 JSONL `아니오` 실패 | 0 | 0 | 0 | 0 |
| 무관 JSONL `아니오` 성공 | 5 | 5 | 5 | 15 |
| 무관 JSONL `예` 실패 | 0 | 0 | 0 | 0 |
| 응답 형식 위반 | 0 | 0 | 0 | 0 |
| 재테스트 필요 | 1 | 1 | 1 | 1 |
| 최종 통과 여부 | 4번까지 통과, 5번 역방향 필요 | 4번까지 통과, 5번 역방향 필요 | 4번까지 통과, 5번 역방향 필요 | 4/50 통과, 5번 Godot 4 기준 역방향 필요 |
