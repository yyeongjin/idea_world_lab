# 2026-08-03 FirstPersonStarter SQLite raw 검색 보고서

## execution_record

```json
{
  "repository": "Whimfoome/godot-FirstPersonStarter",
  "commit": "893db99a10eedadbd8189c040fb4d41fdf6ca46a",
  "license": "MIT",
  "status": "completed",
  "scope": "full_repository_godot_sources",
  "bucket_file_count": 15,
  "processed_source_files": 12,
  "excluded_files": ["LICENSE", "README.md", "_SOURCE_MANIFEST.json"],
  "source_files": [
    "Levels/Main/Geometry/Floor.tscn",
    "Levels/Main/Geometry/Wall.tscn",
    "Levels/Main/L_Main.gd",
    "Levels/Main/L_Main.tscn",
    "Levels/Main/Materials/M_Dark.tres",
    "Player/Head.gd",
    "Player/Head.tscn",
    "Player/MovementController.gd",
    "Player/MovementController.tscn",
    "Player/Player.tscn",
    "Player/Sprint.gd",
    "project.godot"
  ],
  "execution": {
    "complete": true,
    "degraded": false,
    "analysis": {
      "fileCount": 12,
      "includedFileCount": 12,
      "excludedFileCount": 0,
      "chunkCount": 154,
      "astChunkCount": 25,
      "directChunkCount": 129,
      "retrieverInputCount": 154
    },
    "audit": {
      "totalChunks": 154,
      "processedChunks": 154,
      "maxChunks": 200,
      "deadlineMs": 1800000,
      "elapsedMs": 563844,
      "truncated": false,
      "truncationReason": null
    },
    "validation": {
      "status": "not_run",
      "reason": "retrieval-only audit"
    },
    "stages": {
      "bm25": {
        "completedChunks": 154,
        "failedChunks": 0,
        "skippedChunks": 0,
        "returnedCandidates": 12320
      },
      "embedding": {
        "completedChunks": 154,
        "failedChunks": 0,
        "skippedChunks": 0,
        "returnedCandidates": 9932
      },
      "union": {
        "completedChunks": 154,
        "failedChunks": 0,
        "skippedChunks": 0,
        "returnedCandidates": 17791
      },
      "reranker": {
        "completedChunks": 154,
        "failedChunks": 0,
        "skippedChunks": 0,
        "returnedCandidates": 770
      }
    },
    "sqliteAudit": {
      "returnedCandidateOccurrences": 770,
      "uniqueCandidates": 238,
      "missingCandidates": 0,
      "unverifiedCandidates": 0,
      "rawJsonMismatches": 0
    }
  }
}
```

## source_files

| index | path                                |
| ----: | ----------------------------------- |
|     1 | `Levels/Main/Geometry/Floor.tscn`   |
|     2 | `Levels/Main/Geometry/Wall.tscn`    |
|     3 | `Levels/Main/L_Main.gd`             |
|     4 | `Levels/Main/L_Main.tscn`           |
|     5 | `Levels/Main/Materials/M_Dark.tres` |
|     6 | `Player/Head.gd`                    |
|     7 | `Player/Head.tscn`                  |
|     8 | `Player/MovementController.gd`      |
|     9 | `Player/MovementController.tscn`    |
|    10 | `Player/Player.tscn`                |
|    11 | `Player/Sprint.gd`                  |
|    12 | `project.godot`                     |

## full_retrieval_raw

[2026-08-03-first-person-starter-full-retrieval.json](../../../outputs/source-flow-reports/2026-08-03-first-person-starter-full-retrieval.json)

## exception_chunk_raw

```json
{
  "chunkKind": "function",
  "chunkText": "func _ready() -> void:\n\tInput.set_mouse_mode(Input.MOUSE_MODE_CAPTURED)\n\t\n\tif !OS.is_debug_build():\n\t\tfast_close = false\n\t\n\tif fast_close:\n\t\tprint(\"** Fast Close enabled in the 'L_Main.gd' script **\")\n\t\tprint(\"** 'Esc' to close 'Shift + F1' to release mouse **\")\n\t\n\tset_process_input(fast_close)",
  "lineRange": "L012-L022",
  "sourceFile": "Levels/Main/L_Main.gd"
}
```

## retrieval_result_index

| final_rank | table         | record_id                                                                                     | sources                | ranks                                                                    | scores                                                                                                                              | sqlite_audit                                                                   |
| ---------: | ------------- | --------------------------------------------------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
|          1 | `api_mapping` | `godot3-to-4:ready`                                                                           | `["bm25","embedding"]` | `{   "bm25": 2,   "embedding": 51,   "reranker": 1,   "union": 8 }`      | `{   "bm25": 12.1555827459051,   "embedding": 0.2671809938419422,   "fusion": 0.02565284178187404,   "reranker": 5.12109375 }`      | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          2 | `docs_chunks` | `godot-stable:pages/tutorials__best_practices__godot_notifications__8ce5e686.md#section-0004` | `[]`                   | `{   "bm25": 1,   "embedding": null,   "reranker": 2,   "union": null }` | `{   "bm25": 26.697718355390236,   "embedding": null,   "fusion": null,   "reranker": null }`                                       | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          3 | `docs_chunks` | `godot-stable:pages/tutorials__inputs__inputevent__2f3b13c0.md#section-0001`                  | `["bm25","embedding"]` | `{   "bm25": 52,   "embedding": 7,   "reranker": 3,   "union": 11 }`     | `{   "bm25": 23.48570594186048,   "embedding": 0.3400304515359412,   "fusion": 0.02408008658008658,   "reranker": 0.497802734375 }` | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          4 | `docs_chunks` | `godot-stable:pages/about__introduction__344b3840.md#section-0001`                            | `["bm25","embedding"]` | `{   "bm25": 11,   "embedding": 23,   "reranker": 4,   "union": 4 }`     | `{   "bm25": 33.125148376532046,   "embedding": 0.3016863614238916,   "fusion": 0.02690501986276634,   "reranker": 0.35546875 }`    | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          5 | `docs_chunks` | `godot-stable:pages/tutorials__inputs__mouse_and_input_coordinates__73b315e9.md#section-0001` | `[]`                   | `{   "bm25": 3,   "embedding": null,   "reranker": 5,   "union": null }` | `{   "bm25": 46.082290668036535,   "embedding": null,   "fusion": null,   "reranker": null }`                                       | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |

## retrieval_db_raw_json

<details>
<summary>1. api_mapping:godot3-to-4:ready</summary>

```json
{
  "_source_file": "pages/tutorials__scripting__overridable_functions__7640d322.md",
  "_source_sha256": "a9330b849a10af53860f8f95e3590407b11cf3d3e003ef21e17b2c3a9eef23c7",
  "change_type": "rename_or_replacement",
  "confidence": "verified_from_docs",
  "evidence_chunk_ids": ["7640d322"],
  "godot_from": "3.x",
  "godot_to": "4.x",
  "mapping_id": "godot3-to-4:ready",
  "match_terms": ["_ready", "ready()"],
  "negative_patterns": ["_process", "_physics_process"],
  "notes": "Called once in a node's lifetime after _enter_tree(). Ensures all children have entered the scene tree first, allowing safe calls to get_node().",
  "source_api": "_ready",
  "source_file": "pages/tutorials__scripting__overridable_functions__7640d322.md",
  "source_sha256": "a9330b849a10af53860f8f95e3590407b11cf3d3e003ef21e17b2c3a9eef23c7",
  "target_api": "_ready"
}
```

</details>

<details>
<summary>2. docs_chunks:godot-stable:pages/tutorials__best_practices__godot_notifications__8ce5e686.md#section-0004</summary>

