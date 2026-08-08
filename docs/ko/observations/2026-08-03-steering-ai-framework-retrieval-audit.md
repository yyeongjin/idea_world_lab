# 2026-08-03 Steering AI Framework 검색 재검증 상태

## 상태

이 문서는 **미완료**다. 기존 문서에 있던 반환 레코드와 SQLite 원문의 일치
여부는 데이터 정합성만 보여줄 뿐, 관련 문서가 하이브리드 검색 순위에서 누락됐는지를
증명하지 못한다. 따라서 기존 검색 성공·누락 판단은 모두 폐기했다.

## 확인한 범위

```json
{
  "repository": "GDQuest/godot-steering-ai-framework",
  "commit": "9d7cf0deff805d8f2a5316c33f3c85cffa3376a7",
  "license": "MIT",
  "status": "incomplete",
  "scope": "selected_files",
  "processed_source_files": 5,
  "processed_chunks": 48,
  "qwen_validation": "not_run"
}
```

- `godot/Demos/Quickstart/Agent.gd`
- `godot/Demos/Quickstart/Player.gd`
- `godot/Demos/SeekFlee/Spawner.gd`
- `godot/addons/com.gdquest.godot-steering-ai-framework/Agents/GSAICharacterBody2DAgent.gd`
- `godot/addons/com.gdquest.godot-steering-ai-framework/Behaviors/GSAISeek.gd`

## 아직 주장할 수 없는 내용

48개 청크 각각에서 하이브리드 검색 실행 직후 SQLite 전체 레코드를 다시 읽지 않았다.
따라서 “SQLite에는 관련 문서가 있었지만 하이브리드 검색 상위 결과에 들지 못했다”는
구체 사례를 아직 확정할 수 없다. 실제 누락을 주장하려면 청크 원문, 당시
하이브리드 검색 순위, 누락된 SQLite 레코드 ID와 순위, 해당 레코드의
`raw_json` 전체를 한 묶음으로 기록해야 한다.

## 보존한 원시 산출물

[부분 실행 원시 JSON](../../../outputs/source-flow-reports/2026-08-03-repository-exception-retrieval.json)은
재검증 입력으로만 보존한다. 이 파일만으로 검색 품질 성공을 주장하지 않는다.
