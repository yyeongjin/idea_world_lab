# 2026-08-03 Open RPG 검색 재검증 상태

## 상태

이 문서는 **미완료**다. 기존 문서에 기록한 일부 반환값과 SQLite 원문 일치는
검색 결과의 데이터 정합성만 보여준다. SQLite에 더 관련 있는 문서가 있었는데
하이브리드 검색 순위에서 밀렸는지는 별도 전수 비교가 필요하므로 기존 품질 판단은 모두
폐기했다.

## 확인한 범위

```json
{
  "repository": "gdquest-demos/godot-open-rpg",
  "commit": "19bd328fae9e4b534d3bb6db380a3d871d6ea58f",
  "license": "MIT",
  "status": "incomplete",
  "scope": "selected_files",
  "processed_source_files": 4,
  "processed_chunks": 41,
  "qwen_validation": "not_run"
}
```

- `src/combat/combat.gd`
- `src/common/player.gd`
- `src/field/gamepieces/gamepiece.gd`
- `src/field/map.gd`

## 아직 주장할 수 없는 내용

41개 청크 각각에서 하이브리드 검색 실행 직후 SQLite 전체 레코드를 새로 읽지 않았다.
따라서 SQLite에는 관련 문서가 있었지만 하이브리드 검색 랭킹권에 들지 못했다는 사례를
아직 확정할 수 없다. 재검증 시에는 청크 원문과 당시 순위뿐 아니라 누락된
SQLite 레코드의 `raw_json` 전체와 누락 판단 근거를 함께 남겨야 한다.

## 보존한 원시 산출물

[부분 실행 원시 JSON](../../../outputs/source-flow-reports/2026-08-03-repository-exception-retrieval.json)은
재검증 입력으로만 보존한다. 이 파일만으로 검색 품질 성공을 주장하지 않는다.