```json
{
  "_source_file": "pages/tutorials__best_practices__godot_notifications__8ce5e686.md",
  "_source_sha256": "950533355669bc1defc3b2763ae795b0e67bc0aa673499b742b593a4775d99c5",
  "api_symbols": [
    "_ready",
    "_enter_tree",
    "NOTIFICATION_PARENTED",
    "NOTIFICATION_UNPARENTED",
    "get_parent",
    "connect",
    "disconnect",
    "SceneTree"
  ],
  "chunk_id": "godot-stable:pages/tutorials__best_practices__godot_notifications__8ce5e686.md#section-0004",
  "code_blocks": [
    "extends Node\nvar parent_cache\nfunc connection_check():\n    return parent_cache.has_user_signal(\"interacted_with\")\nfunc _notification(what):\n    match what:\n        NOTIFICATION_PARENTED:\n            parent_cache = get_parent()\n            if connection_check():\n                parent_cache.interacted_with.connect(_on_parent_interacted_with)\n        NOTIFICATION_UNPARENTED:\n            if connection_check():\n                parent_cache.interacted_with.disconnect(_on_parent_interacted_with)\nfunc _on_parent_interacted_with():\n    print(\"I'm reacting to my parent's interaction!\")",
    "using Godot;\npublic partial class MyNode : Node\n{\n    private Node _parentCache;\n    public bool ConnectionCheck()\n    {\n        return _parentCache.HasUserSignal(\"InteractedWith\");\n    }\n    public override void _Notification(int what)\n    {\n        switch ((long)what)\n        {\n            case NotificationParented:\n                _parentCache = GetParent();\n                if (ConnectionCheck())\n                {\n                    _parentCache.Connect(\"InteractedWith\", Callable.From(OnParentInteractedWith));\n                }\n                break;\n            case NotificationUnparented:\n                if (ConnectionCheck())\n                {\n                    _parentCache.Disconnect(\"InteractedWith\", Callable.From(OnParentInteractedWith));\n                }\n                break;\n        }\n    }\n    private void OnParentInteractedWith()\n    {\n        GD.Print(\"I'm reacting to my parent's interaction!\");\n    }\n}",
    "using namespace godot;\nclass MyNode : public Node\n{\n    GDCLASS(MyNode, Node)\n    Node *parent_cache = nullptr;\n    void on_parent_interacted_with()\n    {\n        UtilityFunctions::print(\"I'm reacting to my parent's interaction!\");\n    }\npublic:\n    void connection_check()\n    {\n        return parent_cache->has_user_signal(\"interacted_with\");\n    }\n    void _notification(int p_what)\n    {\n        switch (p_what)\n        {\n            case NOTIFICATION_PARENTED:\n                parent_cache = get_parent();\n                if (connection_check())\n                {\n                    parent_cache->connect(\"interacted_with\", callable_mp(this, &MyNode::on_parent_interacted_with));\n                }\n                break;\n            case NOTIFICATION_UNPARENTED:\n                if (connection_check())\n                {\n                    parent_cache->disconnect(\"interacted_with\", callable_mp(this, &MyNode::on_parent_interacted_with));\n                }\n                break;\n        }\n    }\n};"
  ],
  "content": "When instantiating a scene connected to the first executed scene, Godot will instantiate nodes down the tree (making _init() calls) and build the tree going downwards from the root. This causes _enter_tree() calls to cascade down the tree. Once the tree is complete, leaf nodes call _ready. A node will call this method once all child nodes have finished calling theirs. This then causes a reverse cascade going up back to the tree's root.\nWhen instantiating a script or a standalone scene, nodes are not added to the SceneTree upon creation, so no _enter_tree() callbacks trigger. Instead, only the _init() call occurs. When the scene is added to the SceneTree, the _enter_tree() and _ready() calls occur.\nIf one needs to trigger behavior that occurs as nodes parent to another, regardless of whether it occurs as part of the main/active scene or not, one can use the PARENTED notification.\nFor example, here is a snippet that connects a node's method to a custom signal on the parent node without failing. Useful on data-centric nodes that one might create at runtime.",
  "doc_type": "tutorial",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "_ready vs. _enter_tree vs. NOTIFICATION_PARENTED",
  "language_tags": ["gdscript", "csharp", "cpp"],
  "metadata": {
    "section_index": 4
  },
  "section_path": [
    "Best practices",
    "Godot notifications",
    "_ready vs. _enter_tree vs. NOTIFICATION_PARENTED"
  ],
  "source_file": "pages/tutorials__best_practices__godot_notifications__8ce5e686.md",
  "source_sha256": "950533355669bc1defc3b2763ae795b0e67bc0aa673499b742b593a4775d99c5",
  "source_url": "https://docs.godotengine.org/en/stable/tutorials/best_practices/godot_notifications.html",
  "symbol": "",
  "token_count": 360
}
```

</details>

<details>
<summary>3. docs_chunks:godot-stable:pages/tutorials__inputs__inputevent__2f3b13c0.md#section-0001</summary>

