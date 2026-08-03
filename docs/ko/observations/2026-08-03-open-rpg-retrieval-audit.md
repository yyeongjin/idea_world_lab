# 2026-08-03 Open RPG SQLite raw 검색 보고서

## execution_record

```json
{
  "repository": "gdquest-demos/godot-open-rpg",
  "commit": "19bd328fae9e4b534d3bb6db380a3d871d6ea58f",
  "license": "MIT",
  "status": "incomplete",
  "scope": "selected_files",
  "bucket_file_count": null,
  "processed_source_files": 4,
  "excluded_files": [],
  "source_files": [
    "src/combat/combat.gd",
    "src/common/player.gd",
    "src/field/gamepieces/gamepiece.gd",
    "src/field/map.gd"
  ],
  "execution": {
    "processedFiles": 4,
    "processedChunks": 41,
    "astChunks": 41,
    "directChunks": 0,
    "uniqueSqliteCandidates": 154,
    "validation": {
      "status": "not_run"
    }
  }
}
```

## source_files

| index | path                                |
| ----: | ----------------------------------- |
|     1 | `src/combat/combat.gd`              |
|     2 | `src/common/player.gd`              |
|     3 | `src/field/gamepieces/gamepiece.gd` |
|     4 | `src/field/map.gd`                  |

## exception_chunk_raw

```json
{
  "chunkKind": "class_extends",
  "chunkText": "extends Node",
  "lineRange": "L254",
  "sourceFile": "src/common/player.gd"
}
```

## retrieval_result_index

| final_rank | table         | record_id                                                                                          | sources                | ranks                                                                    | scores                                                                                                                           | sqlite_audit                                                                   |
| ---------: | ------------- | -------------------------------------------------------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
|          1 | `docs_chunks` | `godot-stable:pages/classes__class_javascriptobject__0fd824a6.md#section-0001`                     | `["bm25"]`             | `{   "bm25": 12,   "embedding": null,   "reranker": 1,   "union": 39 }`  | `{   "bm25": 3.4759950574081127,   "embedding": null,   "fusion": 0.013888888888888888,   "reranker": 3.12890625 }`              | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          2 | `docs_chunks` | `godot-stable:pages/tutorials__scripting__gdscript__gdscript_styleguide__c539ddbe.md#section-0003` | `["bm25","embedding"]` | `{   "bm25": 11,   "embedding": 51,   "reranker": 2,   "union": 3 }`     | `{   "bm25": 3.4818142207645986,   "embedding": 0.2927204853686236,   "fusion": 0.02571241401899771,   "reranker": 2.84375 }`    | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          3 | `docs_chunks` | `godot-stable:pages/classes__class_script__3ee77a29.md#section-0001`                               | `[]`                   | `{   "bm25": 2,   "embedding": null,   "reranker": 3,   "union": null }` | `{   "bm25": 4.492932040974334,   "embedding": null,   "fusion": null,   "reranker": null }`                                     | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          4 | `docs_chunks` | `godot-stable:pages/tutorials__best_practices__what_are_godot_classes__b2327354.md#section-0001`   | `["bm25","embedding"]` | `{   "bm25": 3,   "embedding": 46,   "reranker": 4,   "union": 1 }`      | `{   "bm25": 4.281312315425176,   "embedding": 0.29507691949299897,   "fusion": 0.028068137824235385,   "reranker": 2.1328125 }` | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          5 | `docs_chunks` | `godot-stable:pages/classes__class_gdscript__d30799ce.md#section-0001`                             | `[]`                   | `{   "bm25": 1,   "embedding": null,   "reranker": 5,   "union": null }` | `{   "bm25": 4.54785683983332,   "embedding": null,   "fusion": null,   "reranker": null }`                                      | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |

## retrieval_db_raw_json

<details>
<summary>1. docs_chunks:godot-stable:pages/classes__class_javascriptobject__0fd824a6.md#section-0001</summary>

