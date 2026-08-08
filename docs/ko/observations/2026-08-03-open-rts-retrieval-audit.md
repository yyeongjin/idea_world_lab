# 2026-08-03 Open RTS 검색 재검증 상태

## 상태

이 문서는 **미완료**다. 기존 문서는 대표 청크의 반환값과 SQLite 원문을
나열했지만, 각 검색 뒤 SQLite 전체를 다시 확인하지 않았다. 데이터 존재 여부와
검색 랭킹 누락을 혼동한 기존 결론은 모두 폐기했다.

## 확인한 범위

```json
{
  "repository": "lampe-games/godot-open-rts",
  "commit": "a628ad3bb6a9a903587a181a7ee3300dbf735e81",
  "license": "MIT",
  "status": "incomplete",
  "scope": "selected_files",
  "processed_source_files": 3,
  "processed_chunks": 31,
  "qwen_validation": "not_run"
}
```

- `source/Main.gd`
- `source/match/Map.gd`
- `source/match/units/Unit.gd`

## 아직 주장할 수 없는 내용

31개 청크 각각에서 하이브리드 검색 실행 직후 SQLite 전체 레코드를 새로 읽고 순위를
비교하지 않았다. 따라서 관련 문서가 DB에는 있었지만 하이브리드 검색 랭킹권에서
밀렸다는 사례를 아직 확정할 수 없다. 누락을 주장할 때는 해당 SQLite 레코드의
ID만 쓰지 않고 `raw_json` 전체도 보고서에 포함해야 한다.

## 보존한 원시 산출물

[부분 실행 원시 JSON](../../../outputs/source-flow-reports/2026-08-03-repository-exception-retrieval.json)은
재검증 입력으로만 보존한다. 이 파일만으로 검색 품질 성공을 주장하지 않는다.
