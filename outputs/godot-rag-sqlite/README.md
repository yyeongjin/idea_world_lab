# Godot RAG SQLite snapshot

`Markdown -> JSONL Converter`가 만든 세 데이터 역할을 하나의 이식 가능한 SQLite 파일로 묶는 산출물이다.

- `docs_chunks`: 공식문서 설명과 코드 조각
- `api_mapping`: Godot 버전 간 API 대응 관계
- `label_prototypes`: 검증 라벨 프로토타입
- `record_provenance`: JSONL 레코드와 원문 Markdown의 URL, 도메인, SHA-256 대조 결과
- `source_documents`: `pages.zip`에 보관된 원문 문서와 변환 상태
- `*_fts`: SQLite FTS5 기반 텍스트 검색 인덱스

## SQLite를 먼저 사용한 이유

현재 JSONL은 전체 1,570개 원문을 모두 변환하기 전의 중간 데이터이며, 중복 ID와 원문 SHA 불일치도 계속 검증해야 한다. 이 단계에서 PostgreSQL 서버 상태에 데이터를 먼저 고정하면 스냅샷을 재현하거나 다른 환경에서 원문 대조 결과를 확인하기가 번거롭다.

SQLite는 별도 서버와 접속 문자열 없이 하나의 파일로 세 테이블, 원문 provenance와 FTS5 인덱스를 함께 보관할 수 있다. 따라서 현재 단계에서는 다음 목적으로 SQLite를 사용한다.

- 8501 수집 결과를 시점별 산출물로 고정한다.
- JSONL 레코드마다 원문 파일, URL과 SHA-256 대조 결과를 함께 보관한다.
- Git에서 동일한 데이터 스냅샷을 공유하고 로컬에서 바로 검사한다.
- F 전략에 넣기 전 lexical 검색과 데이터 품질을 FTS5로 확인한다.

F 전략의 `BM25 + embedding + reranker + Qwen direct-evidence validator` 흐름 자체를 SQLite 전용으로 바꾼 것은 아니다. 현재 SQLite는 이 흐름에 공급할 입력 데이터와 lexical 검색 스냅샷이며, embedding 벡터와 온라인 reranker 실행 경로는 기존 PostgreSQL·pgvector 구현에 남아 있다.

`godot-rag.sqlite3`와 `manifest.json`은 아래 빌더로 다시 만들 수 있다. 입력 경로는 실행 시 전달하므로 특정 Mac 경로나 문서 파일 목록을 코드에 등록하지 않는다.

```bash
python3 outputs/godot-rag-sqlite/build_sqlite.py \
  --jsonl-root /path/to/work/web_jsonl \
  --source-archive /path/to/pages.zip \
  --state /path/to/work/web_state/state.json \
  --output outputs/godot-rag-sqlite/godot-rag.sqlite3 \
  --manifest outputs/godot-rag-sqlite/manifest.json
```

빌더는 `state.json`에서 파일별 변환 상태만 읽는다. API 주소, API 키, 데이터베이스 접속 문자열과 로컬 절대 경로는 SQLite나 manifest에 저장하지 않는다.

## 원문 대조

1. `pages.zip`의 `pages/*.md`를 순회한다.
2. Markdown 상단의 `# Source:` URL에서 원문 URL과 도메인을 읽는다.
3. 압축파일 안의 실제 Markdown 바이트로 SHA-256을 계산한다.
4. JSONL의 `source_file`, `source_sha256`, `source_url`과 대조한다.
5. 결과를 `record_provenance.verification_status`와 `manifest.json`에 기록한다.

현재 파일은 전체 수집 완료 전의 중간 스냅샷이다. 8501 수집기가 남은 문서를 완료하면 같은 명령으로 다시 생성한다.
