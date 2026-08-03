# 2026-08-03 Game Template SQLite raw 검색 보고서

## execution_record

```json
{
  "repository": "Maaack/Godot-Game-Template",
  "commit": "f1c814420ff38266348262b1e68d4662793b39d1",
  "license": "MIT",
  "status": "incomplete",
  "scope": "selected_files",
  "bucket_file_count": null,
  "processed_source_files": 2,
  "excluded_files": [],
  "source_files": [
    "addons/maaacks_game_template/base/nodes/menus/main_menu/main_menu.gd",
    "scenes/game/scripts/game_timer.gd"
  ],
  "execution": {
    "processedFiles": 2,
    "processedChunks": 37,
    "astChunks": 37,
    "directChunks": 0,
    "uniqueSqliteCandidates": 114,
    "validation": {
      "status": "not_run"
    }
  }
}
```

## source_files

| index | path                                                                   |
| ----: | ---------------------------------------------------------------------- |
|     1 | `addons/maaacks_game_template/base/nodes/menus/main_menu/main_menu.gd` |
|     2 | `scenes/game/scripts/game_timer.gd`                                    |

## exception_chunk_raw

```json
{
  "chunkKind": "function",
  "chunkText": "func get_game_scene_path() -> String:\n\tif game_scene_path.is_empty():\n\t\treturn AppConfig.game_scene_path\n\treturn game_scene_path",
  "lineRange": "L035-L038",
  "sourceFile": "addons/maaacks_game_template/base/nodes/menus/main_menu/main_menu.gd"
}
```

## retrieval_result_index

| final_rank | table         | record_id                                                                             | sources         | ranks                                                                    | scores                                                                                                           | sqlite_audit                                                                   |
| ---------: | ------------- | ------------------------------------------------------------------------------------- | --------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
|          1 | `docs_chunks` | `godot-stable:pages/tutorials__io__data_paths__e11df47b.md#section-0002`              | `["embedding"]` | `{   "bm25": null,   "embedding": 5,   "reranker": 1,   "union": 25 }`   | `{   "bm25": null,   "embedding": 0.3673775348961802,   "fusion": 0.015384615384615385,   "reranker": 8.53125 }` | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          2 | `docs_chunks` | `godot-stable:pages/tutorials__io__data_paths__e11df47b.md#section-0001`              | `["embedding"]` | `{   "bm25": null,   "embedding": 26,   "reranker": 2,   "union": 55 }`  | `{   "bm25": null,   "embedding": 0.3198983142873743,   "fusion": 0.011764705882352941,   "reranker": 5.6875 }`  | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          3 | `docs_chunks` | `godot-stable:pages/classes__class_editorexportplugin__df5c5041.md#section-0003`      | `[]`            | `{   "bm25": 3,   "embedding": null,   "reranker": 3,   "union": null }` | `{   "bm25": 21.03574021298664,   "embedding": null,   "fusion": null,   "reranker": null }`                     | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          4 | `docs_chunks` | `godot-stable:pages/classes__class_configfile__a8857a8c.md#section-0001`              | `[]`            | `{   "bm25": 2,   "embedding": null,   "reranker": 4,   "union": null }` | `{   "bm25": 22.271812946714917,   "embedding": null,   "fusion": null,   "reranker": null }`                    | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |
|          5 | `docs_chunks` | `godot-stable:pages/classes__class_multiplayerapiextension__7949aa03.md#section-0001` | `[]`            | `{   "bm25": 1,   "embedding": null,   "reranker": 5,   "union": null }` | `{   "bm25": 29.058389258469536,   "embedding": null,   "fusion": null,   "reranker": null }`                    | `{   "exists": true,   "provenanceVerified": true,   "rawJsonMatches": true }` |

## retrieval_db_raw_json

<details>
<summary>1. docs_chunks:godot-stable:pages/tutorials__io__data_paths__e11df47b.md#section-0002</summary>