```json
{
  "_source_file": "pages/classes__class_javascriptobject__0fd824a6.md",
  "_source_sha256": "85bd5b595631c6c855f125e1cc4cbae8bd33401f10c623fe1d16e0b243eb0ebf",
  "api_symbols": ["JavaScriptObject", "JavaScriptBridge", "RefCounted", "Object", "Node"],
  "chunk_id": "godot-stable:pages/classes__class_javascriptobject__0fd824a6.md#section-0001",
  "code_blocks": [
    "extends Node\nvar _my_js_callback = JavaScriptBridge.create_callback(myCallback) # This reference must be kept\nvar console = JavaScriptBridge.get_interface(\"console\")\nfunc _init():\n var buf = JavaScriptBridge.create_object(\"ArrayBuffer\", 10) # new ArrayBuffer(10)\n print(buf) # Prints [JavaScriptObject:OBJECT_ID]\n var uint8arr = JavaScriptBridge.create_object(\"Uint8Array\", buf) # new Uint8Array(buf)\n uint8arr[1] = 255\n prints(uint8arr[1], uint8arr.byteLength) # Prints \"255 10\"\n # Prints \"Uint8Array(10) [ 0, 255, 0, 0, 0, 0, 0, 0, 0, 0 ]\" in the browser's console.\n console.log(uint8arr) # Equivalent of JavaScriptBridge: Array.from(uint8arr).forEach(myCallback)\n JavaScriptBridge.get_interface(\"Array\").from(uint8arr).forEach(_my_js_callback)\n func myCallback(args):\n # Will be called with the parameters passed to the \"forEach\" callback\n # [0, 0, [JavaScriptObject:1173]]\n # [255, 1, [JavaScriptObject:1173]]\n # ...\n # [0, 9, [JavaScriptObject:1180]]\n print(args)"
  ],
  "content": "JavaScriptObject\n\nInherits:\nRefCounted\n\nObject\n\nA wrapper class for web native JavaScript objects.\n\nDescription\n\nJavaScriptObject is used to interact with JavaScript objects retrieved or created via JavaScriptBridge.get_interface(), JavaScriptBridge.create_object(), or JavaScriptBridge.create_callback().\n\nextends Node\nvar _my_js_callback = JavaScriptBridge.create_callback(myCallback) # This reference must be kept\nvar console = JavaScriptBridge.get_interface(\"console\")\nfunc _init():\n var buf = JavaScriptBridge.create_object(\"ArrayBuffer\", 10) # new ArrayBuffer(10)\n print(buf) # Prints [JavaScriptObject:OBJECT_ID]\n var uint8arr = JavaScriptBridge.create_object(\"Uint8Array\", buf) # new Uint8Array(buf)\n uint8arr[1] = 255\n prints(uint8arr[1], uint8arr.byteLength) # Prints \"255 10\"\n # Prints \"Uint8Array(10) [ 0, 255, 0, 0, 0, 0, 0, 0, 0, 0 ]\" in the browser's console.\n console.log(uint8arr) # Equivalent of JavaScriptBridge: Array.from(uint8arr).forEach(myCallback)\n JavaScriptBridge.get_interface(\"Array\").from(uint8arr).forEach(_my_js_callback)\n func myCallback(args):\n # Will be called with the parameters passed to the \"forEach\" callback\n # [0, 0, [JavaScriptObject:1173]]\n # [255, 1, [JavaScriptObject:1173]]\n # ...\n # [0, 9, [JavaScriptObject:1180]]\n print(args)\n\nNote:\nOnly available in the Web platform.",
  "doc_type": "class_reference",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "JavaScriptObject",
  "language_tags": ["gdscript"],
  "metadata": {
    "platform": "Web"
  },
  "section_path": ["JavaScriptObject"],
  "source_file": "pages/classes__class_javascriptobject__0fd824a6.md",
  "source_sha256": "85bd5b595631c6c855f125e1cc4cbae8bd33401f10c623fe1d16e0b243eb0ebf",
  "source_url": "https://docs.godotengine.org/en/stable/classes/class_javascriptobject.html",
  "symbol": "JavaScriptObject",
  "token_count": 320
}
```

