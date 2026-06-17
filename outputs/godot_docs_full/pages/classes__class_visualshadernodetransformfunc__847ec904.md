# Source: https://docs.godotengine.org/en/stable/classes/class_visualshadernodetransformfunc.html

Godot Engine 4.6 documentation in English
All classes
VisualShaderNodeTransformFunc
VisualShaderNodeTransformFunc

Inherits:
VisualShaderNode
<
Resource
<
RefCounted
<
Object
Computes a
Transform3D
function within the visual shader graph.
Description

Computes an inverse or transpose function on the provided
Transform3D
.
Properties

Function
function
0
Enumerations

enum
Function
:
🔗
Function
FUNC_INVERSE
=
0
Perform the inverse operation on the
Transform3D
matrix.
Function
FUNC_TRANSPOSE
=
1
Perform the transpose operation on the
Transform3D
matrix.
Function
FUNC_MAX
=
2
Represents the size of the
Function
enum.
Property Descriptions

Function
function
=
0
🔗
void
set_function
(value:
Function
)
Function
get_function
()
The function to be computed.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.