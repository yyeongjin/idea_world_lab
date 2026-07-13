# Qwen Validation Debugger 코드 구조 분석

작성일: 2026년 7월 13일

## 작성 이유

`Qwen Validation Debugger`를 계속 고쳐도 고쳐도 그대로 못 쓸 것 같다는 느낌이 들었다. 지금 문제를 볼 때 단순히 프롬프트가 문제인지, 브라우저 쪽 코드가 문제인지, 서버 프록시가 문제인지, Qwen 생성 결과 자체가 문제인지 한눈에 분리하기 어렵다.

그래서 이 문서는 `tools/qwen-validation-debugger`의 소스코드를 처음부터 끝까지 추상화해서 정리한다. 나중에 프롬프트를 고치거나, 슬롯 구조를 바꾸거나, 검증 기준을 손볼 때 “어디를 고쳤는지”와 “왜 고쳤는지”를 기록하기 위한 기준 문서로 둔다.

Mermaid 다이어그램은 쓰지 않는다. 함수별 흐름과 프롬프트 구조를 표와 문장으로만 정리한다.

## 소스 범위

| 파일 | 역할 | 현재 성격 |
| --- | --- | --- |
| `tools/qwen-validation-debugger/core.js` | 샘플 항목, 테이블 정의, 프롬프트 생성, 응답 정규화, 기대값 계산 | 도구의 판정 규칙과 프롬프트가 모여 있는 핵심 로직 |
| `tools/qwen-validation-debugger/server.js` | 정적 파일 서빙, API 라우팅, Qwen/OpenAI 호환 endpoint 호출 | 브라우저와 모델 API 사이의 로컬 프록시 |
| `tools/qwen-validation-debugger/public/app.js` | 화면 상태, 버튼 동작, 코드/JSONL 생성, 검증 실행, localStorage 저장 | 실제 사용자가 만지는 UI 로직 |
| `tools/qwen-validation-debugger/public/index.html` | 입력폼, 체크리스트, 상세 패널, 코드/슬롯 템플릿 | DOM 뼈대 |
| `tools/qwen-validation-debugger/public/styles.css` | 레이아웃, 카드, 슬롯, 상태 pill, 반응형 스타일 | 화면 표현 |
| `tools/qwen-validation-debugger/core.test.js` | 핵심 프롬프트/정규화/기대값 테스트 | core 규칙의 최소 회귀 테스트 |

## 전체 실행 흐름

1. 브라우저가 `http://127.0.0.1:8520/`에 접속한다.
2. `server.js`가 `public/index.html`, `app.js`, `styles.css`를 정적 파일로 내려준다.
3. 사용자가 endpoint/model을 입력하고 샘플 50개를 로드한다.
4. 항목을 선택하면 `app.js`가 `/api/classify-item`을 호출한다.
5. `server.js`는 `core.js`의 `buildClassificationPrompt()`로 프롬프트를 만들고 Qwen에 보낸다.
6. 모델 응답은 `extractJsonObject()`와 `normalizeClassification()`을 거쳐 `common` 또는 `separate`로 저장된다.
7. 사용자가 코드 생성 버튼을 누르면 `/api/generate-code`가 호출되고, `buildCodePrompt()` 결과로 공통 코드 1개 또는 Godot 3/4 코드 2개를 만든다.
8. 코드가 생성되면 `app.js`가 해당 코드에 연결된 JSONL 슬롯을 초기화한다.
9. 사용자가 JSONL 생성 버튼을 누르면 `/api/generate-jsonl`이 호출되고, `buildJsonlPrompt()`가 테이블/슬롯/버전에 맞는 JSONL 생성 프롬프트를 만든다.
10. 사용자가 검증 버튼을 누르면 `/api/verify-jsonl`이 호출되고, `buildVerificationPrompt()`가 `SOURCE_CODE + JSONL` 판정 프롬프트를 만든다.
11. 모델 응답은 `normalizeYesNo()`를 통해 `예` 또는 `아니오`로 정리된다.
12. `expectedAnswerForVerification()`이 현재 슬롯 기준 기대값을 계산하고, 응답과 비교해 통과/실패를 표시한다.
13. 모든 상태는 API key를 제외하고 localStorage에 저장된다.

## core.js 구조

### 상수와 데이터 정의

| 이름 | 역할 | 관찰 |
| --- | --- | --- |
| `SAMPLE_ITEMS` | 50개 Godot 테스트 항목 목록 | `_ready()`, 이동, 충돌, 오디오, 씬 전환, 저장/로드, 네트워크, RPC 등 현재 검증 대상의 원본 리스트다. |
| `TABLE_DEFINITIONS` | `docs_chunks`, `api_mapping`, `label_prototypes`의 목적/스키마/직접 매칭 필드 정의 | 프롬프트가 어떤 필드를 보고 직접 근거로 판단해야 하는지 여기서 정한다. |
| `TABLE_ORDER` | 테이블 출력 순서 | UI 슬롯 생성 순서에도 영향을 준다. |

### getSlotCase()

