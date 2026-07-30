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
  -> retrieval result
  -> optional Qwen direct-evidence validator
```

- 커밋된 `outputs/godot-rag-sqlite/godot-rag.sqlite3`를 수집 산출물과
  검색 실행의 단일 기준 데이터로 사용한다.
- lexical 후보는 SQLite FTS5로 줄이고 Node에서 실제 Okapi BM25 식으로
  점수를 계산한다.
- embedding은 같은 SQLite의 `record_embeddings`에서 읽어 Node에서 cosine
  similarity를 계산한다.
- 임베딩과 리랭커는 기본적으로 NVIDIA hosted API 모델을 사용하며 환경변수로
  다른 호환 엔드포인트와 모델을 지정할 수 있다.
- validator는 최종 후보를 한 줄씩 검사하고 `Godot 3`, `Godot 4`,
  `관련 없음`, `근거 부족` 중 하나를 후보의 테이블과 ID에 연결해 남긴다.
- 검색 질의에는 raw `chunkText`만 사용한다. 파일명과 청크 종류는 보고서의
  출처 정보로만 남기며 검색 점수에 넣지 않는다.
- Qwen에는 원본 청크와 검색된 JSONL 한 줄만 전달한다.
- 연결된 구조 토큰은 FTS5 구문 후보로 우선 사용하고, `api_mapping`의
  `negative_patterns`는 검색 점수가 아니라 validator 거절 근거로만 사용한다.
- `api_mapping`과 `label_prototypes`는 양성 근거 필드가 원본 청크와 직접
  일치할 때만 BM25 후보로 남긴다.
- 청크에서 동적으로 추출한 완전한 구조 식별자가 JSONL의 식별 필드와 정확히
  일치하면 lexical guard로 보존한다. 특정 Godot 문법명이나 API명 목록은
  사용하지 않는다.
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
validator: table, candidate ID, 4분류 결과, raw response, format validity
retrieval: reranker까지 완료된 JSONL
validated: validator가 관련 근거로 분류한 JSONL
```

임베딩 인덱스나 provider 설정이 없으면 해당 단계를 성공으로 가장하지 않고
`skipped` 또는 `failed`와 이유를 표시한다. 이때도 BM25 결과는 별도로
노출되며 Qwen이 없어도 검색 단계와 SQLite 원문 정합성을 검사할 수 있다.
BM25 또는 union fallback 자체가 정상 실행됐으면 retrieval은 완료로 기록하고,
실행하지 못한 embedding이나 reranker는 `degraded`, `skippedStages`,
`failedStages`로 따로 구분한다. retrieval-only 요청에서는 validator를 실패로
표시하지 않고 명시적으로 생략했다고 기록한다.

`Run current source retrieval audit`는 현재 소스의 모든 청크를 Qwen 없이
BM25, embedding, union, reranker까지 실행한다. 반환 후보는 SQLite에서 다시
조회해 레코드 존재 여부, `verified` provenance와 원문 JSON 일치 여부를
청크별 결과에 함께 기록한다. 한 요청은 최대 200개 청크와 기본 30분 실행
시간으로 제한하며, 화면에서 진행 중인 감사를 취소할 수 있다. 전체 결과는
요약을 먼저 표시하고 청크별 후보는 필요한 항목만 펼쳐 확인한다.

## 실제 프로젝트 검색 검사

2026년 7월 23일에는 MIT 라이선스의
[`godotengine/godot-demo-projects`](https://github.com/godotengine/godot-demo-projects)
커밋 `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0`에서
`2d/hexagonal_map` 프로젝트를 사용했다.

GUI에서 `project.godot`, `map.tscn`, `tileset.tres`,
`tileset_edit.tscn`, `troll.gd`, `troll.tscn`을 134개 청크로 나누고
커밋된 SQLite를 검색했다.

- `project.godot` 애플리케이션 청크에서 `Manually editing project.godot`
  문서가 상위 5개 안에 포함됐다.
- 이동 함수 청크에서 2D 이동, `CharacterBody2D`와 물리 이동 문서가 상위
  결과에 포함됐다.
- 클래스 선언 청크의 `api_mapping`은 직접 맞는
  `KinematicBody2D -> CharacterBody2D` 한 건만 반환했다.
- 직접 맞는 `label_prototypes`가 없는 이동 함수 청크는 0건을 반환했다.

이 실행에서는 Qwen 엔드포인트가 임시 중단되어 lexical/BM25 검색까지만
검사했다. 4분류 validator와 전체 F 전략은 엔드포인트와 embedding 인덱스를
준비한 뒤 같은 프로젝트로 다시 실행한다.

134개 전체 청크의 상위 후보, SQLite 원문 대조와 순위 문제는
[실제 소스 검색 보고서](../../docs/ko/observations/2026-07-28-source-flow-retrieval-audit.md)와
[기계 판독 결과](../../outputs/source-flow-reports/2026-07-28-hexagonal-map-retrieval.json)에
기록한다.

2026년 7월 30일에는 `project.godot`의 여러 설정을 한 섹션 청크에 함께
넣지 않고, 원문 설정 항목 단위의 `project_entry` 청크로 나누도록 개선했다.
특정 설정명 목록은 두지 않고 최상위 설정 항목의 구조만 사용한다. 같은 실제
파일 6개는 146개 청크가 되었고, 전체 retrieval audit에서 146개를 모두
처리했다. BM25, embedding, union, reranker의 실패나 생략은 없었으며,
반환된 SQLite 후보의 레코드 존재 여부, provenance와 원문 JSON도 모두
일치했다.

Qwen 검증에는 원본 청크에서 기계적으로 추출한 `SOURCE_TOKEN_SET`을 함께
전달하고, 후보 payload의 `api_symbols`를 원본 코드로 오인하지 않도록 경계를
명시했다. 실제 `[gd_scene ...]` 헤더가 검색한 무관 클래스 문서 5개는 모두
거절했고, `extends CharacterBody2D` 청크에서는 클래스 자체 문서만 채택하고
별도 절차를 다루는 튜토리얼 4개는 거절했다.
