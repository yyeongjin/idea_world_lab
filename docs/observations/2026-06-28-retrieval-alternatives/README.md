# Retriever 검색 대안 분해 문서

작성일: 2026년 6월 28일

이 디렉토리는 [Retriever 검색 대안 ChatGPT 원문 메모](../2026-06-28-retrieval-alternatives-chatgpt-note.md)를 보기 쉽게 다시 나눈 문서 묶음이다.

원문 메모는 그대로 보존한다. 이 하위 문서들은 원문을 대안별로 펼쳐서, 나중에 어떤 방식을 선택할지 판단하기 쉽게 만든 색인이다.

## 읽는 순서

1. [현재 프로젝트 기준](00-current-project-context.md)
2. [현재 `/api/retrieve` 방식](01-current-postgres-full-text.md)
3. [대안 A: PostgreSQL full-text 유지](02-option-a-current-full-text.md)
4. [대안 B: BM25 only](03-option-b-bm25-only.md)
5. [대안 C: embedding only](04-option-c-embedding-only.md)
6. [대안 D: BM25 + embedding 병렬](05-option-d-bm25-embedding.md)
7. [대안 E: Qwen query profile 생성](06-option-e-qwen-query-profile.md)
8. [대안 F: BM25 + embedding + reranker + validator](07-option-f-reranker-validator.md)
9. [Embedding/Reranker 모델 후보](08-model-options.md)
10. [선택 가이드](09-selection-guide.md)

## 현재 판단 요약

아직 확정 설계가 아니다.

지금 기준의 임시 판단은 다음에 가깝다.

```text
chunkText 그대로 입력
  -> BM25 후보 검색
  -> code embedding 후보 검색
  -> 후보 union
  -> reranker 재정렬
  -> Qwen direct-evidence validator
```

중요한 기준은 다음이다.

- `chunkText`는 검색 전에 하드코딩된 API signal로 바꾸지 않는다.
- Godot API signal extractor는 필수 구성으로 두지 않는다.
- PostgreSQL `ts_rank_cd`는 BM25가 아니므로 현재 방식과 BM25를 구분한다.
- embedding은 recall 확장용이지, direct evidence 확정용이 아니다.
- Qwen은 검색 전 query 생성기보다 검색 후 직접근거 검증기로 쓰는 편이 더 안전하다.

## 원문과의 관계

이 디렉토리는 원문의 결론을 바꾸지 않는다.

원문은 ChatGPT를 통해 얻은 정보와 판단 재료다. 이 문서는 그 내용을 다음 작업에서 보기 쉽게 나눈 것이다.

나중에 실제 PoC를 진행할 때는 각 대안 문서를 기준으로 구현 난이도, 검색 결과, false positive, Qwen 검증 결과를 비교하면 된다.
