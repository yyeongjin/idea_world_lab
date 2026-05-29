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
