# Source Flow Debugger

`Source Flow Debugger`는 확장된 Godot 소스에서 raw `chunkText`를 만들고 검색
단계별 결과를 확인하는 로컬 도구다.

## F 전략

```text
raw chunkText
  -> Okapi BM25 top 80
  -> embedding top 80
  -> reciprocal-rank-fusion union
  -> reranker
  -> Qwen direct-evidence validator
```

- 커밋된 `outputs/godot-rag-sqlite/godot-rag.sqlite3`를 수집 산출물과
  검색 실행의 단일 기준 데이터로 사용한다.
- lexical 후보는 SQLite FTS5로 줄이고 Node에서 실제 Okapi BM25 식으로
  점수를 계산한다.
- embedding은 같은 SQLite의 `record_embeddings`에서 읽어 Node에서 cosine
  similarity를 계산한다.
- 임베딩과 리랭커는 기본적으로 NVIDIA hosted API 모델을 사용하며 환경변수로
  다른 호환 엔드포인트와 모델을 지정할 수 있다.
- validator는 최종 후보를 한 줄씩 검사하고 `예` 또는 `아니오` 원시 응답을
  후보의 테이블과 ID에 연결해 남긴다.
- 특정 문서 경로나 특정 Godot 단어 목록은 등록하지 않는다. 세 테이블의
  스키마 필드만 검색 문서 어댑터로 정의한다.

## 8520 도구와의 경계

`http://127.0.0.1:8520/`의 `Qwen Validation Debugger`는 50개 합성 E2E 항목,
공통문법/Godot 3/Godot 4 분리, 관련/무관 JSONL 생성과 교차 검증을 담당한다.
이 도구는 그 테스트 하네스를 복제하지 않고 실제 Retriever의 F 전략 실행
단계만 담당한다.

## 초기 설정

실제 값은 `.env` 또는 셸 환경변수에만 둔다.

```bash
export NVIDIA_API_KEY='...'
export F_STRATEGY_VALIDATOR_ENDPOINT='https://.../v1/chat/completions'
export F_STRATEGY_VALIDATOR_MODEL='...'
export F_STRATEGY_VALIDATOR_API_KEY='...'
```

세 테이블의 검색 문서를 커밋된 SQLite에 임베딩한다.

```bash
npm run source-flow:f-strategy:index
```

인덱서는 기본 512개 레코드씩 SQLite를 읽고, 변경된 레코드만 API 배치로
전송한다. 메모리 사용량을 조절해야 하면 `F_STRATEGY_INDEX_PAGE_SIZE`로
페이지 크기를 바꿀 수 있다.

도구를 실행한다.

```bash
npm run source-flow:debug
```

기본 주소는 `http://127.0.0.1:8510/`이다. 별도 DB URL은 받지 않는다.
화면에는 커밋된 SQLite의 스키마 버전, 데이터 리비전, 레코드 수와 임베딩
수가 표시된다. API 키를 서버 환경변수로 설정하지 않았다면 로컬 화면에
입력할 수 있으며, 입력한 키는 API 응답이나 단계 로그에 포함하지 않는다.

## 단계 로그

F 전략 실행 결과에는 다음 값이 분리되어 나온다.

```text
BM25: score, rank, matched terms
embedding: similarity, rank, model, vector dimensions
union: source flags, fusion score, rank
reranker: score, old/new rank
validator: table, candidate ID, 예/아니오, raw response, format validity
final: validator가 예로 승인한 JSONL
```

임베딩 인덱스나 provider 설정이 없으면 해당 단계를 성공으로 가장하지 않고
`skipped` 또는 `failed`와 이유를 표시한다.