```json
{
  "_source_file": "pages/tutorials__io__data_paths__e11df47b.md",
  "_source_sha256": "64a095f9767cda57dfa26445d20783fa64b9f49f78c356c3045785d79180015f",
  "api_symbols": [
    "String.filecasecmp_to",
    "String.filenocasecmp_to",
    "String.get_base_dir",
    "String.get_basename",
    "String.get_extension",
    "String.get_file",
    "String.is_absolute_path",
    "String.is_relative_path",
    "String.is_valid_filename",
    "String.path_join",
    "String.simplify_path",
    "String.validate_filename"
  ],
  "chunk_id": "godot-stable:pages/tutorials__io__data_paths__e11df47b.md#section-0002",
  "code_blocks": [
    "C:/Projects/Game",
    "String.filecasecmp_to()",
    "String.filenocasecmp_to()",
    "String.get_base_dir()",
    "String.get_basename()",
    "String.get_extension()",
    "String.get_file()",
    "String.is_absolute_path()",
    "String.is_relative_path()",
    "String.is_valid_filename()",
    "String.path_join()",
    "String.simplify_path()",
    "String.validate_filename()"
  ],
  "content": "To make supporting multiple platforms easier, Godot uses UNIX-style path separators (forward slash /). These work on all platforms, including Windows. Instead of writing paths like C:\\Projects\\Game, in Godot, you should write C:/Projects/Game. Windows-style path separators (backward slash \\) are also supported in some path-related methods, but they need to be doubled (\\\\), as \\ is normally used as an escape for characters with a special meaning. This makes it possible to work with paths returned by other Windows applications. We still recommend using only forward slashes in your own code to guarantee that everything will work as intended. Tip: The String class offers over a dozen methods to work with strings that represent file paths: String.filecasecmp_to(), String.filenocasecmp_to(), String.get_base_dir(), String.get_basename(), String.get_extension(), String.get_file(), String.is_absolute_path(), String.is_relative_path(), String.is_valid_filename(), String.path_join(), String.simplify_path(), String.validate_filename()",
  "doc_type": "tutorial",
  "doc_version": "stable",
  "godot_version_tags": [],
  "heading": "Path separators",
  "language_tags": ["gdscript"],
  "metadata": {},
  "section_path": ["File paths in Godot projects", "Path separators"],
  "source_file": "pages/tutorials__io__data_paths__e11df47b.md",
  "source_sha256": "64a095f9767cda57dfa26445d20783fa64b9f49f78c356c3045785d79180015f",
  "source_url": "https://docs.godotengine.org/en/stable/tutorials/io/data_paths.html",
  "symbol": "",
  "token_count": 145
}
```

</details>

<details>
<summary>2. docs_chunks:godot-stable:pages/tutorials__io__data_paths__e11df47b.md#section-0001</summary>

```json
{
  "_source_file": "pages/tutorials__io__data_paths__e11df47b.md",
  "_source_sha256": "64a095f9767cda57dfa26445d20783fa64b9f49f78c356c3045785d79180015f",
  "api_symbols": [],
  "chunk_id": "godot-stable:pages/tutorials__io__data_paths__e11df47b.md#section-0001",
  "code_blocks": [],
  "content": "This page explains how file paths work inside Godot projects. You will learn how access paths in your projects using the res:// and user:// notations, and where Godot stores project and editor files on your and your users' systems.",
  "doc_type": "tutorial",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "File paths in Godot projects",
  "language_tags": [],
  "metadata": {},
  "section_path": ["File paths in Godot projects"],
  "source_file": "pages/tutorials__io__data_paths__e11df47b.md",
  "source_sha256": "64a095f9767cda57dfa26445d20783fa64b9f49f78c356c3045785d79180015f",
  "source_url": "https://docs.godotengine.org/en/stable/tutorials/io/data_paths.html",
  "symbol": "",
  "token_count": 48
}
```

</details>

<details>
<summary>3. docs_chunks:godot-stable:pages/classes__class_editorexportplugin__df5c5041.md#section-0003</summary>

