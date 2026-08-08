# 2026-08-03 Game Template 검색 재검증 상태

## 상태

이 문서는 **미완료**다. 기존 문서의 반환 레코드·SQLite 원문 일치 여부와 일부
직접 SQL 결과만으로는 관련 문서가 실제 하이브리드 검색 순위에서 누락됐다고 판단할 수
없다. 기존 검색 성공·누락 판단은 모두 폐기했다.

## 확인한 범위

```json
{
  "repository": "Maaack/Godot-Game-Template",
  "commit": "f1c814420ff38266348262b1e68d4662793b39d1",
  "license": "MIT",
  "status": "incomplete",
  "scope": "selected_files",
  "processed_source_files": 2,
  "processed_chunks": 37,
  "qwen_validation": "not_run"
}
```

- `addons/maaacks_game_template/base/nodes/menus/main_menu/main_menu.gd`
- `scenes/game/scripts/game_timer.gd`

## 아직 주장할 수 없는 내용

37개 청크 각각에서 하이브리드 검색 실행 직후 SQLite 전체 레코드를 다시 읽지 않았다.
따라서 SQLite에 존재하지만 하이브리드 검색 랭킹권에서 밀린 관련 문서를 아직 확정할 수
없다. 재검증 보고서에는 청크 원문, 당시 상위 결과, 누락된 레코드의 전수 검색
순위와 공동 reranker 점수, SQLite `raw_json` 전체를 함께 기록해야 한다.

## 보존한 원시 산출물

[부분 실행 원시 JSON](../../../outputs/source-flow-reports/2026-08-03-repository-exception-retrieval.json)은
재검증 입력으로만 보존한다. 이 파일만으로 검색 품질 성공을 주장하지 않는다.
