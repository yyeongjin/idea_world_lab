# 대안 F: BM25 + embedding + reranker + validator

## 흐름

```text
raw chunkText
  -> BM25 top 80
  -> embedding top 80
  -> 후보 union
  -> reranker가 raw chunk와 각 JSONL 후보를 직접 비교
  -> top JSONL 반환
  -> Qwen direct-evidence validator가 직접근거 검증
```

## 역할 분담

BM25:

```text
정확 문자열/API 토큰 후보를 찾는다.
```

code embedding:

```text
표현이 다르지만 의미가 가까운 후보를 보완한다.
```

reranker:

```text
BM25와 embedding이 가져온 후보를 raw chunk와 비교해 다시 정렬한다.
```

Qwen direct-evidence validator:

```text
JSONL 안에 현재 chunk와 직접 맞는 문자열/패턴 근거가 있는지 확인한다.
근거 없는 JSONL은 폐기한다.
```

## 기준 chunk에서 기대되는 정렬

높게 올라가야 할 후보:

```text
first_2d_game / coding_the_player
same page / clamp and AnimatedSprite2D explanation
```

낮아져야 할 후보:

```text
first_3d_game / player_movement_code
unrelated api_mapping
unrelated label_prototypes
```

## 장점

- 품질이 가장 좋을 가능성이 높다.
- BM25 false positive를 줄일 수 있다.
- embedding false positive도 줄일 수 있다.
- raw chunk 조건을 유지한다.
- 하드코딩 의존이 낮다.
- Qwen validator로 직접근거 없는 JSONL을 마지막에 제거할 수 있다.

## 단점

- 비용이 든다.
- latency가 생긴다.
- 후보를 너무 많이 넣으면 느리다.
- reranker도 근거 검증기는 아니므로 마지막 validator가 필요하다.

## 판정

```text
품질 최우선 최종 추천안
```

원문 메모의 최종 추천은 이 구조에 가깝다.
