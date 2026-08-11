# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> `idea_world`를 만들기 위해 Godot, 데이터 수집, 도구 제작을 실험하고 기록하는 개인 랩.

## 저장소 방향

처음에는 게임을 만드는 저장소로 시작했다. 귀농 시뮬레이션처럼 현실에서 해보고 싶었던 장면을 게임 안에서 구현하고 싶었다.

지금은 그 과정이 Godot을 더 잘 이해하고, Godot 코드를 설명하고 고치고 변환하는 도구를 만들어보는 쪽으로 넓어졌다. 결국에는 그 경험과 도구를 바탕으로 내가 만들고 싶은 `idea_world`도 만들고 싶다.

그래서 이 저장소는 `idea_world_lab`에 가깝다. 떠오르는 아이디어를 그냥 흘려보내는 곳이라기보다, `idea_world`를 만들기 위해 필요한 실험, 회고, 아키텍처, 데이터 수집, 모델 학습 준비, 게임 제작 방향을 그때그때 남기는 작업 공간이다.

다만 완성된 제품처럼 보이기 위한 저장소는 아니다. 실패한 실험과 흔들린 판단까지 포함해서, 내가 어떤 방식으로 생각하고 고쳐나갔는지를 남기는 공간이다.

## 프로젝트 성격

이 프로젝트는 Godot 문서를 단순히 긁어온 RAG 예제로 끝내고 싶지는 않다. 공식문서 기반으로 자료를 수집하고, 원문을 보존하고, 테이블 역할을 분리하고, 근거를 매칭하고, 검증기를 붙이고, 디버거로 실패를 확인하는 제작 흐름을 기록하고 있다.

저장소 안의 Godot 공식문서와 외부 에셋은 원 라이선스를 따르며 별도 고지한다. 그 외의 회고, 다이어그램, 스크린샷, 검증 흐름, 설명 순서, 도구 설계 기록은 직접 작성한 작업물이다.

이 프로젝트는 추상적인 RAG 개념 자체를 독점하려는 것이 아니다. 오픈소스 생태계 안에서 배우고 공유하되, 내가 직접 겪은 실패 기록과 설계 흐름의 출처와 맥락은 분명히 남기려 한다.

라이선스와 외부 자료 출처는 [LICENSE](LICENSE)와 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)에 따로 정리한다.

## 원래 만들고 싶었던 게임

처음 떠올린 게임은 귀농 시뮬레이션이었다. 스타듀밸리에서 느꼈던 평온함, 농장에서 차분하게 생활하는 감각, 현실에서는 당장 하기 어려운 삶을 게임 안에서 구현하고 싶었다.

지금은 게임 제작 자체보다 그 게임을 더 잘 만들기 위한 Godot 모델과 도구를 먼저 만들고 있다. 방향이 사라진 것이 아니라, 게임을 만들기 위한 기반 작업으로 넓어진 상태다.

## 현재 관심사

- Godot 공식문서 수집과 JSONL 변환
- Godot 3 -> Godot 4 마이그레이션 근거 정리
- Godot 코드 설명/변환용 데이터셋 설계
- Retriever, Validator, LLM 호출 흐름 실험
- 나중에 게임 제작에 다시 연결할 수 있는 도구와 모델 만들기

## 개발/자동화 흐름

- **LLM**: Qwen 3.6 35B 기반 실험. Godot 문서 분류, 코드 설명, 마이그레이션 데이터 생성 흐름을 검증 중
- **AI PR 리뷰**: CodeRabbit GitHub App과 별도로, qwen-code 쪽 workflow를 가져와 내 입맛에 맞게 커스텀해서 PR에 남기는 흐름을 실험 중
- **AI PR 리뷰 API**: 처음에는 비용 문제로 멈췄지만, OpenRouter free tier에서 openai/gpt-oss-120b:free를 활용하는 경로로 변경해서 재시도 중
- **Static CI**: GitHub Actions + ESLint
- **코드 점수**: CodeFactor A~F 자동 평가
- **에셋**: Sprout Lands, FarmLands, SpriteCook, Kenney 등 무료/CC0 에셋을 검토

## 개발 일지

<details open>
<summary>2026년 8월</summary>

### 2026 년 8 월 11 일

- 청크마다 SQLite 임베딩 3,399개를 다시 읽고 BLOB 디코딩·문서 JSON 파싱·벡터 크기 계산을 반복하던 로컬 cosine 검색 병목을 확인함
- 첫 검색에서 문서와 임베딩을 한 번만 읽어 정규화된 `Float32Array` 인덱스로 캐시하고, 이후 청크는 query 정규화 1회와 dot product만 수행하도록 개선함
- SQLite 파일 크기나 수정 시간이 바뀌거나 임베딩 재색인이 완료되면 캐시를 폐기해, 검색 결과의 정확한 전수 cosine 비교는 유지하면서 반복 CPU·메모리 할당을 줄임
- 실제 3,399개·2,048차원 임베딩 기준 첫 캐시 구성은 약 280ms, 같은 스냅샷의 후속 검색은 약 8.5ms였으며 상위 10개 결과 순서는 동일했음
- Hugging Face Storage Bucket에 고정 커밋별로 저장한 Godot 저장소 5개의 텍스트 파일 1,170개를 전부 불러와 13,710개 청크로 나누고, 각 청크마다 SQLite BM25, 임베딩, 후보 통합, reranker 검색을 끝까지 실행함
- Qwen 엔드포인트를 사용하지 않은 검색 전용 실행으로 저장했으며, 13,710개 청크 모두 reranker까지 완료되어 각 단계의 후보 순위·점수와 최종 상위 5개 JSONL을 저장소별 압축 JSONL로 보존함
- 약 7시간 23분의 전체 실행에서 8510 서버 CPU는 평균 9.76%, 중앙값 0.6%, 95백분위 63.8%, 최대 122%였고, 메모리는 평균 약 361MB, 최대 약 501MB였음
- 동시 검색 8개와 별도 서버 병렬 실행은 CPU 순간 사용량만 높이고 처리량을 떨어뜨려, 실제 전수 검색은 동시 검색 4개로 유지함
- 저장된 13,710행을 다시 전수 검사해 JSON 파싱 실패, 중복 청크, 빈 청크, 잘못된 파일 경로, 누락된 검색 단계, degraded 결과가 모두 0건임을 확인하고, 1.6GB 결과를 약 225MB의 gzip 파일로 무손실 압축함
- 검색 결과 파일은 로컬에 유지하고, 8510에서 로컬 manifest의 저장소 경로를 Hugging Face Bucket 디렉터리와 대조해 처리 상태를 표시하며, 해당 경로를 열면 기존 파일·청크 카드에 저장 당시 검색 결과가 복원되도록 연결함

### 2026 년 8 월 8 일

- 실제 검증 입력은 보통 약 4,000 tokens, 최대 약 10,000 tokens이고 출력은 `예`, `아니오`, `근거 없음` 중 하나이므로, 긴 출력 생성보다 입력 prefill 처리량이 핵심인 워크로드로 다시 정리함
- A100 80GB에서는 Blackwell 전용 NVFP4와 262K context를 사용하지 않고, context를 16,384로 제한한 뒤 Ampere 호환 INT8·GPTQ·AWQ·FP8 W8A16 양자화 후보를 비교하기로 함
- vLLM의 continuous batching, chunked prefill, async scheduling과 throughput mode를 사용하되, A100에서 `max_num_batched_tokens=16384`를 강제하지 않고 약 4,096-token scheduler budget을 기준으로 처리량을 측정하기로 함
- 한 저장소 전체를 합치지 않고 `소스 청크 + 검색된 검증 JSONL`을 독립된 요청으로 유지하며, thinking·vision·speculative decoding은 끄고 출력은 최대 8 tokens로 제한하기로 함
- 최종 양자화와 서버 구성은 같은 입력의 처리량, 응답 지연, GPU 메모리 사용량과 판정 일치율을 비교한 뒤 확정하기로 함: [RunPod A100 vLLM 청크 검증 전환 메모](docs/ko/research-notes/2026-08-08-vllm-runpod-batch-validation.md)

### 2026 년 8 월 3 일

- 7월 21일에 구성한 공식문서 JSONL의 기준 저장소는 현재와 같이 커밋된 SQLite를 사용하고, 임베딩도 `record_embeddings`에 저장하는 흐름을 유지함
- 이번 검토는 앞으로 수집할 실제 Godot 저장소 파일이 늘어나면서 로컬 작업 공간과 Git 저장소가 지나치게 커질 수 있다는 문제를 대상으로 함
- 수집한 저장소 원본 파일을 Hugging Face Storage Bucket에 보관하는 방향을 검토하고, `Source Flow Debugger`에 `huggingface_hub` SDK 기반 원격 소스 연결을 구현함
- 디버거에서 버킷 경로와 파일을 선택하면 필요한 텍스트 파일만 읽어 기존 청킹·검색·검증 흐름으로 전달하며, 전체 저장소를 로컬에 계속 보관하지 않도록 구성함
- 원격 저장 대상은 공개 저장소의 MIT 소스 코드로 제한하고, 별도 라이선스가 적용된 로고·이미지·음원·폰트·3D 모델과 Godot 생성 파일은 제외함
- Godot 저장소 5개를 고정 커밋별 디렉터리로 다시 선별해 Storage Bucket에 소스·설정·문서·라이선스 1,170개 파일을 적재하고, 저장소마다 출처·선별 기준·파일 SHA-256을 기록한 매니페스트를 추가함
- 디버거에서 버킷 디렉터리를 단계별로 선택하고 `시작 전`, `미완료`, `완료` 상태를 별도 로컬 SQLite에 저장해 재실행 후에도 작업 위치와 진행 상태가 유지되도록 구성함
- `FirstPersonStarter` 저장소의 Godot 소스 12개 전체를 154개 청크로 나누고, 청크마다 하이브리드 검색 실행 직후 SQLite 원문 3,400개와 임베딩 3,399개를 다시 전수 조회함. SQLite에는 있었지만 하이브리드 검색 상위 5개에서 밀린 레코드 중 주 식별자가 청크와 직접 일치한 38건을 확정하고, 고유 레코드 11개의 실제 `raw_json`을 보고서에 기록함. 나머지 네 저장소 보고서는 전수 비교가 끝나지 않은 상태에서 검색 품질을 주장하지 않도록 미완료 기록으로 정정함: [FirstPersonStarter](docs/ko/observations/2026-08-03-first-person-starter-retrieval-audit.md), [Steering AI Framework](docs/ko/observations/2026-08-03-steering-ai-framework-retrieval-audit.md), [Game Template](docs/ko/observations/2026-08-03-game-template-retrieval-audit.md), [Open RTS](docs/ko/observations/2026-08-03-open-rts-retrieval-audit.md), [Open RPG](docs/ko/observations/2026-08-03-open-rpg-retrieval-audit.md)
- 현재 SQLite와 임베딩을 바로 원격으로 이전하는 변경은 아니며, 향후 저장소 데이터의 수집 규모와 접근 방식을 확인한 뒤 원격 산출물의 범위를 결정하기로 함

### 2026 년 8 월 1 일

- 검색 엔진용 태그 자동 생성 계획을 폐기하고, 파일명과 카테고리에서 임의로 만들던 태그 표시를 제거함
- 글 본문은 바꾸지 않고, 검색 가치가 낮은 오늘의 키워드 기록을 검색 색인과 sitemap에서 제외하도록 정리함
- Source Flow Debugger에서 실제 Godot 파일 6개를 146개 청크로 나누고, SQLite JSONL 검색 결과의 provenance와 원문을 대조함
- 검색 노출 가치가 있는 URL 891개만 sitemap에 남기고, story 글과 날짜별 묶음 페이지는 `noindex, follow`와 sitemap 제외 대상으로 분리함
- 회고: [docs/ko/retrospectives/2026-08-01.md](docs/ko/retrospectives/2026-08-01.md)

</details>

<details>
<summary>2026년 7월</summary>

### 2026 년 7 월 30 일

