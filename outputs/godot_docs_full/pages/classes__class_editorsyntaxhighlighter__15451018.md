# Source: https://docs.godotengine.org/en/stable/classes/class_editorsyntaxhighlighter.html

# EditorSyntaxHighlighter

- Godot Engine 4.6 documentation in English
  
  - All classes
- EditorSyntaxHighlighter

# EditorSyntaxHighlighter

Inherits: [SyntaxHighlighter](class_syntaxhighlighter.html#class-syntaxhighlighter) < [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Inherited By: [GDScriptSyntaxHighlighter](class_gdscriptsyntaxhighlighter.html#class-gdscriptsyntaxhighlighter)

Base class for [SyntaxHighlighter](class_syntaxhighlighter.html#class-syntaxhighlighter) used by the [ScriptEditor](class_scripteditor.html#class-scripteditor).

## Description

Base class that all [SyntaxHighlighter](class_syntaxhighlighter.html#class-syntaxhighlighter)s used by the [ScriptEditor](class_scripteditor.html#class-scripteditor) extend from.

Add a syntax highlighter to an individual script by calling [ScriptEditorBase.add_syntax_highlighter()](class_scripteditorbase.html#class-scripteditorbase-method-add-syntax-highlighter). To apply to all scripts on open, call [ScriptEditor.register_syntax_highlighter()](class_scripteditor.html#class-scripteditor-method-register-syntax-highlighter).

## Methods

| EditorSyntaxHighlighter | _create () virtual const |
| --- | --- |
| String | _get_name () virtual const |
| PackedStringArray | _get_supported_languages () virtual const |

## Method Descriptions

EditorSyntaxHighlighter _create() virtual const 🔗

Virtual method which creates a new instance of the syntax highlighter.

[String](class_string.html#class-string) _get_name() virtual const 🔗

Virtual method which can be overridden to return the syntax highlighter name.

[PackedStringArray](class_packedstringarray.html#class-packedstringarray) _get_supported_languages() virtual const 🔗

Virtual method which can be overridden to return the supported language names.

 Previous
Next 

## User-contributed notes

Please read the [User-contributed notes policy](https://github.com/godotengine/godot-docs-user-notes/discussions/1) before submitting a comment.

 Previous
Next 

© Copyright 2014-present Juan Linietsky, Ariel Manzur and the Godot community (CC BY 3.0).

  Built with Sphinx using a
    theme
    provided by Read the Docs.