</details>

<details>
<summary>2. docs_chunks:godot-stable:pages/tutorials__scripting__gdscript__gdscript_styleguide__c539ddbe.md#section-0003</summary>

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
<summary>3. docs_chunks:godot-stable:pages/classes__class_script__3ee77a29.md#section-0001</summary>

```json
{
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
  "godot_version_tags": ["4.6"],
  "heading": "Script",
  "language_tags": [],
  "metadata": {},
  "section_path": ["Script"],
  "source_file": "pages/classes__class_script__3ee77a29.md",
  "source_sha256": "581074958fe28ca202365395d48655d2ff487c017518bec5635785329293dab6",
  "source_url": "https://docs.godotengine.org/en/stable/classes/class_script.html",
  "symbol": "Script",
  "token_count": 145
}
```

</details>

<details>
<summary>4. docs_chunks:godot-stable:pages/tutorials__best_practices__what_are_godot_classes__b2327354.md#section-0001</summary>

```json
{
  "_source_file": "pages/tutorials__best_practices__what_are_godot_classes__b2327354.md",
  "_source_sha256": "36d475053054bf77ad6bc72f4edd0caf20c15dac9054c839d3fee9bd65bad9e4",
  "api_symbols": ["Node", "ClassDB", "Script", "RefCounted", "add_child()"],
  "chunk_id": "godot-stable:pages/tutorials__best_practices__what_are_godot_classes__b2327354.md#section-0001",
  "code_blocks": [],
  "content": "Godot Engine 4.6 documentation in English\nBest practices\nApplying object-oriented principles in Godot\n\nThe engine offers two main ways to create reusable objects: scripts and scenes. Neither of these technically define classes under the hood.\nStill, many best practices using Godot involve applying object-oriented programming principles to the scripts and scenes that compose your game. That is why it's useful to understand how we can think of them as classes.\nThis guide briefly explains how scripts and scenes work in the engine's core to help you understand how they work under the hood.\nHow scripts work in the engine\n\nThe engine provides built-in classes like Node. You can extend those to create derived types using a script.\nThese scripts are not technically classes. Instead, they are resources that tell the engine a sequence of initializations to perform on one of the engine's built-in classes.\nGodot's internal classes have methods that register a class's data with a ClassDB. This database provides runtime access to class information.\nClassDB contains information about classes like:\nProperties.\nMethods.\nConstants.\nSignals.\nThis ClassDB is what objects check against when performing an operation like accessing a property or calling a method. It checks the database's records and the object's base types' records to see if the object supports the operation.\nAttaching a Script to your object extends the methods, properties, and signals available from the ClassDB.\nNote\nEven scripts that don't use the extends keyword implicitly inherit from the engine's base RefCounted class. As a result, you can instantiate scripts without the extends keyword from code. Since they extend RefCounted though, you cannot attach them to a Node.\nScenes\n\nThe behavior of scenes has many similarities to classes, so it can make sense to think of a scene as a class. Scenes are reusable, instantiable, and inheritable groups of nodes. Creating a scene is similar to having a script that creates nodes and adds them as children using add_child().\nWe often pair a scene with a scripted root node that makes use of the scene's nodes. As such, the script extends the scene by adding behavior through imperative code.\nThe content of a scene helps to define:\nWhat nodes are available to the script.\nHow they are organized.\nHow they are initialized.\nWhat signal connections they have with each other.\nWhy is any of this important to scene organization? Because instances of scenes are objects. As a result, many object-oriented principles that apply to written code also apply to scenes: single responsibility, encapsulation, and others.\nThe scene is always an extension of the script attached to its root node, so you can interpret it as part of a class.\nMost of the techniques explained in this best practices series build on this point.",
  "doc_type": "tutorial",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "Applying object-oriented principles in Godot",
  "language_tags": [],
  "metadata": {
    "language": "en",
    "source": "docs.godotengine.org"
  },
  "section_path": ["Best practices", "Applying object-oriented principles in Godot"],
  "source_file": "pages/tutorials__best_practices__what_are_godot_classes__b2327354.md",
  "source_sha256": "36d475053054bf77ad6bc72f4edd0caf20c15dac9054c839d3fee9bd65bad9e4",
  "source_url": "https://docs.godotengine.org/en/stable/tutorials/best_practices/what_are_godot_classes.html",
  "symbol": "",
  "token_count": 345
}
```