```json
{
  "_source_file": "pages/classes__class_editorexportplugin__df5c5041.md",
  "_source_sha256": "11adefd4f8ab164fd441bcbba5489211528d8dda423ea804048044573505c9df",
  "api_symbols": [
    "EditorExportPlugin",
    "EditorExportPlatformPC",
    "Dictionary",
    "String",
    "bool",
    "PackedStringArray",
    "skip()"
  ],
  "chunk_id": "godot-stable:pages/classes__class_editorexportplugin__df5c5041.md#section-0003",
  "code_blocks": [
    "class MyExportPlugin extends EditorExportPlugin :\nfunc _get_name() -> String :\nreturn \"MyExportPlugin\"\nfunc _supports_platform(platform) -> bool :\nif platform is EditorExportPlatformPC :\n# Run on all desktop platforms including Windows, MacOS and Linux.\nreturn true\nreturn false\nfunc _get_export_options_overrides(platform) -> Dictionary :\n# Override \"Embed PCK\" to always be enabled.\nreturn {\n\"binary_format/embed_pck\" : true,\n}"
  ],
  "content": "bool _begin_customize_resources(platform: EditorExportPlatform, features: PackedStringArray) virtual const\nReturn true if this plugin will customize resources based on the platform and features used. When enabled, _get_customization_configuration_hash() and _customize_resource() will be called and must be implemented.\nbool _begin_customize_scenes(platform: EditorExportPlatform, features: PackedStringArray) virtual const\nReturn true if this plugin will customize scenes based on the platform and features used. When enabled, _get_customization_configuration_hash() and _customize_scene() will be called and must be implemented. Note: _customize_scene() will only be called for scenes that have been modified since the last export.\nResource _customize_resource(resource: Resource, path: String) virtual required\nCustomize a resource. If changes are made to it, return the same or a new resource. Otherwise, return null. When a new resource is returned, resource will be replaced by a copy of the new resource. The path argument is only used when customizing an actual file, otherwise this means that this resource is part of another one and it will be empty. Implementing this method is required if _begin_customize_resources() returns true.\nvoid _export_begin(features: PackedStringArray, is_debug: bool, path: String, flags: int) virtual\nVirtual method to be overridden by the user. It is called when the export starts and provides all information about the export. features is the list of features for the export, is_debug is true for debug builds, path is the target path for the exported project. flags is only used when running a runnable profile, e.g. when using native run on Android.\nvoid _export_file(path: String, type: String, features: PackedStringArray) virtual\nVirtual method to be overridden by the user. Called for each exported file before _customize_resource() and _customize_scene(). The arguments can be used to identify the file. path is the path of the file, type is the Resource represented by the file (e.g. PackedScene), and features is the list of features for the export. Calling skip() inside this callback will make the file not included in the export.",
  "doc_type": "class_reference",
  "doc_version": "4.6",
  "godot_version_tags": ["4.6"],
  "heading": "Method Descriptions",
  "language_tags": ["gdscript"],
  "metadata": {},
  "section_path": ["EditorExportPlugin", "Method Descriptions"],
  "source_file": "pages/classes__class_editorexportplugin__df5c5041.md",
  "source_sha256": "11adefd4f8ab164fd441bcbba5489211528d8dda423ea804048044573505c9df",
  "source_url": "https://docs.godotengine.org/en/stable/classes/class_editorexportplugin.html",
  "symbol": "EditorExportPlugin",
  "token_count": 490
}
```

</details>

<details>
<summary>4. docs_chunks:godot-stable:pages/classes__class_configfile__a8857a8c.md#section-0001</summary>

