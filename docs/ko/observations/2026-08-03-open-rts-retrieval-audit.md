# 2026-08-03 Open RTS SQLite raw 검색 보고서

## execution_record

```json
{
  "repository": "lampe-games/godot-open-rts",
  "commit": "a628ad3bb6a9a903587a181a7ee3300dbf735e81",
  "license": "MIT",
  "status": "incomplete",
  "scope": "selected_files",
  "bucket_file_count": null,
  "processed_source_files": 3,
  "excluded_files": [],
  "source_files": ["source/Main.gd", "source/match/Map.gd", "source/match/units/Unit.gd"],
  "execution": {
    "processedFiles": 3,
    "processedChunks": 31,
    "astChunks": 31,
    "directChunks": 0,
    "uniqueSqliteCandidates": 112,
    "validation": {
      "status": "not_run"
    }
  }
}
```

## source_files

| index | path                         |
| ----: | ---------------------------- |
|     1 | `source/Main.gd`             |
|     2 | `source/match/Map.gd`        |
|     3 | `source/match/units/Unit.gd` |

## exception_chunk_raw

```json
{
  "chunkKind": "function",
  "chunkText": "func _set_hp(value):\n\tvar old_hp = hp\n\thp = max(0, value)\n\tif old_hp != null and hp < old_hp:\n\t\tMatchSignals.unit_damaged.emit(self)\n\thp_changed.emit()\n\tif hp == 0:\n\t\t_handle_unit_death()",
  "lineRange": "L090-L097",
  "sourceFile": "source/match/units/Unit.gd"
}
```

## retrieval_result_index

| final_rank | table         | record_id                                                                                          | sources                | ranks                                                                    | scores                                                                                                                           | sqlite_audit                                                                   |
| ---------: | ------------- | -------------------------------------------------------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
|          1 | `docs_chunks` | `godot-stable:pages/tutorials__scripting__how_to_read_the_godot_api__9e40cc05.md#section-0008`     | `["embedding"]`        | `{   "bm25": null,   "embedding": 4,   "reranker": 1,   "union": 17 }`   | `{   "bm25": null,   "embedding": 0.29607690690475885,   "fusion": 0.015625,   "reranker": 5.12109375 }`                         | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          2 | `docs_chunks` | `godot-stable:pages/classes__class_visualshadernodeclamp__bb5de186.md#section-0001`                | `["bm25","embedding"]` | `{   "bm25": 45,   "embedding": 46,   "reranker": 2,   "union": 10 }`    | `{   "bm25": 14.674783468316754,   "embedding": 0.20325576562058348,   "fusion": 0.020512820512820516,   "reranker": 4.265625 }` | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          3 | `docs_chunks` | `godot-stable:pages/tutorials__scripting__evaluating_expressions__ed4e173f.md#section-0004`        | `[]`                   | `{   "bm25": 2,   "embedding": null,   "reranker": 3,   "union": null }` | `{   "bm25": 24.862653008880734,   "embedding": null,   "fusion": null,   "reranker": null }`                                    | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          4 | `docs_chunks` | `godot-stable:pages/tutorials__scripting__gdscript__gdscript_styleguide__c539ddbe.md#section-0003` | `["bm25","embedding"]` | `{   "bm25": 3,   "embedding": 12,   "reranker": 4,   "union": 2 }`      | `{   "bm25": 24.698957325900455,   "embedding": 0.2640540503620261,   "fusion": 0.03057889822595705,   "reranker": 3.12890625 }` | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          5 | `docs_chunks` | `godot-stable:pages/tutorials__plugins__editor__3d_gizmos__49e629a1.md#section-0004`               | `[]`                   | `{   "bm25": 1,   "embedding": null,   "reranker": 5,   "union": null }` | `{   "bm25": 24.92598758977931,   "embedding": null,   "fusion": null,   "reranker": null }`                                     | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |

## retrieval_db_raw_json

<details>
<summary>1. docs_chunks:godot-stable:pages/tutorials__scripting__how_to_read_the_godot_api__9e40cc05.md#section-0008</summary>

```json
{
  "_source_file": "pages/tutorials__scripting__how_to_read_the_godot_api__9e40cc05.md",
  "_source_sha256": "693584ae4f28875d299722e7421d4a3af200b6a275937a5a922919e9ab974ddb",
  "api_symbols": [],
  "chunk_id": "godot-stable:pages/tutorials__scripting__how_to_read_the_godot_api__9e40cc05.md#section-0008",
  "code_blocks": [],
  "content": "The Signals list details the names and parameters of events which \"signal\" a change in game state to other class instances. Like the Methods table, any parameters will include their data type and name. Each signal also has a detailed explanation of when the signal is emitted.",
  "doc_type": "tutorial",
  "doc_version": "4.6",
  "godot_version_tags": ["4.6"],
  "heading": "Signals",
  "language_tags": [],
  "metadata": {},
  "section_path": ["Scripting", "How to read the Godot API", "Signals"],
  "source_file": "pages/tutorials__scripting__how_to_read_the_godot_api__9e40cc05.md",
  "source_sha256": "693584ae4f28875d299722e7421d4a3af200b6a275937a5a922919e9ab974ddb",
  "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/how_to_read_the_godot_api.html",
  "symbol": "",
  "token_count": 72
}
```

</details>

<details>
<summary>2. docs_chunks:godot-stable:pages/classes__class_visualshadernodeclamp__bb5de186.md#section-0001</summary>

