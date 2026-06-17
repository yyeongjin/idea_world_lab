# Source: https://docs.godotengine.org/en/stable/classes/class_editorfiledialog.html

Godot Engine 4.6 documentation in English
All classes
EditorFileDialog
EditorFileDialog

Inherits:
FileDialog
<
ConfirmationDialog
<
AcceptDialog
<
Window
<
Viewport
<
Node
<
Object
A modified version of
FileDialog
used by the editor.
Description

EditorFileDialog
is a
FileDialog
tweaked to work in the editor. It automatically handles favorite and recent directory lists, and synchronizes some properties with their corresponding editor settings.
EditorFileDialog
will automatically show a native dialog based on the
EditorSettings.interface/editor/use_native_file_dialogs
editor setting and ignores
FileDialog.use_native_dialog
.
Note:
EditorFileDialog
is invisible by default. To make it visible, call one of the
popup_*
methods from
Window
on the node, such as
Window.popup_centered_clamped()
.
Properties

bool
disable_overwrite_warning
false
Methods

void
add_side_menu
(menu:
Control
, title:
String
= "")
Property Descriptions

bool
disable_overwrite_warning
=
false
🔗
void
set_disable_overwrite_warning
(value:
bool
)
bool
is_overwrite_warning_disabled
()
Deprecated:
Use
FileDialog.overwrite_warning_enabled
instead.
If
true
, the
EditorFileDialog
will not warn the user before overwriting files.
Method Descriptions

void
add_side_menu
(menu:
Control
, title:
String
= "")
🔗
Deprecated:
This feature is no longer supported.
This method is kept for compatibility and does nothing. As an alternative, you can display another dialog after showing the file dialog.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.