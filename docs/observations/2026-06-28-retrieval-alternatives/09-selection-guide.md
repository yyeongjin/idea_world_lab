# 선택 가이드

이 문서는 원문 메모를 바탕으로 어떤 대안을 어떤 순서로 검토할지 정리한 문서다.

확정안이 아니라 선택 전 판단표다.

## 선택지 요약

| 대안 | 흐름 | 장점 | 위험 |
| --- | --- | --- | --- |
| A | PostgreSQL full-text 유지 | 이미 구현됨 | 긴 chunk에서 0건 가능, BM25 아님 |
| B | BM25 only | 투명함, 문자열/API에 강함 | 3D movement 같은 false positive |
| C | embedding only | 의미 검색 가능 | API/버전 정확도 약함 |
| D | BM25 + embedding | 현실적인 균형 | 점수 결합 튜닝 필요 |
| E | Qwen query profile | 하드코딩 감소, 의도 요약 가능 | hallucination, 비용, 검색 전 오염 |
| F | BM25 + embedding + reranker + validator | 품질 최우선 | 비용, latency, 단계 많음 |

## 낮은 복잡도

```text
raw chunk
  -> BM25
  -> top JSONL
```

용도:

- PoC 1차
- 빠른 검색 품질 확인
- BM25가 어떤 토큰으로 점수를 주는지 관찰

한계:

- 3D movement 같은 비슷한 문서가 섞일 수 있다.
- 의미 검색이 없다.

## 균형형

```text
raw chunk
  -> BM25 top 50
  -> embedding top 50
  -> union
  -> weighted score
  -> JSONL 반환
  -> Qwen direct-evidence 검증
```

용도:

- 현재 프로젝트에 현실적인 중간 단계
- DB 검색을 붙인 뒤 false positive를 Qwen 검증으로 제거하는 실험

한계:

- 점수 결합 기준이 필요하다.
- reranker가 없으면 ranking이 흔들릴 수 있다.

## 품질 최우선

```text
raw chunk
  -> BM25 top 80
  -> voyage-code-3 embedding top 80
  -> union
  -> rerank-2.5
  -> Qwen direct-evidence validator
  -> 최종 JSONL
```

용도:

- 최종 추천안 후보
- 비용과 latency를 감수하고 품질을 우선할 때

한계:

- 외부 API 의존이 커진다.
- 구현 단계가 많다.
- 그래도 마지막 직접근거 검증은 필요하다.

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
