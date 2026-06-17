# Source: https://docs.godotengine.org/en/stable/classes/class_inputeventjoypadmotion.html

Godot Engine 4.6 documentation in English
All classes
InputEventJoypadMotion
InputEventJoypadMotion

Inherits:
InputEvent
<
Resource
<
RefCounted
<
Object
Represents axis motions (such as joystick or analog triggers) from a gamepad.
Description

Stores information about joystick motions. One
InputEventJoypadMotion
represents one axis at a time. For gamepad buttons, see
InputEventJoypadButton
.
Tutorials

Using InputEvent
Properties

JoyAxis
axis
0
float
axis_value
0.0
Property Descriptions

JoyAxis
axis
=
0
🔗
void
set_axis
(value:
JoyAxis
)
JoyAxis
get_axis
()
Axis identifier.
float
axis_value
=
0.0
🔗
void
set_axis_value
(value:
float
)
float
get_axis_value
()
Current position of the joystick on the given axis. The value ranges from
-1.0
to
1.0
. A value of
0
means the axis is in its resting position.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.