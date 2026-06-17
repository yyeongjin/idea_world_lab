# Source: https://docs.godotengine.org/en/stable/classes/class_placeholdercubemaparray.html

# PlaceholderCubemapArray

- Godot Engine 4.6 documentation in English
  
  - All classes
- PlaceholderCubemapArray

# PlaceholderCubemapArray

Inherits: [PlaceholderTextureLayered](class_placeholdertexturelayered.html#class-placeholdertexturelayered) < [TextureLayered](class_texturelayered.html#class-texturelayered) < [Texture](class_texture.html#class-texture) < [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

A [CubemapArray](class_cubemaparray.html#class-cubemaparray) without image data.

## Description

This class replaces a [CubemapArray](class_cubemaparray.html#class-cubemaparray) or a [CubemapArray](class_cubemaparray.html#class-cubemaparray)-derived class in 2 conditions:

- In dedicated server mode, where the image data shouldn't affect game logic. This allows reducing the exported PCK's size significantly.
- When the [CubemapArray](class_cubemaparray.html#class-cubemaparray)-derived class is missing, for example when using a different engine version.

Note: This class is not intended for rendering or for use in shaders. Operations like calculating UV are not guaranteed to work.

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