입력은 `tableName`, `versionKey`, `expectation`이다.

이 함수는 JSONL 슬롯의 의미를 결정한다. 같은 `positive`라도 테이블과 버전에 따라 뜻이 다르다.

| 조건 | 반환 의미 |
| --- | --- |
| `docs_chunks + positive` | `SOURCE_CODE`를 직접 설명하는 공식문서형 JSONL, 기대값 `예` |
| `docs_chunks + negative` | 검색 후보처럼 보이지만 실제로는 다른 코드 설명 JSONL, 기대값 `아니오` |
| `api_mapping/label_prototypes + negative` | 현재 코드에 적용하면 안 되는 무관 변환 JSONL, 기대값 `아니오` |
| `migration + positive` | Godot 3 변경 전 코드와 Godot 4 변경 후 코드를 묶은 3->4 변환 근거, 기대값 `Godot 3 예 / Godot 4 아니오` |
| `godot3 + positive` | Godot 3 코드에 적용해야 하는 변환 필요 JSONL, 기대값 `예` |
| `godot4 + positive` | 이미 Godot 4 target 형태라 추가 변환되면 안 되는 JSONL, 기대값 `아니오` |
| `common + positive` | 공통문법이라 migration 근거로 보면 안 되는 JSONL, 기대값 `아니오` |

문제 가능성:

- `getSlotCase()`는 core와 app에 각각 구현되어 있다. server/core의 실제 생성 규칙과 화면의 preview 문구가 어긋날 수 있다.
- `migration + positive`는 expected answer가 문자열로는 `Godot 3 예 / Godot 4 아니오`지만, 실제 검증은 target version별로 `예`/`아니오`를 따로 비교한다. 사용자가 읽기에는 헷갈릴 수 있다.

### makeSampleItems()

`SAMPLE_ITEMS`를 `{ id, order, title }` 객체 배열로 변환한다.

- `id`는 `sample-01`부터 `sample-50`까지다.
- `order`는 1부터 50까지다.
- 브라우저 hash `#item=sample-35` 같은 직접 이동이 이 id에 의존한다.

### buildClassificationPrompt()

테스트 항목이 Godot 3/4 공통인지, 버전 분리인지 묻는 프롬프트를 만든다.

| 출력 요구 | 내용 |
| --- | --- |
| `syntax_scope` | `common` 또는 `separate` |
| `label` | 짧은 한국어 라벨 |
| `reason` | 판정 이유 |
| `godot3_focus` | Godot 3 코드 생성 시 볼 포인트 |
| `godot4_focus` | Godot 4 코드 생성 시 볼 포인트 |

관찰:

- 애매하면 `separate`로 두라고 되어 있다.
- 이 단계가 잘못되면 이후 슬롯 수와 코드 생성 흐름 전체가 달라진다.
- 현재 분류 기준은 “안전하게 더 많이 만드는 쪽”이라서, 실제로는 공통이어도 separate로 분류될 가능성이 있다.

### buildCodePrompt()

테스트 항목과 분류 결과를 바탕으로 GDScript 코드 chunk를 만들게 한다.

| 입력 | 사용 방식 |
| --- | --- |
| `itemTitle` | 생성할 테스트 항목 |
| `syntaxScope` | 공통인지 버전 분리인지 |
| `targetVersion` | `common`, `godot3`, `godot4` |

출력 JSON은 `godot_version`, `syntax_scope`, `source_code`, `notes`다.

관찰:

- “전체 프로젝트가 아니라 함수 단위 또는 작은 코드 블록”을 요구한다.
- “Markdown code fence 금지”가 들어 있다.
- 하지만 코드가 너무 짧으면 JSONL 판정에 필요한 주변 맥락이 부족할 수 있고, 너무 길면 검증 프롬프트가 흐려질 수 있다.

### buildJsonlPrompt()

테이블, 슬롯 성격, 코드 버전, source code를 받아 JSONL 객체 하나를 생성하게 한다.

핵심 입력:

| 입력 | 의미 |
| --- | --- |
| `tableName` | `docs_chunks`, `api_mapping`, `label_prototypes` |
| `expectation` | `positive` 또는 `negative` |
| `versionKey` | `common`, `godot3`, `godot4`, `migration` |
| `sourceCode` | JSONL을 만들 기준 코드 |
| `targetCode` | migration 슬롯에서 Godot 4 target 코드 |

프롬프트 내부 규칙:

- JSON 객체 하나만 출력한다.
- code fence를 쓰지 않는다.
- `docs_chunks`는 설명 근거 매칭이다.
- `api_mapping`과 `label_prototypes`는 migration source 근거 매칭이다.
- Godot 4 target 형태나 공통문법 코드는 “변환 필요” 근거가 아니다.
- `negative_patterns`, `reject_when_seen_in_code`는 예 근거가 아니라 아니오 근거로 읽어야 한다.
- 넓은 주제어가 아니라 실제 문자열/API 호출 기준으로 관련/무관이 갈리게 만든다.

문제 가능성:

