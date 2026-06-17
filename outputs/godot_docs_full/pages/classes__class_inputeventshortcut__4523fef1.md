# Source: https://docs.godotengine.org/en/stable/classes/class_inputeventshortcut.html

Godot Engine 4.6 documentation in English
All classes
InputEventShortcut
InputEventShortcut

Inherits:
InputEvent
<
Resource
<
RefCounted
<
Object
Represents a triggered keyboard
Shortcut
.
Description

InputEventShortcut is a special event that can be received in
Node._input()
,
Node._shortcut_input()
, and
Node._unhandled_input()
. It is typically sent by the editor's Command Palette to trigger actions, but can also be sent manually using
Viewport.push_input()
.
Properties

Shortcut
shortcut
Property Descriptions

Shortcut
shortcut
🔗
void
set_shortcut
(value:
Shortcut
)
Shortcut
get_shortcut
()
The
Shortcut
represented by this event. Its
Shortcut.matches_event()
method will always return
true
for this event.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.