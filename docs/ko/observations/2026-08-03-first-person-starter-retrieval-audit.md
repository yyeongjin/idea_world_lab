# 2026-08-03 FirstPersonStarter 하이브리드 검색 랭킹 누락 보고서

## 목적

반환 레코드와 SQLite 원문이 같은지만 확인하지 않고, 실제 소스 청크마다
하이브리드 검색을 실행한 직후 SQLite 전체를 다시 읽었다. 이 보고서는
SQLite에 관련 문서가 있었지만 하이브리드 검색 상위 5개 랭킹에는 들지 못한
사례만 기록한다.

누락을 주장한 모든 레코드는 이 문서의 `SQLite raw_json 원문` 부록에 실제
저장값 전체를 함께 남겼다. Qwen은 실행하지 않았으며 검색 랭킹만 다룬다.

## 고정 입력

- 저장소: `Whimfoome/godot-FirstPersonStarter`
- 커밋: `893db99a10eedadbd8189c040fb4d41fdf6ca46a`
- 라이선스: MIT
- 범위: Godot 소스 12개 전체, 154개 청크
- SQLite: `outputs/godot-rag-sqlite/godot-rag.sqlite3`

## 반복 검증 방법

> 2026-08-08 정정: 이 문서의 SQLite 원문·임베딩 행 수는 산출물 메타데이터와
> 일치하지만, `full_bm25_scored_records`의 154개 청크 실제 합계는 370,785건
> 이며 아래에 적었던 523,446건과 일치하지 않는다. 또한 산출물을 재생성하는
> 실행 코드가 커밋되어 있지 않아, 이 기록을 재현 가능한 검색 품질 벤치마크나
> 모든 레코드의 의미 적합성 판정으로 사용하지 않는다. 이후 검색 품질은 고정
> qrels와 단계별 Recall, MRR, nDCG로 평가한다.

154개 청크마다 `하이브리드 검색 실행 → SQLite 연결 새로 열기 → 원문 3,400개 전부
읽기 → 검증된 원문 3,399개 full BM25 점수화 → 임베딩 3,399개 전수
유사도 계산 → 기존 상위 5개와 공동 reranker 비교`를 각각 다시 수행했다.

공동 순위에 새로 들어온 것만으로는 누락이라 하지 않았다. 실제 SQLite 레코드의
주 식별자인 `docs_chunks.symbol`, `api_mapping.source_api`,
`api_mapping.target_api`, `label_prototypes.label`이 청크 식별자와 직접 같고
`negative_patterns`와 충돌하지 않는 경우만 확정했다. 특정 문법이나 단어
목록은 사용하지 않았다.

## 전체 결과

| 항목 | 결과 |
| --- | ---: |
| 하이브리드 검색 실행 | 154회 |
| 하이브리드 검색 직후 SQLite 전체 재조회 | 154회 |
| SQLite 원문 읽기 | 523,600건 |
| 산출물에 기록된 BM25 점수화 합계 | 370,785건 |
| SQLite 임베딩 행 읽기·점수화 | 523,446건 |
| 공동 reranker 신규 후보 | 320건 |
| 주 식별자로 확정한 랭킹 누락 | 38건 |
| 확정 누락이 있는 청크 | 38개 |
| 고유 확정 누락 레코드 | 11개 |
| 직접 근거 부족·negative 충돌로 주장하지 않은 후보 | 282건 |

SQLite 원문 3,400개는 `docs_chunks` 2,265개, `api_mapping` 1,133개,
`label_prototypes` 2개다. `api_mapping:godot3-to-4:map_force_update`는
provenance가 `sha256_mismatch`라 검색 대상과 임베딩에서 제외됐지만 원문
전체 재조회에는 포함했다.

## 랭킹 누락 요약

| 청크 | 소스·라인 | SQLite에는 있었지만 하이브리드 검색 상위 5개에는 없던 레코드 | 주 식별자 | 공동 순위·점수 |
| -: | --- | --- | --- | --- |
| 3 | `Levels/Main/Geometry/Floor.tscn` · `L006-L007` | R001 `api_mapping:godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1위 · -8.53125 |
| 10 | `Levels/Main/Geometry/Wall.tscn` · `L027-L028` | R001 `api_mapping:godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1위 · -3.697265625 |
| 12 | `Levels/Main/Geometry/Wall.tscn` · `L033-L035` | R008 `docs_chunks:godot-stable:pages/classes__class_mesh__1849454a.md#section-0004` | `symbol`: Mesh | 5위 · -8.53125 |
| 18 | `Levels/Main/L_Main.gd` · `L067-L076` | R003 `api_mapping:godot3-to-4:input` | `source_api`: Input | 4위 · 1.2802734375 |
| 19 | `Levels/Main/L_Main.gd` · `L081-L084` | R004 `api_mapping:godot3-to-4:inputeventmousebutton-to-inputeventmousebutton` | `source_api`: InputEventMouseButton | 2위 · 5.6875 |
| 21 | `Levels/Main/L_Main.tscn` · `L090` | R010 `docs_chunks:godot-stable:pages/classes__class_script__3ee77a29.md#section-0001` | `symbol`: Script | 5위 · -8.53125 |
| 23 | `Levels/Main/L_Main.tscn` · `L092` | R009 `docs_chunks:godot-stable:pages/classes__class_packedscene__e04a0ad9.md#section-0004` | `symbol`: PackedScene | 5위 · -6.2578125 |
| 26 | `Levels/Main/L_Main.tscn` · `L096-L097` | R001 `api_mapping:godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1위 · -8.53125 |
| 28 | `Levels/Main/L_Main.tscn` · `L102-L103` | R001 `api_mapping:godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1위 · -7.39453125 |
| 30 | `Levels/Main/L_Main.tscn` · `L108-L109` | R001 `api_mapping:godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1위 · -6.2578125 |
| 32 | `Levels/Main/L_Main.tscn` · `L114-L115` | R001 `api_mapping:godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1위 · -7.39453125 |
| 34 | `Levels/Main/L_Main.tscn` · `L120-L121` | R001 `api_mapping:godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1위 · -6.828125 |
| 36 | `Levels/Main/L_Main.tscn` · `L126-L127` | R001 `api_mapping:godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1위 · -6.828125 |
| 38 | `Levels/Main/L_Main.tscn` · `L132-L133` | R001 `api_mapping:godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1위 · -5.6875 |
| 40 | `Levels/Main/L_Main.tscn` · `L138-L139` | R001 `api_mapping:godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1위 · -6.2578125 |
| 43 | `Levels/Main/L_Main.tscn` · `L148-L149` | R006 `api_mapping:godot3-to-4:sky-to-sky` | `source_api`: Sky | 1위 · -6.828125 |
| 45 | `Levels/Main/L_Main.tscn` · `L159-L160` | R007 `api_mapping:godot3-to-4:spatial-to-node3d` | `target_api`: Node3D | 4위 · -8.53125 |
| 47 | `Levels/Main/L_Main.tscn` · `L165` | R007 `api_mapping:godot3-to-4:spatial-to-node3d` | `target_api`: Node3D | 1위 · -3.4140625 |
| 53 | `Levels/Main/L_Main.tscn` · `L181-L184` | R005 `api_mapping:godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D | 4위 · -10.2421875 |
| 56 | `Levels/Main/L_Main.tscn` · `L191-L194` | R005 `api_mapping:godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D | 3위 · -10.2421875 |
| 59 | `Levels/Main/L_Main.tscn` · `L201-L204` | R005 `api_mapping:godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D | 5위 · -10.2421875 |
| 62 | `Levels/Main/L_Main.tscn` · `L211-L214` | R005 `api_mapping:godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D | 3위 · -8.53125 |
| 65 | `Levels/Main/L_Main.tscn` · `L221-L224` | R005 `api_mapping:godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D | 4위 · -10.2421875 |
| 68 | `Levels/Main/L_Main.tscn` · `L231-L234` | R005 `api_mapping:godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D | 2위 · -8.53125 |
| 71 | `Levels/Main/L_Main.tscn` · `L241-L244` | R008 `docs_chunks:godot-stable:pages/classes__class_mesh__1849454a.md#section-0004` | `symbol`: Mesh | 4위 · -11.375 |
| 77 | `Levels/Main/L_Main.tscn` · `L261-L264` | R005 `api_mapping:godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D | 4위 · -11.375 |
| 80 | `Levels/Main/L_Main.tscn` · `L271-L274` | R005 `api_mapping:godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D | 4위 · -9.1015625 |
| 83 | `Levels/Main/L_Main.tscn` · `L281-L284` | R005 `api_mapping:godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D | 1위 · -7.96484375 |
| 86 | `Levels/Main/L_Main.tscn` · `L291-L294` | R005 `api_mapping:godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D | 2위 · -11.375 |
| 89 | `Levels/Main/L_Main.tscn` · `L301-L304` | R005 `api_mapping:godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D | 4위 · -11.375 |
| 95 | `Levels/Main/Materials/M_Dark.tres` · `L323` | R011 `docs_chunks:godot-stable:pages/tutorials__3d__standard_material_3d__f5b95e26.md#section-0003` | `symbol`: StandardMaterial3D | 4위 · -7.96484375 |
| 99 | `Player/Head.gd` · `L340-L341` | R002 `api_mapping:godot3-to-4:camera-to-camera3d` | `source_api`: Camera | 5위 · 1.1376953125 |
| 107 | `Player/Head.tscn` · `L388-L390` | R007 `api_mapping:godot3-to-4:spatial-to-node3d` | `target_api`: Node3D | 3위 · -7.96484375 |
| 108 | `Player/Head.tscn` · `L392-L393` | R002 `api_mapping:godot3-to-4:camera-to-camera3d` | `source_api`: Camera | 2위 · 2.560546875 |
| 117 | `Player/MovementController.tscn` · `L464` | R010 `docs_chunks:godot-stable:pages/classes__class_script__3ee77a29.md#section-0001` | `symbol`: Script | 4위 · -7.39453125 |
| 130 | `Player/Sprint.gd` · `L501-L502` | R002 `api_mapping:godot3-to-4:camera-to-camera3d` | `target_api`: Camera3D | 1위 · 0.12445068359375 |
| 133 | `Player/Sprint.gd` · `L520-L522` | R003 `api_mapping:godot3-to-4:input` | `source_api`: Input | 2위 · -1.421875 |
| 140 | `project.godot` · `L543-L551` | R003 `api_mapping:godot3-to-4:input` | `source_api`: Input | 3위 · -3.12890625 |