- 실제 JSONL 데이터셋 형식과 테스트용 JSON 객체 형식이 얼마나 가까운지 계속 점검해야 한다.
- `source_url`, `source_file`, `*_id`를 자연스럽게 작성하라고 되어 있어, 모델이 실제 수집된 문서처럼 보이는 가짜 출처를 만들 수 있다.
- `negative` JSONL은 “일부 API나 주제가 겹쳐도 된다”는 지시가 있어서, 검증 프롬프트가 약하면 오탐이 잘 생길 수 있다.

### buildVerificationPrompt()

생성된 JSONL이 현재 `SOURCE_CODE`의 직접 근거인지 `예`/`아니오`로 판정하게 한다.

`docs_chunks`와 migration 계열의 질문이 다르다.

| 테이블 | 질문 |
| --- | --- |
| `docs_chunks` | JSONL이 SOURCE_CODE를 직접 설명하는 공식문서형 근거인가 |
| `api_mapping`, `label_prototypes` | 이 JSONL을 근거로 현재 SOURCE_CODE에 마이그레이션을 적용해야 하는가 |

주요 판정 규칙:

- SOURCE_CODE의 핵심 동작을 한 문장으로 잡고 JSONL의 핵심 근거와 비교한다.
- 대상 객체, 호출 목적, 입력/인자 흐름, 최종 결과가 같아야 직접 근거다.
- 넓은 단어가 같다는 이유로 관련 있다고 보지 않는다.
- 부정적으로 언급된 내용은 관련 근거로 인정하지 않는다.
- Godot 지식이 아니라 JSONL에 적힌 문자열 근거만 사용하라고 한다.
- 답변은 `예` 또는 `아니오` 하나만 출력해야 한다.

문제 가능성:

- 프롬프트가 매우 길고 규칙이 많다. 모델이 앞쪽 규칙과 뒤쪽 규칙을 동시에 안정적으로 따르지 못할 수 있다.
- “Godot 지식을 쓰지 말라”는 지시와 “코드 핵심 동작을 판단하라”는 지시가 충돌할 수 있다.
- JSONL의 문자열 근거만 쓰라고 하면, 코드 의미 판단이 약해질 수 있다.
- 반대로 코드 의미를 넓게 해석하면 검색 후보를 직접 근거로 오판할 수 있다.

### extractJsonObject()

모델 응답에서 JSON 객체를 뽑는다.

처리 순서:

