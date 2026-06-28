# 대안 D: BM25 + embedding 병렬

## 흐름

```text
raw chunkText
  -> BM25 top 50
  -> embedding top 50
  -> 후보 union
  -> 점수 섞기
  -> JSONL 반환
  -> Qwen direct-evidence 검증
```

## 역할 분담

BM25가 잡는 것:

```text
Input.is_action_pressed
AnimatedSprite2D
position.clamp
screen_size
Vector2.ZERO
```

embedding이 잡는 것:

```text
player movement
2D movement tutorial
moving inside screen
animation based on movement
```

Qwen direct-evidence validator가 하는 것:

```text
retrieved JSONL 안에 현재 chunk와 직접 맞는 문자열/패턴 근거가 있는지 확인
관련 없는 JSONL 폐기
```

## 장점

- 문자열 검색과 의미 검색의 약점을 서로 보완한다.
- Qwen 없이도 1차 후보 품질이 좋아진다.
- raw chunk 조건을 유지한다.
- 하드코딩된 Godot API signal extractor 없이도 시작할 수 있다.

## 단점

- 점수 결합 튜닝이 필요하다.
- BM25 score와 vector score scale이 다르다.
- reranker가 없으면 ranking이 흔들릴 수 있다.
- false positive를 완전히 막지는 못한다.

## 기준 chunk에서 기대되는 결과

상위 후보:

```text
first_2d_game / coding_the_player
same page / clamp section
```

낮추거나 검증에서 폐기해야 할 후보:

```text
first_3d_game / player_movement_code
unrelated api_mapping
unrelated label_prototypes
```

## 판정

```text
현실적인 중간 단계
실전 최소 권장선
```

reranker까지 바로 붙이기 부담스럽다면 이 대안부터 비교할 수 있다.