```json
{
  "_source_file": "pages/tutorials__inputs__inputevent__2f3b13c0.md",
  "_source_sha256": "0ce21edcee8ec46fde5db7747bfe9d44790916584fed7be643fd7394b1cdd5e7",
  "api_symbols": [
    "InputEvent",
    "InputEventKey",
    "InputMap",
    "Input",
    "Viewport",
    "Window",
    "Node",
    "Control",
    "InputEventMouseButton",
    "InputEventMouseMotion",
    "InputEventJoypadMotion",
    "InputEventJoypadButton",
    "InputEventScreenTouch",
    "InputEventScreenDrag",
    "InputEventMagnifyGesture",
    "InputEventPanGesture",
    "InputEventMIDI",
    "InputEventShortcut",
    "InputEventAction",
    "CollisionObject3D",
    "CollisionObject2D",
    "Camera3D",
    "SubViewportContainer",
    "SubViewport"
  ],
  "chunk_id": "godot-stable:pages/tutorials__inputs__inputevent__2f3b13c0.md#section-0001",
  "code_blocks": [
    "func _unhandled_input(event):\n    if event is InputEventKey:\n        if event.pressed and event.keycode == KEY_ESCAPE:\n            get_tree().quit()",
    "public override void _UnhandledInput(InputEvent @event)\n{\n    if (@event is InputEventKey eventKey)\n    {\n        if (eventKey.Pressed && eventKey.Keycode == Key.Escape)\n        {\n            GetTree().Quit();\n        }\n    }\n}",
    "func _process(delta):\n    if Input.is_action_pressed(\"ui_right\"):\n        # Move right.",
    "public override void _Process(double delta)\n{\n    if (Input.IsActionPressed(\"ui_right\"))\n    {\n        // Move right.\n    }\n}",
    "var ev = InputEventAction.new()\n# Set as ui_left, pressed.\nev.action = \"ui_left\"\nev.pressed = true\n# Feedback.\nInput.parse_input_event(ev)",
    "var ev = new InputEventAction();\n// Set as ui_left, pressed.\nev.Action = \"ui_left\";\nev.Pressed = true;\n// Feedback.\nInput.ParseInputEvent(ev);"
  ],
  "content": "Godot Engine 4.6 documentation in English\nInput handling\nUsing InputEvent\nEdit on GitHub\nLearn how to contribute!\nUsing InputEvent\nWhat is it?\nManaging input is usually complex, no matter the OS or platform. To ease this a little, a special built-in type is provided, InputEvent.\nThis datatype can be configured to contain several types of input events. Input events travel through the engine and can be received in multiple locations, depending on the purpose.\nHere is a quick example, closing your game if the escape key is hit:\n[Code Block 1]\n[Code Block 2]\nHowever, it is cleaner and more flexible to use the provided InputMap feature, which allows you to define input actions and assign them different keys. This way, you can define multiple keys for the same action (e.g. the keyboard escape key and the start button on a gamepad).\nYou can then more easily change this mapping in the project settings without updating your code, and even build a key mapping feature on top of it to allow your game to change the key mapping at runtime!\nYou can set up your InputMap under Project > Project Settings > Input Map and then use those actions like this:\n[Code Block 3]\n[Code Block 4]\nHow does it work?\nEvery input event is originated from the user/player (though it's possible to generate an InputEvent and feed them back to the engine, which is useful for gestures). The DisplayServer for each platform will read events from the operating system, then feed them to the root Window.\nThe window's Viewport does quite a lot of stuff with the received input, in order:\nIf the Viewport is embedding Windows, the Viewport tries to interpret the event in its capability as a Window-Manager (e.g. for resizing or moving Windows).\nNext if an embedded Window is focused, the event is sent to that Window and processed in the Window's Viewport and afterwards treated as handled. If no embedded Window is focused, the event is sent to the nodes of the current viewport in the following order.\nFirst of all, the standard Node._input() function will be called in any node that overrides it (and hasn't disabled input processing with Node.set_process_input()).\nIf any function consumes the event, it can call Viewport.set_input_as_handled(), and the event will not spread any more. This ensures that you can filter all events of interest, even before the GUI.\nFor gameplay input, Node._unhandled_input() is generally a better fit, because it allows the GUI to intercept the events.\nSecond, it will try to feed the input to the GUI, and see if any control can receive it. If so, the Control will be called via the virtual function Control._gui_input() and the signal \"gui_input\" will be emitted (this function is re-implementable by script by inheriting from it). If the control wants to \"consume\" the event, it will call Control.accept_event() and the event will not spread any more. Use the Control.mouse_filter property to control whether a Control is notified of mouse events via Control._gui_input() callback, and whether these events are propagated further.\nIf so far no one consumed the event, the Node._shortcut_input() callback will be called if overridden (and not disabled with Node.set_process_shortcut_input()).\nThis happens only for InputEventKey, InputEventShortcut and InputEventJoypadButton.\nIf any function consumes the event, it can call Viewport.set_input_as_handled(), and the event will not spread any more. The shortcut input callback is ideal for treating events that are intended as shortcuts.\nIf so far no one consumed the event, the Node._unhandled_key_input() callback will be called if overridden (and not disabled with Node.set_process_unhandled_key_input()).\nThis happens only if the event is an InputEventKey.\nIf any function consumes the event, it can call Viewport.set_input_as_handled(), and the event will not spread any more. The unhandled key input callback is ideal for key events.\nIf so far no one consumed the event, the Node._unhandled_input() callback will be called if overridden (and not disabled with Node.set_process_unhandled_input()).\nIf any function consumes the event, it can call Viewport.set_input_as_handled(), and the event will not spread any more. The unhandled input callback is ideal for full-screen gameplay events, so they are not received when a GUI is active.\nIf no one wanted the event so far, and Object Picking is turned on, the event is used for object picking. For the root viewport, this can also be enabled in Project Settings.\nIn the case of a 3D scene if a Camera3D is assigned to the Viewport, a ray to the physics world (in the ray direction from the click) will be cast. If this ray hits an object, it will call the CollisionObject3D._input_event() function in the relevant physics object.\nIn the case of a 2D scene, conceptually the same happens with CollisionObject2D._input_event().\nWhen sending events to its child and descendant nodes, the viewport will do so, as depicted in the following graphic, in a reverse depth-first order, starting with the node at the bottom of the scene tree, and ending at the root node. Excluded from this process are Windows and SubViewports.\nNote\nThis order doesn't apply to Control._gui_input(), which uses a different method based on event location or focused Control. GUI mouse events also travel up the scene tree, subject to the Control.mouse_filter restrictions described above. However, since these events target specific Controls, only direct ancestors of the targeted Control node receive the event. GUI keyboard and joypad events do not travel up the scene tree, and can only be handled by the Control that received them. Otherwise, they will be propagated as non-GUI events through Node._unhandled_input().\nSince Viewports don't send events to other SubViewports, one of the following methods has to be used:\nUse a SubViewportContainer, which automatically sends events to its child SubViewports after Node._input() or Control._gui_input().\nImplement event propagation based on the individual requirements.\nIn accordance with Godot's node-based design, this enables specialized child nodes to handle and consume particular events, while their ancestors, and ultimately the scene root, can provide more generalized behavior if needed.\nAnatomy of an InputEvent\nInputEvent is just a base built-in type, it does not represent anything and only contains some basic information, such as event ID (which is increased for each event), device index, etc.\nThere are several specialized types of InputEvent, described in the table below:\nEvent | Description\nInputEvent | Empty Input Event.\nInputEventKey | Contains a keycode and Unicode value, as well as modifiers.\nInputEventMouseButton | Contains click information, such as button, modifiers, etc.\nInputEventMouseMotion | Contains motion information, such as relative and absolute positions and speed.\nInputEventJoypadMotion | Contains Joystick/Joypad analog axis information.\nInputEventJoypadButton | Contains Joystick/Joypad button information.\nInputEventScreenTouch | Contains multi-touch press/release information. (only available on mobile devices)\nInputEventScreenDrag | Contains multi-touch drag information. (only available on mobile devices)\nInputEventMagnifyGesture | Contains a position, a factor as well as modifiers.\nInputEventPanGesture | Contains a position, a delta as well as modifiers.\nInputEventMIDI | Contains MIDI-related information.\nInputEventShortcut | Contains a shortcut.\nInputEventAction | Contains a generic action. These events are often generated by the programmer as feedback. (more on this below)\nInput actions\nInput actions are a grouping of zero or more InputEvents into a commonly understood title (for example, the default \"ui_left\" action grouping both joypad-left input and a keyboard's left arrow key). They are not required to represent an InputEvent but are useful because they abstract various inputs when programming the game logic.\nThis allows for:\nThe same code to work on different devices with different inputs (e.g., keyboard on PC, Joypad on console).\nInput to be reconfigured at runtime.\nActions to be triggered programmatically at runtime.\nActions can be created from the Project Settings menu in the Input Map tab and assigned input events.\nAny event has the methods InputEvent.is_action(), InputEvent.is_pressed() and InputEvent.is_echo().\nAlternatively, it may be desired to supply the game back with an action from the game code (a good example of this is detecting gestures).\nThe Input singleton has a method for this: Input.parse_input_event(). You would normally use it like this:\n[Code Block 5]\n[Code Block 6]\nSee also\nSee Creating input actions for a tutorial on adding input actions in the project settings.\nInputMap\nCustomizing and re-mapping input from code is often desired. If your whole workflow depends on actions, the InputMap singleton is ideal for reassigning or creating different actions at runtime. This singleton is not saved (must be modified manually) and its state is run from the project settings (project.godot). So any dynamic system of this type needs to store settings in the way the programmer best sees fit.\nPrevious\nNext\nUser-contributed notes\nPlease read the User-contributed notes policy before submitting a comment.",
  "doc_type": "tutorial",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "Using InputEvent",
  "language_tags": ["gdscript", "csharp"],
  "metadata": {
    "contributors": "community",
    "source": "docs.godotengine.org"
  },
  "section_path": ["tutorials", "inputs", "inputevent"],
  "source_file": "pages/tutorials__inputs__inputevent__2f3b13c0.md",
  "source_sha256": "0ce21edcee8ec46fde5db7747bfe9d44790916584fed7be643fd7394b1cdd5e7",
  "source_url": "https://docs.godotengine.org/en/stable/tutorials/inputs/inputevent.html",
  "symbol": "InputEvent",
  "token_count": 2450
}
```

</details>

<details>
<summary>4. docs_chunks:godot-stable:pages/about__introduction__344b3840.md#section-0001</summary>

```json
{
  "_source_file": "pages/about__introduction__344b3840.md",
  "_source_sha256": "f6f475530882770c0c5d8e65102df587bc04d92fd761f96a0c596633f93d7f1d",
  "api_symbols": ["_ready", "_Ready", "GD.Print", "print"],
  "chunk_id": "godot-stable:pages/about__introduction__344b3840.md#section-0001",
  "code_blocks": [
    "func _ready():\n    print(\"Hello world!\")",
    "public override void _Ready()\n{\n    GD.Print(\"Hello world!\");\n}"
  ],
  "content": "GDScript\nC#\nfunc _ready():\n    print(\"Hello world!\")\n\npublic override void _Ready()\n{\n    GD.Print(\"Hello world!\");\n}\n\nWelcome to the official documentation of Godot Engine, the free and open source community-driven 2D and 3D game engine! Behind this mouthful, you will find a powerful yet user-friendly tool that you can use to develop any kind of game, for any platform and with no usage restriction whatsoever.\nThis page gives a broad overview of the engine and of this documentation, so that you know where to start if you are a beginner or where to look if you need information on a specific feature.",
  "doc_type": "about",
  "doc_version": "4.6",
  "godot_version_tags": ["4.6"],
  "heading": "Introduction",
  "language_tags": ["gdscript", "csharp"],
  "metadata": {},
  "section_path": ["Introduction"],
  "source_file": "pages/about__introduction__344b3840.md",
  "source_sha256": "f6f475530882770c0c5d8e65102df587bc04d92fd761f96a0c596633f93d7f1d",
  "source_url": "https://docs.godotengine.org/en/stable/about/introduction.html",
  "symbol": "",
  "token_count": 165
}
```

</details>

<details>
<summary>5. docs_chunks:godot-stable:pages/tutorials__inputs__mouse_and_input_coordinates__73b315e9.md#section-0001</summary>