1. 응답 전체를 `JSON.parse()`한다.
2. 실패하면 ```json fence 안의 내용을 파싱한다.
3. 그래도 실패하면 첫 번째 balanced object를 찾아 파싱한다.
4. 빈 응답이거나 객체를 찾지 못하면 error를 던진다.

관찰:

- 모델이 앞뒤 설명을 붙여도 JSON만 추출하려는 방어 로직이다.
- 배열 JSONL이나 여러 객체를 반환하면 첫 객체만 잡을 가능성이 있다.

### normalizeClassification()

모델의 classification JSON을 내부 형식으로 정리한다.

- `syntax_scope`는 `common` 또는 `separate`만 허용한다.
- label/reason/focus 값은 없으면 빈 문자열 또는 기본 라벨로 채운다.

### normalizeGeneratedCode()

코드 생성 응답을 내부 형식으로 정리한다.

- `source_code`가 비어 있으면 실패로 본다.
- `godot_version`, `syntax_scope`, `notes`는 문자열로 정리한다.

### normalizeYesNo()

검증 응답을 `예`, `아니오`, 빈 문자열 중 하나로 정리한다.

허용되는 응답:

- `예`
- `아니오`
- `yes`
- `no`
- code fence 안의 위 값
- 첫 줄에 있는 위 값

관찰:

- 모델이 첫 줄에 `예`를 쓰고 아래 설명을 붙여도 통과한다.
- “판정: 예”처럼 접두어가 붙으면 빈 문자열이 될 수 있다.

### expectedAnswerForSlot()

`getSlotCase()`의 expectedAnswer를 그대로 반환한다. 화면의 “생성 기준 기대” 문구에 가깝다.

### expectedAnswerForVerification()

실제 검증 결과 비교용 기대값을 계산한다.

| 조건 | 기대값 |
| --- | --- |
| `expectation === negative` | 항상 `아니오` |
| `docs_chunks` | JSONL 생성 버전과 검증 target 버전이 같으면 `예`, 다르면 `아니오` |
| `api_mapping/label_prototypes + migration` | target이 `godot3`이면 `예`, target이 `godot4`이면 `아니오` |
| `api_mapping/label_prototypes + godot3` | target도 `godot3`이면 `예` |
| 그 외 | `아니오` |

문제 가능성:

- `docs_chunks`의 cross-version 공통 설명은 실제로는 맞을 수도 있는데, 현재 기대값은 버전이 다르면 무조건 `아니오`다.
- common 코드의 docs_chunks는 common target만 존재하므로 문제가 작지만, separate 코드에서 Godot 3/4가 거의 같은 설명을 공유할 때는 보수적으로 실패 처리된다.

### findFirstBalancedObject()

문자열에서 첫 `{`부터 시작해 중괄호 depth를 추적하고 첫 번째 완성된 JSON object를 잘라낸다.

처리하는 것:

- 문자열 내부 따옴표
- escape 문자
- 중첩 객체

처리하지 않는 것:

- 배열이 최상위인 응답
- 여러 JSON 객체를 모두 수집하는 흐름

## server.js 구조

### 환경값과 상수

| 이름 | 기본값 | 역할 |
| --- | --- | --- |
| `port` | `8520` | 로컬 서버 포트 |
| `host` | `127.0.0.1` | 바인딩 주소 |
| `qwenTimeoutMs` | `180000` | Qwen 요청 타임아웃 |
| `contentTypes` | html/js/css/json | 정적 파일 content-type |

### HttpError

HTTP 응답 status code를 함께 담는 Error 클래스다. API 입력 오류는 400, Qwen 실패는 502, timeout은 504 등으로 보낼 수 있다.

### createServer() 라우팅

| 메서드/경로 | 역할 | 내부 호출 |
| --- | --- | --- |
| `GET /api/sample-items` | 샘플 50개와 테이블 정의 반환 | `makeSampleItems()`, `TABLE_ORDER`, `TABLE_DEFINITIONS` |
| `POST /api/classify-item` | 항목 common/separate 분류 | `buildClassificationPrompt()`, `callQwen()`, `extractJsonObject()`, `normalizeClassification()` |
| `POST /api/generate-code` | 코드 chunk 생성 | `buildCodePrompt()`, `callQwen()`, `extractJsonObject()`, `normalizeGeneratedCode()` |
| `POST /api/generate-jsonl` | JSONL 객체 생성 | `buildJsonlPrompt()`, `callQwen()`, `extractJsonObject()`, `expectedAnswerForSlot()` |
| `POST /api/verify-jsonl` | JSONL 근거 판정 | `buildVerificationPrompt()`, `callQwen()`, `normalizeYesNo()`, `expectedAnswerForVerification()` |
| `GET/HEAD *` | 정적 파일 서빙 | `serveStatic()` |

관찰:

- 서버는 인증/세션이 없다. 로컬 도구 전제다.
- API key는 브라우저에서 서버로 전달된다. 서버는 저장하지 않고 요청에만 사용한다.
- 모든 모델 호출은 OpenAI compatible chat completions 형태를 기대한다.

### serveStatic()

정적 파일을 안전하게 읽어 내려준다.

처리:

- `/`는 `/index.html`로 바꾼다.
- URL decode 실패나 null byte는 404 처리한다.
- path traversal을 막기 위해 normalize/resolve/relative 검사를 한다.
- 성공하면 `cache-control: no-store`로 반환한다.

### callQwen()

실제 모델 API 호출 함수다.

입력:

- body 안의 `qwenEndpoint`
- body 안의 `qwenModel`
- body 안의 `qwenApiKey`
- core에서 만든 `prompt`

요청:

- `POST endpoint`
- header `content-type: application/json`
- API key가 있으면 `authorization: Bearer ...`
- body는 `{ model, messages: [{ role: 'user', content: prompt }], temperature: 0 }`

응답 처리:

- HTTP 실패면 `Qwen request failed`로 502
- JSON 파싱 실패면 OpenAI-compatible JSON이 아니라고 502
- `choices[0].message.content`, `choices[0].text`, `payload.content` 순서로 문자열을 찾는다.
- content가 문자열이 아니면 502
- abort되면 504 timeout

문제 가능성:

- streaming 응답은 처리하지 않는다.
- max_tokens, reasoning_effort, top_p 같은 세부 제어가 없다.
- 응답이 늦거나 끊기면 어떤 단계에서 끊겼는지 세부 로그가 부족하다.

### readJsonBody()

request body를 문자열로 모은 뒤 JSON으로 파싱한다.

관찰:

- body size 제한이 없다.
- invalid JSON이면 400을 던진다.

### sendJson()

JSON 응답을 보낸다. 모든 API 응답에 `cache-control: no-store`를 붙인다.

### readRequiredString()

body의 특정 필드를 필수 문자열로 읽는다. 비어 있으면 400.

### readEndpoint()

endpoint가 올바른 URL인지 확인한다. `http:`와 `https:`만 허용한다.

### readTableName()

`TABLE_DEFINITIONS`에 있는 테이블만 허용한다.

### readExpectation()

`positive`, `negative`만 허용한다.

## public/app.js 구조

### 초기 상수와 DOM 참조

| 이름 | 역할 |
| --- | --- |
| `STORAGE_KEY` | localStorage key |
| `tableDefinitions` | 화면 preview용 테이블 정의 |
| `tableOrder` | 슬롯 순서 |
| `versionLabels` | `common`, `godot3`, `godot4`, `migration` 표시명 |
| DOM query 변수들 | endpoint/model/key 입력, 버튼, 리스트, 상세 패널, template 요소 |

관찰:

- `tableDefinitions`와 `getSlotCase()`가 core.js와 중복된다.
- 중복 자체가 바로 문제는 아니지만, core의 실제 프롬프트와 UI preview가 다르게 진화할 위험이 있다.

### 시작 동작

1. `loadState()`로 localStorage 상태를 복원한다.
2. `hydrateSettingsInputs()`로 endpoint/model 입력칸을 채운다.
3. 이벤트 리스너를 등록한다.
4. `render()`를 호출한다.
5. URL hash에 item이 있으면 `openHashItem()`으로 연다.

### loadSampleItems()

`/api/sample-items`를 호출해 샘플 50개를 불러온다.

- 기존 details는 초기화된다.
- selected item도 null로 초기화된다.
- URL hash도 비운다.

### addItem()

사용자가 입력한 새 항목을 리스트에 추가한다.

- title이 비어 있으면 에러를 표시한다.
- id는 `createId()`로 만든다.
- 추가 즉시 선택 상태로 만든다.

### removeSelectedItem()

현재 선택 항목을 삭제한다.

- 삭제 후 order를 다시 1부터 매긴다.
- 해당 item의 detail도 삭제한다.
- 첫 항목을 새 selected item으로 둔다.

### resetState()

전체 항목과 결과를 초기화한다.

- endpoint/model 설정은 유지한다.
- 브라우저 hash를 비운다.

### openHashItem()

URL hash가 `#item=sample-35` 같은 형식이면 해당 item을 선택한다.

### selectItem()

항목 선택의 중심 함수다.

처리:

1. selectedItemId를 바꾼다.
2. hash를 갱신한다.
3. 저장하고 render한다.
4. detail을 만든다.
5. classification이 없고 `shouldClassify`가 true면 `classifyItem()`을 실행한다.

문제 가능성:

- 항목을 클릭하면 자동으로 분류 요청이 나간다.
- endpoint/model이 비어 있어도 classify 흐름으로 들어가고, 서버 입력 검증에서 실패한다.

### classifyItem()

선택 항목을 common/separate로 분류한다.

저장되는 값:

- `classification`
- `classificationPrompt`
- `classificationRawResponse`
- `classificationError`
- `classifying`

### generateCode()

지정 버전의 코드 chunk를 생성한다.

처리:

- 현재 classification의 syntaxScope를 사용한다.
- `/api/generate-code` 호출.
- 응답 code를 `detail.codes[versionKey]`에 저장한다.
- 해당 version에 연결된 슬롯을 `resetVersionSlots()`로 초기화한다.
- `ensureSlots()`로 새 슬롯을 보장한다.

문제 가능성:

- 코드가 수정될 때 연결된 JSONL 슬롯이 지워진다. 이건 정합성에는 맞지만, 이전 생성 결과 비교가 필요할 때는 사라진다.

### generateJsonl()

특정 slot의 JSONL을 생성한다.

처리:

1. slot에 필요한 sourceCode/targetCode를 `getJsonlGenerationCodes()`로 가져온다.
2. 코드가 없으면 에러를 저장한다.
3. `/api/generate-jsonl` 호출.
4. prompt/rawResponse/jsonlText를 slot에 저장한다.
5. 기존 verify 결과를 초기화한다.

### verifyJsonl()

slot의 JSONL을 targetVersion 코드에 대해 검증한다.

처리:

- targetVersion 코드가 없으면 에러.
- JSONL text가 없으면 에러.
- `/api/verify-jsonl` 호출.
- 결과를 `slot.verifications[targetVersionKey]`에 저장한다.

문제 가능성:

- 검증은 모델에게 다시 맡긴다. 즉 “생성 모델”과 “검증 모델”이 같은 설정이면, 같은 편향을 반복할 수 있다.
- `normalizeYesNo()`가 빈 문자열을 반환하면 `passed=false`가 된다.

### generateVisibleJsonl()

현재 보이는 모든 slot을 순서대로 생성한다.

- 생성 가능한 slot만 필터링한다.
- 순차 실행이라 중간 실패가 나도 개별 `generateJsonl()` 안에서 에러를 저장하고 다음 slot으로 넘어갈 수 있다.

### verifyVisibleJsonl()

현재 보이는 모든 JSONL slot을 모든 target version에 대해 순서대로 검증한다.

- 공통이면 common만 검증한다.
- 버전 분리면 godot3/godot4 각각 검증한다.

### render()

전체 화면 갱신 함수다.

- `renderItems()`
- `renderDetail()`
- `updateSaveStateLabel()`

### renderItems()

왼쪽 체크리스트를 다시 그린다.

- item order/title/label/status를 표시한다.
- item row click 시 `selectItem()`을 호출한다.

### renderDetail()

오른쪽 상세 패널을 그린다.

표시 요소:

- item 제목
- classification 설명
- AI 라벨 재요청 버튼
- JSONL 전체 생성 버튼
- 검증 전체 실행 버튼
- classification debug
- code area
- slot area

### renderClassificationDebug()

classification 결과와 라벨 프롬프트/응답을 보여준다.

### renderCodeArea()

classification 결과에 따라 공통 코드 1개 또는 Godot 3/4 코드 2개 영역을 만든다.

### renderCodeBlock()

개별 코드 생성/수정 영역을 만든다.

- 생성 버튼
- textarea
- prompt/rawResponse debug
- textarea가 수정되면 해당 version slot을 reset한다.

### renderSlots()

현재 classification에 맞는 slot 영역을 만든다.

### renderSlot()

개별 JSONL slot UI를 만든다.

표시:

- 슬롯 제목
- 슬롯 목적
- 생성 기준 기대값
- JSONL 생성 버튼
- target version별 검증 버튼
- JSONL textarea
- 검증 결과
- JSONL 생성 프롬프트 preview
- 검증 프롬프트/응답 debug

### renderVerifyResults() / renderVerifyResult()

검증 결과 pill을 만든다.

- 아직 검증 전이면 `검증 전`
- 검증 후에는 `응답`, `기대`, `일치/불일치`를 표시한다.

### renderNotice(), renderGlobalError(), renderEmptyState(), renderSectionTitle()

반복 UI 조각을 만드는 함수들이다.

### ensureDetail()

item별 detail 상태를 보장한다.

기본 구조:

```text
classification
codes
slots
```

### ensureSlots()

현재 classification 기준으로 필요한 slot을 모두 만든다.

### ensureSlot()

slot id를 `versionKey:tableName:expectation`으로 해석하고, 없으면 새 slot을 만든다.

추가 관찰:

- 예전 구조의 `slot.verify`가 있으면 `slot.verifications[versionKey]`로 옮기는 마이그레이션 로직이 있다.

### resetVersionSlots()

코드가 바뀌었을 때 관련 slot을 초기화한다.

조건:

- slot.versionKey가 수정된 versionKey와 같으면 reset.
- migration slot은 godot3/godot4 둘 중 하나가 바뀌어도 reset.

### getVisibleSlots()

현재 classification에 맞는 slot 목록을 반환한다.

### getSlotSpecs()

classification에 따라 slot spec을 만든다.

| classification | 생성 slot |
| --- | --- |
| `common` | `common` 기준으로 3개 테이블 x positive/negative = 6개 |
| `separate` | `godot3/godot4 docs_chunks` 4개 + `migration api_mapping/label_prototypes` 4개 = 8개 |

관찰:

- 기존 전략 문서에는 버전 분리 문법이면 슬롯 12개라고 설명된 부분이 있다.
- 현재 코드 기준으로는 Godot 3/4 각각에 api_mapping/label_prototypes를 따로 만들지 않고, migration 슬롯 하나가 Godot 3 코드와 Godot 4 코드를 함께 받아 3->4 근거를 만든다.
- 그래서 현재 실제 slot 수는 separate 기준 8개다. 문서/기대와 코드가 어긋난 지점일 수 있다.

### makeSlotId()

`versionKey:tableName:expectation` 문자열을 만든다.

### getVersionKeys()

코드 생성/검증에 사용할 version key를 반환한다.

- common이면 `['common']`
- separate이면 `['godot3', 'godot4']`

### getVerificationKeys()

현재는 `getVersionKeys()`와 같다.

### getClassificationLabel()

왼쪽 리스트에 표시할 짧은 라벨을 만든다.

### getClassificationText()

상세 패널 설명 텍스트를 만든다.

### getItemStatus()

왼쪽 리스트의 진행 상태를 계산한다.

우선순위:

1. 검증 결과가 있으면 `검증 N`
2. 코드가 있으면 `코드 N`
3. classification이 있으면 `라벨 완료`
4. 없으면 `대기`

### collectQwenSettings()

endpoint/model/api key를 입력칸에서 읽는다.

관찰:

- api key는 localStorage에 저장하지 않는다.
- 요청 시에는 body에 포함된다.

### hydrateSettingsInputs()

localStorage에서 복원된 endpoint/model을 입력칸에 채운다.

### saveSettingsFromInputs()

endpoint/model을 state.settings에 저장한다.

### fetchJson()

브라우저 fetch wrapper다.

- 응답을 text로 읽고 JSON parse한다.
- 실패 응답이면 payload.error 또는 status를 error로 던진다.

### buildJsonlPromptPreview()

화면에 보여줄 JSONL 생성 프롬프트 preview를 만든다.

관찰:

- 실제 core의 `buildJsonlPrompt()`와 비슷하지만 완전히 같지 않다.
- 실제 모델에 전달되는 프롬프트를 정확히 보려면 서버 응답에 저장된 `slot.prompt`를 보는 것이 더 정확하다.

### getSlotCase()

브라우저용 slot 설명 함수다. core.js의 `getSlotCase()`와 중복된다.

차이:

- app.js 버전은 preview에 필요한 label/goal/expectedAnswer 중심이다.
- core.js 버전은 generationRule까지 포함한다.

### getJsonlGenerationCodes()

slot에 넣을 source/target code를 결정한다.

- migration slot이면 Godot 3 코드와 Godot 4 코드가 둘 다 필요하다.
- 그 외 slot이면 해당 versionKey의 sourceCode만 필요하다.

### formatDebug()

payload를 JSON pretty string으로 바꾼다.

### makeButton()

button DOM을 만든다.

### findItem()

item id로 item을 찾는다. 없으면 error.

### persist()

현재 state를 localStorage에 저장한다.

저장 전 `makePersistableState()`로 민감하거나 불필요한 runtime 상태를 제거한다.

### loadState()

localStorage에서 state를 복원한다.

- items 배열과 details 객체가 있으면 `normalizeLoadedState()`를 거친다.
- 실패하면 empty state를 만든다.

### createEmptyState()

빈 state를 만든다.

### makePersistableState()

저장 가능한 상태만 추려낸다.

저장하는 것:

- items
- selectedItemId
- endpoint/model
- classification
- code source/prompt/rawResponse
- slot jsonl/prompt/rawResponse/verifications/error

저장하지 않는 것:

- api key
- generating/classifying 같은 일시 상태

### normalizeLoadedState()

localStorage에서 읽은 값을 최소 구조로 맞춘다.

### sanitizeVerifications()

검증 결과 객체만 골라 저장 가능한 형태로 정리한다.

### updateSaveStateLabel()

상단의 `idle` 또는 `saved locally` 표시를 갱신한다.

### createId()

가능하면 `crypto.randomUUID()`를 사용하고, 없으면 timestamp/random fallback을 쓴다.

### readHashItemId()

URL hash에서 item id를 읽는다.

### writeHashItemId()

선택 item id를 URL hash에 반영한다. item id가 없으면 pathname만 남긴다.

## index.html 구조

| 영역 | DOM 역할 |
| --- | --- |
| `.topbar` | 제목, 설명, 저장 상태 표시 |
| `.settings-band` | Qwen endpoint/model/API key 입력 |
| `.item-toolbar` | 샘플 로드, 새 항목 추가, 제거, 초기화 |
| `.main-grid` | 왼쪽 체크리스트와 오른쪽 상세 패널 |
| `#itemRowTemplate` | 체크리스트 행 template |
| `#codeBlockTemplate` | 코드 생성 영역 template |
| `#slotTemplate` | JSONL 생성/검증 slot template |

관찰:

- 화면 뼈대는 단순하다.
- 대부분 DOM은 `app.js`에서 동적으로 채운다.

## styles.css 구조

CSS는 기능 로직은 아니지만 사용 흐름을 좌우한다.

| 구간 | 역할 |
| --- | --- |
| `:root` | 색상, 그림자, radius, 폰트 기본값 |
| `body`, `button`, `input`, `textarea` | 기본 폰트와 입력 스타일 |
| `.app-shell`, `.topbar`, `.save-state` | 앱 전체/헤더/저장 상태 |
| `.settings-band`, `.item-toolbar`, `.field` | endpoint/model/key 입력과 도구 버튼 |
| `.main-grid`, `.item-panel`, `.detail-panel` | 좌우 2열 레이아웃 |
| `.item-row`, `.item-label`, `.item-status` | 체크리스트 행 표시 |
| `.detail-header`, `.detail-actions` | 선택 항목 제목과 상단 버튼 |
| `.classification-box` | common/separate 판정 결과 |
| `.code-area`, `.code-grid`, `.code-section` | 코드 생성 영역 |
| `.slot-area`, `.slot-grid`, `.jsonl-slot` | JSONL 생성/검증 슬롯 |
| `.result-pill.pass`, `.result-pill.fail` | 검증 통과/실패 표시 |
| `details`, `summary`, `pre` | debug 프롬프트/응답 표시 |
| `.notice.info`, `.notice.error` | 안내/오류 메시지 |
| `@media (max-width: 1180px)` | 좁은 화면 레이아웃 대응 |

## core.test.js 테스트 범위

| 테스트 | 확인하는 것 |
| --- | --- |
| sample list contains 50 checklist items | 샘플 항목 50개와 order/id 흐름 |
| classification prompt asks for common or separate JSON | 분류 프롬프트가 common/separate와 JSON 객체를 요구하는지 |
| jsonl prompt includes table purpose and source code | JSONL 프롬프트에 테이블명과 SOURCE_CODE가 들어가는지 |
| verification prompt requires yes or no only | 검증 프롬프트가 예/아니오와 version 정보를 요구하는지 |
| docs verification prompt rejects similar API evidence | docs_chunks 검증 프롬프트가 비슷한 API만으로 예를 주지 않도록 요구하는지 |
| migration verification prompt asks whether current code needs migration | migration 검증 프롬프트가 현재 코드에 적용해야 하는지 묻는지 |
| extractJsonObject accepts raw and fenced JSON | raw JSON, fenced JSON, 앞뒤 텍스트 속 JSON 추출 |
| normalizers reject malformed model output | classification/code 응답 정규화 실패 조건 |
| slot cases separate docs matches from migration-needed matches | slot case 기대값 구분 |
| yes no parser and slot expected answer helper | 예/아니오 파서와 slot 기대값 |
| verification expected answers compare generated version and target version | 검증 기대값 계산 |

테스트 공백:

- `server.js` 라우팅/timeout/fetch 실패 테스트가 없다.
- `app.js`의 DOM 상태 전환, localStorage, slot reset 테스트가 없다.
- 실제 Qwen 응답 흔들림을 재현하는 fixture 테스트가 없다.
- separate 기준 slot 수가 문서 기대와 맞는지 테스트하지 않는다.

## 프롬프트 구조 표

| 프롬프트 함수 | 목적 | 입력 | 모델 출력 | 현재 의심 지점 |
| --- | --- | --- | --- | --- |
| `buildClassificationPrompt()` | 항목을 common/separate로 나눈다 | item title | classification JSON | 애매하면 separate라서 슬롯이 과하게 늘 수 있음 |
| `buildCodePrompt()` | 테스트용 Godot 코드 chunk를 만든다 | item title, syntax scope, target version | code JSON | 코드가 너무 짧거나 목적이 흐리면 JSONL 검증이 흔들림 |
| `buildJsonlPrompt()` | 테이블/슬롯 성격에 맞는 JSONL 객체를 만든다 | table, expectation, version, source/target code | JSONL JSON | negative JSONL이 너무 비슷하게 생성되면 검증 오탐 가능 |
| `buildVerificationPrompt()` | SOURCE_CODE와 JSONL의 직접 근거 여부를 판정한다 | table, source version, target version, source code, JSONL | `예` 또는 `아니오` | 규칙이 길고, “Godot 지식 금지”와 “코드 의미 판단”이 충돌할 수 있음 |

## 프롬프트 개선 기록 표

| 날짜 | 대상 프롬프트 | 바꾸려는 문제 | 적용한 개선 | 결과 |
| --- | --- | --- | --- | --- |
| 2026-07-13 | 전체 기준선 | 프롬프트 문제인지 코드 문제인지 구분하기 어려움 | 현재 프롬프트 구조를 문서화 | 기준선 작성 |
|  | `buildClassificationPrompt()` |  |  |  |
|  | `buildCodePrompt()` |  |  |  |
|  | `buildJsonlPrompt()` |  |  |  |
|  | `buildVerificationPrompt()` |  |  |  |

## 현재 의심 지점

### 1. 코드 구조 문제일 수 있는 부분

- core와 app에 `getSlotCase()`와 table definition이 중복되어 있다.
- 기존 전략 문서에는 separate 슬롯이 12개라고 되어 있지만, 현재 구현은 8개에 가깝다.
- `buildJsonlPromptPreview()`는 실제 `buildJsonlPrompt()`와 완전히 같지 않다.
- app.js는 크고 상태 전환이 많지만 DOM 테스트가 없다.
- 서버는 streaming, max_tokens, 모델별 옵션을 보내지 않는다.

### 2. 프롬프트 문제일 수 있는 부분

- 검증 프롬프트가 너무 길다.
- “문자열 근거만 사용하라”와 “핵심 동작을 비교하라”가 동시에 들어가 있다.
- negative JSONL을 일부러 검색 후보처럼 만들게 해서, 검증 프롬프트가 조금만 약해도 `예`가 나올 수 있다.
- docs_chunks의 cross-version 판단을 현재 기대값 함수가 매우 보수적으로 다룬다.

### 3. 생성 문제일 수 있는 부분

- 코드 생성 단계에서 모델이 테스트 항목과 어긋난 코드를 만들면 이후 JSONL/검증이 모두 흔들린다.
- JSONL 생성 단계에서 모델이 실제 테이블 목적보다 설명문을 자연스럽게 꾸미는 방향으로 갈 수 있다.
- `source_url`, `source_file` 같은 값은 테스트용으로 자연스럽게 작성하라고 되어 있어, 실제 데이터셋 출처와 혼동될 수 있다.

### 4. 검증 문제일 수 있는 부분

- 생성과 검증을 같은 모델/같은 endpoint로 하면 같은 오판을 반복할 수 있다.
- `normalizeYesNo()`는 응답 형식이 조금만 달라도 빈 문자열로 처리한다.
- `expectedAnswerForVerification()`은 기대값을 코드 의미가 아니라 슬롯/버전 규칙으로 계산한다. 그래서 모델이 의미상 맞게 판단해도 expected와 어긋날 수 있다.

## 다음에 고칠 때 볼 순서

1. 문서와 실제 slot 수가 맞는지 먼저 확인한다.
2. core와 app의 중복 정의를 줄일 수 있는지 본다.
3. `buildVerificationPrompt()`를 더 짧은 단계형 프롬프트로 나눌 수 있는지 본다.
4. 생성된 코드가 항목 목적을 정확히 담았는지 먼저 검사하는 별도 단계가 필요한지 본다.
5. JSONL 생성 직후 검증이 실패하면 어떤 필드 때문에 실패했는지 기록할 수 있게 한다.
6. Qwen 응답 fixture를 저장해서, 같은 입력에 대해 프롬프트 변경 전후 결과를 비교한다.
