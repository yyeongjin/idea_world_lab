# 2026-06-25 소스 분석 점수화 구조 회고

오늘은 `label_prototypes`의 경계를 다시 정리했다.

처음에는 Godot 공식문서 Markdown을 `docs_chunks`, `api_mapping`, `label_prototypes` 세 테이블로 나누는 방향을 생각했다. 하지만 `docs_chunks`와 `api_mapping`은 역할이 분명한 반면, `label_prototypes`는 무엇을 기준으로 써야 하는지 경계가 흐렸다.

처음에는 이 테이블이 왜 필요한지 잘 이해하지 못했다. 이후 세 번째 흐름도인 Godot 3 -> Godot 4 코드 예시 생성 흐름을 기준으로 다시 보면서, `label_prototypes`가 Godot 3 -> Godot 4 코드 예시 JSONL 검색 테이블로 쓰이는 위치를 스스로 정리했다.

정리한 결론은 다음과 같다.

- `docs_chunks`는 Godot 4 공식문서 근거다.
- `api_mapping`은 Godot 3 -> Godot 4 변경 근거다.
- `label_prototypes`는 Godot 3 -> Godot 4 코드 예시 JSONL을 검색하고, 관련 없는 예시는 폐기한 뒤 변환 예시 JSONL을 만들기 위한 흐름에 사용한다.

앞으로는 파일시스템 단위로 Godot 프로젝트를 분석한다. `.gd`, `.tscn`, `.tres`, `project.godot` 등을 AST/코드 조각 단위로 나누고, 요청 유형에 따라 `docs_chunks`, `api_mapping`, `label_prototypes`를 검색한다. 이후 Qwen 3.6을 온디맨드로 호출해 해당 조각이 Godot 3인지, Godot 4인지, 마이그레이션이 필요한지, 코드 설명 데이터로 쓸 수 있는지 판단한다.

이 판단 결과를 score DB에 저장하고, 프로젝트 단위로 Godot 3/Godot 4/mixed/unknown 파일시스템을 분류한다. 이후에는 분류된 파일시스템을 기반으로 SFT와 DPO를 설계할 소스로 만들 예정이다.

관련 로드맵:

- `docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md`
