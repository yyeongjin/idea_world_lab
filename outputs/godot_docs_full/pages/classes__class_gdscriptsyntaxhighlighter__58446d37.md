# Source: https://docs.godotengine.org/en/stable/classes/class_gdscriptsyntaxhighlighter.html

Godot Engine 4.6 documentation in English
All classes
GDScriptSyntaxHighlighter
GDScriptSyntaxHighlighter

Inherits:
EditorSyntaxHighlighter
<
SyntaxHighlighter
<
Resource
<
RefCounted
<
Object
A GDScript syntax highlighter that can be used with
TextEdit
and
CodeEdit
nodes.
Description

Note:
This class can only be used for editor plugins because it relies on editor settings.
GDScript
C#
var
code_preview
=
TextEdit
.
new
()
var
highlighter
=
GDScriptSyntaxHighlighter
.
new
()
code_preview
.
syntax_highlighter
=
highlighter
Copy to clipboard
var
codePreview
=
new
TextEdit
();
var
highlighter
=
new
GDScriptSyntaxHighlighter
();
codePreview
.
SyntaxHighlighter
=
highlighter
;
Copy to clipboard
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.