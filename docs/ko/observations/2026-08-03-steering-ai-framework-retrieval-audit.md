# 2026-08-03 Steering AI Framework SQLite raw 검색 보고서

## execution_record

```json
{
  "repository": "GDQuest/godot-steering-ai-framework",
  "commit": "9d7cf0deff805d8f2a5316c33f3c85cffa3376a7",
  "license": "MIT",
  "status": "incomplete",
  "scope": "selected_files",
  "bucket_file_count": null,
  "processed_source_files": 5,
  "excluded_files": [],
  "source_files": [
    "godot/Demos/Quickstart/Agent.gd",
    "godot/Demos/Quickstart/Player.gd",
    "godot/Demos/SeekFlee/Spawner.gd",
    "godot/addons/com.gdquest.godot-steering-ai-framework/Agents/GSAICharacterBody2DAgent.gd",
    "godot/addons/com.gdquest.godot-steering-ai-framework/Behaviors/GSAISeek.gd"
  ],
  "execution": {
    "processedFiles": 5,
    "processedChunks": 48,
    "astChunks": 48,
    "directChunks": 0,
    "uniqueSqliteCandidates": 127,
    "validation": {
      "status": "not_run"
    }
  }
}
```

## source_files

| index | path                                                                                      |
| ----: | ----------------------------------------------------------------------------------------- |
|     1 | `godot/Demos/Quickstart/Agent.gd`                                                         |
|     2 | `godot/Demos/Quickstart/Player.gd`                                                        |
|     3 | `godot/Demos/SeekFlee/Spawner.gd`                                                         |
|     4 | `godot/addons/com.gdquest.godot-steering-ai-framework/Agents/GSAICharacterBody2DAgent.gd` |
|     5 | `godot/addons/com.gdquest.godot-steering-ai-framework/Behaviors/GSAISeek.gd`              |

## exception_chunk_raw

```json
{
  "chunkKind": "function",
  "chunkText": "func _init(agent: GSAISteeringAgent, _target: GSAIAgentLocation) -> void:\n\tsuper._init(agent)\n\tself.target = _target",
  "lineRange": "L444-L446",
  "sourceFile": "godot/addons/com.gdquest.godot-steering-ai-framework/Behaviors/GSAISeek.gd"
}
```

## retrieval_result_index

| final_rank | table         | record_id                                                                                                  | sources         | ranks                                                                    | scores                                                                                                               | sqlite_audit                                                                   |
| ---------: | ------------- | ---------------------------------------------------------------------------------------------------------- | --------------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
|          1 | `docs_chunks` | `godot-stable:pages/tutorials__best_practices__godot_notifications__8ce5e686.md#section-0003`              | `[]`            | `{   "bm25": 1,   "embedding": null,   "reranker": 1,   "union": null }` | `{   "bm25": 13.884865833408998,   "embedding": null,   "fusion": null,   "reranker": null }`                        | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          2 | `docs_chunks` | `godot-stable:pages/tutorials__navigation__index__45150abb.md#section-0002`                                | `["embedding"]` | `{   "bm25": null,   "embedding": 45,   "reranker": 2,   "union": 64 }`  | `{   "bm25": null,   "embedding": 0.22144713245050618,   "fusion": 0.010416666666666666,   "reranker": 3.4140625 }`  | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          3 | `docs_chunks` | `godot-stable:pages/tutorials__navigation__navigation_using_navigationobstacles__f8470146.md#section-0001` | `["embedding"]` | `{   "bm25": null,   "embedding": 73,   "reranker": 3,   "union": 101 }` | `{   "bm25": null,   "embedding": 0.20813666964561622,   "fusion": 0.00847457627118644,   "reranker": 2.560546875 }` | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          4 | `docs_chunks` | `godot-stable:pages/tutorials__2d__2d_movement__d7da9114.md#section-0006`                                  | `[]`            | `{   "bm25": 3,   "embedding": null,   "reranker": 4,   "union": null }` | `{   "bm25": 16.336600200349437,   "embedding": null,   "fusion": null,   "reranker": null }`                        | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          5 | `docs_chunks` | `godot-stable:pages/tutorials__scripting__gdscript__gdscript_styleguide__c539ddbe.md#section-0003`         | `[]`            | `{   "bm25": 2,   "embedding": null,   "reranker": 5,   "union": null }` | `{   "bm25": 16.995963709395816,   "embedding": null,   "fusion": null,   "reranker": null }`                        | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |

## retrieval_db_raw_json

<details>
<summary>1. docs_chunks:godot-stable:pages/tutorials__best_practices__godot_notifications__8ce5e686.md#section-0003</summary>

