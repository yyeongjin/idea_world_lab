# Source Flow Debugger

`Source Flow Debugger`는 확장된 Godot 소스에서 raw `chunkText`를 만들고 검색
단계별 결과를 확인하는 로컬 도구다.

## 하이브리드 검색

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
이 도구는 그 테스트 하네스를 복제하지 않고 실제 Retriever의 하이브리드 검색
단계만 담당한다.

## 초기 설정

실제 값은 `.env` 또는 셸 환경변수에만 둔다.

```bash
export NVIDIA_API_KEY='...'
export HYBRID_RETRIEVAL_VALIDATOR_ENDPOINT='https://.../v1/chat/completions'
export HYBRID_RETRIEVAL_VALIDATOR_MODEL='...'
export HYBRID_RETRIEVAL_VALIDATOR_API_KEY='...'
```

세 테이블의 검색 문서를 커밋된 SQLite에 임베딩한다.

```bash
npm run source-flow:hybrid-index
```

인덱서는 기본 512개 레코드씩 SQLite를 읽고, 변경된 레코드만 API 배치로
전송한다. 메모리 사용량을 조절해야 하면 `HYBRID_RETRIEVAL_INDEX_PAGE_SIZE`로
페이지 크기를 바꿀 수 있다.

도구를 실행한다.

```bash
npm run source-flow:debug
```

기본 주소는 `http://127.0.0.1:8510/`이다. 별도 DB URL은 받지 않는다.
화면에는 커밋된 SQLite의 스키마 버전, 데이터 리비전, 레코드 수와 임베딩
수가 표시된다. API 키를 서버 환경변수로 설정하지 않았다면 로컬 화면에
입력할 수 있으며, 입력한 키는 API 응답이나 단계 로그에 포함하지 않는다.

## Hugging Face Source Bucket

저장소 원본은 커밋된 SQLite와 분리해 Hugging Face Storage Bucket에 둘 수
있다. Python SDK 브리지가 버킷을 읽고, 화면에서 선택한 텍스트 파일만 기존
`Expanded Source` 형식으로 전달한다. 파일은 이 과정에서 로컬 저장소에
복제하지 않으며, 기존 청킹·검색·검증 흐름은 그대로 사용한다.

SDK 의존성을 설치한다.

```bash
python3 -m pip install -r tools/source-flow-debugger/requirements.txt
```

8510 화면의 `Hugging Face Source Bucket`에서 다음 순서로 사용한다.

1. `namespace/bucket-name` 형식의 Bucket ID와 필요한 경우 Prefix를 입력한다.
2. private bucket이면 읽기 권한이 있는 토큰을 `HF Token` 입력란에 넣는다.
3. `Browse`로 디렉토리를 한 단계씩 탐색한다.
4. 작업할 디렉토리를 선택하고 `Not started`, `Incomplete`, `Completed` 중 하나로
   상태를 기록한다.
5. `List selected directory files`로 선택 디렉토리의 파일을 읽고, 분석할 파일만
   선택한다.
6. `Load selected source`를 누르면 선택 파일이 기존 소스 분석기로 전달된다.

마지막으로 사용한 버킷, 선택 디렉토리와 세 가지 작업 상태는
`~/.local/share/idea-world-lab/source-flow-debugger-state.sqlite3`에 저장한다.
이 실행 상태 DB는 커밋된 RAG SQLite와 분리되어 저장소 변경을 만들지 않으며,
HF 토큰은 저장하지 않는다. 한 버킷에서는 하나의 디렉토리만 현재 작업 대상으로
선택할 수 있고 다른 디렉토리의 상태 기록은 그대로 유지된다.

입력한 토큰은 브라우저 저장소, API 응답, 로그에 기록하지 않는다. 서버는
토큰을 Python SDK 프로세스의 표준 입력으로만 전달하며 명령 인자에 넣지
않는다. 파일 하나는 2MB, 한 번에 200개, 전체 3.5MB까지 읽는다. UTF-8
텍스트가 아니거나 제한을 넘은 파일은 소스에 포함하지 않는다.

버킷 경로는 다음처럼 저장소, 저장소 이름, 고정 커밋을 분리한다.

```text
repositories/<owner>/<repository>/<commit-sha>/...
```

원격 적재 대상은 공개 저장소에서 MIT로 배포되는 소스 코드로 제한한다.
장면, 스크립트, 설정, 문서와 라이선스 문서는 유지하고, 별도 라이선스가
적용될 수 있는 이미지, 로고, 음원, 폰트, 3D 모델과 Godot import/cache 파일,
`.git` 이력 및 인증정보는 적재하지 않는다. 각 고정 커밋 디렉터리의
`_SOURCE_MANIFEST.json`에는 출처, 선별 기준, 제외 사유별 수량과 포함 파일의
SHA-256을 기록한다.

2026년 8월 3일에는 다음 저장소의 MIT 소스를 고정 커밋 단위로 적재했다.