```json
{
  "_source_file": "pages/classes__class_configfile__a8857a8c.md",
  "_source_sha256": "ca74568cc66b4ff25f9ae09edc453dcc9236fa0a69302ad2ffdb78bec28e8122",
  "api_symbols": [
    "ConfigFile",
    "RefCounted",
    "Variant",
    "String",
    "PackedStringArray",
    "Error",
    "OK"
  ],
  "chunk_id": "godot-stable:pages/classes__class_configfile__a8857a8c.md#section-0001",
  "code_blocks": [
    "# Create new ConfigFile object.\nvar config = ConfigFile.new()\n# Store some values.\nconfig.set_value(\"Player1\", \"player_name\", \"Steve\")\nconfig.set_value(\"Player1\", \"best_score\", 10)\nconfig.set_value(\"Player2\", \"player_name\", \"V3geta\")\nconfig.set_value(\"Player2\", \"best_score\", 9001)\n# Save it to a file (overwrite if already exists).\nconfig.save(\"user://scores.cfg\")",
    "// Create new ConfigFile object.\nvar config = new ConfigFile();\n// Store some values.\nconfig.SetValue(\"Player1\", \"player_name\", \"Steve\");\nconfig.SetValue(\"Player1\", \"best_score\", 10);\nconfig.SetValue(\"Player2\", \"player_name\", \"V3geta\");\nconfig.SetValue(\"Player2\", \"best_score\", 9001);\n// Save it to a file (overwrite if already exists).\nconfig.Save(\"user://scores.cfg\");",
    "var score_data = {}\nvar config = ConfigFile.new()\n# Load data from a file.\nvar err = config.load(\"user://scores.cfg\")\n# If the file didn't load, ignore it.\nif err != OK:\n    return\n# Iterate over all sections.\nfor player in config.get_sections():\n    # Fetch the data for each section.\n    var player_name = config.get_value(player, \"player_name\")\n    var player_score = config.get_value(player, \"best_score\")\n    score_data[player_name] = player_score",
    "var score_data = new Godot.Collections.Dictionary();\nvar config = new ConfigFile();\n// Load data from a file.\nError err = config.Load(\"user://scores.cfg\");\n// If the file didn't load, ignore it.\nif (err != Error.Ok) {\n    return;\n}\n// Iterate over all sections.\nforeach (String player in config.GetSections()) {\n    // Fetch the data for each section.\n    var player_name = (String)config.GetValue(player, \"player_name\");\n    var player_score = (int)config.GetValue(player, \"best_score\");\n    score_data[player_name] = player_score;\n}"
  ],
  "content": "Godot Engine 4.6 documentation in English. All classes. ConfigFile. Inherits: RefCounted. Helper class to handle INI-style files. Description: This helper class can be used to store Variant values on the filesystem using INI-style formatting. The stored values are identified by a section and a key: [section] some_key=42 string_example=\"Hello World3D!\" a_vector=Vector3(1, 0, 2). The stored data can be saved to or parsed from a file, though ConfigFile objects can also be used directly without accessing the filesystem. The following example shows how to create a simple ConfigFile and save it on disc: [Code examples]. This example shows how the above file could be loaded: [Code examples]. Any operation that mutates the ConfigFile such as set_value(), clear(), or erase_section(), only changes what is loaded in memory. If you want to write the change to a file, you have to save the changes with save(), save_encrypted(), or save_encrypted_pass(). Keep in mind that section and property names can't contain spaces. Anything after a space will be ignored on save and on load. ConfigFiles can also contain manually written comment lines starting with a semicolon (;). Those lines will be ignored when parsing the file. Note that comments will be lost when saving the ConfigFile. This can still be useful for dedicated server configuration files, which are typically never overwritten without explicit user action. Note: The file extension given to a ConfigFile does not have any impact on its formatting or behavior. By convention, the .cfg extension is used here, but any other extension such as .ini is also valid. Since neither .cfg nor .ini are standardized, Godot's ConfigFile formatting may differ from files written by other programs. Methods: void clear(), String encode_to_text() const, void erase_section(section: String), void erase_section_key(section: String, key: String), PackedStringArray get_section_keys(section: String) const, PackedStringArray get_sections() const, Variant get_value(section: String, key: String, default: Variant = null) const, bool has_section(section: String) const, bool has_section_key(section: String, key: String) const, Error load(path: String), Error load_encrypted(path: String, key: PackedByteArray), Error load_encrypted_pass(path: String, password: String), Error parse(data: String), Error save(path: String), Error save_encrypted(path: String, key: PackedByteArray), Error save_encrypted_pass(path: String, password: String), void set_value(section: String, key: String, value: Variant). Method Descriptions: clear() - Removes the entire contents of the config. encode_to_text() const - Obtain the text version of this config file (the same text that would be written to a file). erase_section(section: String) - Deletes the specified section along with all the key-value pairs inside. Raises an error if the section does not exist. erase_section_key(section: String, key: String) - Deletes the specified key in a section. Raises an error if either the section or the key do not exist. get_section_keys(section: String) const - Returns an array of all defined key identifiers in the specified section. Raises an error and returns an empty array if the section does not exist. get_sections() const - Returns an array of all defined section identifiers. get_value(section: String, key: String, default: Variant = null) const - Returns the current value for the specified section and key. If either the section or the key do not exist, the method returns the fallback default value. If default is not specified or set to null, an error is also raised. has_section(section: String) const - Returns true if the specified section exists. has_section_key(section: String, key: String) const - Returns true if the specified section-key pair exists. load(path: String) - Loads the config file specified as a parameter. The file's contents are parsed and loaded in the ConfigFile object which the method was called on. Returns OK on success, or one of the other Error values if the operation failed. load_encrypted(path: String, key: PackedByteArray) - Loads the encrypted config file specified as a parameter, using the provided key to decrypt it. The file's contents are parsed and loaded in the ConfigFile object which the method was called on. Returns OK on success, or one of the other Error values if the operation failed. load_encrypted_pass(path: String, password: String) - Loads the encrypted config file specified as a parameter, using the provided password to decrypt it. The file's contents are parsed and loaded in the ConfigFile object which the method was called on. Returns OK on success, or one of the other Error values if the operation failed. parse(data: String) - Parses the passed string as the contents of a config file. The string is parsed and loaded in the ConfigFile object which the method was called on. Returns OK on success, or one of the other Error values if the operation failed. save(path: String) - Saves the contents of the ConfigFile object to the file specified as a parameter. The output file uses an INI-style structure. Returns OK on success, or one of the other Error values if the operation failed. save_encrypted(path: String, key: PackedByteArray) - Saves the contents of the ConfigFile object to the AES-256 encrypted file specified as a parameter, using the provided key to encrypt it. The output file uses an INI-style structure. Returns OK on success, or one of the other Error values if the operation failed. save_encrypted_pass(path: String, password: String) - Saves the contents of the ConfigFile object to the AES-256 encrypted file specified as a parameter, using the provided password to encrypt it. The output file uses an INI-style structure. Returns OK on success, or one of the other Error values if the operation failed. set_value(section: String, key: String, value: Variant) - Assigns a value to the specified key of the specified section. If either the section or the key do not exist, they are created. Passing a null value deletes the specified key if it exists, and deletes the section if it ends up empty once the key has been removed. Previous Next User-contributed notes Please read the User-contributed notes policy before submitting a comment.",
  "doc_type": "class_reference",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "ConfigFile",
  "language_tags": ["gdscript", "csharp"],
  "metadata": {
    "inherits": "RefCounted",
    "page_type": "class_reference"
  },
  "section_path": ["ConfigFile"],
  "source_file": "pages/classes__class_configfile__a8857a8c.md",
  "source_sha256": "ca74568cc66b4ff25f9ae09edc453dcc9236fa0a69302ad2ffdb78bec28e8122",
  "source_url": "https://docs.godotengine.org/en/stable/classes/class_configfile.html",
  "symbol": "ConfigFile",
  "token_count": 720
}
```

