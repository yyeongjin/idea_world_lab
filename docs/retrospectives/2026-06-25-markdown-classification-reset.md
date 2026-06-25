# 2026-06-25 Markdown 분류 초기화 회고

오늘 Markdown -> JSONL 분류 결과를 폐기했다.

이유는 분류 단계에서 Markdown 전체가 아니라 앞 3000자만 LLM에 전달되고 있었기 때문이다. 공식문서는 앞부분만으로 문서 성격이 드러나지 않는 경우가 있고, 특히 `api_mapping`과 `label_prototypes`의 경계는 함수명/심볼 변경인지, 함수 사용 방식/인자/호출 패턴 변경인지까지 봐야 한다.

정리한 기준:

- Markdown 분류에는 파일명과 Markdown 전체 본문을 전달한다.
- 앞부분 excerpt만 보고 테이블을 고르지 않는다.
- 기존 JSONL 산출물과 PostgreSQL에 넣은 데이터는 기준이 틀어진 결과로 보고 모두 폐기한다.
- DB와 JSONL을 비운 뒤 다시 분류를 시작한다.

초기화 결과:

- `godot_rag.docs_chunks`: 0건
- `godot_rag.api_mapping`: 0건
- `godot_rag.label_prototypes`: 0건
- `godot_rag.ingest_reports`: 0건
- 로컬 JSONL 산출물 삭제
- Streamlit 앱 재시작