```json
{
  "_source_file": "pages/tutorials__inputs__mouse_and_input_coordinates__73b315e9.md",
  "_source_sha256": "cc2694f6aa20cb7c856f2e2bd5183f5a6dc0b3cb5b12089643063fe625eae4ba",
  "api_symbols": [
    "InputEventMouseButton",
    "InputEventMouseMotion",
    "Input.MOUSE_MODE_CAPTURED",
    "get_viewport",
    "get_visible_rect",
    "get_mouse_position"
  ],
  "chunk_id": "godot-stable:pages/tutorials__inputs__mouse_and_input_coordinates__73b315e9.md#section-0001",
  "code_blocks": [
    "func _input(event):\n    # Mouse in viewport coordinates.\n    if event is InputEventMouseButton:\n        print(\"Mouse Click/Unclick at: \", event.position)\n    elif event is InputEventMouseMotion:\n        print(\"Mouse Motion at: \", event.position)\n    # Print the size of the viewport.\n    print(\"Viewport Resolution is: \", get_viewport().get_visible_rect().size)",
    "public override void _Input(InputEvent @event)\n{\n    // Mouse in viewport coordinates.\n    if (@event is InputEventMouseButton eventMouseButton)\n    {\n        GD.Print(\"Mouse Click/Unclick at: \", eventMouseButton.Position);\n    }\n    else if (@event is InputEventMouseMotion eventMouseMotion)\n    {\n        GD.Print(\"Mouse Motion at: \", eventMouseMotion.Position);\n    }\n    // Print the size of the viewport.\n    GD.Print(\"Viewport Resolution is: \", GetViewport().GetVisibleRect().Size);\n}",
    "get_viewport().get_mouse_position()",
    "GetViewport().GetMousePosition();"
  ],
  "content": "The reason for this small tutorial is to clear up many common mistakes about input coordinates, obtaining mouse position and screen resolution, etc.\n\nUsing hardware coordinates makes sense in the case of writing complex UIs meant to run on PC, such as editors, MMOs, tools, etc. However, it does not make as much sense outside of that scope.\n\nGodot uses viewports to display content, and viewports can be scaled by several options (see Multiple resolutions tutorial). Use, then, the functions in nodes to obtain the mouse coordinates and viewport size, for example:\n\nAlternatively, it's possible to ask the viewport for the mouse position:\n\nNote\nWhen the mouse mode is set to Input.MOUSE_MODE_CAPTURED, the event.position value from InputEventMouseMotion is the center of the screen. Use event.relative instead of event.position and event.velocity to process mouse movement and position changes.\nWhen implementing features such as mouselook, it's recommended to use event.screen_relative and event.screen_velocity instead of event.relative and event.velocity so that mouse movement behaves the same across multiple resolutions.\n\nPrevious\nNext\nUser-contributed notes\nPlease read the User-contributed notes policy before submitting a comment.",
  "doc_type": "tutorial",
  "doc_version": "stable",
  "godot_version_tags": ["4.6", "stable"],
  "heading": "Mouse and input coordinates",
  "language_tags": ["gdscript", "csharp"],
  "metadata": {},
  "section_path": ["Input handling", "Mouse and input coordinates"],
  "source_file": "pages/tutorials__inputs__mouse_and_input_coordinates__73b315e9.md",
  "source_sha256": "cc2694f6aa20cb7c856f2e2bd5183f5a6dc0b3cb5b12089643063fe625eae4ba",
  "source_url": "https://docs.godotengine.org/en/stable/tutorials/inputs/mouse_and_input_coordinates.html",
  "symbol": "",
  "token_count": 380
}
```

</details>

## direct_sqlite_searches

### query_1

```sql
lower(source_api) = '_ready' OR lower(target_api) = '_ready'
```

```json
{
  "label": "exact _ready API mapping",
  "row_count": 1
}
```

<details>
<summary>query_1_row_1: godot3-to-4:ready</summary>

```json
{
  "metadata": {
    "record_id": "godot3-to-4:ready",
    "source_file": "pages/tutorials__scripting__overridable_functions__7640d322.md",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/overridable_functions.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "a9330b849a10af53860f8f95e3590407b11cf3d3e003ef21e17b2c3a9eef23c7",
    "archive_sha256": "a9330b849a10af53860f8f95e3590407b11cf3d3e003ef21e17b2c3a9eef23c7",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "b6393fea12f11988bd85bb6a84db392a18923e45d04b335bd982f259cef03f1d",
    "vector_bytes": 8192,
    "table_name": "api_mapping"
  },
  "raw_json": {
    "_source_file": "pages/tutorials__scripting__overridable_functions__7640d322.md",
    "_source_sha256": "a9330b849a10af53860f8f95e3590407b11cf3d3e003ef21e17b2c3a9eef23c7",
    "change_type": "rename_or_replacement",
    "confidence": "verified_from_docs",
    "evidence_chunk_ids": ["7640d322"],
    "godot_from": "3.x",
    "godot_to": "4.x",
    "mapping_id": "godot3-to-4:ready",
    "match_terms": ["_ready", "ready()"],
    "negative_patterns": ["_process", "_physics_process"],
    "notes": "Called once in a node's lifetime after _enter_tree(). Ensures all children have entered the scene tree first, allowing safe calls to get_node().",
    "source_api": "_ready",
    "source_file": "pages/tutorials__scripting__overridable_functions__7640d322.md",
    "source_sha256": "a9330b849a10af53860f8f95e3590407b11cf3d3e003ef21e17b2c3a9eef23c7",
    "target_api": "_ready"
  }
}
```

</details>

### query_2

```sql
EXISTS json_each(api_symbols) WHERE lower(value) = '_ready'
```

```json
{
  "label": "documents whose api_symbols contain _ready",
  "row_count": 10
}
```

