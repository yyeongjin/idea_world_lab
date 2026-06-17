# Source: https://docs.godotengine.org/en/stable/classes/class_renderscenebuffers.html

Godot Engine 4.6 documentation in English
All classes
RenderSceneBuffers
RenderSceneBuffers

Inherits:
RefCounted
<
Object
Inherited By:
RenderSceneBuffersExtension
,
RenderSceneBuffersRD
Abstract scene buffers object, created for each viewport for which 3D rendering is done.
Description

Abstract scene buffers object, created for each viewport for which 3D rendering is done. It manages any additional buffers used during rendering and will discard buffers when the viewport is resized. See also
RenderSceneBuffersRD
.
Note:
This is an internal rendering server object. Do not instantiate this class from a script.
Methods

void
configure
(config:
RenderSceneBuffersConfiguration
)
Method Descriptions

void
configure
(config:
RenderSceneBuffersConfiguration
)
🔗
This method is called by the rendering server when the associated viewport's configuration is changed. It will discard the old buffers and recreate the internal buffers used.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.