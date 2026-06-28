# 대안 C: embedding only

## 흐름

```text
raw chunkText
  -> embedding vector
  -> docs_chunks/api_mapping/label_prototypes embedding과 cosine search
  -> top JSONL 반환
```

## embedding이 필요한 이유

BM25는 정확 문자열에 강하지만, 설명문과 코드 표현이 다르면 약해질 수 있다.

예를 들어 chunk에는 다음 코드가 있다.

```gdscript
position = position.clamp(Vector2.ZERO, screen_size)
```

문서에는 다음처럼 설명되어 있을 수 있다.

```text
prevent the player from leaving the screen
clamping a value means restricting it to a given range
```

이 경우 embedding은 의미 연결을 잡을 수 있다.

## 기준 chunk에서 예상되는 성공

embedding은 다음 주제를 찾을 가능성이 있다.

```text
2D player movement
moving inside screen
animation based on movement
player movement tutorial
```

## 기준 chunk에서 예상되는 실패

embedding은 의미가 비슷한 후보도 함께 높게 줄 수 있다.

예상 false positive:

```text
3D player movement
scripting player input
vector math
animation player docs
```

즉 “player movement”라는 의미가 비슷하면 2D/3D 차이를 흐릴 수 있다.

## 장점

- 표현이 달라도 찾는다.
- 문서 설명형 content에 강하다.
- raw chunk 그대로 넣기 쉽다.
- BM25가 0건일 때 fallback이 될 수 있다.

## 단점

- 정확 API 판단이 약하다.
- Godot 3/Godot 4 버전 차이를 섞을 수 있다.
- 2D/3D 문맥을 섞을 수 있다.
- 왜 이 결과가 나왔는지 설명하기 어렵다.
- `api_mapping`에서는 false positive 위험이 크다.

## 판정

```text
단독 사용 금지
BM25 후보 보완용으로 사용
```
