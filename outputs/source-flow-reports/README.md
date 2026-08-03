# Source Flow Retrieval Reports

이 디렉터리는 Source Flow Debugger가 실제 소스 청크로 검색한 결과와 SQLite
대조 결과를 보존한다. 보고서에 API 키나 provider 응답 인증 정보는 기록하지
않는다.

각 실행 파일에는 다음 정보가 들어간다.

- 사용한 외부 저장소, 커밋, 프로젝트와 파일 목록
- 소스 파일 및 청크 수
- 청크 원문과 SHA-256
- 청크별 BM25 상위 10개 후보의 테이블, ID, 순위, 점수와 출처
- 반환 후보가 SQLite에 존재하는지, provenance가 검증됐는지, 반환된
  `raw_json`이 저장 레코드와 같은지에 대한 전수 대조 결과
- 검색 품질을 다시 살펴봐야 하는 사례와 해당 SQLite JSONL 원문
- embedding, reranker와 Qwen validator를 실행하지 못했을 때 그 이유

상위 후보만 보고 검색 성공으로 판정하지 않는다. 데이터 정합성, 검색 순위,
구조 후보의 적용 가능성과 validator 결과를 별도 단계로 기록한다.

## 실행 기록

- [2026-07-28 hexagonal_map 검색 결과](2026-07-28-hexagonal-map-retrieval.json)
- [2026-08-03 FirstPersonStarter 전체 저장소 검색 raw 결과](2026-08-03-first-person-starter-full-retrieval.json):
  Godot 소스 12개에서 생성된 154개 청크의 F 전략 결과 770건과 SQLite
  `raw_json` 대조 결과를 그대로 보존한다.
- [2026-08-03 저장소별 예외 검색 원시 데이터](2026-08-03-repository-exception-retrieval.json):
  다섯 저장소의 예외 청크, 최종 후보 전체 레코드, 단계별 순위와 점수,
  provenance, SQLite 직접 검색의 모든 반환 행을 보존한다. embedding 벡터
  본문은 제외하고 차원과 바이트 길이만 기록한다.