<details>
<summary>query_2_row_1: godot-stable:pages/about__introduction__344b3840.md#section-0001</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/about__introduction__344b3840.md#section-0001",
    "source_file": "pages/about__introduction__344b3840.md",
    "source_url": "https://docs.godotengine.org/en/stable/about/introduction.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "f6f475530882770c0c5d8e65102df587bc04d92fd761f96a0c596633f93d7f1d",
    "archive_sha256": "f6f475530882770c0c5d8e65102df587bc04d92fd761f96a0c596633f93d7f1d",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "75fe0a8e3529f8571f5a88ad353700a81f7a52c128420ae2cb1144aa0d574ddb",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/about__introduction__344b3840.md",
    "_source_sha256": "f6f475530882770c0c5d8e65102df587bc04d92fd761f96a0c596633f93d7f1d",
    "api_symbols": ["_ready", "_Ready", "GD.Print", "print"],
    "chunk_id": "godot-stable:pages/about__introduction__344b3840.md#section-0001",
    "code_blocks": [
      "func _ready():\n    print(\"Hello world!\")",
      "public override void _Ready()\n{\n    GD.Print(\"Hello world!\");\n}"
    ],
    "content": "GDScript\nC#\nfunc _ready():\n    print(\"Hello world!\")\n\npublic override void _Ready()\n{\n    GD.Print(\"Hello world!\");\n}\n\nWelcome to the official documentation of Godot Engine, the free and open source community-driven 2D and 3D game engine! Behind this mouthful, you will find a powerful yet user-friendly tool that you can use to develop any kind of game, for any platform and with no usage restriction whatsoever.\nThis page gives a broad overview of the engine and of this documentation, so that you know where to start if you are a beginner or where to look if you need information on a specific feature.",
    "doc_type": "about",
    "doc_version": "4.6",
    "godot_version_tags": ["4.6"],
    "heading": "Introduction",
    "language_tags": ["gdscript", "csharp"],
    "metadata": {},
    "section_path": ["Introduction"],
    "source_file": "pages/about__introduction__344b3840.md",
    "source_sha256": "f6f475530882770c0c5d8e65102df587bc04d92fd761f96a0c596633f93d7f1d",
    "source_url": "https://docs.godotengine.org/en/stable/about/introduction.html",
    "symbol": "",
    "token_count": 165
  }
}
```

</details>

<details>
<summary>query_2_row_2: godot-stable:pages/tutorials__3d__procedural_geometry__arraymesh__1a9cb39a.md#section-0002</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/tutorials__3d__procedural_geometry__arraymesh__1a9cb39a.md#section-0002",
    "source_file": "pages/tutorials__3d__procedural_geometry__arraymesh__1a9cb39a.md",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/3d/procedural_geometry/arraymesh.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "b5b7e1569a5648f921fa06e0e16c2dd205796cd4bc7b9c117d43f09baa2a2e6b",
    "archive_sha256": "b5b7e1569a5648f921fa06e0e16c2dd205796cd4bc7b9c117d43f09baa2a2e6b",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "759cd38a64546502fc7d732a8dd71476eda72dc4357b66e3ae2333e6989e6f83",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/tutorials__3d__procedural_geometry__arraymesh__1a9cb39a.md",
    "_source_sha256": "b5b7e1569a5648f921fa06e0e16c2dd205796cd4bc7b9c117d43f09baa2a2e6b",
    "api_symbols": [
      "MeshInstance3D",
      "ArrayMesh",
      "_ready",
      "Mesh.ARRAY_MAX",
      "Mesh.ArrayType",
      "PackedVector3Array",
      "PackedVector2Array",
      "PackedInt32Array",
      "Mesh.ARRAY_VERTEX",
      "Mesh.ARRAY_TEX_UV",
      "Mesh.ARRAY_NORMAL",
      "Mesh.ARRAY_INDEX",
      "add_surface_from_arrays",
      "Mesh.PRIMITIVE_TRIANGLES",
      "ToArray",
      "Godot.Collections.Array"
    ],
    "chunk_id": "godot-stable:pages/tutorials__3d__procedural_geometry__arraymesh__1a9cb39a.md#section-0002",
    "code_blocks": [
      "var surface_array = []\nsurface_array.resize(Mesh.ARRAY_MAX)",
      "surfaceArray = [];\nsurfaceArray.Resize((int)Mesh.ArrayType.Max);",
      "var verts = PackedVector3Array()\nvar uvs = PackedVector2Array()\nvar normals = PackedVector3Array()\nvar indices = PackedInt32Array()",
      "List<Vector3> verts = [];\nList<Vector2> uvs = [];\nList<Vector3> normals = [];\nList<int> indices = [];",
      "surface_array[Mesh.ARRAY_VERTEX] = verts\nsurface_array[Mesh.ARRAY_TEX_UV] = uvs\nsurface_array[Mesh.ARRAY_NORMAL] = normals\nsurface_array[Mesh.ARRAY_INDEX] = indices\n# No blendshapes, lods, or compression used.\nmesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, surface_array)",
      "surfaceArray[(int)Mesh.ArrayType.Vertex] = verts.ToArray();\nsurfaceArray[(int)Mesh.ArrayType.TexUV] = uvs.ToArray();\nsurfaceArray[(int)Mesh.ArrayType.Normal] = normals.ToArray();\nsurfaceArray[(int)Mesh.ArrayType.Index] = indices.ToArray();\nvar arrMesh = Mesh as ArrayMesh;\nif (arrMesh != null) {\n    // No blendshapes, lods, or compression used.\n    arrMesh.AddSurfaceFromArrays(Mesh.PrimitiveType.Triangles, surfaceArray);\n}",
      "extends MeshInstance3D\nfunc _ready():\n    var surface_array = []\n    surface_array.resize(Mesh.ARRAY_MAX)\n    # PackedVector**Arrays for mesh construction.\n    var verts = PackedVector3Array()\n    var uvs = PackedVector2Array()\n    var normals = PackedVector3Array()\n    var indices = PackedInt32Array()\n    #######################################\n    ## Insert code here to generate mesh ##\n    #######################################\n    # Assign arrays to surface array.\n    surface_array[Mesh.ARRAY_VERTEX] = verts\n    surface_array[Mesh.ARRAY_TEX_UV] = uvs\n    surface_array[Mesh.ARRAY_NORMAL] = normals\n    surface_array[Mesh.ARRAY_INDEX] = indices\n    # Create mesh surface from mesh array.\n    # No blendshapes, lods, or compression used.\n    mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, surface_array)",
      "public partial class MyMeshInstance3D : MeshInstance3D {\n    public override void _Ready() {\n        Godot.Collections.Array surfaceArray = [];\n        surfaceArray.Resize((int)Mesh.ArrayType.Max);\n        // C# arrays cannot be resized or expanded, so use Lists to create geometry.\n        List<Vector3> verts = [];\n        List<Vector2> uvs = [];\n        List<Vector3> normals = [];\n        List<int> indices = [];\n        /***********************************\n        * Insert code here to generate mesh.\n        * *********************************/\n        // Convert Lists to arrays and assign to surface array\n        surfaceArray[(int)Mesh.ArrayType.Vertex] = verts.ToArray();\n        surfaceArray[(int)Mesh.ArrayType.TexUV] = uvs.ToArray();\n        surfaceArray[(int)Mesh.ArrayType.Normal] = normals.ToArray();\n        surfaceArray[(int)Mesh.ArrayType.Index] = indices.ToArray();\n        var arrMesh = Mesh as ArrayMesh;\n        if (arrMesh != null) {\n            // Create mesh surface from mesh array\n            // No blendshapes, lods, or compression used.\n            arrMesh.AddSurfaceFromArrays(Mesh.PrimitiveType.Triangles, surfaceArray);\n        }\n    }\n}"
    ],
    "content": "In the editor, create a MeshInstance3D and add an ArrayMesh to it in the Inspector. Normally, adding an ArrayMesh in the editor is not useful, but in this case it allows us to access the ArrayMesh from code without creating one. Next, add a script to the MeshInstance3D. Under _ready(), create a new Array. This will be the array that we keep our surface information in - it will hold all the arrays of data that the surface needs. Godot will expect it to be of size Mesh.ARRAY_MAX, so resize it accordingly. Next create the arrays for each data type you will use. Once you have filled your data arrays with your geometry you can create a mesh by adding each array to surface_array and then committing to the mesh. Note In this example, we used Mesh.PRIMITIVE_TRIANGLES, but you can use any primitive type available from mesh. Put together, the full code looks like:",
    "doc_type": "tutorial",
    "doc_version": "4.6",
    "godot_version_tags": ["4.6"],
    "heading": "Setting up the ArrayMesh",
    "language_tags": ["gdscript", "csharp"],
    "metadata": {},
    "section_path": [
      "3D",
      "Procedural geometry",
      "Using the ArrayMesh",
      "Setting up the ArrayMesh"
    ],
    "source_file": "pages/tutorials__3d__procedural_geometry__arraymesh__1a9cb39a.md",
    "source_sha256": "b5b7e1569a5648f921fa06e0e16c2dd205796cd4bc7b9c117d43f09baa2a2e6b",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/3d/procedural_geometry/arraymesh.html",
    "symbol": "ArrayMesh",
    "token_count": 460
  }
}
```

</details>

