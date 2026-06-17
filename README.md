# Idea World

> 현실에서 이루고 싶은 것들을 게임으로 만든다.

## 컨셉

귀농 시뮬레이션 게임 — 스타듀밸리에서 느꼈던 평온함, 농장에서 차분하게 생활하는 것. 현실에서는 못 했지만 여기선 가능합니다.

## 개발 스택

- **LLM**: Qwen 3.6 35B (RunPod self-hosted, 개발 보조)
- **AI PR 리뷰**: CodeRabbit (GitHub App)
- **Static CI**: GitHub Actions + ESLint
- **코드 점수**: CodeFactor (A~F 자동 평가)
- **에셋**: Sprout Lands, FarmLands, SpriteCook, Kenney (CC0/Free)

## AI 도구 연동

| 도구       | 연동 방식                             | 상태                               |
| ---------- | ------------------------------------- | ---------------------------------- |
| CodeRabbit | GitHub App 설치                       | ✅ 연동 완료 (무료 OSS)            |
| CodeFactor | GitHub 연동                           | ✅ 연동 완료 (무료 OSS)            |
| Qwen Code  | RunPod self-hosted (`modelProviders`) | 📌 `QWEN_API_KEY` + `baseUrl` 필요 |

## 개발 일지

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
  - GitHub 데이터를 구조화한 뒤 RAG 판별기를 실행하고, LLM은 수정 코드/설명/QA 샘플/DPO 후보 생성만 보조하도록 역할을 분리
  - 1차 Qwen 3.6 SFT에서는 Godot 4 우선 사고, GDScript 기본 출력, Godot 3 API 거부를 목표로 하고, 이후 DPO와 SWE 확장으로 이어지는 흐름을 기록
- GitHub 잔디 반영 문제를 해결하기 위해 Git author/email 설정을 정리
  - 전역 Git 설정을 `yyeongjin <appsky1888@gmail.com>`으로 변경
  - 기존 `main` 히스토리의 author/committer 이메일이 로컬 호스트 이메일, naver 이메일, GitHub noreply 등으로 섞여 있던 문제를 확인
  - `main` 히스토리의 author/committer를 `yyeongjin <appsky1888@gmail.com>`으로 통일하고 원격에 반영
  - 재작성 전 상태는 로컬 백업 브랜치 `backup/before-author-email-rewrite-2026-06-17`에 보관
- 기록 문서
  - 연구 메모: `docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md`
  - 연구 메모: `docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md`
  - 연구 메모: `docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md`
  - 로드맵: `docs/roadmaps/2026-06-17-godot-llm-roadmap.md`
  - 개발 회고: `docs/retrospectives/2026-06-17-godot-rag-judge.md`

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
- 개발 회고: `docs/retrospectives/2026-06-14.md`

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
  - 핵심은 GitHub 레포지토리 단위로 `README.md`, `.gd` 파일, 프로젝트 구조를 하나의 텍스트로 병합하고, `project.godot` 설정 파일과 GDScript 문법 차이를 이용해 Godot 3/4 버전을 분류하는 방식이었음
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
- 개발 회고: `docs/retrospectives/2026-06-12.md`

### 2026 년 6 월 2 일

- Godot 작업 보조 모델로 [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)를 새로 시도하기로 함
  - 다만 해당 모델은 이미지 해석 능력이 부족하므로, Codex가 에셋 이미지를 직접 확인하고 해석하는 보조 역할을 맡는 방향으로 정리
  - Codex가 `assets/ASSET_LABELS.md`에 에셋 경로, 픽셀 크기, 용도, 중복 여부, 주의사항을 영어 설명으로 저장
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
- 개발 회고: `docs/retrospectives/2026-06-02.md`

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
- 개발 회고: `docs/retrospectives/2026-06-01.md`
- 회의록: `docs/meetings/2026-06-01.md`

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
- 개발 회고: `docs/retrospectives/2026-05-29.md`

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
- 개발 회고: `docs/retrospectives/2026-05-28.md`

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

```text
docs/README.md       문서 디렉토리 인덱스
docs/research-notes/   설계 메모와 데이터 생성 구조
docs/roadmaps/         전체 개발 로드맵
docs/retrospectives/   날짜별 회고
work/godot_rag/        RAG 생성/검증 코드와 산출물
outputs/godot_docs_full/ Godot 공식문서 크롤링 결과
```

이번 작업 회고:

```text
docs/retrospectives/2026-06-17-godot-rag-judge.md
```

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

### Chunking

1차 청킹 스크립트:

```text
work/godot_rag/chunk_docs.py
```

생성 결과:

```text
Input pages: 1570
Output chunks: 9741
Max chunk chars: 2800
Overlap chars: 350
```

재생성:

```bash
python3 work/godot_rag/chunk_docs.py \
  --docs outputs/godot_docs_full/pages \
  --out work/godot_rag/chunks/docs_chunks.jsonl \
  --max-chars 2800 \
  --overlap-chars 350 \
  --progress-every 100
```

### v2 Postprocessing

v2 후처리 스크립트:

```text
work/godot_rag/postprocess_chunks.py
```

v2에서는 Sphinx 잔여 문구, 404 청크, 너무 짧은 노이즈 청크를 제거하고 `symbols`, `class_name`, `section`, `member_type`, `member_name`, `is_migration_related` 같은 기본 Godot 메타데이터를 붙였다.

현재 v2 결과:

```text
Input chunks: 9741
Output chunks: 8778
Dropped 404 chunks: 3
Dropped short/noise chunks: 960
Migration-related chunks: 695
Class-reference chunks with class_name: 5204
```

실행:

```bash
python3 work/godot_rag/postprocess_chunks.py \
  --input work/godot_rag/chunks/docs_chunks.jsonl \
  --out work/godot_rag/chunks/docs_chunks_v2.jsonl \
  --min-chars 120
```

### Catalog-Based v3 Enrichment

v3는 예전처럼 일부 핵심 API를 하드코딩한 `api_focus` 청크를 만들지 않는다. 대신 v2의 모든 청크를 그대로 보존하고, 공식문서 전체에서 자동 추출한 catalog/index/mapping을 붙인다.

다만 이 v3는 “넓게 추출한 중간 산출물”이다. 공식문서 본문에서 API처럼 보이는 단어를 많이 잡아냈기 때문에 recall은 높지만, 실제 API와 일반 문서 단어가 같은 신뢰도로 섞일 수 있다.

v3 생성 파이프라인:

```bash
python3 work/godot_rag/build_symbol_catalog.py \
  --chunks work/godot_rag/chunks/docs_chunks_v2.jsonl \
  --out work/godot_rag/catalog/symbol_catalog.jsonl

python3 work/godot_rag/build_keyword_index.py \
  --catalog work/godot_rag/catalog/symbol_catalog.jsonl \
  --out work/godot_rag/catalog/keyword_index.json

python3 work/godot_rag/build_api_mapping.py \
  --chunks work/godot_rag/chunks/docs_chunks_v2.jsonl \
  --out work/godot_rag/catalog/api_mapping.jsonl

python3 work/godot_rag/make_chunks_v3.py \
  --chunks work/godot_rag/chunks/docs_chunks_v2.jsonl \
  --catalog work/godot_rag/catalog/symbol_catalog.jsonl \
  --keyword-index work/godot_rag/catalog/keyword_index.json \
  --api-mapping work/godot_rag/catalog/api_mapping.jsonl \
  --out work/godot_rag/chunks/docs_chunks_v3.jsonl
```

현재 v3 결과:

```text
Source v2 chunks: 8778
Output v3 chunks: 8778
Symbol catalog entries: 134922
Keyword index keys: 192257
Grounded API mapping records: 144
Validation status: pass
Retrieval smoke tests: 5 / 5 passed
```

v3에서 추가되는 주요 필드:

```json
{
  "qualified_symbols": ["CharacterBody2D.move_and_slide"],
  "retrieval_keys": ["CharacterBody2D", "move_and_slide"],
  "related_api_mappings": [],
  "search_text": "metadata-enriched text used for embedding"
}
```

### v3 Split Files

전체 `docs_chunks_v3.jsonl`은 약 189MB라 GitHub 단일 파일 제한에 걸릴 수 있다. 그래서 저장소에는 줄 단위로 보존되는 분할 파일을 올린다.

```text
work/godot_rag/chunks/docs_chunks_v3.part-000.jsonl
work/godot_rag/chunks/docs_chunks_v3.part-001.jsonl
work/godot_rag/chunks/docs_chunks_v3.part-002.jsonl
```

로컬에서 전체 파일을 재구성:

```bash
cat work/godot_rag/chunks/docs_chunks_v3.part-*.jsonl \
  > work/godot_rag/chunks/docs_chunks_v3.jsonl
```

재구성된 `docs_chunks_v3.jsonl`은 git ignore 대상이다.

### Trust-Tiered v3.1 Enrichment

v3.1은 현재 권장 산출물이다. 핵심 변경은 “많이 추출하되, 신뢰도와 용도를 분리한다”는 점이다.

v3.1에서는 legacy 혼합 필드인 `symbols`, `qualified_symbols`, `related_api_mappings`를 최종 검색/라벨링 기준으로 쓰지 않는다. 대신 다음처럼 분리한다.