</details>

<details>
<summary>5. docs_chunks:godot-stable:pages/classes__class_gdscript__d30799ce.md#section-0001</summary>

```json
{
  "_source_file": "pages/classes__class_gdscript__d30799ce.md",
  "_source_sha256": "f40d0aea1b2c27a957e7a6f887d76f5ed13f8bea632d3c731b5e73f5f665d760",
  "api_symbols": [
    "GDScript",
    "Script",
    "Resource",
    "RefCounted",
    "Object",
    "new",
    "load",
    "get_script",
    "@GDScript"
  ],
  "chunk_id": "godot-stable:pages/classes__class_gdscript__d30799ce.md#section-0001",
  "code_blocks": [
    "var MyClass = load(\"myclass.gd\")\nvar instance = MyClass.new()\nprint(instance.get_script() == MyClass) # Prints true"
  ],
  "content": "A script implemented in the GDScript programming language, saved with the .gd extension. The script extends the functionality of all objects that instantiate it. Calling new() creates a new instance of the script. Object.set_script() extends an existing object, if that object's class matches one of the script's base classes. If you are looking for GDScript's built-in functions, see @GDScript instead.",
  "doc_type": "class_reference",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "GDScript",
  "language_tags": ["gdscript"],
  "metadata": {
    "inherited_from": "Script",
    "page_language": "English"
  },
  "section_path": ["GDScript"],
  "source_file": "pages/classes__class_gdscript__d30799ce.md",
  "source_sha256": "f40d0aea1b2c27a957e7a6f887d76f5ed13f8bea632d3c731b5e73f5f665d760",
  "source_url": "https://docs.godotengine.org/en/stable/classes/class_gdscript.html",
  "symbol": "GDScript",
  "token_count": 142
}
```

</details>

## direct_sqlite_searches

### query_1

```sql
lower(symbol) = 'node'
```

```json
{
  "label": "documents whose symbol is Node",
  "row_count": 1
}
```