<details>
<summary>query_2_row_3: godot-stable:pages/tutorials__best_practices__godot_notifications__8ce5e686.md#section-0003</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/tutorials__best_practices__godot_notifications__8ce5e686.md#section-0003",
    "source_file": "pages/tutorials__best_practices__godot_notifications__8ce5e686.md",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/best_practices/godot_notifications.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "950533355669bc1defc3b2763ae795b0e67bc0aa673499b742b593a4775d99c5",
    "archive_sha256": "950533355669bc1defc3b2763ae795b0e67bc0aa673499b742b593a4775d99c5",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "7792b35d44520211937d2c4474695da42c2969e56fd2e701226ca00e4e1b3e13",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/tutorials__best_practices__godot_notifications__8ce5e686.md",
    "_source_sha256": "950533355669bc1defc3b2763ae795b0e67bc0aa673499b742b593a4775d99c5",
    "api_symbols": [
      "_init",
      "_enter_tree",
      "_ready",
      "Export",
      "PropertyInfo",
      "ClassDB",
      "Variant"
    ],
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
    "section_path": [
      "Best practices",
      "Godot notifications",
      "_init vs. initialization vs. export"
    ],
    "source_file": "pages/tutorials__best_practices__godot_notifications__8ce5e686.md",
    "source_sha256": "950533355669bc1defc3b2763ae795b0e67bc0aa673499b742b593a4775d99c5",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/best_practices/godot_notifications.html",
    "symbol": "",
    "token_count": 320
  }
}
```

</details>

<details>
<summary>query_2_row_4: godot-stable:pages/tutorials__best_practices__godot_notifications__8ce5e686.md#section-0004</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/tutorials__best_practices__godot_notifications__8ce5e686.md#section-0004",
    "source_file": "pages/tutorials__best_practices__godot_notifications__8ce5e686.md",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/best_practices/godot_notifications.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "950533355669bc1defc3b2763ae795b0e67bc0aa673499b742b593a4775d99c5",
    "archive_sha256": "950533355669bc1defc3b2763ae795b0e67bc0aa673499b742b593a4775d99c5",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "c91c5fa1b5e310905be192f40a3ce964642b600ff40e6ef9fd1d359aed8c9cb7",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/tutorials__best_practices__godot_notifications__8ce5e686.md",
    "_source_sha256": "950533355669bc1defc3b2763ae795b0e67bc0aa673499b742b593a4775d99c5",
    "api_symbols": [
      "_ready",
      "_enter_tree",
      "NOTIFICATION_PARENTED",
      "NOTIFICATION_UNPARENTED",
      "get_parent",
      "connect",
      "disconnect",
      "SceneTree"
    ],
    "chunk_id": "godot-stable:pages/tutorials__best_practices__godot_notifications__8ce5e686.md#section-0004",
    "code_blocks": [
      "extends Node\nvar parent_cache\nfunc connection_check():\n    return parent_cache.has_user_signal(\"interacted_with\")\nfunc _notification(what):\n    match what:\n        NOTIFICATION_PARENTED:\n            parent_cache = get_parent()\n            if connection_check():\n                parent_cache.interacted_with.connect(_on_parent_interacted_with)\n        NOTIFICATION_UNPARENTED:\n            if connection_check():\n                parent_cache.interacted_with.disconnect(_on_parent_interacted_with)\nfunc _on_parent_interacted_with():\n    print(\"I'm reacting to my parent's interaction!\")",
      "using Godot;\npublic partial class MyNode : Node\n{\n    private Node _parentCache;\n    public bool ConnectionCheck()\n    {\n        return _parentCache.HasUserSignal(\"InteractedWith\");\n    }\n    public override void _Notification(int what)\n    {\n        switch ((long)what)\n        {\n            case NotificationParented:\n                _parentCache = GetParent();\n                if (ConnectionCheck())\n                {\n                    _parentCache.Connect(\"InteractedWith\", Callable.From(OnParentInteractedWith));\n                }\n                break;\n            case NotificationUnparented:\n                if (ConnectionCheck())\n                {\n                    _parentCache.Disconnect(\"InteractedWith\", Callable.From(OnParentInteractedWith));\n                }\n                break;\n        }\n    }\n    private void OnParentInteractedWith()\n    {\n        GD.Print(\"I'm reacting to my parent's interaction!\");\n    }\n}",
      "using namespace godot;\nclass MyNode : public Node\n{\n    GDCLASS(MyNode, Node)\n    Node *parent_cache = nullptr;\n    void on_parent_interacted_with()\n    {\n        UtilityFunctions::print(\"I'm reacting to my parent's interaction!\");\n    }\npublic:\n    void connection_check()\n    {\n        return parent_cache->has_user_signal(\"interacted_with\");\n    }\n    void _notification(int p_what)\n    {\n        switch (p_what)\n        {\n            case NOTIFICATION_PARENTED:\n                parent_cache = get_parent();\n                if (connection_check())\n                {\n                    parent_cache->connect(\"interacted_with\", callable_mp(this, &MyNode::on_parent_interacted_with));\n                }\n                break;\n            case NOTIFICATION_UNPARENTED:\n                if (connection_check())\n                {\n                    parent_cache->disconnect(\"interacted_with\", callable_mp(this, &MyNode::on_parent_interacted_with));\n                }\n                break;\n        }\n    }\n};"
    ],
    "content": "When instantiating a scene connected to the first executed scene, Godot will instantiate nodes down the tree (making _init() calls) and build the tree going downwards from the root. This causes _enter_tree() calls to cascade down the tree. Once the tree is complete, leaf nodes call _ready. A node will call this method once all child nodes have finished calling theirs. This then causes a reverse cascade going up back to the tree's root.\nWhen instantiating a script or a standalone scene, nodes are not added to the SceneTree upon creation, so no _enter_tree() callbacks trigger. Instead, only the _init() call occurs. When the scene is added to the SceneTree, the _enter_tree() and _ready() calls occur.\nIf one needs to trigger behavior that occurs as nodes parent to another, regardless of whether it occurs as part of the main/active scene or not, one can use the PARENTED notification.\nFor example, here is a snippet that connects a node's method to a custom signal on the parent node without failing. Useful on data-centric nodes that one might create at runtime.",
    "doc_type": "tutorial",
    "doc_version": "stable",
    "godot_version_tags": ["4.6"],
    "heading": "_ready vs. _enter_tree vs. NOTIFICATION_PARENTED",
    "language_tags": ["gdscript", "csharp", "cpp"],
    "metadata": {
      "section_index": 4
    },
    "section_path": [
      "Best practices",
      "Godot notifications",
      "_ready vs. _enter_tree vs. NOTIFICATION_PARENTED"
    ],
    "source_file": "pages/tutorials__best_practices__godot_notifications__8ce5e686.md",
    "source_sha256": "950533355669bc1defc3b2763ae795b0e67bc0aa673499b742b593a4775d99c5",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/best_practices/godot_notifications.html",
    "symbol": "",
    "token_count": 360
  }
}
```

</details>

<details>
<summary>query_2_row_5: godot-stable:pages/tutorials__networking__http_request_class__e6178048.md#section-0005</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/tutorials__networking__http_request_class__e6178048.md#section-0005",
    "source_file": "pages/tutorials__networking__http_request_class__e6178048.md",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/networking/http_request_class.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "de48194bfae62913ec1bead6abeade4723577f92258ecdf203e387d1f8a91d89",
    "archive_sha256": "de48194bfae62913ec1bead6abeade4723577f92258ecdf203e387d1f8a91d89",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "a60574a1033f9129eacfb9ac0d60b227eaef42af641e96ab55ecbe8b76ea6a9a",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/tutorials__networking__http_request_class__e6178048.md",
    "_source_sha256": "de48194bfae62913ec1bead6abeade4723577f92258ecdf203e387d1f8a91d89",
    "api_symbols": [
      "_ready",
      "HTTPRequest",
      "request_completed",
      "connect",
      "request",
      "JSON",
      "parse_string",
      "get_string_from_utf8",
      "print",
      "name",
      "RESULT_SUCCESS",
      "RequestCompleted",
      "Request",
      "GetNode",
      "Json",
      "ParseString",
      "AsGodotDictionary",
      "GD",
      "Print"
    ],
    "chunk_id": "godot-stable:pages/tutorials__networking__http_request_class__e6178048.md#section-0005",
    "code_blocks": [
      "extends\nNode\nfunc\n_ready\n():\n$HTTPRequest\n.\nrequest_completed\n.\nconnect\n(\n_on_request_completed\n)\n$HTTPRequest\n.\nrequest\n(\n\"https://api.github.com/repos/godotengine/godot/releases/latest\"\n)\nfunc\n_on_request_completed\n(\nresult\n,\nresponse_code\n,\nheaders\n,\nbody\n):\nvar\njson\n=\nJSON\n.\nparse_string\n(\nbody\n.\nget_string_from_utf8\n())\nprint\n(\njson\n[\n\"name\"\n])",
      "using\nGodot\n;\nusing\nSystem.Text\n;\npublic\npartial\nclass\nMyNode\n:\nNode\n{\npublic\noverride\nvoid\n_Ready\n()\n{\nHttpRequest\nhttpRequest\n=\nGetNode\n<\nHttpRequest\n>\n(\n\"HTTPRequest\"\n);\nhttpRequest\n.\nRequestCompleted\n+=\nOnRequestCompleted\n;\nhttpRequest\n.\nRequest\n(\n\"https://api.github.com/repos/godotengine/godot/releases/latest\"\n);\n}\nprivate\nvoid\nOnRequestCompleted\n(\nlong\nresult\n,\nlong\nresponseCode\n,\nstring\n[]\nheaders\n,\nbyte\n[]\nbody\n)\n{\nGodot\n.\nCollections\n.\nDictionary\njson\n=\nJson\n.\nParseString\n(\nEncoding\n.\nUTF8\n.\nGetString\n(\nbody\n)).\nAsGodotDictionary\n();\nGD\n.\nPrint\n(\njson\n[\n\"name\"\n]);\n}\n}"
    ],
    "content": "When the project is started (so in\n_ready()\n), we're going to send an HTTP request\nto Github using our\nHTTPRequest\nnode,\nand once the request completes, we're going to parse the returned JSON data,\nlook for the\nname\nfield and print that to console.\nSave the script and the scene, and run the project.\nThe name of the most recent Godot release on Github should be printed to the output log.\nFor more information on parsing JSON, see the class references for\nJSON\n.\nNote that you may want to check whether the\nresult\nequals\nRESULT_SUCCESS\nand whether a JSON parsing error occurred, see the JSON class reference and\nHTTPRequest\nfor more.\nYou have to wait for a request to finish before sending another one.\nMaking multiple request at once requires you to have one node per request.\nA common strategy is to create and delete HTTPRequest nodes at runtime as necessary.",
    "doc_type": "tutorial",
    "doc_version": "stable",
    "godot_version_tags": [],
    "heading": "Scripting the request",
    "language_tags": ["gdscript", "csharp"],
    "metadata": {},
    "section_path": ["Making HTTP requests", "Scripting the request"],
    "source_file": "pages/tutorials__networking__http_request_class__e6178048.md",
    "source_sha256": "de48194bfae62913ec1bead6abeade4723577f92258ecdf203e387d1f8a91d89",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/networking/http_request_class.html",
    "symbol": "",
    "token_count": 248
  }
}
```

</details>

<details>
<summary>query_2_row_6: godot-stable:pages/tutorials__scripting__c_sharp__c_sharp_basics__c3627d22.md#section-0005</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/tutorials__scripting__c_sharp__c_sharp_basics__c3627d22.md#section-0005",
    "source_file": "pages/tutorials__scripting__c_sharp__c_sharp_basics__c3627d22.md",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/c_sharp/c_sharp_basics.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "98cbf3efaf7a83f892df56ac610a2b5dda314068be94d5d3df6e3b1f22998912",
    "archive_sha256": "98cbf3efaf7a83f892df56ac610a2b5dda314068be94d5d3df6e3b1f22998912",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "232758f950ee9f9a236827666c8b75fa815c3d94b72e504739204d59eaa86422",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/tutorials__scripting__c_sharp__c_sharp_basics__c3627d22.md",
    "_source_sha256": "98cbf3efaf7a83f892df56ac610a2b5dda314068be94d5d3df6e3b1f22998912",
    "api_symbols": ["Godot", "Node", "GD", "Print", "_Ready", "_Process"],
    "chunk_id": "godot-stable:pages/tutorials__scripting__c_sharp__c_sharp_basics__c3627d22.md#section-0005",
    "code_blocks": [
      "using Godot;\npublic partial class YourCustomClass : Node\n{\n    // Member variables here, example:\n    private int _a = 2;\n    private string _b = \"textvar\";\n    public override void _Ready()\n    {\n        // Called every time the node is added to the scene.\n        // Initialization here.\n        GD.Print(\"Hello from C# to Godot :)\");\n    }\n    public override void _Process(double delta)\n    {\n        // Called every frame. Delta is time since the last frame.\n        // Update game logic here.\n    }\n}"
    ],
    "content": "Here's a blank C# script with some comments to demonstrate how it works.\n\nAs you can see, functions normally in global scope in GDScript like Godot's print function are available in the GD static class which is part of the Godot namespace. For a full list of methods in the GD class, see the class reference pages for @GDScript and @GlobalScope.\n\nNote: Keep in mind that the class you wish to attach to your node should have the same name as the .cs file. Otherwise, you will get the following error: \"Cannot find class XXX for script res://XXX.cs\"",
    "doc_type": "tutorial",
    "doc_version": "stable",
    "godot_version_tags": [],
    "heading": "Example",
    "language_tags": ["csharp"],
    "metadata": {},
    "section_path": ["C# basics", "Example"],
    "source_file": "pages/tutorials__scripting__c_sharp__c_sharp_basics__c3627d22.md",
    "source_sha256": "98cbf3efaf7a83f892df56ac610a2b5dda314068be94d5d3df6e3b1f22998912",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/c_sharp/c_sharp_basics.html",
    "symbol": "",
    "token_count": 175
  }
}
```