```json
{
  "_source_file": "pages/classes__class_visualshadernodeclamp__bb5de186.md",
  "_source_sha256": "e49cdbe8350a99ee3645b4841dfe7f0711d66fa70ce2b30fcbae32220d3d30cd",
  "api_symbols": [
    "VisualShaderNodeClamp",
    "VisualShaderNode",
    "OpType",
    "OP_TYPE_FLOAT",
    "OP_TYPE_INT",
    "OP_TYPE_UINT",
    "OP_TYPE_VECTOR_2D",
    "OP_TYPE_VECTOR_3D",
    "OP_TYPE_VECTOR_4D",
    "OP_TYPE_MAX",
    "set_op_type",
    "get_op_type"
  ],
  "chunk_id": "godot-stable:pages/classes__class_visualshadernodeclamp__bb5de186.md#section-0001",
  "code_blocks": ["void set_op_type(value: OpType)", "OpType get_op_type()"],
  "content": "Clamps a value within the visual shader graph.\n\nDescription\nConstrains a value to lie between min and max values.\n\nProperties\nOpType op_type = 0\n\nEnumerations\nenum OpType\nOP_TYPE_FLOAT = 0: A floating-point scalar.\nOP_TYPE_INT = 1: An integer scalar.\nOP_TYPE_UINT = 2: An unsigned integer scalar.\nOP_TYPE_VECTOR_2D = 3: A 2D vector type.\nOP_TYPE_VECTOR_3D = 4: A 3D vector type.\nOP_TYPE_VECTOR_4D = 5: A 4D vector type.\nOP_TYPE_MAX = 6: Represents the size of the OpType enum.\n\nProperty Descriptions\nOpType op_type = 0\nvoid set_op_type(value: OpType)\nOpType get_op_type()\nA type of operands and returned value.",
  "doc_type": "class_reference",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "VisualShaderNodeClamp",
  "language_tags": ["gdscript"],
  "metadata": {
    "inherits": ["VisualShaderNode", "Resource", "RefCounted", "Object"],
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_visualshadernodeclamp.html"
  },
  "section_path": ["VisualShaderNodeClamp"],
  "source_file": "pages/classes__class_visualshadernodeclamp__bb5de186.md",
  "source_sha256": "e49cdbe8350a99ee3645b4841dfe7f0711d66fa70ce2b30fcbae32220d3d30cd",
  "source_url": "https://docs.godotengine.org/en/stable/classes/class_visualshadernodeclamp.html",
  "symbol": "VisualShaderNodeClamp",
  "token_count": 380
}
```

</details>

<details>
<summary>3. docs_chunks:godot-stable:pages/tutorials__scripting__evaluating_expressions__ed4e173f.md#section-0004</summary>

```json
{
  "_source_file": "pages/tutorials__scripting__evaluating_expressions__ed4e173f.md",
  "_source_sha256": "c2f16d360c43a407901d30b6d23133224cf21c2e6199c65260e00322cad95c0f",
  "api_symbols": ["Expression", "Expression.execute"],
  "chunk_id": "godot-stable:pages/tutorials__scripting__evaluating_expressions__ed4e173f.md#section-0004",
  "code_blocks": [
    "func double(number):\n\treturn number * 2\n\nfunc _ready():\n\tvar expression = Expression.new()\n\texpression.parse(\"double(10)\")\n\t# This won't work since we're not passing the current script as the base instance.\n\tvar result = expression.execute([], null)\n\tprint(result) # null\n\t# This will work since we're passing the current script (i.e. self)\n\t# as the base instance.\n\tresult = expression.execute([], self)\n\tprint(result) # 20"
  ],
  "content": "By default, an expression has a base instance of null. This means the expression has no base instance associated to it. When calling Expression.execute(), you can set the value of the base_instance parameter to a specific object instance such as self, another script instance or even a singleton: func double(number): return number * 2 func _ready(): var expression = Expression.new() expression.parse(\"double(10)\") # This won't work since we're not passing the current script as the base instance. var result = expression.execute([], null) print(result) # null # This will work since we're passing the current script (i.e. self) # as the base instance. result = expression.execute([], self) print(result) # 20 Associating a base instance allows doing the following: Reference the instance's constants (const) in the expression. Reference the instance's member variables (var) in the expression. Call methods defined in the instance and use their return values in the expression. Warning: Setting a base instance to a value other than null allows referencing constants, member variables, and calling all methods defined in the script attached to the instance. Allowing users to enter expressions may allow cheating in your game, or may even introduce security vulnerabilities if you allow arbitrary clients to run expressions on other players' devices.",
  "doc_type": "tutorial",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "Setting a base instance for the expression",
  "language_tags": ["gdscript"],
  "metadata": {},
  "section_path": [
    "Scripting",
    "Evaluating expressions",
    "Setting a base instance for the expression"
  ],
  "source_file": "pages/tutorials__scripting__evaluating_expressions__ed4e173f.md",
  "source_sha256": "c2f16d360c43a407901d30b6d23133224cf21c2e6199c65260e00322cad95c0f",
  "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/evaluating_expressions.html",
  "symbol": "Expression",
  "token_count": 240
}
```

</details>

<details>
<summary>4. docs_chunks:godot-stable:pages/tutorials__scripting__gdscript__gdscript_styleguide__c539ddbe.md#section-0003</summary>

```json
{
  "_source_file": "pages/tutorials__scripting__gdscript__gdscript_styleguide__c539ddbe.md",
  "_source_sha256": "5b351dfd08794a43ffed40a4c9bbb8082d0c06fed20dfecc026072b939b109bb",
  "api_symbols": ["Node", "Job", "Events"],
  "chunk_id": "godot-stable:pages/tutorials__scripting__gdscript__gdscript_styleguide__c539ddbe.md#section-0003",
  "code_blocks": [
    "@abstract\nclass_name MyNode\nextends Node\n## A brief description of the class's role and functionality.\n##\n## The description of the script, what it can do,\n## and any further detail.",
    "## A brief description of the class's role and functionality.\n##\n## The description of the script, what it can do,\n## and any further detail.\n@abstract\nclass MyNode\nextends Node:\n\tpass",
    "signal player_spawned (position)\nenum Job { KNIGHT, WIZARD, ROGUE, HEALER, SHAMAN, }\nconst MAX_LIVES = 3\n@export var job: Job = Job.KNIGHT\n@export var max_health = 50\n@export var attack = 5\nvar health = max_health: set (new_health):\n\thealth = new_health\nvar _speed = 300.0\n@onready var sword = get_node(\"Sword\")\n@onready var gun = get_node(\"Gun\")",
    "func _init():\n\tadd_to_group(\"state_machine\")\nfunc _ready():\n\tstate_changed.connect(_on_state_changed)\n\t_state.enter()\nfunc _unhandled_input(event):\n\t_state.unhandled_input(event)\nfunc transition_to(target_state_path, msg = {}):\n\tif not has_node(target_state_path):\n\t\treturn\n\tvar target_state = get_node(target_state_path)\n\tassert(target_state.is_composite == false)\n\t_state.exit()\n\tself._state = target_state\n\t_state.enter(msg)\n\tEvents.player_state_changed.emit(_state.name)\nfunc _on_state_changed(previous, new):\n\tprint(\"state changed\")\n\tstate_changed.emit()"
  ],
  "content": "This section focuses on code order. We suggest to organize GDScript code this way: @tool, @icon, @static_unload; class_name; extends; doc comment; signals; enums; constants; static variables; @export variables; remaining regular variables; @onready variables; _static_init(); remaining static methods; overridden built-in virtual methods (_init, _enter_tree, _ready, _process, _physics_process, remaining virtual methods); overridden custom methods; remaining methods; inner classes. Properties and signals come first, followed by methods. Public comes before private. Virtual callbacks come before the class's interface. The object's construction and initialization functions, _init and _ready, come before functions that modify the object at runtime. Class declaration should place @tool on the first line if meant for editor, followed by @icon, class_name, extends, and doc comments. Signals and properties follow the docstring. Enums come after signals. Member variables should not be declared if only used locally. Local variables should be declared close to their first use. Methods start with _init(), then _ready(), then other built-in virtual callbacks, then public/private methods.",
  "doc_type": "tutorial",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "Code order",
  "language_tags": ["gdscript"],
  "metadata": {},
  "section_path": ["GDScript style guide", "Code order"],
  "source_file": "pages/tutorials__scripting__gdscript__gdscript_styleguide__c539ddbe.md",
  "source_sha256": "5b351dfd08794a43ffed40a4c9bbb8082d0c06fed20dfecc026072b939b109bb",
  "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/gdscript_styleguide.html",
  "symbol": "",
  "token_count": 950
}
```