<details>
<summary>query_1_row_1: godot-stable:pages/tutorials__scripting__overridable_functions__7640d322.md#section-0001</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/tutorials__scripting__overridable_functions__7640d322.md#section-0001",
    "source_file": "pages/tutorials__scripting__overridable_functions__7640d322.md",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/overridable_functions.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "a9330b849a10af53860f8f95e3590407b11cf3d3e003ef21e17b2c3a9eef23c7",
    "archive_sha256": "a9330b849a10af53860f8f95e3590407b11cf3d3e003ef21e17b2c3a9eef23c7",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "aebd6e752969b08d033edf890b05a0bb478aea118a18aa5b430bb9b541efe32d",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/tutorials__scripting__overridable_functions__7640d322.md",
    "_source_sha256": "a9330b849a10af53860f8f95e3590407b11cf3d3e003ef21e17b2c3a9eef23c7",
    "api_symbols": [
      "_enter_tree",
      "_ready",
      "_exit_tree",
      "_process",
      "_physics_process",
      "_unhandled_input",
      "_input",
      "_get_configuration_warnings",
      "_draw",
      "_gui_input"
    ],
    "chunk_id": "godot-stable:pages/tutorials__scripting__overridable_functions__7640d322.md#section-0001",
    "code_blocks": [
      "# Called every time the node enters the scene tree.\nfunc _enter_tree():\n    pass\n# Called when both the node and its children have entered the scene tree.\nfunc _ready():\n    pass\n# Called when the node is about to leave the scene tree, after all its\n# children received the _exit_tree() callback.\nfunc _exit_tree():\n    pass",
      "// Called every time the node enters the scene tree.\npublic override void _EnterTree()\n{\n    base._EnterTree();\n}\n// Called when both the node and its children have entered the scene tree.\npublic override void _Ready()\n{\n    base._Ready();\n}\n// Called when the node is about to leave the scene tree, after all its\n// children.\npublic override void _ExitTree()\n{\n    base._ExitTree();\n}",
      "# Called every frame.\nfunc _process(delta):\n    pass\n# Called every physics frame.\nfunc _physics_process(delta):\n    pass",
      "public override void _Process(double delta)\n{\n    // Called every frame.\n    base._Process(delta);\n}\npublic override void _PhysicsProcess(double delta)\n{\n    // Called every physics frame.\n    base._PhysicsProcess(delta);\n}",
      "# Called once for every event.\nfunc _unhandled_input(event):\n    pass\n# Called once for every event before _unhandled_input(), allowing you to\n# consume some events.\nfunc _input(event):\n    pass",
      "// Called once for every event.\npublic override void _UnhandledInput(InputEvent @event)\n{\n    base._UnhandledInput(@event);\n}\n// Called once for every event before _UnhandledInput(), allowing you to\n// consume some events.\npublic override void _Input(InputEvent @event)\n{\n    base._Input(@event);\n}"
    ],
    "content": "Godot Engine 4.6 documentation in English\nScripting\nOverridable functions\nEdit on GitHub\nLearn how to contribute!\nOverridable functions\nGodot's Node class provides virtual functions you can override to update nodes every frame or on specific events, like when they enter the scene tree. This document presents the ones you'll use most often.\nSee also\nUnder the hood, these functions rely on Godot's low-level notifications system. To learn more about it, see Godot notifications.\nTwo functions allow you to initialize and get nodes besides the class's constructor: _enter_tree() and _ready().\nWhen the node enters the Scene Tree, it becomes active and the engine calls its _enter_tree() method. That node's children may not be part of the active scene yet. As you can remove and re-add nodes to the scene tree, this function may be called multiple times throughout a node's lifetime.\nMost of the time, you'll use _ready() instead. This function is called only once in a node's lifetime, after _enter_tree(). _ready() ensures that all children have entered the scene tree first, so you can safely call get_node() on them.\nSee also\nTo learn more about getting node references, read Nodes and scene instances.\nAnother related callback is _exit_tree(), which the engine calls every time a node is about to exit the scene tree. This can be when you call Node.remove_child() or when you free a node.\nThe two virtual methods _process() and _physics_process() allow you to update the node, every frame and every physics frame respectively. For more information, read the dedicated documentation: Idle and Physics Processing.\nTwo more essential built-in node callback functions are Node._unhandled_input() and Node._input(), which you use to both receive and process individual input events. The _unhandled_input() method receives every key press, mouse click, etc. that have not been handled already in an _input() callback or in a user interface component. You want to use it for gameplay input in general. The _input() callback allows you to intercept and process input events before _unhandled_input() gets them.\nTo learn more about inputs in Godot, see the Input section.\nThere are some more overridable functions like Node._get_configuration_warnings(). Specialized node types provide more callbacks like CanvasItem._draw() to draw programmatically or Control._gui_input() to handle clicks and input on UI elements.",
    "doc_type": "tutorial",
    "doc_version": "stable",
    "godot_version_tags": ["4.6"],
    "heading": "Overridable functions",
    "language_tags": ["gdscript", "csharp"],
    "metadata": {},
    "section_path": ["Scripting", "Overridable functions"],
    "source_file": "pages/tutorials__scripting__overridable_functions__7640d322.md",
    "source_sha256": "a9330b849a10af53860f8f95e3590407b11cf3d3e003ef21e17b2c3a9eef23c7",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/overridable_functions.html",
    "symbol": "Node",
    "token_count": 465
  }
}
```

</details>

### query_2

```sql
source_file GLOB pages/classes__class_node__*.md
```

```json
{
  "label": "dedicated Node class file",
  "row_count": 0
}
```

```json
[]
```

## raw_artifacts

- [repository exception retrieval JSON](../../../outputs/source-flow-reports/2026-08-03-repository-exception-retrieval.json)