```text
trusted_api_symbols    class reference 구조에서 확인된 class/method/property/signal/constant
syntax_symbols         GDScript/migration 문서에서 확인된 문법 요소
migration_mappings     old -> new 관계가 근거 chunk와 함께 연결된 매핑
mentioned_symbols      tutorial/body에서 언급된 기존 trusted/syntax 심볼
candidate_terms        검색 recall 보조용 후보 단어
rejected_terms         라벨/검색 점수에 쓰면 안 되는 일반 단어
retrieval_keys         hybrid retrieval에 사용할 안전한 키 묶음
search_text            embedding용 보강 텍스트
```

v3.1 생성:

```bash
python3 work/godot_rag/build_v31_artifacts.py \
  --chunks work/godot_rag/chunks/docs_chunks_v2.jsonl \
  --api-mapping work/godot_rag/catalog/api_mapping.jsonl \
  --out-chunks work/godot_rag/chunks/docs_chunks_v3_1.jsonl \
  --catalog-dir work/godot_rag/catalog_v3_1 \
  --validation-dir work/godot_rag/validation_v3_1
```

v3.1 정합성 검증:

```bash
python3 work/godot_rag/validate_v31_artifacts.py \
  --v2 work/godot_rag/chunks/docs_chunks_v2.jsonl \
  --v31 work/godot_rag/chunks/docs_chunks_v3_1.jsonl \
  --catalog-dir work/godot_rag/catalog_v3_1 \
  --out work/godot_rag/validation_v3_1/validation_report.json
```

현재 v3.1 결과:

```text
Source v2 chunks: 8778
Output v3.1 chunks: 8778
Trusted API catalog entries: 26318
Syntax catalog entries: 68
API mapping records: 144
Mention index keys: 10292
Keyword keys: 71543
Validation status: pass
Retrieval smoke tests: 5 / 5 passed
```

v3.1 산출물:

```text
work/godot_rag/chunks/docs_chunks_v3_1.jsonl
work/godot_rag/chunks/docs_chunks_v3_1.summary.json
work/godot_rag/catalog_v3_1/trusted_api_catalog.jsonl
work/godot_rag/catalog_v3_1/syntax_catalog.jsonl
work/godot_rag/catalog_v3_1/api_mapping.jsonl
work/godot_rag/catalog_v3_1/mention_index.json
work/godot_rag/catalog_v3_1/keyword_index.json
work/godot_rag/catalog_v3_1/v3_1.summary.json
work/godot_rag/validation_v3_1/validation_report.json
work/godot_rag/validation_v3_1/retrieval_smoke_test.json
```

`docs_chunks_v3_1.jsonl`은 약 47MB라 현재는 분할하지 않고 저장소에 직접 보관한다.

### Validation

구 v3 정합성 검증:

```bash
python3 work/godot_rag/validate_rag_artifacts.py
```

검증 항목:

```text
v2 chunk_id set == v3 chunk_id set
no missing or extra v3 chunks
catalog/index/mapping references point to existing chunks
search_text is present
no old hardcoded api_focus fields remain
```

검색 smoke test:

```bash
python3 work/godot_rag/retrieval_smoke_test.py \
  --chunks work/godot_rag/chunks/docs_chunks_v3.jsonl \
  --out work/godot_rag/validation/retrieval_smoke_test.json \
  --top-k 5
```

대표 테스트 질의:

```text
KinematicBody2D Godot 4 replacement
CharacterBody2D move_and_slide velocity
yield await Godot 4
export var @export Godot 4
onready var @onready Godot 4
```

### Embedding

임베딩할 때는 원문 `text`가 아니라 검색용으로 보강된 `search_text`를 사용한다. 현재는 v3.1 산출물을 우선 사용한다.

```bash
python3 work/godot_rag/build_index.py \
  --chunks-jsonl work/godot_rag/chunks/docs_chunks_v3_1.jsonl \
  --out work/godot_rag/index \
  --text-field search_text \
  --model Qwen/Qwen3-Embedding-8B
```

### Current Design Rule

최종 Godot 3/4 라벨 결정은 LLM이 아니라 Python pipeline이 수행한다.

```text
trusted_api_symbols + syntax_symbols + migration_mappings -> 라벨 결정 근거
mentioned_symbols + candidate_terms -> 검색 recall 보조
rejected_terms -> 라벨/검색 점수에서 제외
```

LLM endpoint는 설명 생성, 수정 코드 초안, SFT/DPO 데이터 생성 보조로만 사용하는 것이 현재 설계 방향이다.
