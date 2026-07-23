# Godot RAG SQLite snapshot

`Markdown -> JSONL Converter`가 만든 세 데이터 역할을 하나의 이식 가능한 SQLite 파일로 묶는 산출물이다.

- `docs_chunks`: 공식문서 설명과 코드 조각
- `api_mapping`: Godot 버전 간 API 대응 관계
- `label_prototypes`: 검증 라벨 프로토타입
- `record_provenance`: JSONL 레코드와 원문 Markdown의 URL, 도메인, SHA-256 대조 결과
- `source_documents`: `pages.zip`에 보관된 원문 문서와 변환 상태
- `*_fts`: SQLite FTS5 기반 텍스트 검색 인덱스
- `record_embeddings`: F 전략이 사용하는 embedding 모델, 차원, 레코드 내용 SHA-256과 Float32 벡터

## SQLite를 먼저 사용한 이유

수집된 JSONL을 Git에 올리는 방법으로 SQLite 파일과 벡터 DB 덤프를 비교했다. 현재 JSONL은 전체 1,570개 원문을 모두 변환하기 전의 중간 데이터이며, 중복 ID와 원문 SHA 불일치도 계속 검증해야 한다.

벡터 DB 덤프는 embedding 모델, 벡터 차원, 인덱스 형식과 사용하는 DB 구현에 종속된다. 수집 결과나 embedding 모델이 바뀌면 덤프를 다시 만들어야 하고, 원본 JSONL과 원문 대조 결과를 확인하기 위한 별도 자료도 필요하다.

SQLite는 별도 서버와 접속 문자열 없이 하나의 파일로 원본 레코드, 세 테이블, 원문 provenance와 FTS5 인덱스를 함께 보관할 수 있다. 따라서 현재 단계에서는 다음 목적으로 SQLite를 사용한다.

- 8501 수집 결과를 시점별 산출물로 고정한다.
- JSONL 레코드마다 원문 파일, URL과 SHA-256 대조 결과를 함께 보관한다.
- Git에서 동일한 데이터 스냅샷을 공유하고 로컬에서 바로 검사한다.
- lexical 검색과 데이터 품질을 FTS5로 바로 확인한다.
- embedding을 같은 파일에 저장하고 레코드 내용 SHA-256이 바뀐 항목만 다시 생성한다.

처음에는 이 SQLite를 수집 산출물로만 두고 F 전략 실행은 PostgreSQL을 계속 사용했다. 그 구조에서는 같은 JSONL 변경을 두 저장소에 따로 반영해야 하므로 Git에 올라간 데이터와 실제 검색 데이터가 달라질 수 있었다. 현재는 Source Flow Debugger의 FTS5 검색과 embedding 조회도 이 파일을 직접 사용하며, PostgreSQL 복제본을 따로 유지하지 않는다.

현재 규모는 세 테이블을 합쳐 수천 레코드 수준이므로 FTS5 후보 검색과 Node cosine similarity로 검증하기에 충분하다. 데이터 규모가 커져 ANN 인덱스가 필요해지면 SQLite를 단일 기준 데이터로 유지한 채 벡터 인덱스를 파생 산출물로 다시 만들 수 있다.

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

embedding은 아래 명령으로 같은 SQLite에 기록한다. 스냅샷을 다시 만들 때 레코드 내용 SHA-256과 모델이 같은 벡터는 보존되고, 내용이 달라진 항목만 다음 인덱싱 대상이 된다.

```bash
export NVIDIA_API_KEY='...'
npm run source-flow:f-strategy:index
```

## 원문 대조

1. `pages.zip`의 `pages/*.md`를 순회한다.
2. Markdown 상단의 `# Source:` URL에서 원문 URL과 도메인을 읽는다.
3. 압축파일 안의 실제 Markdown 바이트로 SHA-256을 계산한다.
4. JSONL의 `source_file`, `source_sha256`, `source_url`과 대조한다.
5. 결과를 `record_provenance.verification_status`와 `manifest.json`에 기록한다.

현재 파일은 전체 수집 완료 전의 중간 스냅샷이다. 8501 수집기가 남은 문서를 완료하면 같은 명령으로 다시 생성한다.

## 검색과 원문 정합성 감사

커밋된 SQLite가 원문과 맞고 검색 후보를 제대로 반환하는지는 아래 명령으로 다시 확인한다.

```bash
npm run source-flow:sqlite:audit
```

이 감사는 SQLite 무결성과 외래 키, 세 테이블과 FTS5 행 수, 1,570개 원문 Markdown의 SHA-256, 검색 결과의 provenance를 확인한다. 검색어는 특정 문법이나 문서 경로를 등록하지 않고 각 레코드의 검색 필드에서 희소 토큰을 자동으로 골라 만들며, 표본 레코드가 BM25 상위 10개 안에 다시 검색되는지도 측정한다. `verified`가 아닌 레코드는 FTS5와 embedding 후보에서 제외된다.

`record_embeddings`가 비어 있으면 이 명령은 lexical 검색 검증 결과와 함께 전체 F 전략이 아직 준비되지 않았다고 별도로 표시한다. 실제 embedding, reranker와 Qwen validator까지 연결하는 E2E는 해당 인덱스와 외부 모델 endpoint가 준비된 뒤 진행한다.