</details>

<details>
<summary>query_2_row_7: godot-stable:pages/tutorials__scripting__c_sharp__c_sharp_basics__c3627d22.md#section-0006</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/tutorials__scripting__c_sharp__c_sharp_basics__c3627d22.md#section-0006",
    "source_file": "pages/tutorials__scripting__c_sharp__c_sharp_basics__c3627d22.md",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/c_sharp/c_sharp_basics.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "98cbf3efaf7a83f892df56ac610a2b5dda314068be94d5d3df6e3b1f22998912",
    "archive_sha256": "98cbf3efaf7a83f892df56ac610a2b5dda314068be94d5d3df6e3b1f22998912",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "921b6a2ac395edaa8abc02803f2438f2415968702818c3bd41421ff451f47236",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/tutorials__scripting__c_sharp__c_sharp_basics__c3627d22.md",
    "_source_sha256": "98cbf3efaf7a83f892df56ac610a2b5dda314068be94d5d3df6e3b1f22998912",
    "api_symbols": ["Node2D", "Position", "Vector2", "_Ready"],
    "chunk_id": "godot-stable:pages/tutorials__scripting__c_sharp__c_sharp_basics__c3627d22.md#section-0006",
    "code_blocks": [
      "public partial class MyNode2D : Node2D\n{\n    public override void _Ready()\n    {\n        Position.X = 100.0f; // CS1612: Cannot modify the return value of 'Node2D.Position' because it is not a variable.\n    }\n}",
      "var newPosition = Position;\nnewPosition.X = 100.0f;\nPosition = newPosition;",
      "Position = Position with { X = 100.0f };"
    ],
    "content": "You might encounter the following error when trying to modify some values in Godot objects, e.g. when trying to change the X coordinate of a Node2D:\n\nThis is perfectly normal. Structs (in this example, a Vector2) in C# are copied on assignment, meaning that when you retrieve such an object from a property or an indexer, you get a copy of it, not the object itself. Modifying said copy without reassigning it afterwards won't achieve anything.\n\nThe workaround is simple: retrieve the entire struct, modify the value you want to modify, and reassign the property.\n\nSince C# 10, it is also possible to use with expressions on structs, allowing you to do the same thing in a single line.\n\nYou can read more about this error on the C# language reference.",
    "doc_type": "tutorial",
    "doc_version": "stable",
    "godot_version_tags": [],
    "heading": "Common pitfalls",
    "language_tags": ["csharp"],
    "metadata": {},
    "section_path": ["C# basics", "Common pitfalls"],
    "source_file": "pages/tutorials__scripting__c_sharp__c_sharp_basics__c3627d22.md",
    "source_sha256": "98cbf3efaf7a83f892df56ac610a2b5dda314068be94d5d3df6e3b1f22998912",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/c_sharp/c_sharp_basics.html",
    "symbol": "",
    "token_count": 210
  }
}
```

</details>

<details>
<summary>query_2_row_8: godot-stable:pages/tutorials__scripting__c_sharp__c_sharp_features__d52de6cb.md#section-0003</summary>

````json
{
  "metadata": {
    "record_id": "godot-stable:pages/tutorials__scripting__c_sharp__c_sharp_features__d52de6cb.md#section-0003",
    "source_file": "pages/tutorials__scripting__c_sharp__c_sharp_features__d52de6cb.md",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/c_sharp/c_sharp_features.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "bc52cd3990b9ce0a6362b7d876208c41f5981ff0bddb356f412828c7448f2fd4",
    "archive_sha256": "bc52cd3990b9ce0a6362b7d876208c41f5981ff0bddb356f412828c7448f2fd4",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "73d554dea41cbe573f683462f7518f848a6534f471f6416f3df4fb24d5032f7f",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/tutorials__scripting__c_sharp__c_sharp_features__d52de6cb.md",
    "_source_sha256": "bc52cd3990b9ce0a6362b7d876208c41f5981ff0bddb356f412828c7448f2fd4",
    "api_symbols": [
      "_Ready",
      "SpawnSimpleObjects",
      "SpawnComplexObjects",
      "MyPlatformPrinter",
      "GD",
      "Print",
      "NotSupportedException",
      "GodotFloat64",
      "OS",
      "get_name"
    ],
    "chunk_id": "godot-stable:pages/tutorials__scripting__c_sharp__c_sharp_features__d52de6cb.md#section-0003",
    "code_blocks": [
      "public override void _Ready() {\n#if (GODOT_MOBILE || GODOT_WEB)\n    // Use simple objects when running on less powerful systems.\n    SpawnSimpleObjects();\n#else\n    SpawnComplexObjects();\n#endif\n}",
      "public void MyPlatformPrinter() {\n#if GODOT\n    GD.Print(\"This is Godot.\");\n#elif UNITY_5_3_OR_NEWER\n    print(\"This is Unity.\");\n#else\n    throw new NotSupportedException(\"Only Godot and Unity are supported.\");\n#endif\n}",
      "public void UseCoolFeature() {\n#if GODOT4_3_OR_GREATER || GODOT4_2_2_OR_GREATER\n    // Use CoolFeature, that was added to Godot in 4.3 and cherry-picked into 4.2.2, here.\n#else\n    // Use a workaround for the absence of CoolFeature here.\n#endif\n}"
    ],
    "content": "Preprocessor defines\n\nGodot has a set of defines that allow you to change your C# code depending on the environment you are compiling to.\n\nExamples\n\nFor example, you can change code based on the platform:\n\n```csharp\npublic override void _Ready() {\n#if (GODOT_MOBILE || GODOT_WEB)\n    // Use simple objects when running on less powerful systems.\n    SpawnSimpleObjects();\n#else\n    SpawnComplexObjects();\n#endif\n}\n```\n\nOr you can detect which engine your code is in, useful for making cross-engine libraries:\n\n```csharp\npublic void MyPlatformPrinter() {\n#if GODOT\n    GD.Print(\"This is Godot.\");\n#elif UNITY_5_3_OR_NEWER\n    print(\"This is Unity.\");\n#else\n    throw new NotSupportedException(\"Only Godot and Unity are supported.\");\n#endif\n}\n```\n\nOr you can write scripts that target multiple Godot versions and take advantage of features that are only available on some of those versions:\n\n```csharp\npublic void UseCoolFeature() {\n#if GODOT4_3_OR_GREATER || GODOT4_2_2_OR_GREATER\n    // Use CoolFeature, that was added to Godot in 4.3 and cherry-picked into 4.2.2, here.\n#else\n    // Use a workaround for the absence of CoolFeature here.\n#endif\n}\n```\n\nFull list of defines\n\nGODOT is always defined for Godot projects.\nTOOLS is defined when building with the Debug configuration (editor and editor player).\nGODOT_REAL_T_IS_DOUBLE is defined when the GodotFloat64 property is set to true.\nOne of GODOT_LINUXBSD, GODOT_WINDOWS, GODOT_OSX, GODOT_ANDROID, GODOT_IOS, GODOT_WEB depending on the OS. These names may change in the future.\nThese are created from the get_name() method of the OS singleton, but not every possible OS the method returns is an OS that Godot with .NET runs on.\nGODOTX, GODOTX_Y, GODOTX_Y_Z, GODOTx_OR_GREATER, GODOTX_y_OR_GREATER, and GODOTX_Y_z_OR_GREATER, where X, Y, and Z are replaced by the current major, minor and patch version of Godot. x, y, and z are replaced by all values from 0 to the current version number for that component.\nNote: These defines were first added in Godot 4.0.4 and 4.1. Version defines for prior versions do not exist, regardless of the current Godot version.\nFor example: Godot 4.0.5 defines GODOT4, GODOT4_OR_GREATER, GODOT4_0, GODOT4_0_OR_GREATER, GODOT4_0_5, GODOT4_0_4_OR_GREATER, and GODOT4_0_5_OR_GREATER. Godot 4.3.2 defines GODOT4, GODOT4_OR_GREATER, GODOT4_3, GODOT4_0_OR_GREATER, GODOT4_1_OR_GREATER, GODOT4_2_OR_GREATER, GODOT4_3_OR_GREATER, GODOT4_3_2, GODOT4_3_0_OR_GREATER, GODOT4_3_1_OR_GREATER, and GODOT4_3_2_OR_GREATER.\nWhen exporting, the following may also be defined depending on the export features:\nOne of GODOT_PC, GODOT_MOBILE, or GODOT_WEB depending on the platform type.\nOne of GODOT_WINDOWS, GODOT_LINUXBSD, GODOT_MACOS, GODOT_ANDROID, GODOT_IOS, or GODOT_WEB depending on the platform.\nTo see an example project, see the OS testing demo: https://github.com/godotengine/godot-demo-projects/tree/master/misc/os_test",
    "doc_type": "tutorial",
    "doc_version": "stable",
    "godot_version_tags": ["4.6", "4.0.4", "4.1", "4.0.5", "4.3.2"],
    "heading": "Preprocessor defines",
    "language_tags": ["csharp"],
    "metadata": {},
    "section_path": ["Scripting", "C#/.NET", "C# language features"],
    "source_file": "pages/tutorials__scripting__c_sharp__c_sharp_features__d52de6cb.md",
    "source_sha256": "bc52cd3990b9ce0a6362b7d876208c41f5981ff0bddb356f412828c7448f2fd4",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/c_sharp/c_sharp_features.html",
    "symbol": "",
    "token_count": 280
  }
}
````

