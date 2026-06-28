# 대안 A: 현재 PostgreSQL full-text 유지

## 흐름

```text
raw chunkText
  -> plainto_tsquery
  -> search_tsv @@ query
  -> ts_rank_cd
  -> top JSONL 반환
```

## 장점

- 이미 구현되어 있다.
- PostgreSQL만으로 가능하다.
- 인프라가 단순하다.
- `search_tsv`를 이미 가진 테이블과 바로 맞는다.

## 단점

- BM25가 아니다.
- 긴 코드 chunk에 약하다.
- `plainto_tsquery`가 만든 조건이 과하게 좁아질 수 있다.
- 코드 토큰 노이즈가 많다.
- 의미 검색을 하지 못한다.
- chunk 분할이 조금만 달라져도 0건이 나올 수 있다.

## 기준 chunk에서 예상되는 문제

기준 chunk에는 다음 토큰이 한꺼번에 들어 있다.

```text
func
process
delta
velocity
vector2
zero
input
is_action_pressed
move_right
move_left
normalized
animatedsprite2d
play
stop
position
clamp
screen_size
```

이 모든 토큰이 한 JSONL row 안에 동시에 들어있지 않으면 검색 결과가 빠질 수 있다.

## 판정

```text
PoC 기준선으로는 사용 가능
최종 검색 전략으로는 폐기 후보
```

원문 메모의 판단은 “갈아엎는 게 맞다”에 가깝다.