</details>

<details>
<summary>5. docs_chunks:godot-stable:pages/tutorials__plugins__editor__3d_gizmos__49e629a1.md#section-0004</summary>

```json
{
  "_source_file": "pages/tutorials__plugins__editor__3d_gizmos__49e629a1.md",
  "_source_sha256": "51cd0d6c7ac024b1c23c53054d8c6b23d36d7e17e921e849746e0b14b0651943",
  "api_symbols": [
    "EditorNode3DGizmo",
    "EditorNode3DGizmoPlugin",
    "_create_gizmo",
    "_redraw",
    "clear",
    "get_node_3d",
    "get_plugin",
    "get_material",
    "add_lines",
    "add_handles",
    "PackedVector3Array",
    "Vector3",
    "MyCustomNode3D",
    "MyCustomGizmo"
  ],
  "chunk_id": "godot-stable:pages/tutorials__plugins__editor__3d_gizmos__49e629a1.md#section-0004",
  "code_blocks": [
    "# my_custom_gizmo_plugin.gd\nextends EditorNode3DGizmoPlugin\nconst MyCustomNode3D = preload(\"res://addons/my-addon/my_custom_node_3d.gd\")\nconst MyCustomGizmo = preload(\"res://addons/my-addon/my_custom_gizmo.gd\")\nfunc _init():\n    create_material(\"main\", Color(1, 0, 0))\n    create_handle_material(\"handles\")\nfunc _create_gizmo(node):\n    if node is MyCustomNode3D:\n        return MyCustomGizmo.new()\n    else:\n        return null",
    "# my_custom_gizmo.gd\nextends EditorNode3DGizmo\n# You can store data in the gizmo itself (more useful when working with handles).\nvar gizmo_size = 3.0\nfunc _redraw():\n    clear()\n    var node3d = get_node_3d()\n    var lines = PackedVector3Array()\n    lines.push_back(Vector3(0, 1, 0))\n    lines.push_back(Vector3(gizmo_size, node3d.my_custom_value, 0))\n    var handles = PackedVector3Array()\n    handles.push_back(Vector3(0, 1, 0))\n    handles.push_back(Vector3(gizmo_size, node3d.my_custom_value, 0))\n    var material = get_plugin().get_material(\"main\", self)\n    add_lines(lines, material, false)\n    var handles_material = get_plugin().get_material(\"handles\", self)\n    add_handles(handles, handles_material, [])\n# You should implement the rest of handle-related callbacks\n# (_get_handle_name(), _get_handle_value(), _commit_handle(), ...)."
  ],
  "content": "In some cases we want to provide our own implementation of EditorNode3DGizmo, maybe because we want to have some state stored in each gizmo or because we are porting an old gizmo plugin and we don't want to go through the rewriting process. In these cases all we need to do is, in our new gizmo plugin, override _create_gizmo(), so it returns our custom gizmo implementation for the Node3D nodes we want to target. This way all the gizmo logic and drawing methods can be implemented in a new class extending EditorNode3DGizmo, like so: Note that we just added some handles in the _redraw method, but we still need to implement the rest of handle-related callbacks in EditorNode3DGizmo to get properly working handles.",
  "doc_type": "tutorial",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "Alternative approach",
  "language_tags": ["gdscript"],
  "metadata": {},
  "section_path": ["3D gizmo plugins", "Alternative approach"],
  "source_file": "pages/tutorials__plugins__editor__3d_gizmos__49e629a1.md",
  "source_sha256": "51cd0d6c7ac024b1c23c53054d8c6b23d36d7e17e921e849746e0b14b0651943",
  "source_url": "https://docs.godotengine.org/en/stable/tutorials/plugins/editor/3d_gizmos.html",
  "symbol": "",
  "token_count": 395
}
```

</details>

## direct_sqlite_searches

### query_1

```sql
raw_json contains MatchSignals, hp_changed, or _set_hp
```

```json
{
  "label": "project identifiers in docs_chunks",
  "row_count": 0
}
```

```json
[]
```

### query_2

```sql
EXISTS json_each(api_symbols) WHERE lower(value) = 'max'
```

```json
{
  "label": "documents whose api_symbols contain max",
  "row_count": 6
}
```

