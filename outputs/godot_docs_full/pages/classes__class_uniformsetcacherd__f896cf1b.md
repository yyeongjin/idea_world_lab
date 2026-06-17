# Source: https://docs.godotengine.org/en/stable/classes/class_uniformsetcacherd.html

Godot Engine 4.6 documentation in English
All classes
UniformSetCacheRD
UniformSetCacheRD

Inherits:
Object
Uniform set cache manager for Rendering Device based renderers.
Description

Uniform set cache manager for
RenderingDevice
-based renderers. Provides a way to create a uniform set and reuse it in subsequent calls for as long as the uniform set exists. Uniform set will automatically be cleaned up when dependent objects are freed.
Methods

RID
get_cache
(shader:
RID
, set:
int
, uniforms:
Array
[
RDUniform
])
static
Method Descriptions

RID
get_cache
(shader:
RID
, set:
int
, uniforms:
Array
[
RDUniform
])
static
🔗
Creates/returns a cached uniform set based on the provided uniforms for a given shader.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.