</details>

<details>
<summary>query_2_row_9: godot-stable:pages/tutorials__scripting__creating_script_templates__d0be046d#section-0003</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/tutorials__scripting__creating_script_templates__d0be046d#section-0003",
    "source_file": "pages/tutorials__scripting__creating_script_templates__d0be046d.md",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/creating_script_templates.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "d107814274aff089fe6387b6cdb6e3a20e3c8d42ee07d8652401e13bdb7475f9",
    "archive_sha256": "d107814274aff089fe6387b6cdb6e3a20e3c8d42ee07d8652401e13bdb7475f9",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "e1f2704a92dc9bce21fd2cc3eaabb39f95dd510bf05a498f6faf309d3078162a",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/tutorials__scripting__creating_script_templates__d0be046d.md",
    "_source_sha256": "d107814274aff089fe6387b6cdb6e3a20e3c8d42ee07d8652401e13bdb7475f9",
    "api_symbols": [
      "Node",
      "CharacterBody2D",
      "CharacterBody3D",
      "EditorPlugin",
      "_BINDINGS_NAMESPACE_",
      "_CLASS_",
      "_CLASS_SNAKE_CASE_",
      "_BASE_",
      "_TS_",
      "_Ready",
      "_Process"
    ],
    "chunk_id": "godot-stable:pages/tutorials__scripting__creating_script_templates__d0be046d#section-0003",
    "code_blocks": [
      "# meta-description: Base template for Node with default Godot cycle methods\nextends _BASE_\n# Called when the node enters the scene tree for the first time.\nfunc _ready() -> void:\n    pass\n# Replace with function body.\n# Called every frame. 'delta' is the elapsed time since the previous frame.\nfunc _process(delta: float) -> void:\n    pass",
      "// meta-description: Base template for Node with default Godot cycle methods\nusing _BINDINGS_NAMESPACE_;\nusing System;\npublic partial class _CLASS_ : _BASE_\n{\n    // Called when the node enters the scene tree for the first time.\n    public override void _Ready()\n    {\n    }\n    // Called every frame. 'delta' is the elapsed time since the previous frame.\n    public override void _Process(double delta)\n    {\n    }\n}"
    ],
    "content": "To override the default template, create a custom template at editor or project level inside a Node directory (or a more specific type, if only a subtype wants to be overridden) and start the file with the meta-default: true header. Only one template can be set as default at the same time for the same node type. The Default templates for basic Nodes, for both GDScript and C#, are shown here so you can use these as the base for creating other templates. The Godot editor provides a set of useful built-in node-specific templates, such as basic_movement for both CharacterBody2D and CharacterBody3D and plugin for EditorPlugin. List of template placeholders. The following describes the complete list of built-in template placeholders which are currently implemented. Base placeholders. Placeholder Description _BINDINGS_NAMESPACE_ The name of the Godot namespace (used in C# only). _CLASS_ The name of the new class. _CLASS_SNAKE_CASE_ The name of the new class as snake_case (used in GDScript only). _BASE_ The base type a new script inherits from. _TS_ Indentation placeholder. The exact type and number of whitespace characters used for indentation is determined by the text_editor/indent/type and text_editor/indent/size settings in the EditorSettings respectively. Can be overridden by the meta-space-indent header on the template. Type placeholders. There used to be, in Godot 3.x, placeholders for GDScript type hints that would get replaced whenever a template was used to create a new script, such as: %INT_TYPE%, %STRING_TYPE%, %FLOAT_TYPE% or %VOID_RETURN%. The placeholders no longer work for Godot 4.x, but if the setting text_editor/completion/add_type_hints from EditorSettings is disabled, type hints for parameters and return types will be automatically removed for a few base types: int String Array[String] float void := will be transformed into = Previous Next User-contributed notes Please read the User-contributed notes policy before submitting a comment.",
    "doc_type": "tutorial",
    "doc_version": "4.6",
    "godot_version_tags": ["4.6"],
    "heading": "Default template",
    "language_tags": ["gdscript", "csharp"],
    "metadata": {},
    "section_path": ["Default template"],
    "source_file": "pages/tutorials__scripting__creating_script_templates__d0be046d.md",
    "source_sha256": "d107814274aff089fe6387b6cdb6e3a20e3c8d42ee07d8652401e13bdb7475f9",
    "source_url": "https://docs.godotengine.org/en/stable/tutorials/scripting/creating_script_templates.html",
    "symbol": "",
    "token_count": 315
  }
}
```

</details>

<details>
<summary>query_2_row_10: godot-stable:pages/tutorials__scripting__overridable_functions__7640d322.md#section-0001</summary>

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

## raw_artifacts

- [repository exception retrieval JSON](../../../outputs/source-flow-reports/2026-08-03-repository-exception-retrieval.json)
- [full repository retrieval JSON](../../../outputs/source-flow-reports/2026-08-03-first-person-starter-full-retrieval.json)