<details>
<summary>query_2_row_1: godot-stable:pages/classes__class_vector2i__65786dda.md#section-0001</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/classes__class_vector2i__65786dda.md#section-0001",
    "source_file": "pages/classes__class_vector2i__65786dda.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_vector2i.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "5598085b56bc7c1db10c92d435b8c7d60282c5ac9d2452efa70418df1b006dff",
    "archive_sha256": "5598085b56bc7c1db10c92d435b8c7d60282c5ac9d2452efa70418df1b006dff",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "f684c339cdac79ecab092996e0e30fd6e6703963ee19a9141bd6d47c578cf65d",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_vector2i__65786dda.md",
    "_source_sha256": "5598085b56bc7c1db10c92d435b8c7d60282c5ac9d2452efa70418df1b006dff",
    "api_symbols": [
      "Vector2i",
      "Vector2",
      "int",
      "PackedInt64Array",
      "Axis",
      "AXIS_X",
      "AXIS_Y",
      "ZERO",
      "ONE",
      "MIN",
      "MAX",
      "LEFT",
      "RIGHT",
      "UP",
      "DOWN",
      "abs",
      "aspect",
      "clamp",
      "clampi",
      "distance_squared_to",
      "distance_to",
      "length",
      "length_squared",
      "max",
      "max_axis_index",
      "maxi",
      "min",
      "min_axis_index",
      "mini",
      "sign",
      "snapped",
      "snappedi"
    ],
    "chunk_id": "godot-stable:pages/classes__class_vector2i__65786dda.md#section-0001",
    "code_blocks": [
      "print(Vector2i(10, -20) % Vector2i(7, 8))\n# Prints (3, -4)",
      "print(Vector2i(10, -20) % 7)\n# Prints (3, -6)",
      "print(Vector2i(10, 20) * Vector2i(3, 4))\n# Prints (30, 80)",
      "print(Vector2i(10, 15) * 0.9)\n# Prints (9.0, 13.5)",
      "print(Vector2i(10, 20) + Vector2i(3, 4))\n# Prints (13, 24)",
      "print(Vector2i(10, 20) - Vector2i(3, 4))\n# Prints (7, 16)",
      "print(Vector2i(10, 20) / Vector2i(2, 5))\n# Prints (5, 4)",
      "print(Vector2i(1, 2) / 2.5)\n# Prints (0.4, 0.8)"
    ],
    "content": "A 2D vector using integer coordinates.\n\nDescription\nA 2-element structure that can be used to represent 2D grid coordinates or any other pair of integers. It uses integer coordinates and is therefore preferable to Vector2 when exact precision is required. Note that the values are limited to 32 bits, and unlike Vector2 this cannot be configured with an engine build option. Use int or PackedInt64Array if 64-bit values are needed.\n\nNote:\nIn a boolean context, a Vector2i will evaluate to false if it's equal to Vector2i(0, 0). Otherwise, a Vector2i will always evaluate to true.\n\nTutorials\nMath documentation index\nVector math\n3Blue1Brown Essence of Linear Algebra\n\nProperties\nint x = 0\nint y = 0\n\nConstructors\nVector2i()\nVector2i(from: Vector2i)\nVector2i(from: Vector2)\nVector2i(x: int, y: int)\n\nMethods\nVector2i abs() const\nfloat aspect() const\nVector2i clamp(min: Vector2i, max: Vector2i) const\nVector2i clampi(min: int, max: int) const\nint distance_squared_to(to: Vector2i) const\nfloat distance_to(to: Vector2i) const\nfloat length() const\nint length_squared() const\nVector2i max(with: Vector2i) const\nint max_axis_index() const\nVector2i maxi(with: int) const\nVector2i min(with: Vector2i) const\nint min_axis_index() const\nVector2i mini(with: int) const\nVector2i sign() const\nVector2i snapped(step: Vector2i) const\nVector2i snappedi(step: int) const\n\nOperators\nbool operator !=(right: Vector2i)\nVector2i operator %(right: Vector2i)\nVector2i operator %(right: int)\nVector2i operator *(right: Vector2i)\nVector2 operator *(right: float)\nVector2i operator *(right: int)\nVector2i operator +(right: Vector2i)\nVector2i operator -(right: Vector2i)\nVector2i operator /(right: Vector2i)\nVector2 operator /(right: float)\nVector2i operator /(right: int)\nbool operator <(right: Vector2i)\nbool operator <=(right: Vector2i)\nbool operator ==(right: Vector2i)\nbool operator >(right: Vector2i)\nbool operator >=(right: Vector2i)\nint operator [](index: int)\nVector2i operator unary+()\nVector2i operator unary-()\n\nEnumerations\nenum Axis:\nAxis AXIS_X = 0\nAxis AXIS_Y = 1\n\nConstants\nZERO = Vector2i(0, 0)\nONE = Vector2i(1, 1)\nMIN = Vector2i(-2147483648, -2147483648)\nMAX = Vector2i(2147483647, 2147483647)\nLEFT = Vector2i(-1, 0)\nRIGHT = Vector2i(1, 0)\nUP = Vector2i(0, -1)\nDOWN = Vector2i(0, 1)\n\nProperty Descriptions\nint x = 0: The vector's X component. Also accessible by using the index position [0].\nint y = 0: The vector's Y component. Also accessible by using the index position [1].\n\nConstructor Descriptions\nVector2i(): Constructs a default-initialized Vector2i with all components set to 0.\nVector2i(from: Vector2i): Constructs a Vector2i as a copy of the given Vector2i.\nVector2i(from: Vector2): Constructs a new Vector2i from the given Vector2 by truncating components' fractional parts (rounding towards zero).\nVector2i(x: int, y: int): Constructs a new Vector2i from the given x and y.\n\nMethod Descriptions\nabs(): Returns a new vector with all components in absolute values.\naspect(): Returns the aspect ratio of this vector, the ratio of x to y.\nclamp(): Returns a new vector with all components clamped between the components of min and max.\nclampi(): Returns a new vector with all components clamped between min and max.\ndistance_squared_to(): Returns the squared distance between this vector and to.\ndistance_to(): Returns the distance between this vector and to.\nlength(): Returns the length (magnitude) of this vector.\nlength_squared(): Returns the squared length (squared magnitude) of this vector.\nmax(): Returns the component-wise maximum of this and with.\nmax_axis_index(): Returns the axis of the vector's highest value.\nmaxi(): Returns the component-wise maximum of this and with.\nmin(): Returns the component-wise minimum of this and with.\nmin_axis_index(): Returns the axis of the vector's lowest value.\nmini(): Returns the component-wise minimum of this and with.\nsign(): Returns a new vector with each component set to 1 if it's positive, -1 if it's negative, and 0 if it's zero.\nsnapped(): Returns a new vector with each component snapped to the closest multiple of the corresponding component in step.\nsnappedi(): Returns a new vector with each component snapped to the closest multiple of step.\n\nOperator Descriptions\noperator !=(): Returns true if the vectors are not equal.\noperator %(): Gets the remainder of each component of the Vector2i with the components of the given Vector2i.\noperator *(): Multiplies each component of the Vector2i by the components of the given Vector2i.\noperator +(): Adds each component of the Vector2i by the components of the given Vector2i.\noperator -(): Subtracts each component of the Vector2i by the components of the given Vector2i.\noperator /(): Divides each component of the Vector2i by the components of the given Vector2i.\noperator <(): Compares two Vector2i vectors by first checking if the X value of the left vector is less than the X value of the right vector.\noperator <=(): Compares two Vector2i vectors by first checking if the X value of the left vector is less than or equal to the X value of the right vector.\noperator ==(): Returns true if the vectors are equal.\noperator >(): Compares two Vector2i vectors by first checking if the X value of the left vector is greater than the X value of the right vector.\noperator >=(): Compares two Vector2i vectors by first checking if the X value of the left vector is greater than or equal to the X value of the right vector.\noperator [](): Access vector components using their index.\noperator unary+(): Returns the same value as if the + was not there.\noperator unary-(): Returns the negative value of the Vector2i.",
    "doc_type": "class_reference",
    "doc_version": "4.6",
    "godot_version_tags": ["4.6"],
    "heading": "Vector2i",
    "language_tags": ["gdscript"],
    "metadata": {},
    "section_path": ["Classes", "Vector2i"],
    "source_file": "pages/classes__class_vector2i__65786dda.md",
    "source_sha256": "5598085b56bc7c1db10c92d435b8c7d60282c5ac9d2452efa70418df1b006dff",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_vector2i.html",
    "symbol": "Vector2i",
    "token_count": 892
  }
}
```

</details>

<details>
<summary>query_2_row_2: godot-stable:pages/classes__class_vector3__520757b2.md#section-0002</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/classes__class_vector3__520757b2.md#section-0002",
    "source_file": "pages/classes__class_vector3__520757b2.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_vector3.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "72bfe05842e267ff8ba14c4f0cd775f3a9c18481a03ea5e4b2fd9f083cbabe07",
    "archive_sha256": "72bfe05842e267ff8ba14c4f0cd775f3a9c18481a03ea5e4b2fd9f083cbabe07",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "dc86f7dd4f10eba7dc122b2b53b5109121a0033a438b84e0ae1f0ae894da1956",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_vector3__520757b2.md",
    "_source_sha256": "72bfe05842e267ff8ba14c4f0cd775f3a9c18481a03ea5e4b2fd9f083cbabe07",
    "api_symbols": [
      "abs",
      "angle_to",
      "bezier_derivative",
      "bezier_interpolate",
      "bounce",
      "ceil",
      "clamp",
      "clampf",
      "cross",
      "cubic_interpolate",
      "cubic_interpolate_in_time",
      "direction_to",
      "distance_squared_to",
      "distance_to",
      "dot",
      "floor",
      "inverse",
      "is_equal_approx",
      "is_finite",
      "is_normalized",
      "is_zero_approx",
      "length",
      "length_squared",
      "lerp",
      "limit_length",
      "max",
      "max_axis_index",
      "maxf",
      "min",
      "min_axis_index",
      "minf",
      "move_toward",
      "normalized",
      "octahedron_decode",
      "octahedron_encode",
      "outer",
      "posmod",
      "posmodv",
      "project",
      "reflect",
      "rotated",
      "round",
      "sign",
      "signed_angle_to",
      "slerp",
      "slide",
      "snapped",
      "snappedf"
    ],
    "chunk_id": "godot-stable:pages/classes__class_vector3__520757b2.md#section-0002",
    "code_blocks": [],
    "content": "# Methods\nVector3 abs() const\nfloat angle_to(to: Vector3) const\nVector3 bezier_derivative(control_1: Vector3, control_2: Vector3, end: Vector3, t: float) const\nVector3 bezier_interpolate(control_1: Vector3, control_2: Vector3, end: Vector3, t: float) const\nVector3 bounce(n: Vector3) const\nVector3 ceil() const\nVector3 clamp(min: Vector3, max: Vector3) const\nVector3 clampf(min: float, max: float) const\nVector3 cross(with: Vector3) const\nVector3 cubic_interpolate(b: Vector3, pre_a: Vector3, post_b: Vector3, weight: float) const\nVector3 cubic_interpolate_in_time(b: Vector3, pre_a: Vector3, post_b: Vector3, weight: float, b_t: float, pre_a_t: float, post_b_t: float) const\nVector3 direction_to(to: Vector3) const\nfloat distance_squared_to(to: Vector3) const\nfloat distance_to(to: Vector3) const\nfloat dot(with: Vector3) const\nVector3 floor() const\nVector3 inverse() const\nbool is_equal_approx(to: Vector3) const\nbool is_finite() const\nbool is_normalized() const\nbool is_zero_approx() const\nfloat length() const\nfloat length_squared() const\nVector3 lerp(to: Vector3, weight: float) const\nVector3 limit_length(length: float = 1.0) const\nVector3 max(with: Vector3) const\nint max_axis_index() const\nVector3 maxf(with: float) const\nVector3 min(with: Vector3) const\nint min_axis_index() const\nVector3 minf(with: float) const\nVector3 move_toward(to: Vector3, delta: float) const\nVector3 normalized() const\nVector3 octahedron_decode(uv: Vector2) static\nVector2 octahedron_encode() const\nBasis outer(with: Vector3) const\nVector3 posmod(mod: float) const\nVector3 posmodv(modv: Vector3) const\nVector3 project(b: Vector3) const\nVector3 reflect(n: Vector3) const\nVector3 rotated(axis: Vector3, angle: float) const\nVector3 round() const\nVector3 sign() const\nfloat signed_angle_to(to: Vector3, axis: Vector3) const\nVector3 slerp(to: Vector3, weight: float) const\nVector3 slide(n: Vector3) const\nVector3 snapped(step: Vector3) const\nVector3 snappedf(step: float) const",
    "doc_type": "class_reference",
    "doc_version": "4.6",
    "godot_version_tags": ["4.6"],
    "heading": "Methods",
    "language_tags": [],
    "metadata": {},
    "section_path": ["Vector3", "Methods"],
    "source_file": "pages/classes__class_vector3__520757b2.md",
    "source_sha256": "72bfe05842e267ff8ba14c4f0cd775f3a9c18481a03ea5e4b2fd9f083cbabe07",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_vector3.html",
    "symbol": "Vector3",
    "token_count": 1150
  }
}
```

