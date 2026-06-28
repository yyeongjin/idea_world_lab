# 현재 `/api/retrieve` 방식

이 문서는 현재 구현된 `/api/retrieve`가 무엇인지, 그리고 왜 BM25와 다른지 정리한다.

## 현재 흐름

현재 프로젝트의 `/api/retrieve`는 BM25가 아니다.

흐름은 다음에 가깝다.

```text
chunkText
  -> plainto_tsquery('simple', chunkText)
  -> search_tsv @@ query
  -> ts_rank_cd(...)
```

PostgreSQL의 `ts_rank_cd`는 full-text ranking 함수다. BM25처럼 term frequency, inverse document frequency, field length normalization을 조합하는 검색 엔진식 BM25 자체와는 다르게 봐야 한다.

## 왜 문제가 되는가

`plainto_tsquery(raw_chunk)`는 입력 chunk에서 토큰을 뽑아 query를 만든다.

기준 chunk는 다음처럼 긴 query가 될 수 있다.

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

## 관찰된 실패 형태

원문 메모에서는 strict raw AND 성격의 검색이 다음처럼 실패할 수 있다고 본다.

```text
strict raw AND hits: 0
```

즉 chunk 분할이 조금만 달라져도 0건이 나올 수 있다.

## 결론

현재 방식은 PoC의 기준선으로는 볼 수 있지만, 최종 검색 전략으로 유지하기에는 약하다.

특히 긴 코드 chunk를 그대로 넣었을 때 너무 많은 토큰 조건이 생기는 문제가 있다.

다음 단계에서는 현재 방식과 BM25를 분리해서 비교해야 한다.
