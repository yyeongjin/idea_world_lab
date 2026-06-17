# Source: https://docs.godotengine.org/en/stable/classes/class_texture3drd.html

Godot Engine 4.6 documentation in English
All classes
Texture3DRD
Texture3DRD

Inherits:
Texture3D
<
Texture
<
Resource
<
RefCounted
<
Object
Texture for 3D that is bound to a texture created on the
RenderingDevice
.
Description

This texture class allows you to use a 3D texture created directly on the
RenderingDevice
as a texture for materials, meshes, etc.
Note:
Texture3DRD
is intended for low-level usage with
RenderingDevice
. For most use cases, use
Texture3D
instead.
Tutorials

Compute Texture demo
Properties

RID
texture_rd_rid
Property Descriptions

RID
texture_rd_rid
🔗
void
set_texture_rd_rid
(value:
RID
)
RID
get_texture_rd_rid
()
The RID of the texture object created on the
RenderingDevice
.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.