</details>

<details>
<summary>query_2_row_3: godot-stable:pages/classes__class_vector3i__3327c1e9.md#section-0001</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/classes__class_vector3i__3327c1e9.md#section-0001",
    "source_file": "pages/classes__class_vector3i__3327c1e9.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_vector3i.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "927fe5a1c66bfe273391270e5c8bc067d98249a44c7fa5ef717f159388a40dc9",
    "archive_sha256": "927fe5a1c66bfe273391270e5c8bc067d98249a44c7fa5ef717f159388a40dc9",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "b98aa304dc208ccbf7b545d081caf72ecab0c456d77295216f76cd8f590a4d7f",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_vector3i__3327c1e9.md",
    "_source_sha256": "927fe5a1c66bfe273391270e5c8bc067d98249a44c7fa5ef717f159388a40dc9",
    "api_symbols": [
      "Vector3i",
      "Vector3",
      "PackedInt64Array",
      "int",
      "Axis",
      "AXIS_X",
      "AXIS_Y",
      "AXIS_Z",
      "ZERO",
      "ONE",
      "MIN",
      "MAX",
      "LEFT",
      "RIGHT",
      "UP",
      "DOWN",
      "FORWARD",
      "BACK",
      "abs",
      "clamp",
      "clampi",
      "distance_squared_to",
      "distance_to",
      "length",
      "length_squared",
      "max",
      "max_axis_index",
      "maxi",
      "min",
      "min_axis_index",
      "mini",
      "sign",
      "snapped",
      "snappedi"
    ],
    "chunk_id": "godot-stable:pages/classes__class_vector3i__3327c1e9.md#section-0001",
    "code_blocks": [
      "print(Vector3i(10, -20, 30) % Vector3i(7, 8, 9))",
      "print(Vector3i(10, -20, 30) % 7)",
      "print(Vector3i(10, 20, 30) * Vector3i(3, 4, 5))",
      "print(Vector3i(10, 15, 20) * 0.9)",
      "print(Vector3i(10, 20, 30) + Vector3i(3, 4, 5))",
      "print(Vector3i(10, 20, 30) - Vector3i(3, 4, 5))",
      "print(Vector3i(10, 20, 30) / Vector3i(2, 5, 3))",
      "print(Vector3i(1, 2, 3) / 2.5)"
    ],
    "content": "A 3D vector using integer coordinates. Description: A 3-element structure that can be used to represent 3D grid coordinates or any other triplet of integers. It uses integer coordinates and is therefore preferable to Vector3 when exact precision is required. Note that the values are limited to 32 bits, and unlike Vector3 this cannot be configured with an engine build option. Use int or PackedInt64Array if 64-bit values are needed. Note: In a boolean context, a Vector3i will evaluate to false if it's equal to Vector3i(0, 0, 0). Otherwise, a Vector3i will always evaluate to true. Tutorials: Math documentation index, Vector math, 3Blue1Brown Essence of Linear Algebra. Properties: int x = 0, int y = 0, int z = 0. Constructors: Vector3i(), Vector3i(from: Vector3i), Vector3i(from: Vector3), Vector3i(x: int, y: int, z: int). Methods: Vector3i abs() const, Vector3i clamp(min: Vector3i, max: Vector3i) const, Vector3i clampi(min: int, max: int) const, int distance_squared_to(to: Vector3i) const, float distance_to(to: Vector3i) const, float length() const, int length_squared() const, Vector3i max(with: Vector3i) const, int max_axis_index() const, Vector3i maxi(with: int) const, Vector3i min(with: Vector3i) const, int min_axis_index() const, Vector3i mini(with: int) const, Vector3i sign() const, Vector3i snapped(step: Vector3i) const, Vector3i snappedi(step: int) const. Operators: bool operator !=(right: Vector3i), Vector3i operator %(right: Vector3i), Vector3i operator %(right: int), Vector3i operator *(right: Vector3i), Vector3 operator *(right: float), Vector3i operator *(right: int), Vector3i operator +(right: Vector3i), Vector3i operator -(right: Vector3i), Vector3i operator /(right: Vector3i), Vector3 operator /(right: float), Vector3i operator /(right: int), bool operator <(right: Vector3i), bool operator <=(right: Vector3i), bool operator ==(right: Vector3i), bool operator >(right: Vector3i), bool operator >=(right: Vector3i), int operator [](index: int), Vector3i operator unary+(), Vector3i operator unary-(). Enumerations: enum Axis: AXIS_X = 0, AXIS_Y = 1, AXIS_Z = 2. Constants: ZERO = Vector3i(0, 0, 0), ONE = Vector3i(1, 1, 1), MIN = Vector3i(-2147483648, -2147483648, -2147483648), MAX = Vector3i(2147483647, 2147483647, 2147483647), LEFT = Vector3i(-1, 0, 0), RIGHT = Vector3i(1, 0, 0), UP = Vector3i(0, 1, 0), DOWN = Vector3i(0, -1, 0), FORWARD = Vector3i(0, 0, -1), BACK = Vector3i(0, 0, 1).",
    "doc_type": "class_reference",
    "doc_version": "4.6",
    "godot_version_tags": ["4.6"],
    "heading": "Vector3i",
    "language_tags": ["gdscript"],
    "metadata": {
      "language": "en",
      "page_type": "class_reference",
      "status": "stable"
    },
    "section_path": ["Vector3i"],
    "source_file": "pages/classes__class_vector3i__3327c1e9.md",
    "source_sha256": "927fe5a1c66bfe273391270e5c8bc067d98249a44c7fa5ef717f159388a40dc9",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_vector3i.html",
    "symbol": "Vector3i",
    "token_count": 1250
  }
}
```

</details>

<details>
<summary>query_2_row_4: godot-stable:pages/classes__class_vector4i__cfb798bb.md#section-0001</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/classes__class_vector4i__cfb798bb.md#section-0001",
    "source_file": "pages/classes__class_vector4i__cfb798bb.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_vector4i.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "e77ed8cb626bf134529985544cc7bfe2ba4bbfac1d6e6bdc52c371997b110817",
    "archive_sha256": "e77ed8cb626bf134529985544cc7bfe2ba4bbfac1d6e6bdc52c371997b110817",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "29aaa976de42ac9a8e77c7c660511c3e91eb66b128be837fb893d3c630934aa9",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_vector4i__cfb798bb.md",
    "_source_sha256": "e77ed8cb626bf134529985544cc7bfe2ba4bbfac1d6e6bdc52c371997b110817",
    "api_symbols": [
      "Vector4i",
      "Vector4",
      "PackedInt64Array",
      "int",
      "Axis",
      "AXIS_X",
      "AXIS_Y",
      "AXIS_Z",
      "AXIS_W",
      "ZERO",
      "ONE",
      "MIN",
      "MAX",
      "abs",
      "clamp",
      "clampi",
      "distance_squared_to",
      "distance_to",
      "length",
      "length_squared",
      "max",
      "max_axis_index",
      "maxi",
      "min",
      "min_axis_index",
      "mini",
      "sign",
      "snapped",
      "snappedi",
      "posmod",
      "ceil",
      "floor",
      "round"
    ],
    "chunk_id": "godot-stable:pages/classes__class_vector4i__cfb798bb.md#section-0001",
    "code_blocks": [
      "print(Vector4i(10, -20, 30, -40) % Vector4i(7, 8, 9, 10))\n# Prints (3, -4, 3, 0)",
      "print(Vector4i(10, -20, 30, -40) % 7)\n# Prints (3, -6, 2, -5)",
      "print(Vector4i(10, 20, 30, 40) * Vector4i(3, 4, 5, 6))\n# Prints (30, 80, 150, 240)",
      "print(Vector4i(10, 20, 30, 40) * 2)\n# Prints (20.0, 40.0, 60.0, 80.0)",
      "print(Vector4i(10, 20, 30, 40) + Vector4i(3, 4, 5, 6))\n# Prints (13, 24, 35, 46)",
      "print(Vector4i(10, 20, 30, 40) - Vector4i(3, 4, 5, 6))\n# Prints (7, 16, 25, 34)",
      "print(Vector4i(10, 20, 30, 40) / Vector4i(2, 5, 3, 4))\n# Prints (5, 4, 10, 10)",
      "print(Vector4i(1, 2, 3, 4) / 2.5)\n# Prints (0.4, 0.8, 1.2, 1.6)"
    ],
    "content": "A 4D vector using integer coordinates.\n\nDescription\nA 4-element structure that can be used to represent 4D grid coordinates or any other quadruplet of integers. It uses integer coordinates and is therefore preferable to Vector4 when exact precision is required. Note that the values are limited to 32 bits, and unlike Vector4 this cannot be configured with an engine build option. Use int or PackedInt64Array if 64-bit values are needed.\n\nNote: In a boolean context, a Vector4i will evaluate to false if it's equal to Vector4i(0, 0, 0, 0). Otherwise, a Vector4i will always evaluate to true.\n\nProperties\nint w = 0\nint x = 0\nint y = 0\nint z = 0\n\nConstructors\nVector4i()\nVector4i(from: Vector4i)\nVector4i(from: Vector4)\nVector4i(x: int, y: int, z: int, w: int)\n\nMethods\nVector4i abs() const\nVector4i clamp(min: Vector4i, max: Vector4i) const\nVector4i clampi(min: int, max: int) const\nint distance_squared_to(to: Vector4i) const\nfloat distance_to(to: Vector4i) const\nfloat length() const\nint length_squared() const\nVector4i max(with: Vector4i) const\nint max_axis_index() const\nVector4i maxi(with: int) const\nVector4i min(with: Vector4i) const\nint min_axis_index() const\nVector4i mini(with: int) const\nVector4i sign() const\nVector4i snapped(step: Vector4i) const\nVector4i snappedi(step: int) const\n\nOperators\nbool operator !=(right: Vector4i)\nVector4i operator %(right: Vector4i)\nVector4i operator %(right: int)\nVector4i operator *(right: Vector4i)\nVector4 operator *(right: float)\nVector4i operator *(right: int)\nVector4i operator +(right: Vector4i)\nVector4i operator -(right: Vector4i)\nVector4i operator /(right: Vector4i)\nVector4 operator /(right: float)\nVector4i operator /(right: int)\nbool operator <(right: Vector4i)\nbool operator <=(right: Vector4i)\nbool operator ==(right: Vector4i)\nbool operator >(right: Vector4i)\nbool operator >=(right: Vector4i)\nint operator [](index: int)\nVector4i operator unary+()\nVector4i operator unary-()\n\nEnumerations\nenum Axis: AXIS_X = 0, AXIS_Y = 1, AXIS_Z = 2, AXIS_W = 3\n\nConstants\nZERO = Vector4i(0, 0, 0, 0)\nONE = Vector4i(1, 1, 1, 1)\nMIN = Vector4i(-2147483648, -2147483648, -2147483648, -2147483648)\nMAX = Vector4i(2147483647, 2147483647, 2147483647, 2147483647)",
    "doc_type": "class_reference",
    "doc_version": "4.6",
    "godot_version_tags": ["4.6"],
    "heading": "Vector4i",
    "language_tags": ["gdscript"],
    "metadata": {},
    "section_path": ["Classes", "Vector4i"],
    "source_file": "pages/classes__class_vector4i__cfb798bb.md",
    "source_sha256": "e77ed8cb626bf134529985544cc7bfe2ba4bbfac1d6e6bdc52c371997b110817",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_vector4i.html",
    "symbol": "Vector4i",
    "token_count": 680
  }
}
```

