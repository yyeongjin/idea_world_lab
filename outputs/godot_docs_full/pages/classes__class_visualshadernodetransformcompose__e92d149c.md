# Source: https://docs.godotengine.org/en/stable/classes/class_visualshadernodetransformcompose.html

Godot Engine 4.6 documentation in English
All classes
VisualShaderNodeTransformCompose
VisualShaderNodeTransformCompose

Inherits:
VisualShaderNode
<
Resource
<
RefCounted
<
Object
Composes a
Transform3D
from four
Vector3
s within the visual shader graph.
Description

Creates a 4×4 transform matrix using four vectors of type
vec3
. Each vector is one row in the matrix and the last column is a
vec4(0,
0,
0,
1)
.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.