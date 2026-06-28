# Embedding/Reranker 모델 후보

이 문서는 원문 메모의 모델별 특성 부분을 분리한 것이다.

## voyage-code-3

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

## OpenAI text-embedding-3-large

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

## Gemini Embedding

범용/다국어 semantic retrieval 후보.

장점:

- 문서 설명형 retrieval에 좋다.
- 차원 축소 선택지가 있다.
- 다국어 문서 검색에 강점이 있을 수 있다.

단점:

- code retrieval 전용 선택지는 아니다.
- API 코드 정확성보다 의미 유사성에 가깝다.
- Godot migration exact 판단에는 단독 사용 위험이 있다.

## Jina embeddings v4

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

## rerank-2.5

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
