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
