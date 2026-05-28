# Idea World

> 현실에서 이루고 싶은 것들을 게임으로 만든다.

## 컨셉
귀농 시뮬레이션 게임 — 스타듀밸리에서 느꼈던 평온함, 농장에서 차분하게 생활하는 것. 현실에서는 못 했지만 여기선 가능합니다.

## 개발 스택
- **LLM**: Qwen 3.6 35B (RunPod self-hosted, 개발 보조)
- **AI PR 리뷰**: CodeRabbit (GitHub App)
- **Static CI**: GitHub Actions + reviewdog + ESLint + actionlint
- **코드 점수**: CodeFactor (A~F 자동 평가)
- **에셋**: Sprout Lands, FarmLands, SpriteCook, Kenney (CC0/Free)

## AI 도구 연동
| 도구 | 연동 방식 | 상태 |
|------|----------|------|
| CodeRabbit | GitHub App 설치 | ✅ 연동 완료 (무료 OSS) |
| CodeFactor | GitHub 연동 | ✅ 연동 완료 (무료 OSS) |
| Qwen Code | RunPod self-hosted (`modelProviders`) | 📌 `QWEN_API_KEY` + `baseUrl` 필요 |

## 개발 일지

### 2026년 5월 28일
- 프로젝트 생성
- 귀농 게임 컨셉 정리
- 게임 에셋 수집 및 다운로드 완료 (132개 PNG)
  - GitHub 레포 클론: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - 출처: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - 에셋 분류: characters (26개), tiles (19개), objects (36개), ui (31개)
  - 모두 상업적 이용 가능
- CI/CD 파이프라인 세팅: GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9 flat config 마이그레이션 (`.eslintrc.json` → `eslint.config.js`)
  - reviewdog `fail_level` 버그 수정 (`errors` → `error`)
  - CodeRabbit AI PR 리뷰 — 모든 체크 통과 (5/5 ✅)
  - CodeFactor 연동 완료 — 코드 점수(A~F) 자동 평가
- AI 도구 연동: CodeRabbit + Qwen Code (RunPod self-hosted)
- LLM: Qwen 3.6 35B (RunPod)로 개발 진행

### 2026년 5월 28일 — Web Search MCP 테스트 회고

#### 테스트 개요
Qwen Code에서 MCP 서버를 통해 웹 검색을 활용해 CI/CD 도구 조사, API 엔드포인트 검색 등 개발 보조

#### MCP 서버 구성
| MCP 서버 | 엔진 | 역할 |
|----------|------|------|
| community-web-search | DuckDuckGo + Reddit | API 키 없음, 캐싱/블랙리스트 기반 |
| GitHub MCP | GitHub API | 레포/코드/PR 검색 |
| Brave Search | Brave API | 웹 검색 |

#### 테스트 결과

| MCP 서버 | 엔진 | 상태 | 문제 |
|----------|------|------|------|
| community-web-search | DuckDuckGo | ✅ 정상 | — |
| community-web-search | Reddit | ⚠️ 불안정 | 503 응답, 때때로 0 결과 |
| GitHub MCP | search_repositories | ❌ 실패 | 인증 에러 (`Authentication Failed`) |
| GitHub MCP | search_code | ❌ 실패 | 인증 에러 (`Authentication Failed`) |
| Brave Search | brave_web_search | ❌ 실패 | `SUBSCRIPTION_TOKEN_INVALID` |
| Brave Search | brave_local_search | ❌ 실패 | 토큰 만료 |
| community-web-search | scrape_url | ⚠️ 가끔 | Playwright Chromium 로딩 느림 |

#### 주요 발견
1. **DuckDuckGo가 가장 안정적** — uddg URL 파싱으로 10건 결과, ~2-3초 소요
2. **Reddit 검색 불안정** — JSON API가 503을 자주 반환, User-Agent 헤더 문제 가능성
3. **GitHub MCP 토큰 설정 누락** — `GITHUB_PERSONAL_ACCESS_TOKEN` env가 설정되지 않아 모든 search API 실패
4. **Brake Search 토큰 만료** — API 구독 토큰이 유효하지 않음
5. **scrape_url** — Playwright stealth 모드는 작동하지만 느림 (~10초 이상)

#### 개선 과제
- [ ] **GitHub MCP 토크 재설정**: `~/.qwen/settings.json`에 `GITHUB_PERSONAL_ACCESS_TOKEN` 추가
- [ ] **Reddit 엔진 개선**: retry 로직 추가, User-Agent 고정, fallback 처리
- [ ] **Brake Search 토큰 교체**: 새 API 구독 토큰 발급 필요
- [ ] **scrape_url 캐싱**: 동일 URL 반복 fetch 시 캐싱으로 응답 시간 개선
- [ ] **에러 로깅 강화**: MCP 서버 stdout/stderr 로깅으로 디버깅 용이성 확보
- [ ] **타임아웃 최적화**: 60초 타임아웃이 너무 김 — 검색엔진별로 개별 타임아웃 적용 고려

#### 결론
현재 community-web-search MCP는 DuckDuckGo 엔진만 실전 사용 가능. GitHub MCP와 Brave Search는 토큰 재설정 필요. Reddit 엔진은 retry/로깅 개선이 시급.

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