# 2026-06-25 소스 분석 점수화 구조 회고

오늘은 공식문서 Markdown을 세 JSONL 테이블로 나누는 기준을 다시 정리했다.

처음에는 Godot 공식문서 Markdown을 `docs_chunks`, `api_mapping`, `label_prototypes` 세 테이블로 나누는 방향을 생각했다. 하지만 `docs_chunks`와 `api_mapping`은 역할이 분명한 반면, `label_prototypes`는 무엇을 기준으로 써야 하는지 경계가 흐렸다.

처음에는 세 테이블의 경계가 흐렸다. 이후 흐름도를 다시 보면서 세 테이블 모두 같은 방식으로 공식문서 Markdown을 JSONL로 분류해 저장하는 대상이라는 위치를 스스로 정리했다.

정리한 결론은 다음과 같다.

- `docs_chunks`는 Godot 4 공식문서 근거다.
- `api_mapping`은 Godot 3 -> Godot 4에서 함수명, 클래스명, 심볼명이 어떻게 바뀌었는지 저장하는 JSONL 대상이다.
- `label_prototypes`는 함수 사용 방식, 인자 구성, 호출 패턴이 통째로 바뀐 경우 어떻게 써야 하는지 저장하는 JSONL 대상이다.

앞으로는 파일시스템 단위로 Godot 프로젝트를 분석한다. `.gd`, `.tscn`, `.tres`, `project.godot` 등을 AST/코드 조각 단위로 나누고, 필요한 공식문서 JSONL 근거를 사용한다. 이후 Qwen 3.6을 온디맨드로 호출해 해당 조각이 Godot 3인지, Godot 4인지, 마이그레이션이 필요한지, 코드 설명 데이터로 쓸 수 있는지 판단한다.

이 판단 결과를 score DB에 저장하고, 프로젝트 단위로 Godot 3/Godot 4/mixed/unknown 파일시스템을 분류한다. 이후에는 분류된 파일시스템을 기반으로 SFT와 DPO를 설계할 소스로 만들 예정이다.

관련 로드맵:

- `docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md`
- `docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md`