- 최근 2달간 데이터 수집과 청크 검색만 계속 지켜본 것 같아 진척도에 대해 극심한 자괴감에 빠졌고, 음 너무 수집만 진행하다 보니 이번 주는 대체적으로 AWS MLA Udemy 영상을 계속 시청했음
- 24일에는 비어 보이던 사이트 첫 화면을 날짜별 개발 일지 목록으로 변경하고, 모바일의 월 목록이 옆으로 늘어서지 않고 접히도록 화면 구조를 보완함
- 28일부터 29일까지는 실제 `hexagonal_map` 파일을 134개 청크로 나눠 SQLite JSONL 검색을 검사하고, BM25 반환 결과와 SQLite 원문 대조 내역을 보고서로 작성함
- 오늘은 데이터 수집과 실제 소스 청크를 기반으로 한 SQLite 검색 결과를 계속 살펴보고, 검색된 JSONL과 SQLite 원문이 서로 맞는지 확인함
- 회고: [docs/retrospectives/2026-07-30.md](docs/ko/retrospectives/2026-07-30.md)

### 2026 년 7 월 23 일

- 검색 결과에서 최신 날짜 아카이브가 사이트 대표 페이지처럼 표시되지 않도록, 도메인 루트를 README 소개를 읽어 보여주는 고정 페이지로 변경함
- 도메인 루트의 사이트명 구조화 데이터, canonical, 언어별 hreflang과 파비콘을 정리해 검색 결과에서 사이트의 출처와 정체성이 더 명확하게 보이도록 개선함
- 날짜 아카이브는 검색 색인과 sitemap에서 제외하고, 실제 개별 글은 문서에서 읽은 제목, 분류와 본문 요약으로 검색 메타데이터가 자동 생성되도록 변경함
- 문서 경로를 직접 등록하지 않고 9개 언어의 모든 개별 글과 sitemap을 검사하는 검색 메타데이터 감사 스크립트를 추가함
- Vercel production 배포를 self-hosted Mac 번역 작업에서 분리하고 GitHub-hosted Actions에서 실행하도록 변경함
- 코드만 변경된 `main`은 즉시 배포하고, README나 docs가 변경되면 다국어 번역 파이프라인이 끝난 뒤 최신 `main`을 자동으로 빌드·배포하도록 구성함
- 커밋된 SQLite와 실제 원문 Markdown 1,570개의 SHA-256, 세 테이블과 FTS5 행 수를 다시 대조하고, 레코드 내용에서 자동으로 만든 질의로 실제 JSONL 검색을 검사함
- `docs_chunks` 60건, `api_mapping` 60건, `label_prototypes` 2건의 동적 표본이 모두 BM25 1위로 다시 검색됐고, SHA-256이 잘못 선언된 `api_mapping` 1건은 검색 후보에서 제외하도록 개선함
- MIT 라이선스의 `godotengine/godot-demo-projects` 저장소 커밋 `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0`에서 `2d/hexagonal_map` 프로젝트를 가져와, Source Flow Debugger GUI에서 실제 파일 6개를 134개 청크로 나눠 SQLite JSONL 검색을 검사함
- 프로젝트 설정 청크에서 `Manually editing project.godot`, 이동 청크에서 2D 이동과 `CharacterBody2D`, 씬 청크에서 `TileMapLayer` 근거가 상위 결과에 포함되는지 확인함
- 구조 테이블은 부정 패턴이나 분해된 일반 단어만 겹친 레코드를 제외하고, 원본 청크와 직접 맞는 `source_api`, `target_api` 또는 프로토타입 근거가 있을 때만 반환하도록 개선함
- Qwen 엔드포인트는 임시 중단된 상태여서 이번 실행에서는 SQLite 검색 결과만 검사했고, Qwen 버전 판정 재시험은 엔드포인트 재개 뒤 이어서 진행해야 함
- 현재 `record_embeddings`는 0건이므로 SQLite lexical/BM25 검색까지 검증했으며, embedding, reciprocal-rank-fusion union, reranker와 Qwen validator를 연결한 전체 하이브리드 검색 E2E는 실제 인덱스 생성 뒤 이어서 확인해야 함
- 회고: [docs/retrospectives/2026-07-23.md](docs/ko/retrospectives/2026-07-23.md)

### 2026 년 7 월 21 일

- Markdown -> JSONL Converter로 공식문서 JSONL 변환 수집량을 1,550개 중 1,422개까지 진행함
- `Qwen Validation Debugger`의 46번부터 50번까지 이어서 실행하고 생성 코드, Godot 3/4 엔진 검사와 JSONL 검증 결과를 확인함
- 50번 디버깅 로그 출력 항목은 공통 코드와 JSONL 검증을 완료했고, 48번 씬 리소스 동적 로딩은 모델이 존재하지 않는 고정 리소스 경로를 생성해 엔진 검사에서 계속 거부됨
- 재시도할 때 직전 엔진 진단을 전달하고, 항목별 문법이나 정답을 직접 등록하지 않은 채 생성 라운드마다 다른 안정적 seed를 사용하도록 디버거를 개선함
- 8501 수집기의 현재 JSONL을 `outputs/godot-rag-sqlite/godot-rag.sqlite3`로 적재하고, `pages.zip`의 1,570개 원문 URL·도메인·SHA-256과 레코드 출처를 대조함
- SQLite에 `docs_chunks`, `api_mapping`, `label_prototypes`, 원문 provenance와 FTS5 검색 인덱스를 구성하고, 전체 수집이 끝나기 전에도 같은 빌더로 스냅샷을 다시 만들 수 있게 함
- 수집된 JSONL을 Git에 올릴 형식으로 SQLite와 벡터 DB 덤프를 비교한 뒤, 원본 레코드와 provenance를 그대로 보존하고 별도 서버 없이 재생성·공유할 수 있는 SQLite를 선택함
- 처음에는 SQLite를 Git에 올리는 기준 산출물로만 추가하고 Source Flow Debugger의 하이브리드 검색은 PostgreSQL을 계속 보게 두어, 같은 JSONL을 SQLite와 PostgreSQL에 따로 반영해야 하는 정합성 문제가 생김
- 이중 관리를 없애기 위해 하이브리드 검색의 기준 데이터와 실행 저장소를 커밋된 SQLite 하나로 통합하고, PostgreSQL 접속 설정과 마이그레이션 경로를 제거함
- BM25 후보는 SQLite FTS5에서 읽은 뒤 Node에서 Okapi BM25로 계산하고, embedding은 같은 SQLite의 `record_embeddings`에 모델·차원·레코드 내용 SHA-256과 Float32 벡터를 함께 저장해 변경된 레코드만 다시 인덱싱하도록 바꿈
- Source Flow Debugger가 별도 DB URL 없이 커밋된 SQLite의 리비전, 레코드 수와 임베딩 수를 직접 확인하고, 저장된 벡터는 Node에서 cosine similarity로 검색하도록 연결함
- 벡터 DB 덤프는 embedding 모델, 차원과 인덱스 구현에 종속되므로 별도 기준 데이터로 두지 않고, 필요하면 같은 SQLite에서 다시 생성하는 파생 인덱스로 구분함

### 2026 년 7 월 18 일

- Markdown -> JSONL Converter로 공식문서 JSONL 변환 수집량을 1,550개 중 1,383개까지 진행함
- `BM25 + embedding + reciprocal-rank-fusion union + reranker + Qwen direct-evidence validator`를 연결하는 하이브리드 검색을 Source Flow Debugger에 구성함
- PostgreSQL 검색 스키마 마이그레이션과 embedding 인덱싱 스크립트를 추가하고, 검색 후보와 reranker 결과를 디버거에서 확인할 수 있게 함
- `Qwen Validation Debugger`의 36번부터 45번까지 합성 데이터 E2E 테스트를 진행함
- 공통 코드 후보도 실제 Godot 3/4 엔진 검사를 모두 통과해야 공통으로 유지하고, 그렇지 않으면 버전별 코드로 분리되도록 확인함
- 생성된 코드와 `docs_chunks`, `api_mapping`, `label_prototypes` JSONL을 각 청크에서 바로 검사하고, Godot 3/4 교차 검증의 기대 결과와 실제 응답이 모두 일치하는지 확인함
- 무관 JSONL은 제목 토큰이 가장 적게 겹치는 테스트 항목에서 생성하고, 코드에 없는 설명 주석과 근거 심볼을 구조 검사에서 거부하도록 개선함
- API 표기에 인자 설명이 포함되어도 실제 대상 코드의 식별자와 호출 구조를 기준으로 검사하도록 개선함
- 항목별 문법이나 정답을 프롬프트에 직접 등록하지 않고, 생성 코드와 JSONL에서 관찰되는 구조만 검사 기준으로 사용함
- 회고: [docs/retrospectives/2026-07-18.md](docs/ko/retrospectives/2026-07-18.md)

### 2026 년 7 월 17 일

- Markdown -> JSONL Converter로 공식문서 JSONL 변환 수집량을 1328개까지 진행함
- 파비콘을 생성함
- SEO 알고리즘을 개선함
- 회고: [docs/retrospectives/2026-07-17.md](docs/ko/retrospectives/2026-07-17.md)

### 2026 년 7 월 15 일

- 오늘 서울로 올라가는 버스에서 작업을 진행했다.
- 7월 13일에 작성한 `Qwen Validation Debugger` 코드 분석 문서를 기준으로 분류, 합성 코드 생성, JSONL 생성, 검증 흐름을 처음부터 다시 검토함
- 분석하면서 다음과 같은 문제점을 확인함
  - `common`/`separate` 분류 단계의 설명이 코드 생성 입력에 그대로 이어져, 잘못된 버전 문법이 다음 생성 단계의 사실 근거로 섞일 수 있었음
  - 생성된 합성 코드가 실제 Godot 엔진에서 파싱되는지 확인하지 않아, Godot 3 코드에 Godot 4 전용 문법이 들어가도 다음 단계로 넘어갈 수 있었음
  - 버전별 코드를 독립적으로 생성해 두 코드가 같은 기능, 입력 흐름, 대상과 결과를 유지하는지 보장하기 어려웠음
  - JSONL 응답의 필드 타입과 중첩 구조를 충분히 제한하지 않아 기존 스키마와 다른 형태가 생성될 수 있었음
  - negative JSONL 생성에 현재 코드가 함께 들어가 모델이 현재 코드의 직접 근거를 다시 사용하는 문제가 생길 수 있었음
  - 버전이 다른 슬롯이나 변경 전 직접 근거가 없는 경우까지 모델 판정에 맡겨 잘못된 `예`가 나올 수 있었음
  - HTTP 429, 502, 503, 504, 연결 종료와 요청 시간 초과를 구분한 제한 재시도와 구조화 응답 제약이 부족했음
- 부분적인 프롬프트 수정만으로 해결하기보다 근본적인 흐름부터 다시 잡아야 한다고 판단해, 합성 데이터 E2E의 입력, 생성, 검사, 스키마와 판정 순서를 정의한 문서를 새로 작성함
- 실제 Retriever와 검증기를 만들기 전에 합성 데이터로 E2E를 확인한다는 `Qwen Validation Debugger`의 목적을 다시 정리함
- 분류 모델의 설명이 Godot 3/4 코드 생성에 잘못 섞이지 않도록 분류 결과와 합성 코드 생성 입력을 분리함
- 생성된 합성 코드를 Qwen의 자기 판정에만 맡기지 않고, 실제 Godot 3/4 엔진의 `--check-only --script`로 즉시 검사하도록 개선함
- negative JSONL은 현재 코드를 복사하지 않도록 다른 테스트 항목을 동적으로 선택해 생성하고, 생성 후 현재 코드와 직접 증거가 겹치는지 검사하도록 개선함
- 기존 JSONL 스키마로 필수 필드, 타입, enum과 추가 필드 여부를 검사하고, 버전과 직접 문자열 근거만으로 확정 가능한 판정은 모델 호출 전에 처리하도록 개선함
- 설계와 시험 기록: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/ko/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Cloudflare에서 구입한 `ideaworldlab.com`을 Vercel 프로젝트에 연결하고 DNS 검증과 HTTPS 인증서 발급을 완료함
- 문서를 일일이 등록하지 않아도 README와 docs에서 파싱된 페이지가 canonical, hreflang, sitemap, robots, Open Graph와 JSON-LD에 자동 반영되도록 SEO/GEO 기반을 구성함
- 한국어, 영어, 일본어, 중국어, 포르투갈어(브라질), 스페인어, 프랑스어, 독일어, 러시아어와 `x-default`가 포함된 동적 사이트맵을 Google Search Console에 등록했고, `ideaworldlab.com` 기준 1,074개 페이지가 정상 인식되는 것을 확인함
- Google, Bing, 네이버, Yandex에 등록함
- Baidu는 사이트 등록에 중국 전화번호와 중국 지역 정보가 필요해 이번 검색엔진 등록 대상에서는 제외함
- 회고: [docs/retrospectives/2026-07-15.md](docs/ko/retrospectives/2026-07-15.md)

