# Source: https://docs.godotengine.org/en/stable/classes/class_visualshadernodecolorparameter.html

Godot Engine 4.6 documentation in English
All classes
VisualShaderNodeColorParameter
VisualShaderNodeColorParameter

Inherits:
VisualShaderNodeParameter
<
VisualShaderNode
<
Resource
<
RefCounted
<
Object
A
Color
parameter to be used within the visual shader graph.
Description

Translated to
uniform
vec4
in the shader language.
Properties

Color
default_value
Color(1,
1,
1,
1)
bool
default_value_enabled
false
Property Descriptions

Color
default_value
=
Color(1,
1,
1,
1)
🔗
void
set_default_value
(value:
Color
)
Color
get_default_value
()
A default value to be assigned within the shader.
bool
default_value_enabled
=
false
🔗
void
set_default_value_enabled
(value:
bool
)
bool
is_default_value_enabled
()
Enables usage of the
default_value
.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.