- [`Whimfoome/godot-FirstPersonStarter`](https://github.com/Whimfoome/godot-FirstPersonStarter): `893db99a10eedadbd8189c040fb4d41fdf6ca46a`
- [`GDQuest/godot-steering-ai-framework`](https://github.com/GDQuest/godot-steering-ai-framework): `9d7cf0deff805d8f2a5316c33f3c85cffa3376a7`
- [`Maaack/Godot-Game-Template`](https://github.com/Maaack/Godot-Game-Template): `f1c814420ff38266348262b1e68d4662793b39d1`
- [`lampe-games/godot-open-rts`](https://github.com/lampe-games/godot-open-rts): `a628ad3bb6a9a903587a181a7ee3300dbf735e81`
- [`gdquest-demos/godot-open-rpg`](https://github.com/gdquest-demos/godot-open-rpg): `19bd328fae9e4b534d3bb6db380a3d871d6ea58f`

기존 전체 스냅샷 3,114개 파일은 삭제하고 라이선스 검토 결과에 따라 다시
선별했다. 원격에는 매니페스트를 포함해 총 1,170개 파일,
3,843,517바이트가 확인됐다. 저장소별 파일 수는
`godot-FirstPersonStarter` 15개, `godot-steering-ai-framework` 97개,
`Godot-Game-Template` 291개, `godot-open-rts` 230개,
`godot-open-rpg` 537개다. 금지한 자산 확장자가 원격에 없는지 확인한 뒤
업로드에 사용한 로컬 임시 사본을 삭제했다. 이 중
`godot-FirstPersonStarter`의 `project.godot`를 버킷에서 다시 읽어 기존
분석기에 전달했을 때 21개 청크가 생성되는 것도 확인했다.

## 단계 로그

하이브리드 검색 실행 결과에는 다음 값이 분리되어 나온다.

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

### 저장된 검색 실행 다시 보기

`Saved Retrieval Capture`는
`outputs/source-flow-reports/2026-08-11-bucket-retrieval`에 저장된 압축
레코드를 직접 읽는다. 저장소와 청크 번호를 선택하면 당시의 `chunkText`,
BM25, embedding, union, reranker 단계 데이터와 최종 `retrievalJsonl`을
재검색 없이 복원한다. 마지막으로 연 저장소와 청크 번호는 로컬 상태 SQLite에
저장되어 새로고침 뒤에도 유지된다.

이 레코드는 이후 Qwen 일괄 검증에서 `chunkText + retrievalJsonl` 입력으로
그대로 사용할 수 있다. 이 경우 임베딩 검색과 reranker를 다시 호출하지 않고,
Qwen 판정만 별도 결과로 저장한다.

`Run current source retrieval audit`는 현재 소스의 모든 청크를 Qwen 없이
BM25, embedding, union, reranker까지 실행한다. 반환 후보는 SQLite에서 다시
조회해 레코드 존재 여부, `verified` provenance와 원문 JSON 일치 여부를
청크별 결과에 함께 기록한다. 이 검사는 저장 정합성을 확인할 뿐, 반환되지
않은 관련 문서까지 찾았다는 검색 품질 증명은 아니다. 한 요청은 최대 200개
청크와 기본 30분 실행 시간으로 제한하며, 화면에서 진행 중인 감사를 취소할
수 있다. 전체 결과는 요약을 먼저 표시하고 청크별 후보는 필요한 항목만 펼쳐
확인한다.

### qrels 검색 품질 평가

검색 품질은 SQLite 3,400개를 청크마다 사람이 다시 읽었다고 가정하지 않고,
고정 정답표인 qrels로 평가한다. GUI에서 소스 검색 감사를 실행하면 다음 두
파일을 내려받을 수 있다.

- `source-flow-retrieval-audit.json`: BM25, embedding, union, reranker의 실제
  순위와 점수를 포함한 원시 실행 결과
- `source-flow-retrieval-qrels.json`: 모든 단계의 상위 후보를 합친 판정 풀

판정 풀의 각 쿼리는 원본 라인 이동에 영향받지 않도록 소스 경로, 청크 종류,
청크 본문으로 만든 `chunkId`를 사용한다. 각 후보의 `relevance`는 다음처럼
사람이 판정한다.

```text
0: 관련 없거나 오해를 유발하는 문서
1: 배경 설명
2: 직접 근거
3: 버전을 결정할 수 있는 직접 근거
```

모든 후보를 판정하기 전에는 `judgmentStatus`를 `partial`로 둔다. 판정을 마친
쿼리만 `complete`로 바꾸며, 근거가 전혀 없는 청크는 후보를 모두 0으로
판정한다. `partial` 쿼리는 집계에서 제외된다. 완성한 qrels를 GUI의
`Load qrels`로 불러오고 같은 소스를 다시 실행하면 단계별 `Recall@5/10/80`,
`Precision@5`, `MRR@10`, `nDCG@10`, 근거 없음 오탐률을 표시한다.
새 검색 실행이 기존 qrels에 없는 후보를 반환한 쿼리도 지표 집계에서 제외하며,
새 판정 풀을 내려받아 해당 후보를 판정한 뒤 다시 평가해야 한다.

저장한 감사 결과는 CLI에서도 같은 방식으로 다시 계산할 수 있다.

```bash
npm run source-flow:retrieval:evaluate -- \
  --run outputs/source-flow-reports/run.json \
  --qrels outputs/source-flow-reports/qrels.json \
  --out outputs/source-flow-reports/evaluation.json
```

빈 형식은 [qrels.example.json](qrels.example.json)에 있다. 검색 알고리즘을
비교할 때는 동일한 소스 커밋, SQLite 스냅샷과 qrels를 유지해야 한다.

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
검사했다. 4분류 validator를 포함한 전체 하이브리드 검색은 엔드포인트와
embedding 인덱스를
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