### 2026 년 7 월 13 일

- Markdown -> JSONL Converter로 공식문서 JSONL 변환 수집량을 1260개에서 1281개까지 진행함
- `Qwen Validation Debugger`로 33번 이후 이어서 35번까지 기록함
- 검색엔진 등록, 디버깅 프로그램 수정, 피곤함, 웹사이트 디자인 불만족이 겹치면서 번아웃이 세게 왔고, 작업 공간과 방식도 바꿔볼 필요를 느꼈음
- `Qwen Validation Debugger`가 프롬프트 문제인지, 코드 문제인지, 생성 문제인지 구분하기 위해 코드 구조 분석 문서를 작성함: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/ko/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- 오늘은 `Qwen Validation Debugger` 정리만 함
- 회고: [docs/retrospectives/2026-07-13.md](docs/ko/retrospectives/2026-07-13.md)

### 2026 년 7 월 12 일

- Vercel에 다국어 개발 일지 앱을 production으로 배포함
- 배포 링크: [https://ideaworldlab.com](https://ideaworldlab.com)
- Vercel 기본 도메인으로 시작했고, 이후 공식 링크를 커스텀 도메인으로 교체함
- Markdown -> JSONL Converter로 공식문서 JSONL 변환 수집량을 1230개에서 1260개까지 진행함
- 11일에 자동번역 파이프라인 도입함
- 회고: [docs/retrospectives/2026-07-12.md](docs/ko/retrospectives/2026-07-12.md)

### 2026 년 7 월 10 일

- Markdown -> JSONL Converter로 공식문서 JSONL 변환 수집량을 1180개에서 1230개까지 진행함
- 다국어 번역 파이프라인이 생각보다 많이 지연되어, 안정화까지 시간이 오래 걸릴 수 있다는 점을 확인했다.
- private 레포에서 다국어 문서 동기화 파이프라인을 테스트했고, 그 과정에서 내가 세운 기준은 다음과 같다.

문서 구조 기준:

- 한국어 문서를 기준 문서로 둔다.
- 다국어 문서는 `docs/<lang>/...` 형태로 둔다.
- 기존에 `docs/` 바로 아래에 있던 하위 경로는 한국어 기준 문서로 보고 `docs/ko/...` 아래로 옮긴다.
- 언어 코드는 `jp`, `ch` 같은 임의 코드가 아니라 `ja`, `zh`, `pt-BR`처럼 표준 언어 코드를 사용한다.
- 루트 `README.md`는 루트 문서로 유지한다.
- README 번역본도 루트 기준으로 처리한다.
- `README.md` 수정이 `docs/` 안 파일 수정으로 잘못 이어지지 않게 한다.
- 이미 존재하는 `docs/en`, `docs/ja` 같은 언어 폴더가 `docs/ko/en`처럼 중첩되지 않게 한다.
- 압축파일 테스트 시에는 `README`와 `docs`만 풀어서 반영한다.

링크와 경로 기준:

- README와 docs 내부 링크는 대상 언어에 맞게 바꾼다. 예를 들어 한국어 README의 `docs/ko/...` 링크는 영어 README에서 `docs/en/...`로 바꾼다.
- docs 내부 문서끼리 연결되는 상대 경로도 대상 언어 기준으로 바꾼다.
- 이미지 경로, 하위 디렉토리 링크, 상대 경로가 번역/동기화 과정에서 깨지지 않게 한다.
- README의 언어 링크는 사용자가 해당 언어 문서로 이동하거나 전환된다고 느낄 수 있는 형태로 둔다.

자동 동기화 기준:

- `docs/ko`에 파일이 추가되면 다른 언어에도 대응 파일을 생성한다.
- `docs/ko`에서 파일이 삭제되면 다른 언어에서도 대응 파일을 삭제한다.
- `docs/ko`의 특정 파일이 수정되면 대응되는 다른 언어 파일만 다시 생성 대상으로 처리한다.
- 전체를 매번 처음부터 번역하지 않는다.
- 이미 성공한 언어/파일은 다시 번역하지 않는다.
- 실패해도 성공한 산출물까지 삭제하지 않는다.
- 실패한 대상 파일만 제거하고, 다음 실행 때 그 파일만 다시 생성한다.
- 파일 개수 비교나 단순 버전 파일로 이미 맞는 언어 폴더는 스킵한다.
- 버전 파일은 복잡한 JSON/해시보다 `v1` 또는 숫자처럼 단순한 형태를 사용한다.

번역 처리 기준:

- 번역은 실제 API로 테스트한다.
- mock 성공 처리는 사용하지 않는다.
- 모델의 공식 컨텍스트/출력 한계를 보고 청크 크기를 정한다.
- 입력 컨텍스트보다 실제 번역 출력이 `max_tokens`를 넘지 않게 자르는 것을 더 중요하게 본다.
- 청크를 번역한 직후 바로 검사한다.
- 번역 직후 검사에서 실패한 영역은 큐에 담는다.
- 큐에 담긴 실패 영역만 depth를 늘려 더 잘게 나눈 뒤 재번역/재검사한다.
- 모든 청크를 합친 뒤 마지막에 한 번만 검사하는 구조는 피한다.

검사 기준:

- 번역 결과에 한국어가 그대로 남아 있는지 확인한다.
- 공백이 사라졌는지 확인한다.
- Markdown 구조가 보존되는지 확인한다.
- 코드펜스, 링크, 이미지, 헤딩이 보존되는지 확인한다.
- 중국어처럼 길이가 줄어드는 언어는 단순 길이 비교만으로 판단하지 않는다.
- 산출물을 실제로 읽어보고 원문 대비 이상한 부분이 없는지도 확인한다.

실패 로그 기준:

- `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, 빈 응답 같은 실패 원인을 구분한다.
- 응답 헤더, 응답 본문, 소요 시간, 모델명, 입력 크기, 토큰 사용량을 로그에 남긴다.
- 실패 하나 때문에 전체 파이프라인이 중단되거나 산출물이 사라지지 않게 한다.
- 실패가 반복되면 먼저 원인을 분석한다.

NVIDIA API 사용 기준:

- 번역 파이프라인은 NVIDIA API를 기준으로 테스트한다.
- `gpt-oss-120b`는 입력 컨텍스트가 최대 128k까지 가능하지만, NVIDIA API 정책상 출력은 4096 token 정도가 한도로 보인다.
- 입력을 크게 넣을 수 있어도 출력 한도 때문에 번역 결과가 잘릴 수 있으므로, 실제 청크 기준은 output 4096 token 제한을 기준으로 잡는다.
- 분당 40회 호출을 기준으로 시도하되, 에러가 발생하면 대기/재시도 정책을 둔다.

하드코딩 기준:

- `docs/<lang>`, 마커, 링크 정규식, 코드펜스 파싱 같은 구조 규칙은 사용한다.
- 특정 단어를 임의로 바꾸거나 제거하지 않는다.
- `example.com`을 임의 제거하지 않는다.
- 문서 파일을 일일이 경로로 등록하는 방식은 사용하지 않는다.
- 언어적 표현이나 특정 문장/단어를 억지로 치환하지 않는다.

운영 기준:

- GitHub Actions와 Mac self-hosted runner 둘 다 검토한다.
- Mac에서 실행할 때도 완료 후 자동 커밋/푸시되는 흐름으로 둔다.
- GitHub Actions처럼 진행 상황을 볼 수 있게 한다.
- 어떤 언어/파일/청크가 진행 중인지 로그로 확인할 수 있게 한다.
- 브랜치 이름, run URL, 실패 원인, 현재 진행률을 명확히 남긴다.

번역과 별개로, 최근에 재미있는 문서를 발견했다.

- [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)를 확인함
- `curl`로 API 키 없이 호출해도 텍스트 응답을 받을 수 있고, 이미지 생성도 가능한 구조로 보임
- API 키를 만들고 청구될 걱정 없이 가볍게 실험할 수 있지 않을까 싶음
- 일단 이걸 가지고 재밌는 것을 개발해봤고, 조금 더 사용해본 뒤 나중에 공개할 생각임

- `Qwen Validation Debugger`의 버전 분리 JSONL 슬롯 구조를 다시 정리함
  - `docs_chunks`는 코드 설명 근거이므로 Godot 3 코드와 Godot 4 코드별 설명/무관 설명 슬롯을 유지함
  - `api_mapping`과 `label_prototypes`는 Godot 3 전용, Godot 4 전용 JSONL을 따로 만들기보다 Godot 3 코드와 Godot 4 코드를 함께 넣어 `3 -> 4` 변환 근거 JSONL로 생성하는 방향으로 바꿈
  - `3 -> 4` 변환 근거 JSONL의 검증 기대값은 Godot 3 코드 `예`, Godot 4 코드 `아니오`로 둠
  - 무관 변환 JSONL의 검증 기대값은 Godot 3 코드와 Godot 4 코드 모두 `아니오`로 둠
- 회고: [docs/retrospectives/2026-07-10.md](docs/ko/retrospectives/2026-07-10.md)

### 2026 년 7 월 8 일

- Markdown -> JSONL Converter로 공식문서 JSONL 변환 수집량을 1074개에서 1180개까지 진행함
- 새벽에 SSAFY 동기와 같이 작업하면서 AI 관련 철학, 천문학, 여러 가설 이야기를 나눴고, 생각이 꽤 넓어진 느낌이 들었음
- SSAFY 동기와 "AI는 인간과 똑같지 않을까"라는 주제로 대화하면서, AI 학습과 인간 학습을 나란히 놓고 생각해봄
  - 아기가 시각/청각/후각 같은 감각으로 세상을 배우는 과정이 SFT처럼 보이고, 같은 말을 반복할 때 부모가 교정하는 모습은 DPO처럼 볼 수도 있지 않을까 싶었음
  - AI 시뮬레이션을 만든다면 유년기 AI, 학습된 AI, 후손/소멸/탄생 이벤트를 넣고, 지구 탄생/진화/운석/지진 같은 자연 이벤트까지 반영할 수 있지 않을까 상상함
  - 모든 AI가 같은 철학과 안전규칙만 가진다면 평균에 수렴하거나 무너질 수 있으니, 서로 다른 철학과 능력치를 가진 AI 생태계가 필요하지 않을까 생각함
  - 노년의 기억 저하나 치매를 AI의 할루시네이션과 비유해볼 수 있고, 일기/독서/맥락 파악은 인간에게도 계속되는 학습이자 기억 보정처럼 느껴짐
- SSAFY 동기가 공유해준 참고 자료도 간단히 확인함
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): Docusaurus 문서 사이트를 브라우저에서 바로 시험해보는 페이지
  - DesignCompass의 Meta Astryx 기사: Meta가 공개한 React + StyleX 기반 디자인 시스템 기사. AI 코딩 에이전트가 이해하고 쓰기 좋게 설계된 디자인 시스템이라는 점이 흥미로웠음
- README가 점점 커지면서 Qwen PR Review가 README 본문을 읽느라 실제 코드 리뷰 컨텍스트를 제대로 못 잡을 수 있다고 판단함
- Qwen PR Review workflow에서 `README.md`를 리뷰 입력에서 제외하도록 변경함
- `Qwen Validation Debugger`로 23번 이후 이어서 32번까지 기록함
- 회고: [docs/retrospectives/2026-07-08.md](docs/ko/retrospectives/2026-07-08.md)

### 2026 년 7 월 7 일

- 어제 번역을 진행하다가 문득 아이디어가 떠오름. 내가 썼던 회고, 실패기록, 사고과정들을 Vercel로 9개 언어 사이트처럼 운영해보면 어떨까 싶어짐
- 아직은 번역 프로그램 도입 이후에 고려할 생각이고, 지금은 아이디어 메모로 남겨둠
- Markdown -> JSONL Converter로 공식문서 JSONL 변환 수집량을 1040개에서 1074개까지 진행함
- `Qwen Validation Debugger`로 22번 이후 이어서 23번까지만 진행함
- 회고: [docs/retrospectives/2026-07-07.md](docs/ko/retrospectives/2026-07-07.md)

### 2026 년 7 월 6 일

- Godot 모델을 만들고, 그걸 기반으로 게임 등을 만들 예정이니 매일매일의 키워드를 [docs/story/README.md](docs/ko/story/README.md)에 남기기로 함
- Markdown -> JSONL Converter로 공식문서 JSONL 변환 수집량을 950개에서 1040개까지 진행함
- `Qwen Validation Debugger`로 기존 10번 이후 이어서 11번부터 22번까지 기록함
- GitHub workflow로 번역 시스템을 돌리려 했으나 한도 초과와 긴 처리 시간 문제가 있어 맥북 로컬 실행으로 전환함. 다만 청크별 번역 진행 시 가끔 빈 응답을 뱉을 때가 있어 도입은 잠시 지연함
- 회고: [docs/retrospectives/2026-07-06.md](docs/ko/retrospectives/2026-07-06.md)

### 2026 년 7 월 5 일

- 7월 4일에 라이선스를 강하게 걸고 나서, 이후 수면을 취하고 마음이 편하지 않아 생각을 정리해봄
- `idea_world`를 취미 저장소처럼 작성했으나, 강한 경고문과 저장소의 성격이 맞지 않는 것 같다는 생각이 듦
- 이번 계기로 스스로 돌아보고자 회고를 작성함
- Markdown -> JSONL Converter로 공식문서 JSONL 변환 수집량을 850개에서 950개까지 진행함
- NVIDIA 무료 엔드포인트 모델들은 대부분 응답 `max_tokens`가 4096 정도가 한도인 듯해 번역 파이프라인 테스트에서 제약을 확인함
- 회고: [docs/retrospectives/2026-07-05.md](docs/ko/retrospectives/2026-07-05.md)

### 2026 년 7 월 4 일

- 내 작업물에 대한 애착이 강해서, 저장소의 코드/문서/데이터를 보호하기 위한 라이선스 파일을 생성함
- 루트 라이선스는 내 원본 작업물에 적용하고, Godot 문서와 외부 에셋은 각자의 원 라이선스를 따르도록 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)에 분리 고지를 추가함
- 당시에는 내 작업물이 다른 이름으로 재포장될 가능성을 크게 걱정했지만, 7월 5일에 표현을 낮추고 출처/고지 중심으로 다시 정리하기로 함
- 앞으로 쌓인 로드맵, 회고, 관찰일지, 구현 기록을 한 번에 정리하는 문서 대량 정리를 진행할 예정임
- GitHub 공식 문서 번역 흐름을 참고해 README 다국어 링크 후보를 9개 언어로 임시 배치함
  - 영어, 한국어, 일본어, 중국어 간체, 브라질 포르투갈어, 스페인어, 프랑스어, 독일어, 러시아어
- 7월 3일에 테스트한 번역 파이프라인은 현재 4개 국어 기준으로 어느 정도 동작을 확인했고, 9개 언어 전체로 늘리려면 추가 테스트가 필요함
- 회고: [docs/retrospectives/2026-07-04.md](docs/ko/retrospectives/2026-07-04.md)

### 2026 년 7 월 3 일

- 인스타 릴스를 통해 `https://build.nvidia.com/models`에서 NVIDIA가 모델 API를 제공한다는 정보를 봄
  - 오늘 기준으로 `Free Endpoint` 필터에 잡히는 무료 엔드포인트는 78개임
  - 실제 무료 제공 범위, 호출 제한, 모델별 사용 조건은 확인이 필요함
  - Godot 문서/데이터 처리 흐름에 어떻게 도입할 수 있을지 검토할 예정임
- 계획상 현재 쌓인 문서가 많기 때문에 자동 번역 시스템을 구축할 예정임
  - 공식문서, 회고, 설계 문서를 다국어로 정리할 수 있는 흐름을 먼저 고민해야 함
  - 관련 자동 번역 흐름은 어느 정도 프라이빗 레포에서 테스트가 되고 있는 상태임
  - NVIDIA 무료 모델 API를 이용한 번역 파이프라인은 GitHub workflow secrets 기반으로 일부 성공하고 있음
  - 완전히 안정화되면 도입할 예정이고, 번역/동기화에는 시간이 꽤 걸리는 편임
- Markdown -> JSONL Converter로 공식문서 JSONL 변환 수집량을 737개에서 850개까지 진행함
- 6월 30일에 만든 `Qwen Validation Debugger`로 50개 테스트 항목 중 10번까지 검증함
  - 1번 항목에서 `docs_chunks`의 다른 코드 설명 후보를 직접 근거처럼 `예`로 판단하는 케이스를 확인함
  - 3번, 4번, 7번에서는 Godot 3 기준 마이그레이션 근거가 이미 Godot 4 형태의 코드에도 `예`로 붙는 문제가 보임
  - 8번에서는 비슷한 주제의 `docs_chunks` 후보가 실제 코드 동작과 다름에도 `예`로 올라오는 문제가 보임
  - 특정 문자열을 막는 방식이 아니라, 검증 프롬프트가 현재 코드와 JSONL 후보의 관계를 더 정확히 판정하도록 다듬는 방향으로 기록함
- 회고: [docs/retrospectives/2026-07-03.md](docs/ko/retrospectives/2026-07-03.md)

### 2026 년 7 월 2 일

- 별도 회고 없음
- Markdown -> JSONL Converter로 공식문서 JSONL 변환 수집량을 655개에서 737개까지 진행함
- 당분간은 큰 구현보다 이런 식으로 매일 수집 기록만 짧게 올릴 생각임
- 수집은 RunPod를 가동할 때만 진행함

</details>

<details>
<summary>2026년 6월</summary>

### 2026 년 6 월 30 일

- 월드컵 시즌이라 월드컵을 보느라 잠을 제대로 못 자서 작업을 많이 하지는 못함
- `localhost:8501`의 Markdown -> JSONL 변환은 현재 약 655개까지 진행된 상태로 확인함
- 오늘은 큰 수집/학습보다 검증 테스트 디버깅 도구를 간단하게 만들고 다듬는 쪽에 집중함
- 검증 테스트 디버깅 도구 전략을 세우고, 별도 웹 도구인 `Qwen Validation Debugger`를 구현함
  - 실행 경로는 `tools/qwen-validation-debugger`
  - 로컬 실행 명령은 `npm run validation-debug:debug`
  - 기본 주소는 `http://127.0.0.1:8520/`
- 6월 28일에는 Qwen 챗봇으로 Godot 코드 chunk와 JSONL을 직접 만들고 `예`/`아니오` 검증을 손으로 해봤음
  - 이 방식은 가능성은 확인할 수 있었지만, 항목이 늘어날수록 복사/붙여넣기와 결과 비교가 너무 많아짐
  - 특히 `docs_chunks`, `api_mapping`, `label_prototypes` 세 테이블을 모두 테스트해야 하고, 공통문법이면 6개 슬롯, 버전 분리면 12개 슬롯이 필요해 수동 관리가 급격히 복잡해짐
- 도구에서는 50개 Godot 테스트 항목을 샘플로 로드하고, 항목별로 Qwen이 공통문법인지 Godot 3/4 분리인지 먼저 라벨링하게 함
  - 공통문법이면 공통 코드 1개를 생성
  - 버전 차이가 있으면 Godot 3 코드와 Godot 4 코드를 각각 생성
  - 이후 테이블별 JSONL 슬롯을 자동으로 구성함
- `docs_chunks`, `api_mapping`, `label_prototypes`를 같은 `예/아니오`로만 뭉개면 안 된다는 점을 다시 확인함
  - `docs_chunks`는 코드 설명 근거이므로 코드와 직접 맞으면 `예`
  - `api_mapping`과 `label_prototypes`는 마이그레이션 source 근거이므로, 이미 Godot 4로 적용된 코드나 공통문법에서는 `아니오`가 맞는 경우가 많음
  - 그래서 슬롯 이름을 `설명 근거`, `무관 설명`, `변환 필요`, `이미 적용`, `공통/불필요`, `무관 변환`으로 나눔
- 도구를 만들면서 가장 크게 바뀐 부분은 `JSONL 생성 기준 코드`와 `검증 대상 코드`를 분리한 것임
  - 처음에는 Godot 3 코드로 만든 JSONL은 Godot 3 코드에만 검증하고, Godot 4 코드로 만든 JSONL은 Godot 4 코드에만 검증하는 구조였음
  - 하지만 실제로는 Godot 3 기준 JSONL을 Godot 4 코드에 붙였을 때도 `아니오`가 나와야 하는지 확인해야 함
  - 그래서 각 슬롯마다 `Godot 3 코드 검증`, `Godot 4 코드 검증` 버튼을 따로 두고, 결과도 각각 저장하도록 개선함
- 도구를 만든 뒤 개발 생산성이 꽤 달라짐
  - 이전에는 Qwen에게 매번 코드와 JSONL을 요청하고, 다시 프롬프트에 붙여 검증하고, 기대 응답을 머릿속으로 비교해야 했음
  - 지금은 항목 선택, 라벨링, 코드 생성, JSONL 생성, Godot 3/4 교차 검증, raw prompt/response 확인이 한 화면에서 이어짐
  - 단순히 빠르게 많이 만드는 것보다, 어떤 기준으로 생성했고 어떤 코드에 검증했는지 헷갈리지 않게 된 것이 가장 큼
  - 50개 테스트 항목을 반복할 때 사람이 기억해야 하는 상태가 줄어들어, 실패 패턴을 더 빨리 찾을 수 있게 됨
- 이 도구를 통해 어떤 프롬프트로 요청을 보내는지, JSONL 일괄 생성/검증을 어떤 순서로 호출하는지, 검증 프롬프트와 요청 프롬프트 자체가 어떻게 구성되는지를 화면에서 직접 확인할 수 있게 됨
  - 기대 응답은 라벨링과 슬롯 성격에 따라 고정해두어 `예`/`아니오` 기준이 헷갈리지 않게 함
  - 응답 결과도 슬롯별로 바로 보이기 때문에, 어떤 코드와 어떤 JSONL 조합에서 실패했는지 훨씬 빨리 확인할 수 있음
  - 프롬프트 때문에 실패한 케이스가 있더라도, 사용된 프롬프트가 화면에 남아 있어 이후 프롬프팅을 수정하기 쉬워짐
- 도구를 어느 정도 만들었으니 앞으로는 템포를 조금 늦추고, 무리해서 양을 늘리기보다 검증 기준을 천천히 다듬는 방향으로 진행할 계획
- 기록 문서: [Qwen Validation Debugger 전략과 구현 기록](docs/ko/roadmaps/2026-06-30-validation-debug-strategy.md)
- 회고: [docs/retrospectives/2026-06-30.md](docs/ko/retrospectives/2026-06-30.md)

### 2026 년 6 월 28 일

- 오늘은 여러 가지 검색/검증 대안 중 어떤 흐름을 선택할지 정하는 것을 목표로 둠
  - `chunkText`를 그대로 입력으로 유지한 상태에서, BM25, PostgreSQL full-text search, embedding, reranker, Qwen direct-evidence validator를 어떻게 조합할지 판단해야 함
  - 처음에는 확정 설계가 아니라, ChatGPT를 통해 얻은 검색 방식별 장단점과 `예`/`아니오` 응답 흐름을 판단 재료로 모아둔 상태였음
  - 이후 대안별 시뮬레이션과 종합 비교표를 기준으로 하이브리드 검색을 우선 채택하기로 함
  - 하이브리드 검색은 `BM25 + embedding + reciprocal-rank-fusion union + reranker + Qwen direct-evidence validator`를 연결하는 방식임
  - 즉, `chunkText`를 그대로 검색 입력으로 두고, BM25와 embedding으로 후보를 넓게 모은 뒤, reranker로 재정렬하고, 마지막에는 Qwen이 검색된 JSONL이 현재 코드 chunk와 직접 맞는 근거인지 검증하는 흐름으로 본다
  - 다음 검증은 Qwen으로 `docs_chunks`, `api_mapping`, `label_prototypes`를 각 테이블마다 50개씩 테스트하는 방식으로 잡음
  - 각 테이블에서 총 50개 수준의 샘플을 관련 있는 케이스와 관련 없는 케이스로 나눠 넣어보고, `예`가 나와야 하는 케이스와 `아니오`가 나와야 하는 케이스의 응답이 어떻게 갈리는지 확인할 예정임
  - 이 테스트는 검색이 잘 되는지만 보는 것이 아니라, 검색된 JSONL을 Qwen direct-evidence validator가 실제 코드 chunk와 직접 맞는 근거로 인정하거나 폐기하는지 확인하는 단계임
  - 수기로 진행하다 보니 실제 테스트할 양이 생각보다 매우 많음
  - Godot 테스트 항목 50개를 만들었고, 각 항목마다 `docs_chunks`, `api_mapping`, `label_prototypes` 세 테이블을 모두 확인해야 함
  - 공통 함수/문법이면 Godot 코드 chunk를 하나 만들고, `docs_chunks` 기대 `예`/기대 `아니오` 데이터, `api_mapping` 기대 `예`/기대 `아니오` 데이터, `label_prototypes` 기대 `예`/기대 `아니오` 데이터를 만든 뒤, 프롬프트 + 테스트 코드 + 6개 데이터를 넣어 응답 패턴이 어떻게 갈리는지 확인해야 함
  - 공통 함수가 아니면 Godot 3용 코드와 Godot 4용 코드를 따로 만들어야 해서 사실상 작업량이 두 배가 됨
  - 이 결과를 나중에 F1-score 같은 분류 지표로 정리하려면 모든 케이스의 true/false 결과를 수기로 남겨야 함
  - 그래서 50개를 하루 안에 전부 끝내기는 불가능하다고 판단했고, 오늘 목표는 `5개`로 줄여 진행하기로 함
  - 5개를 채운 뒤에는 단순히 테스트 개수를 더 늘리기보다, 지금까지의 `예`/`아니오` 응답 패턴을 먼저 분석하는 방향으로 전환하기로 함
  - 실제로 50개 중 5개를 진행함
  - 5개만 진행했는데도 Godot 3 기준으로 만든 JSONL과 Godot 4 기준으로 만든 JSONL의 응답 흐름이 달라지는 현상이 보였음
  - 특히 버전 차이가 있는 코드에서는 Godot 3 기준 JSONL로 Godot 4 코드를 검사했을 때도 공통 문자열이나 migration 근거 때문에 `예`가 나올 수 있고, 반대로 Godot 4 기준 JSONL로 Godot 3 코드를 검사했을 때도 source/target 문자열이 섞여 있으면 결과가 애매해질 수 있다고 봄
  - 그래서 다음 테스트부터는 단순히 6개 응답이 `예/아니오`로 맞는지만 보지 않고, 공통문법인지 버전 차이인지 먼저 나눈 뒤 `JSONL 생성 기준 버전`과 `검사 코드 버전`을 분리해서 원시 응답을 기록하는 전략으로 바꿔야 할 것 같음
  - 이 과정에서 단순히 검증 프롬프트만 고치는 문제가 아니라, 프롬프팅 전략과 데이터셋 수집 전략도 같이 바꿔야 할 필요성을 느끼게 됨
  - 앞으로는 JSONL을 만들 때부터 공통문법, Godot 3 전용 근거, Godot 4 전용 근거, migration 양방향 근거가 섞이지 않도록 수집/생성 기준을 더 분리해서 잡아야 할 것 같음
  - 한편 공식문서 Markdown -> JSONL 변환도 계속 진행되어, 오늘 기준으로 전체 1,570개 Markdown 중 약 600개가 JSONL로 변환됨
  - 테스트 기록 문서: [Qwen Godot 코드 JSONL 근거 매칭 테스트 체크리스트](docs/ko/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - 스키마 참고: [Qwen 테스트용 JSONL 스키마와 용도](docs/ko/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - 조사 메모: [Retriever 검색 대안 ChatGPT 메모](docs/ko/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - 보기용 분해 문서: [Retriever 검색 대안 분해 문서](docs/ko/observations/2026-06-28-retrieval-alternatives/README.md)
  - 대안별 세부 문서: [A 현재 full-text](docs/ko/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/ko/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/ko/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/ko/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/ko/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/ko/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - 회고: [docs/retrospectives/2026-06-28.md](docs/ko/retrospectives/2026-06-28.md)

### 2026 년 6 월 27 일

- 26일에 작성했던 [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/ko/roadmaps/2026-06-26-source-to-ast-input-flow.md)를 다시 읽고, 문서 전체의 일관성이 부족하다고 판단함
  - 새로 내용을 덧붙이는 방식이 아니라, 27일 기준으로 같은 주제를 다시 정리한 문서가 필요하다고 봄
  - 그래서 [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/ko/roadmaps/2026-06-27-source-to-ast-input-flow.md)를 새로 작성함
- 처음 작성된 27일 문서는 객체 설명과 구조 설명이 많아, 실제로 입력이 어떻게 흘러가는지 추적하기 어려웠음
  - 이후 PR 피드백을 기준으로 문서 방향을 다시 잡음
  - `# <상대경로>`로 펼쳐진 입력에서 어느 파일의 어느 라인이 AST Parser로 들어가는지 구체적으로 적는 형태로 수정함
  - `player.gd`의 E020-E034처럼 실제 줄 범위를 기준으로, 해당 본문 일부가 Retriever 검색과 LLM 판단으로 이어지는 흐름을 정리함
  - 파일 경로는 추적용이고, Retriever 검색에는 코드/본문 조각의 `chunkText`만 들어간다는 기준을 다시 고정함
- `docs_chunks`, `api_mapping`, `label_prototypes`는 특별 취급 없이 같은 방식으로 검색하고, 검색 후보를 LLM이 다시 검증하는 흐름으로 정리함
- 오늘 작업은 실제 구현 전에 AI가 임의로 범위를 바꾸거나 추상적인 구조 설명으로 흐르지 않도록, 입력과 출력이 어느 지점에서 어떻게 이어지는지를 문서로 먼저 고정하는 데 목적이 있었음
  - 로드맵: [소스 입력에서 AST와 Retriever까지 이어지는 라인 추적 흐름](docs/ko/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- 문서로 정리한 흐름을 확인하기 위해 `Source Flow Debugger` 웹 도구를 구현함
  - 로컬에서 `http://127.0.0.1:8010/`으로 실행해 Godot 프로젝트 입력을 직접 확인함
  - `# <상대경로>`로 펼쳐진 프로젝트 입력을 파일 단위로 다시 나누고, `.gd`는 AST 성격의 chunk로, `.godot`과 `.tscn`은 direct chunk로 분해함
  - 작은 Godot 프로젝트를 넣어 `5 files`, `14 chunks`, `AST 9`, `Direct 5`로 분해되는 것을 확인함
  - [README.md](README.md) 같은 문서 파일은 source-analysis 모드에서 제외하고, 제외된 사실과 이유가 화면에 남도록 함
- chunk별 디버깅 UI를 붙임
  - 각 chunk 아래에 `docs_chunks 검색`, `api_mapping 검색`, `label_prototypes 검색`, `Validate JSONL` 버튼을 배치함
  - 전역 테이블 체크박스가 아니라, 현재 chunk 바로 아래에서 테이블별 검색을 수행하는 형태로 정리함
  - Retriever 입력은 파일 경로, 라인 번호, 프롬프트를 제외하고 `{ "chunkText": "..." }`만 보여주도록 함
  - Qwen 검증은 `prompt + chunkText + retrieved JSONL` 단계에서만 사용하도록 분리함
- 웹 디버거를 실제로 써보며 발견한 문제를 수정함
  - 페이지 로드시 샘플 Godot 코드가 자동으로 들어가던 문제를 제거함
  - 같은 파일/폴더를 다시 업로드해도 브라우저 `change` 이벤트가 다시 발생하도록 upload input 값을 클릭 시점에 비움
  - 개발 중 예전 JS가 남지 않도록 정적 파일 응답에 `cache-control: no-store`를 추가함
  - PostgreSQL 검색 경로에서 client 생성/연결 실패가 나도 cleanup이 안전하게 동작하도록 `client.end()` 호출을 방어함
- 실제 구현 결과를 캡쳐와 함께 별도 문서로 남김
  - 구현 기록: [Source Flow Debugger 구현 기록](docs/ko/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - 캡쳐: [Source Flow Debugger Godot 분석 화면](docs/ko/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- 지금 기준으로 청크 단위 분해는 어느 정도 성공한 것으로 보고, 다음에 볼 핵심은 DB 검색을 실제로 어떻게 수행할지로 잡음
  - `chunkText`만으로 `docs_chunks`, `api_mapping`, `label_prototypes`에서 어떤 JSONL 후보가 돌아오는지 확인해야 함
  - 검색된 JSONL이 현재 chunk와 관련 있는지 Qwen 검증 단계에서 어떻게 판단하고 폐기할지 확인해야 함
- DB 검색을 붙이기 전에 GPT로 데모용 Godot chunk와 관련/무관 JSONL을 만들어 근거 매칭 프롬프트를 실험함
  - 처음에는 “이 JSONL이 소스코드에 해당하는 내용을 담고 있냐, 예/아니오만 답하라” 정도로 물었더니 관련 JSONL과 무관 JSONL이 모두 `예`로 나오는 문제가 있었음
  - 이후 `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code`, `before_code` 중 하나가 실제 SOURCE_CODE 문자열/API 호출과 직접 일치해야만 `예`라고 제한함
  - 넓은 단어 유사성이나 LLM의 Godot 사전 지식으로 판단하지 말고, JSONL에 적힌 문자열 근거만 보게 하자 관련 JSONL은 `예`, 무관 JSONL은 `아니오`로 갈라지는 것을 확인함
  - 이 실험을 통해 DB 검색 뒤 Qwen 검증 단계는 “그럴듯한 의미 유사도”가 아니라 “검색된 JSONL 안에 현재 chunk와 직접 맞는 문자열 근거가 있는가”를 먼저 판정해야 한다는 기준을 얻음
  - 관찰일지: [JSONL 수집 현황 기반 테스트 레포지토리 선정 관찰일지](docs/ko/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - 관찰일지: [JSONL 근거 매칭 프롬프트 관찰](docs/ko/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - 회고: [docs/retrospectives/2026-06-27.md](docs/ko/retrospectives/2026-06-27.md)
- 내일은 Godot chunk와 관련/무관 JSONL 데모 셋을 여러 개 만들어서, Qwen이 어떤 근거로 `예`/`아니오`를 도출하는지 반복 테스트할 예정임

### 2026 년 6 월 26 일

- [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/ko/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)를 기준으로, 프롬프트와 소스코드 입력을 AST Parser에 넘기는 흐름을 정리함
  - 프롬프트는 AST 문법 분석 대상이 아니라 분석 의도와 Retriever/LLM 판단 방향으로 분리
  - AST Parser에는 소스코드, 파일 경로, 파일 종류, 원본 해시 같은 소스 메타데이터를 넘기는 방향으로 정리
  - Retriever는 파일 경로가 아니라 코드 조각에서 뽑은 API, 심볼, 식별자, 프롬프트 의도어를 기반으로 vector DB를 검색해야 한다고 정리
  - 오늘 작성한 문서는 내일 다시 한 번 재검토할 필요가 있음. 특히 AST 조각, direct chunk, Retriever query, trace metadata의 경계가 문서 안에서 일관되게 유지되는지 확인해야 함
  - 로드맵: [소스코드 입력을 AST 분석으로 넘기는 흐름](docs/ko/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - 회고: [docs/retrospectives/2026-06-26.md](docs/ko/retrospectives/2026-06-26.md)

### 2026 년 6 월 25 일

- Godot 소스코드 분석 파이프라인에서 `docs_chunks`, `api_mapping`, `label_prototypes`의 역할을 다시 정리함
  - `docs_chunks`는 코드 설명 생성 데이터 흐름에 사용한다. AST/코드 조각과 프롬프트를 기준으로 공식문서 청크를 검색하고, 관련 없는 근거를 폐기한 뒤 설명 JSONL을 만든다.
  - `api_mapping`은 Godot 3 -> Godot 4에서 함수명, 클래스명, 심볼명이 어떻게 바뀌었는지 저장하는 대상이다.
  - `label_prototypes`는 이름만 바뀐 수준이 아니라 함수 사용 방식, 인자 구성, 호출 패턴이 통째로 바뀐 경우의 변환 패턴을 저장하는 대상이다.
- GitHub 프로젝트 또는 로컬 파일시스템을 AST/코드 조각 단위로 분석하고, 필요한 Retriever를 호출한 뒤 Qwen 3.6을 온디맨드로 호출하는 구조를 정리함
  - 공식문서 Markdown은 내용 성격에 따라 설명 본문은 `docs_chunks`, 이름/심볼 변경은 `api_mapping`, 사용 방식/호출 패턴 변경은 `label_prototypes` 중 하나 이상으로 분류해 JSONL로 저장
  - 각 조각별 Retriever 검색 결과, LLM 검증 결과, Validator 통과 결과를 JSONL/score DB 흐름으로 저장
  - score DB의 컬럼, 집계 방식, 분류 라벨은 아직 정하지 않고, 현재는 파일시스템 분류 전 판단 결과 저장소로만 역할을 고정
  - 이후 분류된 파일시스템을 기반으로 SFT와 DPO를 설계할 소스로 만들 예정
  - LLM 분류 방식 문서화를 진행하면서 사용자의 원래 요구와 달리 LLM이 생성한 코드가 Markdown 전체가 아니라 앞 3000자만 전달하고 있던 문제를 확인했고, 원래 요구대로 전체 Markdown을 전달하도록 수정함
  - 이번 일로 문서화가 단순 기록이 아니라 코드의 실제 동작을 검증하는 과정이라는 점을 다시 확인함
  - Markdown -> JSONL 변환 중 RunPod 서버가 예기치 않게 멈춘 뒤 Streamlit 앱을 다시 띄웠을 때, 기존 진행 상태가 초기화되지 않고 이어지는지 관찰함
  - 앱 재시작 후 처리 중이던 파일은 `pending`으로 되돌아갔고, 다시 시작하면 기존 분류 결과를 재사용해 같은 파일부터 이어서 처리되는 것을 확인함
  - 장시간 변환 작업에서는 RunPod 서버 종료/응답 불가 상태를 조기에 알 수 있는 알림 설정이 필요하다고 정리함
  - 로드맵: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/ko/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - 로드맵: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/ko/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - 로드맵: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/ko/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - 관찰일지: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/ko/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - 회고: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/ko/retrospectives/2026-06-25-source-analysis-scoring.md)

### 2026 년 6 월 22 일

- Godot 공식문서 RAG 분류기용 로컬 PostgreSQL 세팅을 추가함
  - Docker Compose 기반으로 `pgvector/pgvector:pg16` 컨테이너를 실행하도록 정리
  - DB payload 컬럼은 `docs_chunks.jsonl`, `api_mapping.jsonl`, `label_prototypes.jsonl`의 필드명과 맞추는 방향으로 정리
  - `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` 테이블과 keyword/exact 검색용 인덱스를 정의
  - embedding 컬럼은 열어두고, 실제 vector index는 임베딩 모델 차원 확정 후 별도 migration으로 만들기로 정리
  - DB 세팅 문서: [docs/database/2026-06-22-local-postgres-setup.md](docs/ko/database/2026-06-22-local-postgres-setup.md)
- Markdown -> JSONL 변환기와 로컬 DB 주입 준비 과정을 회고로 기록함
  - 공식문서 Markdown을 바로 DB에 넣지 않고 JSONL 중간 산출물로 변환해서 미리보기/검증하는 흐름을 정리
  - 변환 결과를 `docs_chunks`, `api_mapping`, `label_prototypes`로 나누고, 로컬 PostgreSQL에 넣기 쉬운 구조로 잡은 이유를 기록
  - 회고: [docs/retrospectives/2026-06-22.md](docs/ko/retrospectives/2026-06-22.md)
- 레포지토리를 공개했다가 다시 비공개로 전환한 이유와 공개에 대한 고민을 회고로 정리함
  - 현재 실력에 대한 불안 때문에 공개가 부담스러웠지만, 기록을 공유하는 것이 누군가의 발판이 되고 나 자신의 성장 속도도 높일 수 있다고 판단
  - Oracle Cloud 24GB VRAM 환경에 로컬 LLM endpoint를 띄워 GitHub workflow/PR 리뷰 자동화에 붙이려던 계획도 함께 정리
  - Oracle Cloud 계정 분실과 RunPod 세팅 번거로움 때문에 LLM 기반 PR 리뷰 자동화는 나중에 다시 잡기로 함
- 오늘 남은 작업은 공식문서 약 1,500개 Markdown을 JSONL로 변환하고 로컬 DB에 밀어넣는 것에 집중하기로 함
  - 파일 하나를 변환하는 데 생각보다 시간이 걸려서 오늘 안에 1,500개를 모두 끝낼 수 있을지는 아직 불확실함
  - 현재 로그 기준으로 약 1시간 9분 동안 `done` 39개 + `deferred` 4개, 총 43개 파일이 처리됨
  - 평균 속도는 파일 1개당 약 1.6분이며, 전체 1,570개 변환에는 계산상 약 42시간이 걸릴 것으로 예상
- 내일과 모레는 시간이 안 될 가능성이 높아, 이후 이어서 할 검증 계획을 정리함
  - 이미 생성된 JSONL을 로컬 PostgreSQL에 주입하고, 검색 가능한 상태인지 확인할 예정
  - [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/ko/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)의 workflow대로 Python 스크립트에서 source code -> AST Parser -> Retriever -> evidence JSONL -> Qwen 3.6 API 호출 흐름을 작게 검증할 예정
  - 중간중간 Qwen 3.6이 Retriever 근거를 바탕으로 어떻게 응답하는지 확인할 계획

### 2026 년 6 월 21 일

- 전체 Godot LLM/RAG/SWE Agent 아키텍처를 다시 작성할 필요를 느낌
  - 지금까지는 부분 작업과 산출물이 먼저 생기면서 전체 기준이 흔들렸음
  - 먼저 전체 아키텍처를 하나로 다시 정리하고, 그 다음 각 스텝별 세부 아키텍처를 따로 설계해야 한다고 판단
  - 데이터 수집, 공식문서 분석, 청킹, RAG, 라벨링, SFT/DPO, SWE Agent까지 이어지는 흐름을 단계별로 분리해서 다시 잡을 예정
- Godot 공식문서 RAG 분류기 스키마와 아키텍처를 메인 로드맵 문서로 정리함
  - `outputs/godot_docs_full/pages`의 Markdown 원본을 JSONL로 변환하는 기준을 정의
  - `docs_chunks`, `api_mapping`, `label_prototypes` PostgreSQL 테이블 초안과 index 전략을 문서화
  - AST Parser, Retriever, Validator, Qwen 3.6의 책임 분리와 주입 순서를 기록
  - 로드맵: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/ko/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Qwen에게 Markdown -> JSONL 변환기 구현 방향을 질문한 내용을 회고로 기록함
  - 단순 CLI 변환기를 넘어서 웹 업로드, API key 입력, 변환 diff 확인, 스키마 검증, 다중 테이블 라우팅이 필요하다고 정리
  - 한 Markdown 파일이 `docs_chunks`, `api_mapping`, `label_prototypes`에 동시에 매핑될 수 있음을 명시
  - 회고: [docs/retrospectives/2026-06-21.md](docs/ko/retrospectives/2026-06-21.md)

### 2026 년 6 월 20 일

- 데이터 수집 과정에서 악성 데이터를 수집하지 않도록 방어 기준을 고민하기로 함
  - AI가 생성한 코드나 문서가 ASCII 코드 변형, 유니코드 혼동 문자, 보이지 않는 제어 문자, 난독화된 문자열 등을 포함할 수 있으므로 수집 단계에서 어떻게 탐지하고 정규화할지 생각해야 함
  - 단순히 GitHub 데이터를 많이 모으는 것보다, 악성/오염/난독화 데이터를 걸러내는 기준을 먼저 세우는 것이 중요하다고 정리
- 컨디션 이슈로 당분간 작업은 조금 미루어질 수 있음

### 2026 년 6 월 18 일

- 어제 카페에서 커피를 1리터 정도 마셨더니 오늘따라 상태가 매우 안 좋아 코딩을 제대로 하지 못했음
- 6월 17일에 만든 Godot RAG 청킹/후처리 산출물을 기준선에서 전부 제거함
  - v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1 catalog/index/mapping 산출물 삭제
  - 청킹/후처리/검증 초안 스크립트와 초기 RAG chat/index 초안도 함께 삭제
  - `work/godot_rag/`는 현재 비워두고, 잘못된 산출물을 기준선으로 삼지 않도록 정리
- 정리 이유를 회고로 기록함
  - 원본 공식문서 구조를 충분히 분석하기 전에 청킹부터 진행한 것이 문제였다고 판단
  - Godot 공식문서 전체를 근거로 삼으려던 목표가, LLM이 임의로 잡은 “MVP 핵심 API”와 하드코딩/과보강 방향으로 흐르며 오염되었다고 정리
  - 내가 지시하지 않았는데 ChatGPT/Codex가 범위를 임의로 줄이거나, 스텝이 끝나기 전에 답이 있다고 가정하고 다음 산출물을 만들어버리는 현상이 있었다고 명시
  - LLM 생성물, regex 후보, 공식문서 근거, 사용자가 승인한 규칙의 provenance가 섞이면 라벨러/RAG 판별기 기준으로 쓸 수 없다고 정리
- 현재 아키텍처의 부족한 점을 다시 기록함
  - 정적 분석 계층이 약함
  - GDScript AST/파서 기반 검증이 없음
  - Godot 프로젝트 의존성 그래프가 약함
  - 실행/문법 검증이 약함
  - 라벨 taxonomy가 아직 뭉툭함
  - LLM 생성물과 검증된 정답의 provenance 구분이 약함
  - 데이터 누수/중복 제거 설계가 약함
- 다음 작업 방향을 `godot_docs_full` 원본 분석으로 재설정함
  - 바로 RAG나 catalog를 다시 만드는 것이 아니라 `outputs/godot_docs_full/pages` 자체를 먼저 분석하기로 함
  - class reference, migration, tutorial 문서가 각각 어떤 Markdown 구조를 갖는지 확인해야 함
  - Godot 공식문서 구조에 맞춰 페이지 단위, 섹션 단위, API 멤버 단위 중 어떤 청크 단위를 쓸지 다시 설계해야 함
  - 청킹 전에 검증 리포트 기준을 먼저 정의해야 한다고 정리
- 개발 회고: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/ko/retrospectives/2026-06-18-godot-rag-reset.md)

### 2026 년 6 월 17 일

- Godot 4 코딩 모델 방향을 단순 Q&A 학습이 아니라 SWE-agent trajectory 학습 관점으로 다시 정리함
  - 작은 instruction Q&A만으로는 “맵을 만들어줘” 같은 프로젝트 단위 요청을 처리하기 어렵다고 판단
  - 실제 코딩 에이전트는 레포지토리 탐색, 관련 파일 선택, 코드 수정, 테스트/검증, patch 생성까지 이어지는 trajectory가 필요하다고 정리
  - 관련 키워드로 `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`을 기록
  - 참고 사례로 SWE-agent trajectories, SWE-smith, SWE-Gym, CoderForge-Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot-dodo, wallstoneai dataset을 정리
- Godot LLM 개발 전체 로드맵을 이미지와 문서로 기록
  - 전체 흐름을 `데이터 -> 1차 RAG 챗봇 -> SFT -> DPO -> SWE Agent` 단계로 정리
  - Stage 0 준비 단계부터 Stage 6 지속적 개선까지 나누어, 데이터 수집/구조화, 1차 RAG 챗봇, 데이터 라벨링, 모델 학습, SWE Agent 개발, 운영/재학습 흐름을 기록
  - 핵심은 1차 RAG 챗봇을 먼저 Godot 문서 전문가로 만들고, 그 챗봇을 이용해 GitHub 데이터를 라벨링/가공한 뒤 모델 학습과 SWE Agent로 확장하는 것
- Godot RAG 판별기 기반 데이터 생성 구조를 메모로 추가
  - LLM에게 최종 라벨 결정을 맡기지 않고, 라벨과 검증은 시스템 파이프라인이 결정하는 구조로 정리
  - LLM은 수정 코드, 설명, SFT 질문/답변, DPO 나쁜 답변, patch 초안 같은 생성 보조 역할만 맡는 방향으로 설계
  - API 매핑 DB, 공식문서 벡터 DB, 라벨 프로토타입 DB를 기반으로 심볼 추출, 검색, 라벨 스코어링, JSONL 조립/검증까지 이어지는 흐름을 기록
  - 생성 대상 데이터셋을 version classification, api mapping, migration fix, instruction SFT, DPO preference, repo explorer, patch generation, metadata verification 8가지로 정리
- Godot RAG 판별기에서 Qwen 3.6 코딩모델로 이어지는 MVP 개발 흐름을 별도 메모로 정리
  - `godot_docs_full.zip` 원본 문서 준비부터 `chunk_docs.py` 기반 1차 청킹, Godot 전용 후처리, 로컬 검색 인프라 구축까지의 흐름을 기록
  - Vector DB, Keyword Index, Reranker, API Mapping DB, Label Prototype DB를 조합해 라벨을 시스템이 결정하는 구조로 정리
  - GitHub 데이터를 구조화한 뒤 RAG 판별기를 실행하고, LLM은 수정 코드/설명/QA 샘플 같은 생성 보조 역할만 맡도록 역할을 분리
  - 1차 Qwen 3.6 SFT에서는 Godot 4 우선 사고, GDScript 기본 출력, Godot 3 API 거부를 목표로 하고, 이후 DPO와 SWE 확장으로 이어지는 흐름을 기록
- GitHub 잔디 반영 문제를 해결하기 위해 Git author/email 설정을 정리
  - 전역 Git 설정을 `yyeongjin <appsky1888@gmail.com>`으로 변경
  - 기존 `main` 히스토리의 author/committer 이메일이 로컬 호스트 이메일, naver 이메일, GitHub noreply 등으로 섞여 있던 문제를 확인
  - `main` 히스토리의 author/committer를 `yyeongjin <appsky1888@gmail.com>`으로 통일하고 원격에 반영
  - 재작성 전 상태는 로컬 백업 브랜치 `backup/before-author-email-rewrite-2026-06-17`에 보관
- 기록 문서
  - 연구 메모: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/ko/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - 연구 메모: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/ko/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - 연구 메모: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/ko/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - 로드맵: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/ko/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - 개발 회고: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/ko/retrospectives/2026-06-17-godot-rag-judge.md)

### 2026 년 6 월 14 일

- 서울로 올라가는 버스 안에서 Godot 4 데이터셋/RAG 파이프라인에 대한 의문을 다시 정리함
  - 기존에는 Godot 공식 문서를 크롤링하고, GitHub 프로젝트를 `md`, `jsonl` 형태로 변환한 뒤 RAG 챗봇을 통해 Godot 3/4 여부를 판별하는 구조를 생각했음
  - 하지만 실제로는 프로젝트 전체 문맥과 검색된 공식 문서 조각을 한 번에 모델 입력 컨텍스트에 담을 수 있을지 의문이 생김
- RAG 챗봇을 만들었을 때의 입력 컨텍스트 한계를 고민
  - 하나의 GitHub 프로젝트에도 README, 디렉터리 구조, 여러 `.gd` 파일, 씬 파일, 리소스 경로가 포함됨
  - 여기에 RAG로 검색된 공식 문서까지 붙으면 입력이 커지기 때문에, 단순히 문서를 많이 모으는 것보다 어떤 파일과 문서 조각을 선별할지 설계하는 것이 더 중요하다고 판단함
- 질문/정답 데이터셋의 형태에 대한 의문을 정리
  - “맵을 만들어줘” 같은 요청은 단순히 답변 코드 하나로 끝나는 문제가 아닐 수 있음
  - 실제로는 프로젝트 구조 파악, 사용할 에셋 확인, 기존 코드 스타일 분석, Godot 4 문법 검토, 수정 파일 결정 같은 여러 추론 단계를 거쳐야 함
  - 따라서 instruction 데이터셋에 최종 코드만 넣는 것이 충분한지, 탐색과 판단 과정까지 데이터로 남겨야 하는지 고민하게 됨
- 청크 단위 처리 중 Python 가중치가 다시 강해질 가능성을 고민
  - “Godot 4로 맵을 만들어줘”라고 요청해도, 모델이 프로젝트와 문서를 청크 단위로 읽는 과정에서 Python 중심의 사전 학습 가중치가 다시 튀어나올 수 있다고 생각함
  - Godot 4 문맥을 프롬프트 앞단에서 강하게 주입하고, 데이터 전처리 단계에서 Godot 3 코드나 Python식 답변이 섞이지 않도록 더 강하게 필터링해야 할 필요를 느낌
- 오늘의 정리
  - RAG나 크롤링 자체가 해결책은 아니며, 중요한 것은 모델이 실제 요청에서 어떤 문맥을 읽고 어떤 판단을 하게 만들지 설계하는 것
  - 프로젝트 컨텍스트를 파일/역할/의존성 기준으로 나누고, instruction 데이터에는 최종 답변뿐 아니라 필요한 경우 탐색과 판단 흐름도 포함하는 방향을 검토하기로 함
  - Godot 4 문맥이 추론 과정에서 희석되지 않도록 프롬프트, 태그, 필터링, 선호 데이터 기준을 더 강하게 설계할 필요가 있음
- 개발 회고: [docs/retrospectives/2026-06-14.md](docs/ko/retrospectives/2026-06-14.md)

### 2026 년 6 월 12 일

- 오랜만에 개발 회고를 다시 작성하기로 함
  - 그동안 너무 완벽한 기록만 남기고 싶다는 생각 때문에 오히려 기록을 미루게 되었음
  - 지난 약 10일 동안 진행했던 시도와 고민을 의미 있게 남기기 위해, Godot 특화 코딩 모델을 만들기 위한 조사와 아키텍처 설계 과정을 정리함
- RunPod 사용료를 줄이기 위해 로컬 PC에 Qwen 계열 모델을 배치하는 실험을 진행
  - RTX 3060 환경에서 9B 모델을 WSL로 구동해보려 했음
  - 하지만 네트워크 연결 속도와 응답 지연 문제가 심했고, 실제 답변을 생성하기 전 사고 단계에서만 5분 이상 소요되어 로컬 구동 실험은 중단함
- Godot 특화 모델 학습을 위해 먼저 데이터셋 수집 방식을 조사
  - Hugging Face의 [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset)을 참고 데이터셋으로 확인
  - Gemini를 통해 해당 데이터셋이 어떤 방식으로 만들어졌는지 분석
  - 핵심은 GitHub 레포지토리 단위로 [README.md](README.md), `.gd` 파일, 프로젝트 구조를 하나의 텍스트로 병합하고, `project.godot` 설정 파일과 GDScript 문법 차이를 이용해 Godot 3/4 버전을 분류하는 방식이었음
  - 특히 `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D` 같은 버전별 단서를 활용하면 JSON 기반 의존성 파일이 없는 비주류 언어도 버전 필터링이 가능하다는 인사이트를 얻음
- 파인튜닝 흐름을 이해하기 위해 OPL이라는 고전 프로그래밍 언어를 대상으로 한 파인튜닝 영상을 참고
  - 참고: https://www.youtube.com/watch?v=5wGD92ktQL4
  - 다만 데이터셋을 수집하는 것과 실제 학습 가능한 형태로 만드는 것은 별개의 문제라는 점을 느낌
- SSAFY 코치님께 특정 버전의 비주류 언어 데이터를 효과적으로 수집하는 방법을 질문
  - 현재 참고한 Godot 데이터셋은 assistant 학습용 Q&A 데이터셋이라기보다 raw 코드 데이터셋에 가깝다는 답변을 받음
  - 챗봇 형태의 제품을 만들려면 raw 데이터를 그대로 넣는 것보다, LLM을 이용해 질문/답변 쌍을 생성하고 instruction 데이터셋으로 가공해야 한다는 방향을 잡음
  - 이 과정을 거치지 않으면 “맵을 설계해줘” 같은 요청에 대해 기존 모델이 많이 학습한 Python 중심 답변을 생성할 가능성이 높다고 판단함
- instruction 데이터셋 후보로 [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)를 확인
  - 대부분 Python 중심으로 작성되어 있어 Godot 4 전용 학습 데이터로 그대로 사용하기에는 적합하지 않다고 판단
  - “Godot을 명시하지 않아도 Godot 답변을 하도록 만들 수 있을까?”라는 의문을 가졌지만, 기존 모델의 Python 가중치가 크기 때문에 질문에 `Godot`이라는 맥락을 명확히 주는 것이 정답 가능성을 높이는 방향이라고 정리함
- 학교 선배님께 RAG와 프롬프팅 방향에 대해 자문
  - 전체 데이터를 모델에 모두 주입하기보다, 마크다운 문서 기반의 벡터 검색 구조를 만들고 필요한 데이터를 찾게 하는 지도를 만드는 방식이 더 현실적일 수 있다는 조언을 받음
  - 대규모 문서를 전부 재인덱싱하는 비용과 시간이 크기 때문에, 현재 단계에서는 학습보다 검색/프롬프팅 기반 구조가 더 적합할 수 있다고 판단함
- Godot 특화 코딩 모델을 만들기 위한 초기 아키텍처를 설계
  - 처음에는 `데이터셋 수집 -> 질문/정답 데이터셋 생성 -> 모델 학습` 정도의 단순한 구조를 생각함
  - 하지만 Godot 3에서 4로 바뀐 내용을 충분히 알아야 정확한 필터링과 정답 데이터 생성이 가능하다는 문제가 있었음
  - 잘못하면 Godot 3 코드, Python 코드, 구버전 API가 정답 데이터에 섞일 수 있다고 판단하여 아키텍처를 다시 고민함
- Godot 3/4 버전 분류와 변환을 위해 공식 문서 기반 RAG 챗봇을 앞단에 배치하는 구조를 설계
  - Godot 공식 마이그레이션 문서와 Godot 4 문서를 크롤링해 RAG 챗봇을 만들고, 이 챗봇을 이용해 수집 데이터가 Godot 3인지 4인지 분류하는 방향을 떠올림
  - 이후 Godot 4로 판별된 데이터만 instruction 데이터셋으로 가공하는 흐름을 구상함
- ChatGPT를 통해 추가적으로 SFT/DPO 학습 방향에 대한 인사이트를 얻음
  - SFT에서는 Godot 3/4 분류, Godot 3 -> 4 변환, Godot 4 코드 생성, Godot 4 오류 수정, Godot 3 API 거부/교정 같은 태스크를 만들 수 있음
  - DPO/Preference에서는 `나쁜 답변 = Godot 3 코드가 섞인 답변`, `좋은 답변 = Godot 4 순수 코드 답변`으로 선호 데이터를 구성할 수 있다는 방향을 정리함
- [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai)를 사용해 Godot 공식 문서 크롤링을 진행
  - 시작 문서: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Godot 4 공식 문서, Godot 3 -> 4 마이그레이션 문서, Godot 4 class reference, Godot 4 tutorial docs를 포함해 약 1,500페이지 가까이 크롤링하고 문서화함
  - 생각보다 양이 많아 보였지만 전체 모델 컨텍스트 기준으로는 약 3% 정도의 규모라고 판단함
- 데이터 저장과 학습 파이프라인의 디스크 I/O 병목에 대해 학교 선배님께 추가 자문
  - 실시간으로 파인튜닝을 돌리기보다, 데이터 확보와 전처리/후처리를 실시간에 가깝게 처리하고 학습은 배치성으로 수행하는 편이 낫다는 조언을 받음
  - 데이터셋이 특정 수치 이상 쌓였을 때 강화학습 또는 파인튜닝을 실행하는 방식으로 메트릭 기반 배치 처리를 고려하기로 함
  - 리인덱싱 비용은 구조적으로 완전히 제거하기 어렵기 때문에, 학습 실시간성보다 데이터 확보와 가공 파이프라인의 안정성이 더 중요하다고 정리함
- 현재 정리한 전체 방향
  - 공식 문서를 크롤링해 Godot 4 기준 RAG 지식 베이스를 구축
  - GitHub Godot 프로젝트를 수집하고 레포지토리 단위로 README, 프로젝트 구조, GDScript 파일을 병합
  - `project.godot` 설정과 Godot 3/4 문법 차이를 이용해 1차 필터링
  - RAG 챗봇을 이용해 Godot 3/4 여부, 구버전 API 사용 여부, Godot 4 적합성을 추가 판별
  - Godot 4로 정제된 데이터에서 instruction/response 데이터를 생성
  - SFT와 DPO/Preference 데이터로 Godot 4 코딩 모델을 학습
- 회고
  - 지난 10일 동안 완성된 결과물만 남기려는 생각 때문에 오히려 과정을 기록하지 못했음
  - 하지만 실패한 실험, 막혔던 지점, 중간에 바뀐 판단이야말로 다음 방향을 잡는 데 중요한 기록이라는 것을 느낌
  - 앞으로는 완벽한 결과만 남기려 하기보다, 시도와 판단의 흐름을 꾸준히 남기면서 발전해나가기로 함
- 개발 회고: [docs/retrospectives/2026-06-12.md](docs/ko/retrospectives/2026-06-12.md)

### 2026 년 6 월 2 일

- Godot 작업 보조 모델로 [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)를 새로 시도하기로 함
  - 다만 해당 모델은 이미지 해석 능력이 부족하므로, Codex가 에셋 이미지를 직접 확인하고 해석하는 보조 역할을 맡는 방향으로 정리
  - Codex가 [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md)에 에셋 경로, 픽셀 크기, 용도, 중복 여부, 주의사항을 영어 설명으로 저장
  - Qwen이 Godot 코딩 중 에셋을 선택할 때 PNG를 직접 열기보다 문서화된 에셋 설명을 참고하도록 할 계획
- Qwen에서 `web-search-mcp`를 통해 Reddit MCP 후보를 조사하고 [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)를 추가
  - Reddit 검색/조사 흐름을 MCP로 붙여 커뮤니티 사례나 Godot 관련 문제 해결 자료를 더 쉽게 찾는 방향을 실험
- 로컬에서 모델을 쉽게 구동할 수 있는 참고 프로젝트로 [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090)를 확인
  - 로컬 GPU/서버 환경에서 모델 실행 구성을 단순화하는 데 참고할 수 있을지 검토 예정
- 파인튜닝/학습 실험 후보로 [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)를 확인
  - 향후 Godot 작업 패턴이나 실패 사례를 모아 모델 적응/튜닝이 필요해질 경우 시도해볼 예정
- `qwen2.5-coder`는 vLLM과 llama.cpp 실행 여부에 따라 응답 양상이 달랐음
  - llama.cpp에서는 Qwen Code의 tool calling이 제대로 연결되지 않아 `<function=glob>` 같은 텍스트를 출력하는 문제가 발생
  - vLLM 쪽은 실행 방식상 tool calling 가능성이 더 높지만, 현재 실험 기준으로는 둘 다 결론적으로 안정적인 코드 수정까지 이어지지 못함
  - 현재 모델/서빙 조합은 전체 프로젝트 맥락을 잡아 고치는 능력이 부족했지만, 이를 포기하지 않고 Godot 코딩 도구로 만들기 위한 파인튜닝/환경 정렬 과제로 보기로 함
  - 목표는 Qwen을 제한적 보조 도구가 아니라 실제 코드 수정까지 수행하는 코딩 에이전트로 만드는 것
- 코치님께서 알려주신 AlphaEvolve에 대해 추가 인사이트를 찾아보고, 필요하다면 프로젝트의 실험/최적화 흐름에 도입할지 판단하기로 함
- 개발 회고: [docs/retrospectives/2026-06-02.md](docs/ko/retrospectives/2026-06-02.md)

### 2026 년 6 월 1 일

- Godot 프로젝트를 실행하고 맵 생성 결과를 확인
  - 오늘 실제 프로젝트 작업은 Godot을 돌려 맵 상태를 보는 것이 중심이었음
  - 모델이 이미지와 화면 결과를 안정적으로 해석하지 못해 맵 개선 판단이 어려웠음
- 개인 비밀 저장소에서 웹 리서치 MCP 커스텀
  - `web-search-mcp`를 원하는 검색 흐름과 출력에 맞게 조정
  - Qwen Code 외의 도구에서는 web-search MCP 사용성이 기대보다 좋지 않아 막막함을 느낌
- Qwen Code, Codex, OpenCode 비교 테스트
  - Qwen Code는 반복되는 답변과 계획 재시도가 자주 발생
  - Codex와 OpenCode는 Godot 맥락 이해와 이미지 해석에서 한계를 보임
  - 일부 도구는 계획을 세우다가 실패하고, 리서치 목적의 서브에이전트가 파일시스템을 조회하는 등 흐름이 어긋남
- Godot 특화 모델 실험
  - Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` 모델을 RunPod에서 사용
  - 참고: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - 여러 모델이 Godot 최신 버전보다 과거 버전 코드 패턴을 제안하는 경향이 있어 특화 모델을 시도함
  - 다만 해당 특화 모델은 파라미터가 작고 문맥 이해가 약해 기대만큼 안정적이지 않았음
- AI 도구 사용 회고
  - Qwen Code는 문서대로 튜닝하지 않으면 어떤 모델을 써도 반복 문제가 쉽게 개선되지 않을 것 같음
  - Godot 작업은 실제 실행 화면 검증 없이는 완료로 보기 어려움
  - 이 분야는 나와 잘 맞지 않는 것 같다는 생각을 남김
  - 내일부터는 필요한 Godot 작업 패턴을 직접 모아 파인튜닝을 시도해야겠다고 판단
- 개발 회고: [docs/retrospectives/2026-06-01.md](docs/ko/retrospectives/2026-06-01.md)
- 회의록: [docs/meetings/2026-06-01.md](docs/ko/meetings/2026-06-01.md)

</details>

<details>
<summary>2026년 5월</summary>

### 2026 년 5 월 29 일

- Qwen Code 자동화 환경 정리
  - 원본 `qwen-code`의 `.github` 워크플로우와 `.qwen` 설정 경로를 맞춰 `test/ci-verify` 브랜치에 반영
  - `.qwen` 디렉터리가 ignore 처리되어 있어 `git add -f .qwen`으로 강제 포함
  - Qwen PR 리뷰, 이슈 triage, follow-up bot 관련 GitHub Actions 구성 확인
  - `QwenLM/qwen-code` 전용 repository guard를 Qwen 자동화 workflow에서는 현재 레포 기준으로 조정
- RunPod self-hosted Qwen API 연동 방식 정리
  - GitHub Actions Secrets 기준으로 `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL` 필요
  - `QWEN_CODE_BOT_TOKEN`, `CI_BOT_PAT`은 모델 API 키가 아니라 GitHub PAT 용도임을 구분
- CI 정리
  - Qwen Code 원본 구조를 전제로 한 SDK Python 체크와 E2E Tests workflow 제거
  - 현재 프로젝트에는 `packages/sdk-python`, `npm run build`, `npm run bundle`, `test:e2e` 구조가 없어 원본 CI를 그대로 유지하면 실패함
  - `Idea World CI`는 현재 레포에 맞게 `npm ci` + `npm run lint` 중심으로 단순화
  - PR #3에서 최신 lint 체크와 Qwen PR Review 수동 실행 성공 후 squash merge 완료
- 웹 검색 MCP 조사
  - `bing`, `brave`, `duckduckgo` 검색을 제공하는 `web-search-mcp` 확인
  - 참고: https://github.com/mrkrsl/web-search-mcp
  - 나중에 포크해서 검색 결과 포맷과 Qwen Code 흐름에 맞게 커스텀할 계획
- Qwen 3.6 모델 사용 중 발견한 문제
  - `.github` 워크플로우를 그대로 sync해야 하는 작업을 `.qwen` 일부 파일 복사로 잘못 해석
  - 단순한 디렉터리 동기화 작업일수록 원본/대상 diff 검증을 먼저 해야 한다는 점을 확인
  - 웹 검색 결과를 찾는 능력은 좋아졌지만, 검색 결과를 코드 작업 맥락에 맞게 해석하는 능력은 별도 검증이 필요
- 오후 2시 이후 인터넷 장애로 RunPod Qwen 서버가 끊겨 추가 자동화 검증이 중단됨
- 개발 회고: [docs/retrospectives/2026-05-29.md](docs/ko/retrospectives/2026-05-29.md)

### 2026 년 5 월 28 일

- 프로젝트 생성
- 귀농 게임 컨셉 정리
- 게임 에셋 수집 및 다운로드 완료 (132 개 PNG)
  - GitHub 레포 클론: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - 출처: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - 에셋 분류: characters (26 개), tiles (19 개), objects (36 개), ui (31 개)
  - 모두 상업적 이용 가능
- CI/CD 파이프라인 세팅: GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9 flat config 마이그레이션 (`.eslintrc.json` → `eslint.config.js`)
  - reviewdog `fail_level` 버그 수정 (`errors` → `error`)
  - CodeRabbit AI PR 리뷰 — 모든 체크 통과 (5/5 ✅)
  - CodeFactor 연동 완료 — 코드 점수 (A~F) 자동 평가
- AI 도구 연동: CodeRabbit + Qwen Code (RunPod self-hosted)
- LLM: Qwen 3.6 35B (RunPod) 로 개발 진행
- 개발 회고: [docs/retrospectives/2026-05-28.md](docs/ko/retrospectives/2026-05-28.md)

</details>

## 에셋 구조

```
assets/
├── characters/    - 캐릭터, 동물 스프라이트
├── tiles/         - 타일셋 (지면, 물, 건물, 환경)
├── objects/       - 가구, 작물, 나무, 도구
├── ui/            - 버튼, 대화상자, 아이콘, 마우스 커서
├── music/         - BGM (미정리)
└── sfx/           - 효과음 (미정리)
```

## Godot 공식문서 RAG 데이터 준비

Godot 3/4 판별기와 향후 Qwen 기반 Godot 코딩 모델 학습을 위해 공식 문서 기반 RAG 데이터를 별도로 구축했다. 목표는 LLM이 라벨을 임의로 결정하는 구조가 아니라, 공식 문서에서 나온 근거 청크와 시스템 룰을 기반으로 라벨 후보를 만들고 LLM은 설명/수정 코드/학습 데이터 생성 보조만 맡게 하는 것이다.

관련 문서는 다음 위치에 모은다.

- [docs/README.md](docs/ko/README.md): 문서 디렉토리 인덱스
- `docs/research-notes/`: 설계 메모와 데이터 생성 구조
- `docs/roadmaps/`: 전체 개발 로드맵
- `docs/retrospectives/`: 날짜별 회고
- `work/godot_rag/`: 현재 비움. RAG 청킹/후처리 산출물은 제거됨
- `outputs/godot_docs_full/`: Godot 공식문서 크롤링 결과

관련 회고:

- [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/ko/retrospectives/2026-06-17-godot-rag-judge.md)
- [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/ko/retrospectives/2026-06-18-godot-rag-reset.md)

### Source Data

RAG에 사용할 공식문서 원본은 다음 경로다.

```text
outputs/godot_docs_full/pages
```

`outputs/godot_docs_stable`은 중간 복구 폴더라 RAG 기준 데이터로 사용하지 않는다.

최종 수집 검증:

```text
Official search index target pages: 1568
Collected markdown pages: 1570
Missing pages: 0
Failed fetches: 0
```

2개가 더 많은 이유는 `@GDScript`, `@GlobalScope`의 URL 인코딩 alias가 함께 수집되었기 때문이다.

### Chunking Status

6월 17일에 생성했던 RAG 청킹/후처리/카탈로그 산출물은 6월 18일에 기준선에서 제거했다.

제거한 범위:

```text
v1 docs_chunks.jsonl
v2 docs_chunks_v2.jsonl
v3/v3.1 catalog/index/mapping 산출물
청킹/후처리/검증 초안 스크립트
초기 chat/index 초안
```

제거 이유:

```text
원본 공식문서 구조를 충분히 분석하지 않은 상태에서 청킹을 진행했다.
LLM에게 청킹과 후처리를 맡기면서 중간 판단이 불투명해졌다.
일부 API를 핵심 MVP로 간주하거나 하드코딩하는 방향으로 흐르면서 전체 문서 기반 RAG 목적이 흔들렸다.
결과적으로 청크 품질, 메타데이터, catalog 신뢰도를 별도로 검증하기 어려운 상태가 되었다.
```

다음 작업은 새 청크를 바로 만드는 것이 아니라, `outputs/godot_docs_full/pages` 원본 문서의 실제 구조를 먼저 분석하는 것이다.
