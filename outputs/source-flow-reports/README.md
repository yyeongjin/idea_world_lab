# Source Flow Retrieval Reports

이 디렉터리는 Source Flow Debugger가 실제 소스 청크로 검색한 결과와 SQLite
대조 결과를 보존한다. 보고서에 API 키나 provider 응답 인증 정보는 기록하지
않는다.

완료된 검색 품질 감사 파일에는 다음 정보가 들어간다.

- 사용한 외부 저장소, 커밋, 프로젝트와 파일 목록
- 소스 파일 및 청크 수
- 청크 원문과 SHA-256
- 청크별 하이브리드 검색 상위 후보의 테이블, ID, 순위, 점수와 출처
- 하이브리드 검색 실행 직후 SQLite 전체를 새로 읽은 횟수와 레코드 수
- SQLite 전수 검색에는 있었지만 하이브리드 검색 랭킹권에서 밀린 레코드
- 누락 판단에 사용한 SQLite 레코드의 provenance와 실제 `raw_json` 전체
- embedding, reranker와 Qwen validator를 실행하지 못했을 때 그 이유

반환 레코드와 SQLite 원문이 같다는 사실만으로 검색 성공을 판정하지 않는다.
관련 레코드가 SQLite에 있었지만 하이브리드 검색 순위에서 밀렸는지 별도로
확인한다. 여기서 하이브리드 검색은 `bm25`, `embedding`, reciprocal-rank-fusion
`union`, `reranker` 단계와 선택적 Qwen validator를 순서대로 실행하는 흐름이다.
누락을 주장할 때는 레코드 ID만 쓰지 않고 실제 `raw_json`도 함께 보존한다.

## 실행 기록

- [2026-07-28 hexagonal_map 검색 결과](2026-07-28-hexagonal-map-retrieval.json)
- [2026-08-03 FirstPersonStarter 전체 저장소 검색 raw 결과](2026-08-03-first-person-starter-full-retrieval.json):
  Godot 소스 12개에서 생성된 154개 청크의 하이브리드 검색 결과 770건과 SQLite
  `raw_json` 대조 결과를 그대로 보존한다.
- [2026-08-03 FirstPersonStarter 청크별 SQLite 전수 재조회 결과](2026-08-03-first-person-starter-full-sqlite-audit.json):
  당시 진단 산출물이다. 청크별 `full_bm25_scored_records` 합계가 문서에 처음
  기록한 전수 점수화 수와 일치하지 않고 재생성 코드도 없어, 공식 검색 품질
  벤치마크나 의미 적합성 전수 판정으로 사용하지 않는다.
  154개 청크마다 하이브리드 검색 실행 직후 SQLite 원문 3,400개와 임베딩
  3,399개를
  다시 읽은 결과, 공동 순위, 확정하지 않은 후보의 제외 사유와 누락 레코드의
  실제 `raw_json`을 보존한다.
- [2026-08-03 저장소별 예외 검색 원시 데이터](2026-08-03-repository-exception-retrieval.json):
  다섯 저장소의 일부 예외 청크와 후보를 보존한 미완료 산출물이다. 청크마다
  SQLite 전체를 다시 읽은 결과가 아니므로 검색 품질 성공이나 누락의 근거로
  사용하지 않는다.
