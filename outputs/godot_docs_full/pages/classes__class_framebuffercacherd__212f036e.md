# Source: https://docs.godotengine.org/en/stable/classes/class_framebuffercacherd.html

# FramebufferCacheRD

- Godot Engine 4.6 documentation in English
  
  - All classes
- FramebufferCacheRD

# FramebufferCacheRD

Inherits: [Object](class_object.html#class-object)

Framebuffer cache manager for Rendering Device based renderers.

## Description

Framebuffer cache manager for [RenderingDevice](class_renderingdevice.html#class-renderingdevice)-based renderers. Provides a way to create a framebuffer and reuse it in subsequent calls for as long as the used textures exists. Framebuffers will automatically be cleaned up when dependent objects are freed.

## Methods

| RID | get_cache_multipass (textures: Array [ RID ], passes: Array [ RDFramebufferPass ], views: int ) static |
| --- | --- |

## Method Descriptions

[RID](class_rid.html#class-rid) get_cache_multipass(textures: [Array](class_array.html#class-array)[[RID](class_rid.html#class-rid)], passes: [Array](class_array.html#class-array)[[RDFramebufferPass](class_rdframebufferpass.html#class-rdframebufferpass)], views: [int](class_int.html#class-int)) static 🔗

Creates, or obtains a cached, framebuffer. `textures` lists textures accessed. `passes` defines the subpasses and texture allocation, if left empty a single pass is created and textures are allocated depending on their usage flags. `views` defines the number of views used when rendering.

 Previous
Next 

## User-contributed notes

Please read the [User-contributed notes policy](https://github.com/godotengine/godot-docs-user-notes/discussions/1) before submitting a comment.

 Previous
Next 

© Copyright 2014-present Juan Linietsky, Ariel Manzur and the Godot community (CC BY 3.0).

  Built with Sphinx using a
    theme
    provided by Read the Docs.