```json
{
  "_source_file": "pages/tutorials__best_practices__godot_notifications__8ce5e686.md",
  "_source_sha256": "950533355669bc1defc3b2763ae795b0e67bc0aa673499b742b593a4775d99c5",
  "api_symbols": ["_init", "_enter_tree", "_ready", "Export", "PropertyInfo", "ClassDB", "Variant"],
  "chunk_id": "godot-stable:pages/tutorials__best_practices__godot_notifications__8ce5e686.md#section-0003",
  "code_blocks": [
    "# test is initialized to \"one\", without triggering the setter.\n@export var test: String = \"one\":\n    set(value):\n        test = value + \"!\"\nfunc _init():\n    # Triggers the setter, changing test's value from \"one\" to \"two!\".\n    test = \"two\"\n    # If someone sets test to \"three\" from the Inspector, it would trigger\n    # the setter, changing test's value from \"two!\" to \"three!\".",
    "using Godot;\npublic partial class MyNode : Node\n{\n    private string _test = \"one\";\n    [Export]\n    public string Test\n    {\n        get { return _test; }\n        set { _test = $\"{value}!\"; }\n    }\n    public MyNode()\n    {\n        // Triggers the setter, changing _test's value from \"one\" to \"two!\".\n        Test = \"two\";\n    }\n    // If someone sets Test to \"three\" in the Inspector, it would trigger\n    // the setter, changing _test's value from \"two!\" to \"three!\".\n}",
    "using namespace godot;\nclass MyNode : public Node\n{\n    GDCLASS(MyNode, Node)\n    String test = \"one\";\nprotected:\n    static void _bind_methods()\n    {\n        ClassDB::bind_method(D_METHOD(\"get_test\"), &MyNode::get_test);\n        ClassDB::bind_method(D_METHOD(\"set_test\", \"test\"), &MyNode::set_test);\n        ADD_PROPERTY(PropertyInfo(Variant::STRING, \"test\"), \"set_test\", \"get_test\");\n    }\npublic:\n    String get_test() { return test; }\n    void set_test(String p_test) { test = p_test + \"!\"; }\n    MyNode()\n    {\n        // Triggers the setter, changing _test's value from \"one\" to \"two!\".\n        set_test(\"two\");\n    }\n    // If someone sets test to \"three\" in the Inspector, it would trigger\n    // the setter, changing test's value from \"two!\" to \"three!\".\n};"
  ],
  "content": "If the script initializes its own node subtree, without a scene, that code should execute in _init(). Other property or SceneTree-independent initializations should also run here.\nNote: The C# equivalent to GDScript's _init() method is the constructor. _init() triggers before _enter_tree() or _ready(), but after a script creates and initializes its properties. When instantiating a scene, property values will set up according to the following sequence:\nInitial value assignment: the property is assigned its initialization value, or its default value if one is not specified. If a setter exists, it is not used.\n_init() assignment: the property's value is replaced by any assignments made in _init(), triggering the setter.\nExported value assignment: an exported property's value is again replaced by any value set in the Inspector, triggering the setter.\nAs a result, instantiating a script versus a scene may affect both the initialization and the number of times the engine calls the setter.",
  "doc_type": "tutorial",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "_init vs. initialization vs. export",
  "language_tags": ["gdscript", "csharp", "cpp"],
  "metadata": {
    "section_index": 3
  },
  "section_path": ["Best practices", "Godot notifications", "_init vs. initialization vs. export"],
  "source_file": "pages/tutorials__best_practices__godot_notifications__8ce5e686.md",
  "source_sha256": "950533355669bc1defc3b2763ae795b0e67bc0aa673499b742b593a4775d99c5",
  "source_url": "https://docs.godotengine.org/en/stable/tutorials/best_practices/godot_notifications.html",
  "symbol": "",
  "token_count": 320
}
```

</details>

<details>
<summary>2. docs_chunks:godot-stable:pages/tutorials__navigation__index__45150abb.md#section-0002</summary>

```json
{
  "_source_file": "pages/tutorials__navigation__index__45150abb.md",
  "_source_sha256": "27f816121adc1a092850e575397877d9e6b58f0adb96844ed94d8a3740956a71",
  "api_symbols": [],
  "chunk_id": "godot-stable:pages/tutorials__navigation__index__45150abb.md#section-0002",
  "code_blocks": [],
  "content": "Overview of 2D navigation in Godot Engine.",
  "doc_type": "tutorial",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "2D navigation overview",
  "language_tags": [],
  "metadata": {},
  "section_path": ["Navigation", "2D navigation overview"],
  "source_file": "pages/tutorials__navigation__index__45150abb.md",
  "source_sha256": "27f816121adc1a092850e575397877d9e6b58f0adb96844ed94d8a3740956a71",
  "source_url": "https://docs.godotengine.org/en/stable/tutorials/navigation/index.html",
  "symbol": "",
  "token_count": 14
}
```

</details>

<details>
<summary>3. docs_chunks:godot-stable:pages/tutorials__navigation__navigation_using_navigationobstacles__f8470146.md#section-0001</summary>