## 청크별 근거

### 청크 3: Levels/Main/Geometry/Floor.tscn · L006-L007

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:boxmesh(공동 1위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[sub_resource type="BoxMesh" id="BoxMesh_srxwf"]
size = Vector3(40, 0.5, 40)
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0001` | 5.402471330218634 |  |  |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0003` | 7.6303455132138 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_csgbox3d__dcdb1f49.md#section-0001` | 12.398454018396787 | 0.4145832264563105 | -12.515625 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_boxoccluder3d__ac894302.md#section-0001` | 11.92934629697452 | 0.4771312728709164 | -12.515625 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_navigationmesh__9bed6dd3.md#section-0002` | 17.41342721337562 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R001 | `api_mapping` | `godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1 | 3 | 1위 · -8.53125 |

### 청크 10: Levels/Main/Geometry/Wall.tscn · L027-L028

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:boxmesh(공동 1위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[sub_resource type="BoxMesh" id="BoxMesh_7y6gq"]
size = Vector3(40, 12, 1)
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0002` | 5.2400546011982945 |  |  |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0004` | 5.435346314890476 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_boxoccluder3d__ac894302.md#section-0001` | 13.462479490529294 | 0.4661623570458102 | -8.53125 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_csgbox3d__dcdb1f49.md#section-0001` | 13.769395542185187 | 0.3991830948189133 | -9.1015625 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_primitivemesh__8048e63f.md#section-0001` | 15.00893036590965 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R001 | `api_mapping` | `godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1 | 3 | 1위 · -3.697265625 |

### 청크 12: Levels/Main/Geometry/Wall.tscn · L033-L035

SQLite 전체 재조회에서 찾은 docs_chunks:godot-stable:pages/classes__class_mesh__1849454a.md#section-0004(공동 5위)는 실제 레코드의 `symbol` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="Wall" type="MeshInstance3D"]
mesh = SubResource( "BoxMesh_7y6gq" )
surface_material_override/0 = ExtResource( "1_h7iyj" )
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_meshinstance3d__c09f8218.md#section-0001` | 30.782669040680453 | 0.47819549267034545 | -4.55078125 |
| 2 | `api_mapping` | `godot3-to-4:meshinstance3d` | 12.551148153170821 |  | -5.6875 |
| 3 | `docs_chunks` | `godot-stable:pages/tutorials__3d__global_illumination__using_lightmap_gi__91accf48.md#section-0002` | 13.58273836502871 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/tutorials__3d__procedural_geometry__index__dedf186d.md#section-0005` | 23.016749289951658 | 0.5588036561192485 | -5.6875 |
| 5 | `docs_chunks` | `godot-stable:pages/tutorials__3d__procedural_geometry__index__dedf186d.md#section-0003` | 20.590364507427537 | 0.42580991186016404 | -7.39453125 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R008 | `docs_chunks` | `godot-stable:pages/classes__class_mesh__1849454a.md#section-0004` | `symbol`: Mesh | 4 | 3 | 5위 · -8.53125 |

### 청크 18: Levels/Main/L_Main.gd · L067-L076

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:input(공동 4위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
func _input(event: InputEvent) -> void:
	if event.is_action_pressed(&"ui_cancel"):
		get_tree().quit() # Quits the game

	if event.is_action_pressed(&"change_mouse_input"):
		match Input.get_mouse_mode():
			Input.MOUSE_MODE_CAPTURED:
				Input.set_mouse_mode(Input.MOUSE_MODE_VISIBLE)
			Input.MOUSE_MODE_VISIBLE:
				Input.set_mouse_mode(Input.MOUSE_MODE_CAPTURED)
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/tutorials__inputs__inputevent__2f3b13c0.md#section-0001` | 50.64257076106678 | 0.526716607950169 | 3.12890625 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_inputevent__b525041c.md#section-0001` | 45.23474893251571 | 0.5151757136394426 | 0.177734375 |
| 3 | `docs_chunks` | `godot-stable:pages/tutorials__inputs__index__b062b47c.md#section-0001` | 25.538919743131324 | 0.4909285615095658 | -0.7822265625 |
| 4 | `docs_chunks` | `godot-stable:pages/tutorials__inputs__handling_quit_requests__c03713b1.md#section-0001` |  | 0.35570903960432276 | -0.853515625 |
| 5 | `docs_chunks` | `godot-stable:pages/tutorials__inputs__mouse_and_input_coordinates__73b315e9.md#section-0001` | 51.62081335541412 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R003 | `api_mapping` | `godot3-to-4:input` | `source_api`: Input |  | 11 | 4위 · 1.2802734375 |

### 청크 19: Levels/Main/L_Main.gd · L081-L084

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:inputeventmousebutton-to-inputeventmousebutton(공동 2위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventMouseButton:
			if event.button_index == MOUSE_BUTTON_LEFT && event.pressed:
				Input.set_mouse_mode(Input.MOUSE_MODE_CAPTURED)
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `api_mapping` | `godot3-to-4:unhandled_input` | 34.939703330479 | 0.5643070646124152 | 11.375 |
| 2 | `docs_chunks` | `godot-stable:pages/tutorials__inputs__inputevent__2f3b13c0.md#section-0001` | 41.205455790918585 | 0.500770883809358 | 5.6875 |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_inputevent__b525041c.md#section-0001` | 35.19093556005312 | 0.4890767525090571 | 0.92431640625 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_inputeventmousebutton__9e74391a.md#section-0001` | 39.3316772948942 | 0.5808206892909878 | 4.55078125 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_inputeventmouse__cb4faa80.md#section-0001` | 36.81526728111028 | 0.5249546340889235 | 3.697265625 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R004 | `api_mapping` | `godot3-to-4:inputeventmousebutton-to-inputeventmousebutton` | `source_api`: InputEventMouseButton | 19 | 11 | 2위 · 5.6875 |

### 청크 21: Levels/Main/L_Main.tscn · L090

SQLite 전체 재조회에서 찾은 docs_chunks:godot-stable:pages/classes__class_script__3ee77a29.md#section-0001(공동 5위)는 실제 레코드의 `symbol` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[ext_resource type="Script" path="res://Levels/Main/L_Main.gd" id="1_km1jj"]
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_resourceformatloader__c47bb23e.md#section-0003` | 20.21273967850761 | 0.32959128803001964 | -4.265625 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_resourceformatloader__c47bb23e.md#section-0002` | 7.616213078073535 | 0.28603170230238484 | -5.6875 |
| 3 | `docs_chunks` | `godot-stable:pages/engine_details__engine_api__custom_resource_format_loaders__6871beba.md#section-0002` | 9.458138766107092 | 0.26527398671900804 | -7.39453125 |
| 4 | `docs_chunks` | `godot-stable:pages/tutorials__best_practices__scenes_versus_scripts__f5c7fd18.md#section-0005` | 17.089384596715995 |  |  |
| 5 | `docs_chunks` | `godot-stable:pages/tutorials__best_practices__scenes_versus_scripts__f5c7fd18.md#section-0004` | 17.756022276759012 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R010 | `docs_chunks` | `godot-stable:pages/classes__class_script__3ee77a29.md#section-0001` | `symbol`: Script |  | 5 | 5위 · -8.53125 |

### 청크 23: Levels/Main/L_Main.tscn · L092

SQLite 전체 재조회에서 찾은 docs_chunks:godot-stable:pages/classes__class_packedscene__e04a0ad9.md#section-0004(공동 5위)는 실제 레코드의 `symbol` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[ext_resource type="PackedScene" uid="uid://ctkc7yqdqdtao" path="res://Levels/Main/Geometry/Floor.tscn" id="1_yb0tt"]
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_packedscene__e04a0ad9.md#section-0001` | 24.092081961836158 | 0.42354501180762816 | -5.12109375 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_packedscene__e04a0ad9.md#section-0003` | 16.129741963660962 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/tutorials__best_practices__scenes_versus_scripts__f5c7fd18.md#section-0004` | 21.249154865005046 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_resourceuid__eb838ead.md#section-0001` | 18.53153821197136 | 0.2832234150711515 | -4.55078125 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_resourcesaver__59325df0.md#section-0001` | 24.837833610163774 | 0.3284271887859948 | -5.12109375 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R009 | `docs_chunks` | `godot-stable:pages/classes__class_packedscene__e04a0ad9.md#section-0004` | `symbol`: PackedScene | 27 | 2 | 5위 · -6.2578125 |

### 청크 26: Levels/Main/L_Main.tscn · L096-L097

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:boxmesh(공동 1위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[sub_resource type="BoxMesh" id="BoxMesh_egctf"]
size = Vector3(8, 4, 4)
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0003` | 4.364377838863162 |  |  |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0002` | 4.388386410536761 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_boxoccluder3d__ac894302.md#section-0001` | 13.651271904975426 | 0.4787323254926341 | -11.375 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_csgbox3d__dcdb1f49.md#section-0001` | 13.838134530721668 | 0.40966529095898213 | -12.515625 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_primitivemesh__8048e63f.md#section-0001` | 16.15641946927859 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R001 | `api_mapping` | `godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1 | 3 | 1위 · -8.53125 |

### 청크 28: Levels/Main/L_Main.tscn · L102-L103

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:boxmesh(공동 1위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[sub_resource type="BoxMesh" id="BoxMesh_23v81"]
size = Vector3(7, 4, 7.5)
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0002` | 4.4226761727584565 |  |  |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0003` | 9.830175021727264 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_boxoccluder3d__ac894302.md#section-0001` | 13.745527774643747 | 0.451640311713674 | -10.2421875 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_csgbox3d__dcdb1f49.md#section-0001` | 13.993092167700082 | 0.4006524965390298 | -11.375 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_primitivemesh__8048e63f.md#section-0001` | 16.357375734512477 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R001 | `api_mapping` | `godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1 | 3 | 1위 · -7.39453125 |

### 청크 30: Levels/Main/L_Main.tscn · L108-L109

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:boxmesh(공동 1위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[sub_resource type="BoxMesh" id="BoxMesh_hf657"]
size = Vector3(12.5, 0.5, 4)
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0001` | 6.409257504744773 |  |  |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0003` | 8.765385541199436 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_csgmesh3d__84e881b0.md#section-0002` |  | 0.309155297791283 | -10.2421875 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_boxoccluder3d__ac894302.md#section-0001` | 13.870518974864403 | 0.460600968931079 | -11.375 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_navigationmesh__9bed6dd3.md#section-0002` | 19.96361392765548 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R001 | `api_mapping` | `godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1 | 3 | 1위 · -6.2578125 |

### 청크 32: Levels/Main/L_Main.tscn · L114-L115

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:boxmesh(공동 1위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[sub_resource type="BoxMesh" id="BoxMesh_ook3l"]
size = Vector3(12.5, 0.5, 4)
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0001` | 6.409257504744773 |  |  |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0003` | 8.765385541199436 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_boxoccluder3d__ac894302.md#section-0001` | 13.870518974864403 | 0.5387017519628824 | -10.2421875 |
| 4 | `docs_chunks` | `godot-stable:pages/tutorials__3d__visibility_ranges__ea5fd685.md#section-0001` | 11.216144395973716 |  | -11.375 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_navigationmesh__9bed6dd3.md#section-0002` | 19.96361392765548 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R001 | `api_mapping` | `godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1 | 3 | 1위 · -7.39453125 |

### 청크 34: Levels/Main/L_Main.tscn · L120-L121

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:boxmesh(공동 1위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[sub_resource type="BoxMesh" id="BoxMesh_qmaip"]
size = Vector3(40, 0.5, 4)
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0001` | 6.4030476620357515 |  |  |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0003` | 8.75467391990045 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_boxoccluder3d__ac894302.md#section-0001` | 13.833978625832115 | 0.45952677870332087 | -11.375 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_csgbox3d__dcdb1f49.md#section-0001` | 14.221627802492545 | 0.38828501134884685 | -11.375 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_navigationmesh__9bed6dd3.md#section-0002` | 19.93949882202648 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R001 | `api_mapping` | `godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1 | 3 | 1위 · -6.828125 |

### 청크 36: Levels/Main/L_Main.tscn · L126-L127

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:boxmesh(공동 1위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[sub_resource type="BoxMesh" id="BoxMesh_wgm2j"]
size = Vector3(4, 0.5, 4)
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0001` | 6.396638213432098 |  |  |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0003` | 8.737561340246863 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_boxoccluder3d__ac894302.md#section-0001` | 13.821526241667591 | 0.4822868012815221 | -10.2421875 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_csgbox3d__dcdb1f49.md#section-0001` | 14.218585691776608 | 0.4420006891226723 | -11.375 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_navigationmesh__9bed6dd3.md#section-0002` | 19.903196777090372 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R001 | `api_mapping` | `godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1 | 3 | 1위 · -6.828125 |

### 청크 38: Levels/Main/L_Main.tscn · L132-L133

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:boxmesh(공동 1위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[sub_resource type="BoxMesh" id="BoxMesh_1xrj7"]
size = Vector3(7.5, 0.5, 4)
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0001` | 6.404106127749089 |  |  |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0003` | 11.995830399354354 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_csgbox3d__dcdb1f49.md#section-0001` | 14.242622697743561 | 0.40346458515987443 | -9.1015625 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_boxoccluder3d__ac894302.md#section-0001` | 13.871966659878149 | 0.45238218191066176 | -9.1015625 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_navigationmesh__9bed6dd3.md#section-0002` | 19.94030978139544 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R001 | `api_mapping` | `godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1 | 3 | 1위 · -5.6875 |

### 청크 40: Levels/Main/L_Main.tscn · L138-L139

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:boxmesh(공동 1위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[sub_resource type="BoxMesh" id="BoxMesh_006tu"]
size = Vector3(14, 0.5, 4)
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0001` | 6.407426117229785 |  |  |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_vector3__520757b2.md#section-0003` | 8.748305030510501 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_boxoccluder3d__ac894302.md#section-0001` | 13.836966930996072 | 0.475306757475625 | -10.2421875 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_csgbox3d__dcdb1f49.md#section-0001` | 14.23346913292606 | 0.4002490864914464 | -10.2421875 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_navigationmesh__9bed6dd3.md#section-0002` | 19.91383689548072 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R001 | `api_mapping` | `godot3-to-4:boxmesh` | `source_api`: BoxMesh | 1 | 3 | 1위 · -6.2578125 |

### 청크 43: Levels/Main/L_Main.tscn · L148-L149

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:sky-to-sky(공동 1위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[sub_resource type="Sky" id="Sky_t5ash"]
sky_material = SubResource("ProceduralSkyMaterial_ggqlx")
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/tutorials__shaders__shader_reference__sky_shader__32785322.md#section-0001` | 7.117035416976703 | 0.4569764771407523 | -7.96484375 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_resource__a9526f12.md#section-0001` | 8.26506855958403 | 0.27587849665611014 | -7.96484375 |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_panoramaskymaterial__77a77388.md#section-0001` | 10.479215116071911 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_cubemap__9c193f29.md#section-0002` | 10.546505359629503 |  |  |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_material__84ed7fa1.md#section-0001` | 13.896131066148277 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R006 | `api_mapping` | `godot3-to-4:sky-to-sky` | `source_api`: Sky | 1 | 8 | 1위 · -6.828125 |

### 청크 45: Levels/Main/L_Main.tscn · L159-L160

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:spatial-to-node3d(공동 4위)는 실제 레코드의 `target_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="L_Main" type="Node3D"]
script = ExtResource("1_km1jj")
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_node3d__9fb54b37.md#section-0001` | 10.987488428353759 | 0.33434072803375303 | -8.53125 |
| 2 | `docs_chunks` | `godot-stable:pages/tutorials__3d__introduction_to_3d__607efb1f.md#section-0003` | 9.91279534286674 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/tutorials__plugins__editor__3d_gizmos__49e629a1.md#section-0001` | 10.861960182258164 |  | -9.1015625 |
| 4 | `docs_chunks` | `godot-stable:pages/getting_started__first_3d_game__05.spawning_mobs__1bec7094.md#section-0004` | 9.683396683361774 |  | -9.1015625 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_editornode3dgizmoplugin__de207425.md#section-0001` | 16.562539134062646 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R007 | `api_mapping` | `godot3-to-4:spatial-to-node3d` | `target_api`: Node3D | 3 | 3 | 4위 · -8.53125 |

### 청크 47: Levels/Main/L_Main.tscn · L165

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:spatial-to-node3d(공동 1위)는 실제 레코드의 `target_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="ArenaGeometry" type="Node3D" parent="."]
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_node3d__9fb54b37.md#section-0001` | 13.399112642640462 | 0.4812750712555133 | -4.55078125 |
| 2 | `docs_chunks` | `godot-stable:pages/tutorials__3d__introduction_to_3d__607efb1f.md#section-0003` | 12.973667533047948 | 0.4564159343028701 | -6.2578125 |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_csgmesh3d__84e881b0.md#section-0001` | 10.181899168096177 | 0.3988448071121372 | -5.6875 |
| 4 | `docs_chunks` | `godot-stable:pages/engine_details__architecture__inheritance_class_tree__9b5d1735.md#section-0001` | 7.939048453873637 |  | -5.6875 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_csgprimitive3d__9ddd3f09.md#section-0001` | 12.311668691694528 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R007 | `api_mapping` | `godot3-to-4:spatial-to-node3d` | `target_api`: Node3D | 3 | 3 | 1위 · -3.4140625 |

### 청크 53: Levels/Main/L_Main.tscn · L181-L184

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:meshinstance3d(공동 4위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="Cube" type="MeshInstance3D" parent="ArenaGeometry"]
transform = Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 2.25, -17.5)
mesh = SubResource("BoxMesh_egctf")
surface_material_override/0 = ExtResource("4_m7xar")
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_meshinstance3d__c09f8218.md#section-0001` | 38.705692887235664 | 0.4647131735426222 | -7.39453125 |
| 2 | `docs_chunks` | `godot-stable:pages/tutorials__3d__global_illumination__using_lightmap_gi__91accf48.md#section-0002` | 20.82590051869372 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0004` | 21.909686399931587 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/tutorials__3d__procedural_geometry__index__dedf186d.md#section-0005` | 29.67559133867146 | 0.5025480937581761 | -10.2421875 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_mesh__1849454a.md#section-0004` | 33.82793492361652 | 0.4456158882381789 | -10.2421875 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R005 | `api_mapping` | `godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D |  |  | 4위 · -10.2421875 |

### 청크 56: Levels/Main/L_Main.tscn · L191-L194

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:meshinstance3d(공동 3위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="Slope1" type="MeshInstance3D" parent="ArenaGeometry"]
transform = Transform3D(1, 0, 0, 0, 0.766044, -0.642788, 0, 0.642788, 0.766044, 0, 0.315, -13.92)
mesh = SubResource("BoxMesh_23v81")
surface_material_override/0 = ExtResource("4_m7xar")
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_meshinstance3d__c09f8218.md#section-0001` | 38.05771202745363 | 0.4642446117667903 | -7.39453125 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0006` | 20.41073720906282 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0004` | 21.782922600307096 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/tutorials__3d__procedural_geometry__index__dedf186d.md#section-0005` | 29.200509618740302 | 0.4833486728564142 | -9.1015625 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_importermeshinstance3d__1327e283.md#section-0001` |  | 0.36937738851251084 | -10.2421875 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R005 | `api_mapping` | `godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D |  |  | 3위 · -10.2421875 |

### 청크 59: Levels/Main/L_Main.tscn · L201-L204

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:meshinstance3d(공동 5위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="Platform1" type="MeshInstance3D" parent="ArenaGeometry"]
transform = Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, -13.25, 5.75, -17.5)
mesh = SubResource("BoxMesh_hf657")
surface_material_override/0 = ExtResource("4_m7xar")
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_meshinstance3d__c09f8218.md#section-0001` | 38.46440909595125 | 0.4561518394620456 | -8.53125 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0006` | 20.323883026630337 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0004` | 21.87560065127972 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/tutorials__3d__procedural_geometry__index__dedf186d.md#section-0005` | 29.42925918416229 | 0.4822311521628216 | -9.1015625 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_mesh__1849454a.md#section-0004` | 33.670093109259106 | 0.43495110100120715 | -9.1015625 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R005 | `api_mapping` | `godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D |  |  | 5위 · -10.2421875 |

### 청크 62: Levels/Main/L_Main.tscn · L211-L214

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:meshinstance3d(공동 3위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="Platform2" type="MeshInstance3D" parent="ArenaGeometry"]
transform = Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 13.25, 5.75, -17.5)
mesh = SubResource("BoxMesh_hf657")
surface_material_override/0 = ExtResource("4_m7xar")
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_meshinstance3d__c09f8218.md#section-0001` | 38.46440909595125 | 0.4640903622997136 | -9.1015625 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0006` | 20.323883026630337 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0004` | 21.87560065127972 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/tutorials__3d__procedural_geometry__index__dedf186d.md#section-0005` | 29.42925918416229 | 0.4944541745631723 | -8.53125 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_importermeshinstance3d__1327e283.md#section-0001` |  | 0.3382837638056345 | -10.2421875 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R005 | `api_mapping` | `godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D |  |  | 3위 · -8.53125 |

### 청크 65: Levels/Main/L_Main.tscn · L221-L224

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:meshinstance3d(공동 4위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="Platform3" type="MeshInstance3D" parent="ArenaGeometry"]
transform = Transform3D(0, 0, 1, 0, 1, 0, -1, 0, 0, -17.5, 5.75, -1.75)
mesh = SubResource("BoxMesh_ook3l")
surface_material_override/0 = ExtResource("4_m7xar")
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_meshinstance3d__c09f8218.md#section-0001` | 39.77615483811704 | 0.4949325537564435 | -7.39453125 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0004` | 21.870914649902968 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0006` | 25.081571908811785 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/tutorials__3d__procedural_geometry__index__dedf186d.md#section-0005` | 29.449446864866815 | 0.517622305810947 | -10.2421875 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_mesh__1849454a.md#section-0004` | 33.63731442010613 | 0.45962661137936217 | -10.2421875 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R005 | `api_mapping` | `godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D |  |  | 4위 · -10.2421875 |

### 청크 68: Levels/Main/L_Main.tscn · L231-L234

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:meshinstance3d(공동 2위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="Platform4" type="MeshInstance3D" parent="ArenaGeometry"]
transform = Transform3D(0, 0, 1, 0, 1, 0, -1, 0, 0, 17.5, 5.75, -1.75)
mesh = SubResource("BoxMesh_ook3l")
surface_material_override/0 = ExtResource("4_m7xar")
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_meshinstance3d__c09f8218.md#section-0001` | 39.77615483811704 | 0.46954398409437664 | -7.39453125 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0004` | 21.870914649902968 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0006` | 25.081571908811785 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/tutorials__3d__procedural_geometry__index__dedf186d.md#section-0005` | 29.449446864866815 | 0.5007932811081472 | -9.1015625 |
| 5 | `docs_chunks` | `godot-stable:pages/tutorials__shaders__advanced_postprocessing__7a61563e.md#section-0005` | 20.14691673747561 |  | -11.375 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R005 | `api_mapping` | `godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D |  |  | 2위 · -8.53125 |

### 청크 71: Levels/Main/L_Main.tscn · L241-L244

SQLite 전체 재조회에서 찾은 docs_chunks:godot-stable:pages/classes__class_mesh__1849454a.md#section-0004(공동 4위)는 실제 레코드의 `symbol` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="Bridge" type="MeshInstance3D" parent="ArenaGeometry"]
transform = Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 3.5, 13.5)
mesh = SubResource("BoxMesh_qmaip")
surface_material_override/0 = ExtResource("4_m7xar")
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_meshinstance3d__c09f8218.md#section-0001` | 38.98152897498253 | 0.4770893195266918 | -7.96484375 |
| 2 | `api_mapping` | `godot3-to-4:meshinstance3d` | 18.498115730375158 |  | -11.375 |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0006` | 20.276701792287067 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0004` | 21.84816484416663 |  |  |
| 5 | `docs_chunks` | `godot-stable:pages/tutorials__3d__procedural_geometry__index__dedf186d.md#section-0005` | 29.65465762020516 | 0.5142464825801772 | -10.2421875 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R008 | `docs_chunks` | `godot-stable:pages/classes__class_mesh__1849454a.md#section-0004` | `symbol`: Mesh | 4 | 3 | 4위 · -11.375 |

### 청크 77: Levels/Main/L_Main.tscn · L261-L264

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:meshinstance3d(공동 4위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="BridgePlat2" type="MeshInstance3D" parent="ArenaGeometry"]
transform = Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, -18, 3.5, 17.5)
mesh = SubResource("BoxMesh_wgm2j")
surface_material_override/0 = ExtResource("4_m7xar")
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_meshinstance3d__c09f8218.md#section-0001` | 38.97415033067825 | 0.4547356267554236 | -9.1015625 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0006` | 20.28103751523114 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0004` | 21.84745203353386 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_mesh__1849454a.md#section-0004` | 33.810251345086094 | 0.4401067672965674 | -11.375 |
| 5 | `docs_chunks` | `godot-stable:pages/tutorials__3d__procedural_geometry__index__dedf186d.md#section-0005` | 29.652383390697334 | 0.48032740557915254 | -11.375 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R005 | `api_mapping` | `godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D |  |  | 4위 · -11.375 |

### 청크 80: Levels/Main/L_Main.tscn · L271-L274

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:meshinstance3d(공동 4위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="BridgeSlope1" type="MeshInstance3D" parent="ArenaGeometry"]
transform = Transform3D(-0.866026, -0.5, 8.74228e-08, -0.5, 0.866025, -1.77636e-15, -7.57104e-08, -4.37114e-08, -1, 12.87, 1.66, 17.5)
mesh = SubResource("BoxMesh_1xrj7")
surface_material_override/0 = ExtResource("4_m7xar")
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_meshinstance3d__c09f8218.md#section-0001` | 40.31643650426802 | 0.4694022415191623 | -7.39453125 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0004` | 21.96783212385819 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0006` | 25.139569509354125 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_mesh__1849454a.md#section-0004` | 34.0246849128552 | 0.4385664938330726 | -8.53125 |
| 5 | `docs_chunks` | `godot-stable:pages/tutorials__3d__procedural_geometry__index__dedf186d.md#section-0005` | 29.73322594552984 | 0.48280136914048427 | -9.1015625 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R005 | `api_mapping` | `godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D |  |  | 4위 · -9.1015625 |

### 청크 83: Levels/Main/L_Main.tscn · L281-L284

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:meshinstance3d(공동 1위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="BridgeSlope2" type="MeshInstance3D" parent="ArenaGeometry"]
transform = Transform3D(0.866026, 0.5, 0, -0.5, 0.866025, 0, 0, 0, 1, -12.87, 1.66, 17.5)
mesh = SubResource("BoxMesh_1xrj7")
surface_material_override/0 = ExtResource("4_m7xar")
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_meshinstance3d__c09f8218.md#section-0001` | 38.5550776955081 | 0.4660829787505756 | -10.2421875 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0004` | 21.978666220000687 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/tutorials__3d__global_illumination__using_lightmap_gi__91accf48.md#section-0002` | 22.406080245421137 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_mesh__1849454a.md#section-0004` | 33.7220424330498 | 0.4356080012024159 | -10.2421875 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_importermeshinstance3d__1327e283.md#section-0001` |  | 0.34945249783333665 | -10.2421875 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R005 | `api_mapping` | `godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D |  |  | 1위 · -7.96484375 |

### 청크 86: Levels/Main/L_Main.tscn · L291-L294

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:meshinstance3d(공동 2위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="TooSteep1" type="MeshInstance3D" parent="ArenaGeometry"]
transform = Transform3D(-0.5, -0.866025, 8.74228e-08, -0.866025, 0.5, 0, -4.37114e-08, -7.57103e-08, -1, 16.5, 5.5, 8)
mesh = SubResource("BoxMesh_006tu")
surface_material_override/0 = ExtResource("4_m7xar")
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_meshinstance3d__c09f8218.md#section-0001` | 40.360330209666024 | 0.47963881763271565 | -8.53125 |
| 2 | `docs_chunks` | `godot-stable:pages/tutorials__3d__global_illumination__using_lightmap_gi__91accf48.md#section-0002` | 22.654461697050415 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0006` | 25.229620883786772 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_mesh__1849454a.md#section-0004` | 34.11267630698107 | 0.4327198885469072 | -11.375 |
| 5 | `docs_chunks` | `godot-stable:pages/tutorials__3d__procedural_geometry__index__dedf186d.md#section-0005` | 29.70944651900541 | 0.5113516327705335 | -12.515625 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R005 | `api_mapping` | `godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D |  |  | 2위 · -11.375 |

### 청크 89: Levels/Main/L_Main.tscn · L301-L304

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:meshinstance3d(공동 4위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="TooSteep2" type="MeshInstance3D" parent="ArenaGeometry"]
transform = Transform3D(0.5, 0.866025, 0, -0.866025, 0.5, 0, 0, 0, 1, -16.5, 5.5, 8)
mesh = SubResource("BoxMesh_006tu")
surface_material_override/0 = ExtResource("4_m7xar")
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_meshinstance3d__c09f8218.md#section-0001` | 38.876352382881 | 0.47794071050870707 | -9.1015625 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0004` | 21.980701407521774 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/tutorials__3d__global_illumination__using_lightmap_gi__91accf48.md#section-0002` | 22.62317261632894 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/tutorials__3d__procedural_geometry__index__dedf186d.md#section-0005` | 29.690266427173224 | 0.5190903204201036 | -11.375 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_mesh__1849454a.md#section-0004` | 34.04277303591147 | 0.43173390883090695 | -11.375 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R005 | `api_mapping` | `godot3-to-4:meshinstance3d` | `source_api`: MeshInstance3D |  |  | 4위 · -11.375 |

### 청크 95: Levels/Main/Materials/M_Dark.tres · L323

SQLite 전체 재조회에서 찾은 docs_chunks:godot-stable:pages/tutorials__3d__standard_material_3d__f5b95e26.md#section-0003(공동 4위)는 실제 레코드의 `symbol` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[gd_resource type="StandardMaterial3D" load_steps=2 format=3 uid="uid://sofvlrq3jmka"]
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `api_mapping` | `godot3-to-4:standardmaterial3d` | 21.54662046458913 | 0.41796670021400734 | -6.828125 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_standardmaterial3d__7e6d51cf.md#section-0001` | 23.31102579879678 | 0.46390933051895117 | -7.96484375 |
| 3 | `docs_chunks` | `godot-stable:pages/tutorials__3d__standard_material_3d__f5b95e26.md#section-0001` | 18.46314003220856 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_resourceuid__eb838ead.md#section-0001` | 11.14071758059939 | 0.29585693947735175 | -5.6875 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_resourceformatloader__c47bb23e.md#section-0003` | 19.497353970495247 | 0.3667565226220342 | -7.39453125 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R011 | `docs_chunks` | `godot-stable:pages/tutorials__3d__standard_material_3d__f5b95e26.md#section-0003` | `symbol`: StandardMaterial3D | 11 | 6 | 4위 · -7.96484375 |

### 청크 99: Player/Head.gd · L340-L341

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:camera-to-camera3d(공동 5위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
@export_node_path("Camera3D") var cam_path := NodePath("Camera")
@onready var cam: Camera3D = get_node(cam_path)
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_nodepath__e1b7c417.md#section-0001` | 21.91266170610025 | 0.4685694259601482 | 5.12109375 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_camera3d__9336ed0f.md#section-0002` | 15.010104822380304 | 0.4639155394892343 | 2.560546875 |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_camera3d__9336ed0f.md#section-0001` | 19.02586164334315 | 0.5698970696737681 | 2.1328125 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_camera3d__9336ed0f.md#section-0004` | 12.508344088866833 | 0.4446882486276472 | 1.2802734375 |
| 5 | `docs_chunks` | `godot-stable:pages/tutorials__3d__spring_arm__d00fea2f.md#section-0004` | 31.305401963563924 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R002 | `api_mapping` | `godot3-to-4:camera-to-camera3d` | `source_api`: Camera | 3 | 3 | 5위 · 1.1376953125 |

### 청크 107: Player/Head.tscn · L388-L390

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:spatial-to-node3d(공동 3위)는 실제 레코드의 `target_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="Head" type="Node3D"]
transform = Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0.64, 0)
script = ExtResource( "1_enjfg" )
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_node3d__9fb54b37.md#section-0001` | 23.296637514780606 | 0.4588773873239579 | -7.39453125 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0005` | 18.898130145638866 | 0.431980198048258 | -7.96484375 |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0002` | 17.696497652056728 | 0.39799777045328183 | -7.96484375 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0006` | 18.38733621487801 | 0.42521142470194395 | -8.53125 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_transform3d__894d70a2.md#section-0004` | 17.01585125120518 | 0.4100291589770167 | -8.53125 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R007 | `api_mapping` | `godot3-to-4:spatial-to-node3d` | `target_api`: Node3D |  | 11 | 3위 · -7.96484375 |

### 청크 108: Player/Head.tscn · L392-L393

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:camera-to-camera3d(공동 2위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[node name="Camera" type="Camera3D" parent="."]
current = true
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_camera3d__9336ed0f.md#section-0004` | 16.888101304054967 | 0.5315496787672598 | 3.12890625 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_camera3d__9336ed0f.md#section-0002` | 18.60218075297019 | 0.5499338417655812 | 0.853515625 |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_camera3d__9336ed0f.md#section-0001` | 20.25492326370711 | 0.5956930285737692 | 0.21337890625 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_camera3d__9336ed0f.md#section-0003` | 15.79762944991986 | 0.43833891706507216 | -3.697265625 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_xrcamera3d__083ef956.md#section-0001` | 14.197803800919997 | 0.4892593242050063 | -3.12890625 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R002 | `api_mapping` | `godot3-to-4:camera-to-camera3d` | `source_api`: Camera | 3 | 3 | 2위 · 2.560546875 |

### 청크 117: Player/MovementController.tscn · L464

SQLite 전체 재조회에서 찾은 docs_chunks:godot-stable:pages/classes__class_script__3ee77a29.md#section-0001(공동 4위)는 실제 레코드의 `symbol` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[ext_resource type="Script" path="res://Player/MovementController.gd" id="1_ktghv"]
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_resourceformatloader__c47bb23e.md#section-0003` | 18.180229477046137 | 0.3235446483248872 | -3.982421875 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_resourceformatloader__c47bb23e.md#section-0002` | 7.863437432936227 | 0.2983552957324669 | -5.6875 |
| 3 | `docs_chunks` | `godot-stable:pages/engine_details__engine_api__custom_resource_format_loaders__6871beba.md#section-0002` | 9.682322289953184 | 0.24976547412843508 | -6.828125 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class_editortranslationparserplugin__162a7f3a.md#section-0001` | 15.635431673245831 |  |  |
| 5 | `docs_chunks` | `godot-stable:pages/tutorials__scripting__singletons_autoload__445b115a.md#section-0004` | 16.063049710257147 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R010 | `docs_chunks` | `godot-stable:pages/classes__class_script__3ee77a29.md#section-0001` | `symbol`: Script |  | 3 | 4위 · -7.39453125 |

### 청크 130: Player/Sprint.gd · L501-L502

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:camera-to-camera3d(공동 1위)는 실제 레코드의 `target_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
@export_node_path("Node3D") var head_path := NodePath("../Head")
@onready var cam: Camera3D = get_node(head_path).cam
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_camera3d__9336ed0f.md#section-0001` | 20.67695356858968 | 0.5195441972530053 | -1.2802734375 |
| 2 | `docs_chunks` | `godot-stable:pages/classes__class_nodepath__e1b7c417.md#section-0001` | 21.576043004360557 | 0.4167446157590055 | -2.560546875 |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_camera3d__9336ed0f.md#section-0003` |  | 0.35541577920520506 | -2.84375 |
| 4 | `docs_chunks` | `godot-stable:pages/classes__class___40gdscript__a254d64e.md#section-0004` | 29.239993705087475 |  | -1.564453125 |
| 5 | `docs_chunks` | `godot-stable:pages/tutorials__3d__spring_arm__d00fea2f.md#section-0004` | 32.26417008047186 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R002 | `api_mapping` | `godot3-to-4:camera-to-camera3d` | `target_api`: Camera3D | 1 | 3 | 1위 · 0.12445068359375 |

### 청크 133: Player/Sprint.gd · L520-L522

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:input(공동 2위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
func can_sprint() -> bool:
	return (controller.is_on_floor() and Input.is_action_pressed(&"sprint")
			and controller.input_axis.x >= 0.5)
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/tutorials__xr__basic_xr_locomotion__01b1fba1.md#section-0001` |  | 0.2052656986968418 | -1.1376953125 |
| 2 | `docs_chunks` | `godot-stable:pages/tutorials__inputs__index__b062b47c.md#section-0001` |  | 0.28265061015440185 | -2.275390625 |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_inputeventaction__6dc673d2.md#section-0001` | 29.19012094289782 | 0.3375375523083423 | -4.55078125 |
| 4 | `docs_chunks` | `godot-stable:pages/getting_started__first_3d_game__03.player_movement_code__6a8a15e6.md#section-0001` | 35.27538475708596 |  |  |
| 5 | `docs_chunks` | `godot-stable:pages/tutorials__3d__particles__properties__f2debfd3.md#section-0004` | 12.361353864497366 |  |  |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R003 | `api_mapping` | `godot3-to-4:input` | `source_api`: Input |  | 4 | 2위 · -1.421875 |

### 청크 140: project.godot · L543-L551

SQLite 전체 재조회에서 찾은 api_mapping:godot3-to-4:input(공동 3위)는 실제 레코드의 `source_api` 값이 청크 식별자와 직접 일치하고 negative_patterns와 충돌하지 않았다. 이 레코드는 SQLite에는 있었지만 기존 하이브리드 검색 상위 5개에는 들지 못했다.

#### 실제 소스 청크

```
[input]

move_forward={
"deadzone": 0.5,
"events": [Object(InputEventKey,"resource_local_to_scene":false,"resource_name":"","device":-1,"window_id":0,"alt_pressed":false,"shift_pressed":false,"ctrl_pressed":false,"meta_pressed":false,"pressed":false,"keycode":0,"physical_keycode":87,"key_label":0,"unicode":119,"echo":false,"script":null)
, Object(InputEventKey,"resource_local_to_scene":false,"resource_name":"","device":-1,"window_id":0,"alt_pressed":false,"shift_pressed":false,"ctrl_pressed":false,"meta_pressed":false,"pressed":false,"keycode":0,"physical_keycode":4194320,"key_label":0,"unicode":0,"echo":false,"script":null)
, Object(InputEventJoypadMotion,"resource_local_to_scene":false,"resource_name":"","device":-1,"axis":1,"axis_value":-1.0,"script":null)
]
}
```

#### 당시 하이브리드 검색 상위 5개

| 순위 | 테이블 | 레코드 ID | BM25 | embedding | reranker |
| -: | --- | --- | ---: | ---: | ---: |
| 1 | `docs_chunks` | `godot-stable:pages/classes__class_inputeventjoypadmotion__1e95b886.md#section-0001` | 63.941803559302464 |  |  |
| 2 | `api_mapping` | `godot3-to-4:inputeventkey` | 74.86689135301731 |  |  |
| 3 | `docs_chunks` | `godot-stable:pages/classes__class_inputeventkey__9b32b977.md#section-0001` | 110.28222135777543 |  |  |
| 4 | `docs_chunks` | `godot-stable:pages/getting_started__first_3d_game__02.player_input__54ef57ce.md#section-0001` | 36.41675712397245 | 0.45930644375970514 | -2.84375 |
| 5 | `docs_chunks` | `godot-stable:pages/classes__class_inputeventaction__6dc673d2.md#section-0001` | 56.09344421677541 | 0.42165889457323863 | -2.84375 |

#### SQLite에 있었지만 랭킹권에서 밀린 실제 레코드

| 원문 | 테이블 | 레코드 ID | 주 식별자 | full BM25 순위 | full embedding 순위 | 공동 순위·점수 |
| --- | --- | --- | --- | ---: | ---: | --- |
| R003 | `api_mapping` | `godot3-to-4:input` | `source_api`: Input |  | 7 | 3위 · -3.12890625 |

## SQLite raw_json 원문

아래 11개 레코드는 위 누락 판단에서 실제로 참조한 SQLite 저장값이다.
같은 레코드가 여러 청크에서 누락된 경우 영향을 받은 청크를 모두 표시했다.

### R001: api_mapping:godot3-to-4:boxmesh

- 영향을 받은 청크: 3, 10, 26, 28, 30, 32, 34, 36, 38, 40

```json
{
  "provenance": {
    "source_file": "pages/classes__class_boxmesh__edd0fb2a.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_boxmesh.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "4ef6188a769dbd68922fbfe9eb497b833ba0b50009231e6dba27b7251402344a",
    "archive_sha256": "4ef6188a769dbd68922fbfe9eb497b833ba0b50009231e6dba27b7251402344a",
    "verification_status": "verified"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_boxmesh__edd0fb2a.md",
    "_source_sha256": "4ef6188a769dbd68922fbfe9eb497b833ba0b50009231e6dba27b7251402344a",
    "change_type": "rename_or_replacement",
    "confidence": "verified_from_docs",
    "evidence_chunk_ids": [
      "edd0fb2a"
    ],
    "godot_from": "3.x",
    "godot_to": "4.x",
    "mapping_id": "godot3-to-4:boxmesh",
    "match_terms": [
      "BoxMesh",
      "PrimitiveMesh",
      "subdivide_depth",
      "subdivide_height",
      "subdivide_width"
    ],
    "negative_patterns": [
      "BoxShape3D",
      "BoxContainer",
      "BoxMeshInstance"
    ],
    "notes": "BoxMesh class persists from Godot 3.x to 4.x with identical properties. UV layout remains 3x2. No breaking changes detected in this documentation.",
    "source_api": "BoxMesh",
    "source_file": "pages/classes__class_boxmesh__edd0fb2a.md",
    "source_sha256": "4ef6188a769dbd68922fbfe9eb497b833ba0b50009231e6dba27b7251402344a",
    "target_api": "BoxMesh"
  }
}
```

### R002: api_mapping:godot3-to-4:camera-to-camera3d

- 영향을 받은 청크: 99, 108, 130

```json
{
  "provenance": {
    "source_file": "pages/classes__class_camera3d__9336ed0f.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_camera3d.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "8294409eb728488f8aba69c436904ef989dd59ebd2ec353668e80ef745385786",
    "archive_sha256": "8294409eb728488f8aba69c436904ef989dd59ebd2ec353668e80ef745385786",
    "verification_status": "verified"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_camera3d__9336ed0f.md",
    "_source_sha256": "8294409eb728488f8aba69c436904ef989dd59ebd2ec353668e80ef745385786",
    "change_type": "rename_or_replacement",
    "confidence": "verified_from_docs",
    "evidence_chunk_ids": [
      "chunk_camera3d_01"
    ],
    "godot_from": "3.x",
    "godot_to": "4.x",
    "mapping_id": "godot3-to-4:camera-to-camera3d",
    "match_terms": [
      "Camera",
      "Camera3D",
      "Inherits: Node3D"
    ],
    "negative_patterns": [
      "Camera2D",
      "Camera3D.get_transform"
    ],
    "notes": "The Camera class was renamed to Camera3D in Godot 4. It now inherits from Node3D instead of Node. All properties and methods remain largely similar but are scoped under Camera3D.",
    "source_api": "Camera",
    "source_file": "pages/classes__class_camera3d__9336ed0f.md",
    "source_sha256": "8294409eb728488f8aba69c436904ef989dd59ebd2ec353668e80ef745385786",
    "target_api": "Camera3D"
  }
}
```

### R003: api_mapping:godot3-to-4:input

- 영향을 받은 청크: 18, 133, 140

```json
{
  "provenance": {
    "source_file": "pages/classes__class_input__0134db5a.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_input.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "373551c9598ccfff14131cb4eca1f8d7f58c8eb4fcf8c4eef10ece2dde17348c",
    "archive_sha256": "373551c9598ccfff14131cb4eca1f8d7f58c8eb4fcf8c4eef10ece2dde17348c",
    "verification_status": "verified"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_input__0134db5a.md",
    "_source_sha256": "373551c9598ccfff14131cb4eca1f8d7f58c8eb4fcf8c4eef10ece2dde17348c",
    "change_type": "rename_or_replacement",
    "confidence": "verified_from_docs",
    "evidence_chunk_ids": [
      "chunk_0134db5a"
    ],
    "godot_from": "3.x",
    "godot_to": "4.x",
    "mapping_id": "godot3-to-4:input",
    "match_terms": [
      "Input",
      "Input singleton",
      "class Input"
    ],
    "negative_patterns": [
      "Control.accept_event",
      "Viewport.set_input_as_handled"
    ],
    "notes": "The Input singleton handles key presses, mouse buttons and movement, gamepads, and input actions. Methods reflect the global input state and are not affected by Control.accept_event() or Viewport.set_input_as_handled().",
    "source_api": "Input",
    "source_file": "pages/classes__class_input__0134db5a.md",
    "source_sha256": "373551c9598ccfff14131cb4eca1f8d7f58c8eb4fcf8c4eef10ece2dde17348c",
    "target_api": "Input"
  }
}
```

### R004: api_mapping:godot3-to-4:inputeventmousebutton-to-inputeventmousebutton

- 영향을 받은 청크: 19

```json
{
  "provenance": {
    "source_file": "pages/classes__class_inputeventmousebutton__9e74391a.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_inputeventmousebutton.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "c151f41fc3b43a29074717dd47edf34fa1d96bbf7166751e5b8037b5b17d8212",
    "archive_sha256": "c151f41fc3b43a29074717dd47edf34fa1d96bbf7166751e5b8037b5b17d8212",
    "verification_status": "verified"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_inputeventmousebutton__9e74391a.md",
    "_source_sha256": "c151f41fc3b43a29074717dd47edf34fa1d96bbf7166751e5b8037b5b17d8212",
    "change_type": "rename_or_replacement",
    "confidence": "verified_from_docs",
    "evidence_chunk_ids": [
      "9e74391a"
    ],
    "godot_from": "3.x",
    "godot_to": "4.x",
    "mapping_id": "godot3-to-4:inputeventmousebutton-to-inputeventmousebutton",
    "match_terms": [
      "InputEventMouseButton",
      "button_index",
      "canceled",
      "double_click",
      "factor",
      "pressed"
    ],
    "negative_patterns": [
      "InputEventMouseMotion",
      "InputEventScreenTouch"
    ],
    "notes": "Class remains largely unchanged in Godot 4. Properties include button_index, canceled, double_click, factor, and pressed. Android rotary input mapping can be adjusted via ProjectSettings.",
    "source_api": "InputEventMouseButton",
    "source_file": "pages/classes__class_inputeventmousebutton__9e74391a.md",
    "source_sha256": "c151f41fc3b43a29074717dd47edf34fa1d96bbf7166751e5b8037b5b17d8212",
    "target_api": "InputEventMouseButton"
  }
}
```

### R005: api_mapping:godot3-to-4:meshinstance3d

- 영향을 받은 청크: 53, 56, 59, 62, 65, 68, 77, 80, 83, 86, 89

```json
{
  "provenance": {
    "source_file": "pages/classes__class_meshinstance3d__c09f8218.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_meshinstance3d.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "f0c7883dd2a127e1519ee52eca55a100edcafa533d913b5434faea6261097383",
    "archive_sha256": "f0c7883dd2a127e1519ee52eca55a100edcafa533d913b5434faea6261097383",
    "verification_status": "verified"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_meshinstance3d__c09f8218.md",
    "_source_sha256": "f0c7883dd2a127e1519ee52eca55a100edcafa533d913b5434faea6261097383",
    "change_type": "behavior_change",
    "confidence": "verified_from_docs",
    "evidence_chunk_ids": [
      "c09f8218"
    ],
    "godot_from": "3.x",
    "godot_to": "4.x",
    "mapping_id": "godot3-to-4:meshinstance3d",
    "match_terms": [
      "MeshInstance3D",
      "skeleton",
      "default_parent_skeleton_in_mesh_instance_3d"
    ],
    "negative_patterns": [
      "MeshInstance",
      "MeshInstance2D"
    ],
    "notes": "Class remains unchanged between Godot 3.x and 4.x. The default value of the 'skeleton' property changed in Godot 4.6. Enable ProjectSettings.animation/compatibility/default_parent_skeleton_in_mesh_instance_3d if the old behavior is needed for compatibility.",
    "source_api": "MeshInstance3D",
    "source_file": "pages/classes__class_meshinstance3d__c09f8218.md",
    "source_sha256": "f0c7883dd2a127e1519ee52eca55a100edcafa533d913b5434faea6261097383",
    "target_api": "MeshInstance3D"
  }
}
```

### R006: api_mapping:godot3-to-4:sky-to-sky

- 영향을 받은 청크: 43

```json
{
  "provenance": {
    "source_file": "pages/classes__class_sky__967a64e8.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_sky.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "10ef1aada0647ddc66b958348cca30fd00f0cad09197c840be4e98cc45a99586",
    "archive_sha256": "10ef1aada0647ddc66b958348cca30fd00f0cad09197c840be4e98cc45a99586",
    "verification_status": "verified"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_sky__967a64e8.md",
    "_source_sha256": "10ef1aada0647ddc66b958348cca30fd00f0cad09197c840be4e98cc45a99586",
    "change_type": "rename_or_replacement",
    "confidence": "verified_from_docs",
    "evidence_chunk_ids": [
      "967a64e8"
    ],
    "godot_from": "3.x",
    "godot_to": "4.x",
    "mapping_id": "godot3-to-4:sky-to-sky",
    "match_terms": [
      "Sky",
      "process_mode",
      "radiance_size",
      "sky_material"
    ],
    "negative_patterns": [
      "KinematicBody",
      "Spatial",
      "WorldEnvironment",
      "Light"
    ],
    "notes": "Sky class documentation for Godot 4.6 shows properties and enums remain consistent with Godot 3.x. No major API changes detected in this release.",
    "source_api": "Sky",
    "source_file": "pages/classes__class_sky__967a64e8.md",
    "source_sha256": "10ef1aada0647ddc66b958348cca30fd00f0cad09197c840be4e98cc45a99586",
    "target_api": "Sky"
  }
}
```

### R007: api_mapping:godot3-to-4:spatial-to-node3d

- 영향을 받은 청크: 45, 47, 107

```json
{
  "provenance": {
    "source_file": "pages/classes__class_node3d__9fb54b37.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_node3d.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "564a376acd02ff3999c06b96bad34f30136783ecfa0121a992500c0963a0dec5",
    "archive_sha256": "564a376acd02ff3999c06b96bad34f30136783ecfa0121a992500c0963a0dec5",
    "verification_status": "verified"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_node3d__9fb54b37.md",
    "_source_sha256": "564a376acd02ff3999c06b96bad34f30136783ecfa0121a992500c0963a0dec5",
    "change_type": "rename_or_replacement",
    "confidence": "verified_from_docs",
    "evidence_chunk_ids": [
      "chunk_node3d_001"
    ],
    "godot_from": "3.x",
    "godot_to": "4.x",
    "mapping_id": "godot3-to-4:spatial-to-node3d",
    "match_terms": [
      "Spatial",
      "Node3D"
    ],
    "negative_patterns": [],
    "notes": "In Godot 3 and older, Node3D was named Spatial.",
    "source_api": "Spatial",
    "source_file": "pages/classes__class_node3d__9fb54b37.md",
    "source_sha256": "564a376acd02ff3999c06b96bad34f30136783ecfa0121a992500c0963a0dec5",
    "target_api": "Node3D"
  }
}
```

### R008: docs_chunks:godot-stable:pages/classes__class_mesh__1849454a.md#section-0004

- 영향을 받은 청크: 12, 71

```json
{
  "provenance": {
    "source_file": "pages/classes__class_mesh__1849454a.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_mesh.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "2eed3d4766fd473ba5dbbcec4f55080d49bef6e2e07f2a947ad5528d90cedf86",
    "archive_sha256": "2eed3d4766fd473ba5dbbcec4f55080d49bef6e2e07f2a947ad5528d90cedf86",
    "verification_status": "verified"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_mesh__1849454a.md",
    "_source_sha256": "2eed3d4766fd473ba5dbbcec4f55080d49bef6e2e07f2a947ad5528d90cedf86",
    "api_symbols": [
      "AABB",
      "StringName",
      "Array",
      "Dictionary",
      "Material",
      "ConvexPolygonShape3D",
      "Mesh",
      "Resource",
      "ConcavePolygonShape3D",
      "TriangleMesh",
      "PackedVector3Array",
      "MeshInstance3D",
      "ArrayMesh"
    ],
    "chunk_id": "godot-stable:pages/classes__class_mesh__1849454a.md#section-0004",
    "code_blocks": [],
    "content": "Property Descriptions\nVector2i lightmap_size_hint = Vector2i(0, 0)\nvoid set_lightmap_size_hint(value: Vector2i)\nVector2i get_lightmap_size_hint()\nSets a hint to be used for lightmap resolution.\nMethod Descriptions\nAABB _get_aabb() virtual required const\nVirtual method to override the AABB for a custom class extending Mesh.\nint _get_blend_shape_count() virtual required const\nVirtual method to override the number of blend shapes for a custom class extending Mesh.\nStringName _get_blend_shape_name(index: int) virtual required const\nVirtual method to override the retrieval of blend shape names for a custom class extending Mesh.\nint _get_surface_count() virtual required const\nVirtual method to override the surface count for a custom class extending Mesh.\nvoid _set_blend_shape_name(index: int, name: StringName) virtual required\nVirtual method to override the names of blend shapes for a custom class extending Mesh.\nint _surface_get_array_index_len(index: int) virtual required const\nVirtual method to override the surface array index length for a custom class extending Mesh.\nint _surface_get_array_len(index: int) virtual required const\nVirtual method to override the surface array length for a custom class extending Mesh.\nArray _surface_get_arrays(index: int) virtual required const\nVirtual method to override the surface arrays for a custom class extending Mesh.\nArray[Array] _surface_get_blend_shape_arrays(index: int) virtual required const\nVirtual method to override the blend shape arrays for a custom class extending Mesh.\nint _surface_get_format(index: int) virtual required const\nVirtual method to override the surface format for a custom class extending Mesh.\nDictionary _surface_get_lods(index: int) virtual required const\nVirtual method to override the surface LODs for a custom class extending Mesh.\nMaterial _surface_get_material(index: int) virtual required const\nVirtual method to override the surface material for a custom class extending Mesh.\nint _surface_get_primitive_type(index: int) virtual required const\nVirtual method to override the surface primitive type for a custom class extending Mesh.\nvoid _surface_set_material(index: int, material: Material) virtual required\nVirtual method to override the setting of a material at the given index for a custom class extending Mesh.\nConvexPolygonShape3D create_convex_shape(clean: bool = true, simplify: bool = false) const\nCalculate a ConvexPolygonShape3D from the mesh. If clean is true (default), duplicate and interior vertices are removed automatically. You can set it to false to make the process faster if not needed. If simplify is true, the geometry can be further simplified to reduce the number of vertices. Disabled by default.\nMesh create_outline(margin: float) const\nCalculate an outline mesh at a defined offset (margin) from the original mesh. Note: This method typically returns the vertices in reverse order (e.g. clockwise to counterclockwise).\nResource create_placeholder() const\nCreates a placeholder version of this resource (PlaceholderMesh).\nConcavePolygonShape3D create_trimesh_shape() const\nCalculate a ConcavePolygonShape3D from the mesh.\nTriangleMesh generate_triangle_mesh() const\nGenerate a TriangleMesh from the mesh. Considers only surfaces using one of these primitive types: PRIMITIVE_TRIANGLES, PRIMITIVE_TRIANGLE_STRIP.\nAABB get_aabb() const\nReturns the smallest AABB enclosing this mesh in local space. Not affected by custom_aabb. Note: This is only implemented for ArrayMesh and PrimitiveMesh.\nPackedVector3Array get_faces() const\nReturns all the vertices that make up the faces of the mesh. Each three vertices represent one triangle.\nint get_surface_count() const\nReturns the number of surfaces that the Mesh holds. This is equivalent to MeshInstance3D.get_surface_override_material_count().\nArray surface_get_arrays(surf_idx: int) const\nReturns the arrays for the vertices, normals, UVs, etc. that make up the requested surface (see ArrayMesh.add_surface_from_arrays()).\nArray[Array] surface_get_blend_shape_arrays(surf_idx: int) const\nReturns the blend shape arrays for the requested surface.\nMaterial surface_get_material(surf_idx: int) const\nReturns a Material in a given surface. Surface is rendered using this material. Note: This returns the material within the Mesh resource, not the Material associated to the MeshInstance3D's Surface Material Override properties. To get the Material associated to the MeshInstance3D's Surface Material Override properties, use MeshInstance3D.get_surface_override_material() instead.\nvoid surface_set_material(surf_idx: int, material: Material)\nSets a Material for a given surface. Surface will be rendered using this material. Note: This assigns the material within the Mesh resource, not the Material associated to the MeshInstance3D's Surface Material Override properties. To set the Material associated to the MeshInstance3D's Surface Material Override properties, use MeshInstance3D.set_surface_override_material() instead.",
    "doc_type": "class_reference",
    "doc_version": "4.6",
    "godot_version_tags": [
      "4.6"
    ],
    "heading": "Property and Method Descriptions",
    "language_tags": [],
    "metadata": {},
    "section_path": [
      "Mesh",
      "Property Descriptions",
      "Method Descriptions"
    ],
    "source_file": "pages/classes__class_mesh__1849454a.md",
    "source_sha256": "2eed3d4766fd473ba5dbbcec4f55080d49bef6e2e07f2a947ad5528d90cedf86",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_mesh.html",
    "symbol": "Mesh",
    "token_count": 460
  }
}
```

### R009: docs_chunks:godot-stable:pages/classes__class_packedscene__e04a0ad9.md#section-0004

- 영향을 받은 청크: 23

```json
{
  "provenance": {
    "source_file": "pages/classes__class_packedscene__e04a0ad9.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_packedscene.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "9ea17eb8cb2e29b2e25cbcd221779af1b714a405dec64feac9d61bb6c80d8fcc",
    "archive_sha256": "9ea17eb8cb2e29b2e25cbcd221779af1b714a405dec64feac9d61bb6c80d8fcc",
    "verification_status": "verified"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_packedscene__e04a0ad9.md",
    "_source_sha256": "9ea17eb8cb2e29b2e25cbcd221779af1b714a405dec64feac9d61bb6c80d8fcc",
    "api_symbols": [
      "can_instantiate",
      "get_state",
      "instantiate",
      "pack",
      "SceneState",
      "GenEditState",
      "Node",
      "PackedScene",
      "NOTIFICATION_SCENE_INSTANTIATED"
    ],
    "chunk_id": "godot-stable:pages/classes__class_packedscene__e04a0ad9.md#section-0004",
    "code_blocks": [],
    "content": "bool can_instantiate() const\nReturns true if the scene file has nodes.\nSceneState get_state() const\nReturns the SceneState representing the scene file contents.\nNode instantiate(edit_state: GenEditState = 0) const\nInstantiates the scene's node hierarchy. Triggers child scene instantiation(s). Triggers a Node.NOTIFICATION_SCENE_INSTANTIATED notification on the root node.\nError pack(path: Node)\nPacks the path node, and all owned sub-nodes, into this PackedScene. Any existing data will be cleared. See Node.owner.",
    "doc_type": "class_reference",
    "doc_version": "4.6",
    "godot_version_tags": [
      "4.6"
    ],
    "heading": "Method Descriptions",
    "language_tags": [],
    "metadata": {},
    "section_path": [
      "PackedScene",
      "Method Descriptions"
    ],
    "source_file": "pages/classes__class_packedscene__e04a0ad9.md",
    "source_sha256": "9ea17eb8cb2e29b2e25cbcd221779af1b714a405dec64feac9d61bb6c80d8fcc",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_packedscene.html",
    "symbol": "PackedScene",
    "token_count": 115
  }
}
```

### R010: docs_chunks:godot-stable:pages/classes__class_script__3ee77a29.md#section-0001

- 영향을 받은 청크: 21, 117

```json
{
  "provenance": {
    "source_file": "pages/classes__class_script__3ee77a29.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_script.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "581074958fe28ca202365395d48655d2ff487c017518bec5635785329293dab6",
    "archive_sha256": "581074958fe28ca202365395d48655d2ff487c017518bec5635785329293dab6",
    "verification_status": "verified"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_script__3ee77a29.md",
    "_source_sha256": "581074958fe28ca202365395d48655d2ff487c017518bec5635785329293dab6",
    "api_symbols": [
      "Resource",
      "RefCounted",
      "Object",
      "CSharpScript",
      "GDScript",
      "ScriptExtension",
      "Object.set_script()"
    ],
    "chunk_id": "godot-stable:pages/classes__class_script__3ee77a29.md#section-0001",
    "code_blocks": [],
    "content": "Godot Engine 4.6 documentation in English\nAll classes\nScript\nScript\nInherits:\nResource\n<\nRefCounted\n<\nObject\nInherited By:\nCSharpScript,\nGDScript,\nScriptExtension\nA class stored as a resource.\nDescription\nA class stored as a resource. A script extends the functionality of all objects that instantiate it.\nThis is the base class for all scripts and should not be used directly. Trying to create a new script with this class will result in an error.\nThe new method of a script subclass creates a new instance.\nObject.set_script() extends an existing object, if that object's class matches one of the script's base classes.",
    "doc_type": "class_reference",
    "doc_version": "stable",
    "godot_version_tags": [
      "4.6"
    ],
    "heading": "Script",
    "language_tags": [],
    "metadata": {},
    "section_path": [
      "Script"
    ],
    "source_file": "pages/classes__class_script__3ee77a29.md",
    "source_sha256": "581074958fe28ca202365395d48655d2ff487c017518bec5635785329293dab6",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_script.html",
    "symbol": "Script",
    "token_count": 145
  }
}
```

### R011: docs_chunks:godot-stable:pages/tutorials__3d__standard_material_3d__f5b95e26.md#section-0003

- 영향을 받은 청크: 95

```json
{
  "provenance": {
    "source_file": "pages/tutorials__3d__standard_material_3d__f5b95e26.md",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "ac249494468b19b054b6604ff8b013d916f09654a7be8c35ce4886378b9d6066",
    "archive_sha256": "ac249494468b19b054b6604ff8b013d916f09654a7be8c35ce4886378b9d6066",
    "verification_status": "verified"
  },
  "raw_json": {
    "_source_file": "pages/tutorials__3d__standard_material_3d__f5b95e26.md",
    "_source_sha256": "ac249494468b19b054b6604ff8b013d916f09654a7be8c35ce4886378b9d6066",
    "api_symbols": [
      "StandardMaterial3D"
    ],
    "chunk_id": "godot-stable:pages/tutorials__3d__standard_material_3d__f5b95e26.md#section-0003",
    "code_blocks": [],
    "content": "Materials support three shading modes: Per-Pixel, Per-Vertex, and Unshaded. The Per-Pixel shading mode calculates lighting for each pixel, and is a good fit for most use cases. However, in some cases you may want to increase performance by using another shading mode. The Per-Vertex shading mode, often called vertex shading or vertex lighting, instead calculates lighting once for each vertex, and interpolates the result between each pixel. On low-end or mobile devices, using per-vertex lighting can considerably increase rendering performance. When rendering several layers of transparency, such as when using particle systems, using per-vertex shading can improve performance, especially when the camera is close to particles. You can also use per-vertex lighting to achieve a retro look. The Unshaded shading mode does not calculate lighting at all. Instead, the Albedo color is output directly. Lights will not affect the material at all, and unshaded materials will tend to appear considerably brighter than shaded materials. Rendering unshaded is useful for some specific visual effects. If maximum performance is needed, it can also be used for particles, or low-end or mobile devices. Diffuse Mode specifies the algorithm used by diffuse scattering of light when hitting the object. The default is Burley. Other modes are also available: Burley: Default mode, the original Disney Principled PBS diffuse algorithm. Lambert: Is not affected by roughness. Lambert Wrap: Extends Lambert to cover more than 90 degrees when roughness increases. Works great for hair and simulating cheap subsurface scattering. This implementation is energy conserving. Toon: Provides a hard cut for lighting, with smoothing affected by roughness. It is recommended you disable sky contribution from your environment's ambient light settings or disable ambient light in the StandardMaterial3D to achieve a better effect. Specular Mode specifies how the specular blob will be rendered. The specular blob represents the shape of a light source reflected in the object. SchlickGGX: The most common blob used by PBR 3D engines nowadays. Toon: Creates a toon blob, which changes size depending on roughness. Disabled: Sometimes the blob gets in the way. Begone!",
    "doc_type": "tutorial",
    "doc_version": "stable",
    "godot_version_tags": [
      "4.6"
    ],
    "heading": "Shading",
    "language_tags": [],
    "metadata": {},
    "section_path": [
      "3D",
      "Standard Material 3D and ORM Material 3D",
      "Shading"
    ],
    "source_file": "pages/tutorials__3d__standard_material_3d__f5b95e26.md",
    "source_sha256": "ac249494468b19b054b6604ff8b013d916f09654a7be8c35ce4886378b9d6066",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html",
    "symbol": "StandardMaterial3D",
    "token_count": 348
  }
}
```

## 원시 산출물

- [154개 청크 하이브리드 검색 원시 결과](../../../outputs/source-flow-reports/2026-08-03-first-person-starter-full-retrieval.json)
- [154회 SQLite 전수 재조회와 공동 순위 원시 결과](../../../outputs/source-flow-reports/2026-08-03-first-person-starter-full-sqlite-audit.json)

두 번째 파일에는 청크별 SQLite 전체 조회 수, 전수 BM25·embedding 후보, 공동
reranker 후보, 확정하지 않은 후보의 제외 사유와 실제 SQLite 레코드가 함께
보존돼 있다.
