# Godot 초기 RAG 분류기 아키텍처

작성일: 2026 년 6 월 21 일

## 목적

Godot 공식문서를 기반으로 GitHub 소스 코드 분석 요청을 처리하는 초기 RAG 분류기 구조를 설계했다. 이 문서는 구현 결과가 아니라, 앞으로 만들 분류기의 기준 아키텍처를 기록한 것이다.

![Godot 초기 RAG 분류기 아키텍처](images/2026-06-21-initial-rag-classifier-architecture.png)

## 전체 흐름

1. 공식문서 수집
   - crawler가 internet에서 Godot 공식문서를 수집한다.
   - 수집 결과는 우선 markdown 형태로 보관한다.

2. 문서 정제 및 JSONL 생성
   - markdown 문서를 정리하고 메타데이터를 붙인다.
   - 설명용 JSONL은 `docs_chunks` 계열 테이블로 보낸다.
   - 변환 규칙 JSONL은 `api_mapping` 계열 테이블로 보낸다.
   - 변환 예시용 JSONL은 `label_prototypes` 계열 테이블로 보낸다.
   - 이 단계는 스크립트로 주입하는 것을 전제로 한다.

3. PostgreSQL 저장
   - `docs_chunks` table
     - vector index
     - keyword index
   - `api_mapping` table
     - exact / keyword index
   - `label_prototypes` table
     - vector index
     - keyword index

4. 사용자 소스 코드 분석
   - admin이 source code 분석을 요청한다.
   - AST Parser가 source code를 분석한다.
   - Retriever가 AST 분석 결과와 사용자 질문을 기준으로 PostgreSQL에서 관련 문서, API 매핑, 라벨 프로토타입을 검색한다.

5. LLM 정리 요청
   - Validator가 사용자 질문, AST 분석 결과, Retriever 검색 결과를 묶어 Qwen 3.6에 전달한다.
   - Qwen 3.6은 최종 판단을 독자적으로 내리는 모델이 아니라, 검색 결과와 분석 결과를 바탕으로 응답을 정리하는 역할을 맡는다.
   - 응답 결과는 Validator를 통해 admin에게 반환한다.

## 핵심 원칙

- 공식문서 수집, 정제, 저장은 먼저 구조화한다.
- source code는 AST Parser를 거친 뒤 검색에 사용한다.
- Retriever는 PostgreSQL의 vector index, keyword index, exact index를 함께 사용한다.
- Qwen 3.6은 검색/분석 결과를 설명 가능한 답변으로 정리하는 역할에 둔다.
- 분류의 근거는 LLM의 기억이 아니라 `docs_chunks`, `api_mapping`, `label_prototypes`, AST 분석 결과에서 가져온다.

## 아직 확정하지 않은 부분

- Godot 공식문서를 어떤 단위로 청킹할지
- markdown에서 JSONL로 변환할 때의 필수 메타데이터
- AST Parser가 추출해야 하는 최소 필드
- `api_mapping`과 `label_prototypes`를 자동 추출할지, 검증된 규칙만 수동 승인할지
- Validator가 LLM 응답을 어떤 기준으로 검증할지

## 다음 작업

`godot_docs_full` 원본 문서 구조를 먼저 분석한다. 그 다음 공식문서의 실제 구조에 맞춰 `docs_chunks`, `api_mapping`, `label_prototypes`의 스키마와 청킹 기준을 설계한다.