```json
{
  "_source_file": "pages/tutorials__navigation__navigation_using_navigationobstacles__f8470146.md",
  "_source_sha256": "5a578e1d45c6e038138ee54d87dd63bbd89406b9219b4c8c3c102c37041664e9",
  "api_symbols": [
    "NavigationObstacle2D",
    "NavigationObstacle3D",
    "affect_navigation_mesh",
    "avoidance_enabled",
    "enabled_avoidance"
  ],
  "chunk_id": "godot-stable:pages/tutorials__navigation__navigation_using_navigationobstacles__f8470146.md#section-0001",
  "code_blocks": [],
  "content": "2D and 3D versions of NavigationObstacles nodes are available as NavigationObstacle2D and NavigationObstacle3D respectively. Navigation obstacles are dual purpose in that they can affect both the navigation mesh baking, and the agent avoidance. With affect_navigation_mesh enabled the obstacle will affect navigation mesh when baked. With avoidance_enabled the obstacle will affect avoidance agents. Tip: Avoidance is enabled by default. If the obstacle is not used for avoidance disable enabled_avoidance to save performance.",
  "doc_type": "tutorial",
  "doc_version": "4.6",
  "godot_version_tags": ["4.6"],
  "heading": "Using NavigationObstacles",
  "language_tags": [],
  "metadata": {},
  "section_path": ["Navigation", "Using NavigationObstacles"],
  "source_file": "pages/tutorials__navigation__navigation_using_navigationobstacles__f8470146.md",
  "source_sha256": "5a578e1d45c6e038138ee54d87dd63bbd89406b9219b4c8c3c102c37041664e9",
  "source_url": "https://docs.godotengine.org/en/stable/tutorials/navigation/navigation_using_navigationobstacles.html",
  "symbol": "",
  "token_count": 85
}
```

</details>

<details>
<summary>4. docs_chunks:godot-stable:pages/tutorials__2d__2d_movement__d7da9114.md#section-0006</summary>

```json
{
  "_source_file": "pages/tutorials__2d__2d_movement__d7da9114.md",
  "_source_sha256": "8116e5f56d3d7b0409cfb1c1535dbdd104824f8deca292bf8039c43a84927b63",
  "api_symbols": ["CharacterBody2D", "InputEvent"],
  "chunk_id": "godot-stable:pages/tutorials__2d__2d_movement__d7da9114.md#section-0006",
  "code_blocks": [
    "extends CharacterBody2D\n@export var speed = 400\nvar target = position\nfunc _input(event):\n\t# Use is_action_pressed to only accept single taps as input instead of mouse drags.\n\tif event.is_action_pressed(&\"click\"):\n\t\ttarget = get_global_mouse_position()\nfunc _physics_process(delta):\n\tvelocity = position.direction_to(target) * speed\n\t# look_at(target)\n\tif position.distance_to(target) > 10:\n\t\tmove_and_slide()",
    "using Godot;\npublic partial class Movement : CharacterBody2D\n{\n\t[Export] public int Speed { get; set; } = 400;\n\tprivate Vector2 _target;\n\tpublic override void _Input(InputEvent @event)\n\t{\n\t\t// Use IsActionPressed to only accept single taps as input instead of mouse drags.\n\t\tif (@event.IsActionPressed(\"click\"))\n\t\t{\n\t\t\t_target = GetGlobalMousePosition();\n\t\t}\n\t}\n\tpublic override void _PhysicsProcess(double delta)\n\t{\n\t\tVelocity = Position.DirectionTo(_target) * Speed;\n\t\t// LookAt(_target);\n\t\tif (Position.DistanceTo(_target) > 10)\n\t\t{\n\t\t\tMoveAndSlide();\n\t\t}\n\t}\n}"
  ],
  "content": "This last example uses only the mouse to control the character. Clicking on the screen will cause the player to move to the target location. Note the distance_to() check we make prior to movement. Without this test, the body would \"jitter\" upon reaching the target position, as it moves slightly past the position and tries to move back, only to move too far and repeat. Uncommenting the look_at() line will also turn the body to point in its direction of motion if you prefer. Tip: This technique can also be used as the basis of a \"following\" character. The target position can be that of any object you want to move to.",
  "doc_type": "tutorial",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "Click-and-move",
  "language_tags": ["gdscript", "csharp"],
  "metadata": {},
  "section_path": ["2D movement overview", "Click-and-move"],
  "source_file": "pages/tutorials__2d__2d_movement__d7da9114.md",
  "source_sha256": "8116e5f56d3d7b0409cfb1c1535dbdd104824f8deca292bf8039c43a84927b63",
  "source_url": "https://docs.godotengine.org/en/stable/tutorials/2d/2d_movement.html",
  "symbol": "",
  "token_count": 248
}
```

</details>

<details>
<summary>5. docs_chunks:godot-stable:pages/tutorials__scripting__gdscript__gdscript_styleguide__c539ddbe.md#section-0003</summary>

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

## direct_sqlite_searches

### query_1

```sql
raw_json contains GSAISeek, GSAISteeringAgent, or GSAIAgentLocation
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
raw_json contains GSAISeek, GSAISteeringAgent, or GSAIAgentLocation
```

```json
{
  "label": "project identifiers in api_mapping",
  "row_count": 0
}
```

```json
[]
```

## raw_artifacts

- [repository exception retrieval JSON](../../../outputs/source-flow-reports/2026-08-03-repository-exception-retrieval.json)