</details>

<details>
<summary>query_2_row_5: godot-stable:pages/engine_details__architecture__common_engine_methods_and_macros__8191f116.md#section-0005</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/engine_details__architecture__common_engine_methods_and_macros__8191f116.md#section-0005",
    "source_file": "pages/engine_details__architecture__common_engine_methods_and_macros__8191f116.md",
    "source_url": "https://docs.godotengine.org/en/stable/engine_details/architecture/common_engine_methods_and_macros.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "da8b37adb01a7373595e6691d827365e1698091249e2b8b8337f4cce593197bf",
    "archive_sha256": "da8b37adb01a7373595e6691d827365e1698091249e2b8b8337f4cce593197bf",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "eba2efb3b6d52d0ec421de07aa11816a8849393fcb671a2f21fdc836b83aa950",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/engine_details__architecture__common_engine_methods_and_macros__8191f116.md",
    "_source_sha256": "da8b37adb01a7373595e6691d827365e1698091249e2b8b8337f4cce593197bf",
    "api_symbols": ["MAX", "MIN", "CLAMP"],
    "chunk_id": "godot-stable:pages/engine_details__architecture__common_engine_methods_and_macros__8191f116.md#section-0005",
    "code_blocks": [
      "int a = 3;\nint b = 5;\nMAX(b, 6); // 6\nMIN(2, a); // 2\nCLAMP(a, 10, 30); // 10"
    ],
    "content": "Godot provides macros for clamping a value with a lower bound (MAX), an upper bound (MIN) or both (CLAMP): int a = 3; int b = 5; MAX(b, 6); // 6 MIN(2, a); // 2 CLAMP(a, 10, 30); // 10 This works with any type that can be compared to other values (like int and float).",
    "doc_type": "engine_details",
    "doc_version": "stable",
    "godot_version_tags": ["4.6"],
    "heading": "Clamp a value",
    "language_tags": ["cpp"],
    "metadata": {},
    "section_path": ["Engine architecture", "Common engine methods and macros", "Clamp a value"],
    "source_file": "pages/engine_details__architecture__common_engine_methods_and_macros__8191f116.md",
    "source_sha256": "da8b37adb01a7373595e6691d827365e1698091249e2b8b8337f4cce593197bf",
    "source_url": "https://docs.godotengine.org/en/stable/engine_details/architecture/common_engine_methods_and_macros.html",
    "symbol": "",
    "token_count": 105
  }
}
```

</details>

<details>
<summary>query_2_row_6: godot-stable:pages/tutorials__scripting__c_sharp__c_sharp_collections__8559373d.md#section-0004</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/tutorials__scripting__c_sharp__c_sharp_collections__8559373d.md#section-0004",
    "source_file": "pages/tutorials__scripting__c_sharp__c_sharp_collections__8559373d.md",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/c_sharp/c_sharp_collections.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "e0823f0f22c014e714396a7a3b6f69a4272a46cca271dc2f2176a82fdb619db8",
    "archive_sha256": "e0823f0f22c014e714396a7a3b6f69a4272a46cca271dc2f2176a82fdb619db8",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "9012e4ab7b83c6ad95f8e16d58b1c5f5b92abbcfad82bfe4904c6ce7b6b51346",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/tutorials__scripting__c_sharp__c_sharp_collections__8559373d.md",
    "_source_sha256": "e0823f0f22c014e714396a7a3b6f69a4272a46cca271dc2f2176a82fdb619db8",
    "api_symbols": [
      "Godot.Collections.Array",
      "Godot.Collections.Array<T>",
      "System.Linq.Enumerable.All",
      "System.Linq.Enumerable.Any",
      "Add",
      "AddRange",
      "Clear",
      "Array[^1]",
      "System.Linq.Enumerable.Last",
      "System.Linq.Enumerable.LastOrDefault",
      "BinarySearch",
      "System.Linq.Enumerable.Count",
      "Duplicate",
      "Remove",
      "Fill",
      "System.Linq.Enumerable.Where",
      "IndexOf",
      "Array[0]",
      "System.Linq.Enumerable.First",
      "System.Linq.Enumerable.FirstOrDefault",
      "GD.Hash",
      "Insert",
      "Count == 0",
      "IsReadOnly",
      "MakeReadOnly",
      "System.Linq.Enumerable.Select",
      "Max",
      "Min",
      "PickRandom",
      "System.Random",
      "Array[i]",
      "RemoveAt(i)",
      "RemoveAt(Count - 1)",
      "RemoveAt(0)",
      "Insert(Count, item)",
      "Insert(0, item)",
      "System.Linq.Enumerable.Aggregate",
      "RemoveAt",
      "Resize",
      "Reverse",
      "LastIndexOf",
      "Shuffle",
      "Slice",
      "Sort",
      "System.Linq.Enumerable.OrderBy",
      "RecursiveEqual",
      "Array[int]"
    ],
    "chunk_id": "godot-stable:pages/tutorials__scripting__c_sharp__c_sharp_collections__8559373d.md#section-0004",
    "code_blocks": [
      "| GDScript | C# |\n|---|---|\n| all | System.Linq.Enumerable.All |\n| any | System.Linq.Enumerable.Any |\n| append | Add |\n| append_array | AddRange |\n| assign | Clear and AddRange |\n| back | Array[^1] or System.Linq.Enumerable.Last or System.Linq.Enumerable.LastOrDefault |\n| bsearch | BinarySearch |\n| bsearch_custom | N/A |\n| clear | Clear |\n| count | System.Linq.Enumerable.Count |\n| duplicate | Duplicate |\n| erase | Remove |\n| fill | Fill |\n| filter | Use System.Linq.Enumerable.Where |\n| find | IndexOf |\n| front | Array[0] or System.Linq.Enumerable.First or System.Linq.Enumerable.FirstOrDefault |\n| get_typed_builtin | N/A |\n| get_typed_class_name | N/A |\n| get_typed_script | N/A |\n| has | Contains |\n| hash | GD.Hash |\n| insert | Insert |\n| is_empty | Use Count == 0 |\n| is_read_only | IsReadOnly |\n| is_same_typed | N/A |\n| is_typed | N/A |\n| make_read_only | MakeReadOnly |\n| map | System.Linq.Enumerable.Select |\n| max | Max |\n| min | Min |\n| pick_random | PickRandom (Consider using System.Random) |\n| pop_at | Array[i] with RemoveAt(i) |\n| pop_back | Array[^1] with RemoveAt(Count - 1) |\n| pop_front | Array[0] with RemoveAt(0) |\n| push_back | Insert(Count, item) |\n| push_front | Insert(0, item) |\n| reduce | System.Linq.Enumerable.Aggregate |\n| remove_at | RemoveAt |\n| resize | Resize |\n| reverse | Reverse |\n| rfind | LastIndexOf |\n| shuffle | Shuffle |\n| size | Count |\n| slice | Slice |\n| sort | Sort |\n| sort_custom | System.Linq.Enumerable.OrderBy |\n| operator != | !RecursiveEqual |\n| operator + | operator + |\n| operator < | N/A |\n| operator <= | N/A |\n| operator == | RecursiveEqual |\n| operator > | N/A |\n| operator >= | N/A |\n| operator [] | Array[int] indexer |"
    ],
    "content": "Godot arrays are implemented as an array of Variant and can contain several elements of any type. In C#, the equivalent type is Godot.Collections.Array. The generic Godot.Collections.Array<T> type allows restricting the element type to a Variant-compatible type. An untyped Godot.Collections.Array can be converted to a typed array using the Godot.Collections.Array<T>(Godot.Collections.Array) constructor. Note: Despite the name, Godot arrays are more similar to the C# collection List<T> than System.Array. Their size is not fixed and can grow or shrink as elements are added/removed from the collection. List of Godot's Array methods and their equivalent in C#:",
    "doc_type": "tutorial",
    "doc_version": "4.6",
    "godot_version_tags": ["4.6"],
    "heading": "Array",
    "language_tags": ["gdscript", "csharp"],
    "metadata": {},
    "section_path": ["C# collections", "Godot collections", "Array"],
    "source_file": "pages/tutorials__scripting__c_sharp__c_sharp_collections__8559373d.md",
    "source_sha256": "e0823f0f22c014e714396a7a3b6f69a4272a46cca271dc2f2176a82fdb619db8",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/c_sharp/c_sharp_collections.html",
    "symbol": "",
    "token_count": 280
  }
}
```

</details>

## raw_artifacts

- [repository exception retrieval JSON](../../../outputs/source-flow-reports/2026-08-03-repository-exception-retrieval.json)