</details>

<details>
<summary>5. docs_chunks:godot-stable:pages/classes__class_multiplayerapiextension__7949aa03.md#section-0001</summary>

```json
{
  "_source_file": "pages/classes__class_multiplayerapiextension__7949aa03.md",
  "_source_sha256": "b55fdeb4ce0150ac3b728708f17a6a37ada62a90620b8816541a78549dff67c9",
  "api_symbols": [
    "MultiplayerAPI",
    "MultiplayerAPIExtension",
    "SceneMultiplayer",
    "MultiplayerPeer",
    "MultiplayerSynchronizer",
    "MultiplayerSpawner",
    "SceneTree",
    "Object",
    "StringName",
    "Array",
    "Variant",
    "PackedInt32Array"
  ],
  "chunk_id": "godot-stable:pages/classes__class_multiplayerapiextension__7949aa03.md#section-0001",
  "code_blocks": [
    "extends MultiplayerAPIExtension\nclass_name LogMultiplayer\n# We want to extend the default SceneMultiplayer.\nvar base_multiplayer = SceneMultiplayer.new()\nfunc _init():\n\t# Just passthrough base signals (copied to var to avoid cyclic reference)\n\tvar cts = connected_to_server\n\tvar cf = connection_failed\n\tvar sd = server_disconnected\n\tvar pc = peer_connected\n\tvar pd = peer_disconnected\n\tbase_multiplayer.connected_to_server.connect(func(): cts.emit())\n\tbase_multiplayer.connection_failed.connect(func(): cf.emit())\n\tbase_multiplayer.server_disconnected.connect(func(): sd.emit())\n\tbase_multiplayer.peer_connected.connect(func(id): pc.emit(id))\n\tbase_multiplayer.peer_disconnected.connect(func(id): pd.emit(id))\nfunc _poll():\n\treturn base_multiplayer.poll()\n# Log RPC being made and forward it to the default multiplayer.\nfunc _rpc(peer: int, object: Object, method: StringName, args: Array) -> Error:\n\tprint(\"Got RPC for %d: %s::%s(%s)\" % [peer, object, method, args])\n\treturn base_multiplayer.rpc(peer, object, method, args)\n# Log configuration add. E.g. root path (nullptr, NodePath), replication (Node, Spawner|Synchronizer), custom.\nfunc _object_configuration_add(object, config: Variant) -> Error:\n\tif config is MultiplayerSynchronizer:\n\t\tprint(\"Adding synchronization configuration for %s. Synchronizer: %s\" % [object, config])\n\telif config is MultiplayerSpawner:\n\t\tprint(\"Adding node %s to the spawn list. Spawner: %s\" % [object, config])\n\treturn base_multiplayer.object_configuration_add(object, config)\n# Log configuration remove. E.g. root path (nullptr, NodePath), replication (Node, Spawner|Synchronizer), custom.\nfunc _object_configuration_remove(object, config: Variant) -> Error:\n\tif config is MultiplayerSynchronizer:\n\t\tprint(\"Removing synchronization configuration for %s. Synchronizer: %s\" % [object, config])\n\telif config is MultiplayerSpawner:\n\t\tprint(\"Removing node %s from the spawn list. Spawner: %s\" % [object, config])\n\treturn base_multiplayer.object_configuration_remove(object, config)\n# These can be optional, but in our case we want to extend SceneMultiplayer, so forward everything.\nfunc _set_multiplayer_peer(p_peer: MultiplayerPeer):\n\tbase_multiplayer.multiplayer_peer = p_peer\nfunc _get_multiplayer_peer() -> MultiplayerPeer:\n\treturn base_multiplayer.multiplayer_peer\nfunc _get_unique_id() -> int:\n\treturn base_multiplayer.get_unique_id()\nfunc _get_remote_sender_id() -> int:\n\treturn base_multiplayer.get_remote_sender_id()\nfunc _get_peer_ids() -> PackedInt32Array:\n\treturn base_multiplayer.get_peers()",
    "# autoload.gd\nfunc _enter_tree():\n\t# Sets our custom multiplayer as the main one in SceneTree.\n\tget_tree().set_multiplayer(LogMultiplayer.new())"
  ],
  "content": "Base class used for extending the MultiplayerAPI.\n\nDescription\nThis class can be used to extend or replace the default MultiplayerAPI implementation via script or extensions.\nThe following example extend the default implementation (SceneMultiplayer) by logging every RPC being made, and every object being configured for replication.\n\nextends MultiplayerAPIExtension\nclass_name LogMultiplayer\n# We want to extend the default SceneMultiplayer.\nvar base_multiplayer = SceneMultiplayer.new()\nfunc _init():\n\t# Just passthrough base signals (copied to var to avoid cyclic reference)\n\tvar cts = connected_to_server\n\tvar cf = connection_failed\n\tvar sd = server_disconnected\n\tvar pc = peer_connected\n\tvar pd = peer_disconnected\n\tbase_multiplayer.connected_to_server.connect(func(): cts.emit())\n\tbase_multiplayer.connection_failed.connect(func(): cf.emit())\n\tbase_multiplayer.server_disconnected.connect(func(): sd.emit())\n\tbase_multiplayer.peer_connected.connect(func(id): pc.emit(id))\n\tbase_multiplayer.peer_disconnected.connect(func(id): pd.emit(id))\nfunc _poll():\n\treturn base_multiplayer.poll()\n# Log RPC being made and forward it to the default multiplayer.\nfunc _rpc(peer: int, object: Object, method: StringName, args: Array) -> Error:\n\tprint(\"Got RPC for %d: %s::%s(%s)\" % [peer, object, method, args])\n\treturn base_multiplayer.rpc(peer, object, method, args)\n# Log configuration add. E.g. root path (nullptr, NodePath), replication (Node, Spawner|Synchronizer), custom.\nfunc _object_configuration_add(object, config: Variant) -> Error:\n\tif config is MultiplayerSynchronizer:\n\t\tprint(\"Adding synchronization configuration for %s. Synchronizer: %s\" % [object, config])\n\telif config is MultiplayerSpawner:\n\t\tprint(\"Adding node %s to the spawn list. Spawner: %s\" % [object, config])\n\treturn base_multiplayer.object_configuration_add(object, config)\n# Log configuration remove. E.g. root path (nullptr, NodePath), replication (Node, Spawner|Synchronizer), custom.\nfunc _object_configuration_remove(object, config: Variant) -> Error:\n\tif config is MultiplayerSynchronizer:\n\t\tprint(\"Removing synchronization configuration for %s. Synchronizer: %s\" % [object, config])\n\telif config is MultiplayerSpawner:\n\t\tprint(\"Removing node %s from the spawn list. Spawner: %s\" % [object, config])\n\treturn base_multiplayer.object_configuration_remove(object, config)\n# These can be optional, but in our case we want to extend SceneMultiplayer, so forward everything.\nfunc _set_multiplayer_peer(p_peer: MultiplayerPeer):\n\tbase_multiplayer.multiplayer_peer = p_peer\nfunc _get_multiplayer_peer() -> MultiplayerPeer:\n\treturn base_multiplayer.multiplayer_peer\nfunc _get_unique_id() -> int:\n\treturn base_multiplayer.get_unique_id()\nfunc _get_remote_sender_id() -> int:\n\treturn base_multiplayer.get_remote_sender_id()\nfunc _get_peer_ids() -> PackedInt32Array:\n\treturn base_multiplayer.get_peers()\n\nThen in your main scene or in an autoload call SceneTree.set_multiplayer() to start using your custom MultiplayerAPI:\n\n# autoload.gd\nfunc _enter_tree():\n\t# Sets our custom multiplayer as the main one in SceneTree.\n\tget_tree().set_multiplayer(LogMultiplayer.new())\n\nNative extensions can alternatively use the MultiplayerAPI.set_default_interface() method during initialization to configure themselves as the default implementation.\n\nMethods\n_get_multiplayer_peer() virtual\n_get_peer_ids() virtual const\n_get_remote_sender_id() virtual const\n_get_unique_id() virtual const\n_object_configuration_add(object: Object, configuration: Variant) virtual\n_object_configuration_remove(object: Object, configuration: Variant) virtual\n_poll() virtual\n_rpc(peer: int, object: Object, method: StringName, args: Array) virtual\n_set_multiplayer_peer(multiplayer_peer: MultiplayerPeer) virtual\n\nMethod Descriptions\n_get_multiplayer_peer() virtual: Called when the MultiplayerAPI.multiplayer_peer is retrieved.\n_get_peer_ids() virtual const: Callback for MultiplayerAPI.get_peers().\n_get_remote_sender_id() virtual const: Callback for MultiplayerAPI.get_remote_sender_id().\n_get_unique_id() virtual const: Callback for MultiplayerAPI.get_unique_id().\n_object_configuration_add(object: Object, configuration: Variant) virtual: Callback for MultiplayerAPI.object_configuration_add().\n_object_configuration_remove(object: Object, configuration: Variant) virtual: Callback for MultiplayerAPI.object_configuration_remove().\n_poll() virtual: Callback for MultiplayerAPI.poll().\n_rpc(peer: int, object: Object, method: StringName, args: Array) virtual: Callback for MultiplayerAPI.rpc().\n_set_multiplayer_peer(multiplayer_peer: MultiplayerPeer) virtual: Called when the MultiplayerAPI.multiplayer_peer is set.",
  "doc_type": "class_reference",
  "doc_version": "stable",
  "godot_version_tags": ["4.6"],
  "heading": "MultiplayerAPIExtension",
  "language_tags": ["gdscript"],
  "metadata": {
    "base_classes": ["RefCounted", "Object"],
    "inherited_from": "MultiplayerAPI"
  },
  "section_path": ["MultiplayerAPIExtension"],
  "source_file": "pages/classes__class_multiplayerapiextension__7949aa03.md",
  "source_sha256": "b55fdeb4ce0150ac3b728708f17a6a37ada62a90620b8816541a78549dff67c9",
  "source_url": "https://docs.godotengine.org/en/stable/classes/class_multiplayerapiextension.html",
  "symbol": "MultiplayerAPIExtension",
  "token_count": 1850
}
```

