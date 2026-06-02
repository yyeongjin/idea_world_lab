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