</details>

## direct_sqlite_searches

### query_1

```sql
raw_json contains AppConfig
```

```json
{
  "label": "AppConfig exact text",
  "row_count": 0
}
```

```json
[]
```

### query_2

```sql
lower(symbol) = 'string'
```

```json
{
  "label": "dedicated String symbol",
  "row_count": 0
}
```

```json
[]
```

### query_3

```sql
raw_json contains String.is_empty
```

```json
{
  "label": "String.is_empty exact text",
  "row_count": 1
}
```

<details>
<summary>query_3_row_1: godot-stable:pages/classes__class_bool__ba71a5c4.md#section-0001</summary>

```json
{
  "metadata": {
    "record_id": "godot-stable:pages/classes__class_bool__ba71a5c4.md#section-0001",
    "source_file": "pages/classes__class_bool__ba71a5c4.md",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_bool.html",
    "source_host": "docs.godotengine.org",
    "declared_sha256": "0769114c5449c9ac536c2a2ab6ecc21ecf86ccc304319bac453265b81ba89b05",
    "archive_sha256": "0769114c5449c9ac536c2a2ab6ecc21ecf86ccc304319bac453265b81ba89b05",
    "verification_status": "verified",
    "embedding_model": "nvidia/nemotron-3-embed-1b",
    "dimensions": 2048,
    "content_sha256": "9a6c008fd9960b72cec77797d84b1efcfcd6db4e67c86aec07e71d26d4d0ec11",
    "vector_bytes": 8192,
    "table_name": "docs_chunks"
  },
  "raw_json": {
    "_source_file": "pages/classes__class_bool__ba71a5c4.md",
    "_source_sha256": "0769114c5449c9ac536c2a2ab6ecc21ecf86ccc304319bac453265b81ba89b05",
    "api_symbols": ["bool", "Variant", "String.is_empty", "Node.can_process", "Camera2D.enabled"],
    "chunk_id": "godot-stable:pages/classes__class_bool__ba71a5c4.md#section-0001",
    "code_blocks": [
      "var can_shoot = true\nif can_shoot :\n    launch_bullet()",
      "bool canShoot = true;\nif (canShoot) {\n    LaunchBullet();\n}",
      "if bullets > 0 and not is_reloading():\n    launch_bullet()\nif bullets == 0 or is_reloading():\n    play_clack_sound()",
      "if (bullets > 0 && !IsReloading()) {\n    LaunchBullet();\n}\nif (bullets == 0 || IsReloading()) {\n    PlayClackSound();\n}"
    ],
    "content": "Godot Engine 4.6 documentation in English\nAll classes\nbool\nbool\nA built-in boolean type.\nDescription\nThe bool is a built-in Variant type that may only store one of two values: true or false. You can imagine it as a switch that can be either turned on or off, or as a binary digit that can either be 1 or 0.\nBooleans can be directly used in if, and other conditional statements:\nAll comparison operators return booleans (==, >, <=, etc.). As such, it is not necessary to compare booleans themselves. You do not need to add == true or == false.\nBooleans can be combined with the logical operators and, or, not to create complex conditions:\nNote: In modern programming languages, logical operators are evaluated in order. All remaining conditions are skipped if their result would have no effect on the final value. This concept is known as short-circuit evaluation and can be useful to avoid evaluating expensive conditions in some performance-critical cases.\nNote: By convention, built-in methods and properties that return booleans are usually defined as yes-no questions, single adjectives, or similar (String.is_empty(), Node.can_process(), Camera2D.enabled, etc.).",
    "doc_type": "class_reference",
    "doc_version": "4.6",
    "godot_version_tags": ["4.6"],
    "heading": "bool",
    "language_tags": ["gdscript", "csharp"],
    "metadata": {},
    "section_path": ["bool"],
    "source_file": "pages/classes__class_bool__ba71a5c4.md",
    "source_sha256": "0769114c5449c9ac536c2a2ab6ecc21ecf86ccc304319bac453265b81ba89b05",
    "source_url": "https://docs.godotengine.org/en/stable/classes/class_bool.html",
    "symbol": "bool",
    "token_count": 195
  }
}
```

</details>

## raw_artifacts

- [repository exception retrieval JSON](../../../outputs/source-flow-reports/2026-08-03-repository-exception-retrieval.json)
