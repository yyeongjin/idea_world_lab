# Source: https://docs.godotengine.org/en/stable/classes/class_compressedtexturelayered.html

# CompressedTextureLayered

- Godot Engine 4.6 documentation in English
  
  - All classes
- CompressedTextureLayered

# CompressedTextureLayered

Inherits: [TextureLayered](class_texturelayered.html#class-texturelayered) < [Texture](class_texture.html#class-texture) < [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Inherited By: [CompressedCubemap](class_compressedcubemap.html#class-compressedcubemap), [CompressedCubemapArray](class_compressedcubemaparray.html#class-compressedcubemaparray), [CompressedTexture2DArray](class_compressedtexture2darray.html#class-compressedtexture2darray)

Base class for texture arrays that can optionally be compressed.

## Description

Base class for [CompressedTexture2DArray](class_compressedtexture2darray.html#class-compressedtexture2darray) and [CompressedTexture3D](class_compressedtexture3d.html#class-compressedtexture3d). Cannot be used directly, but contains all the functions necessary for accessing the derived resource types. See also [TextureLayered](class_texturelayered.html#class-texturelayered).

## Properties

| String | load_path | "" |
| --- | --- | --- |

## Methods

| Error | load (path: String ) |
| --- | --- |

## Property Descriptions

[String](class_string.html#class-string) load_path = `""` 🔗

- [Error](class_%40globalscope.html#enum-globalscope-error) load(path: [String](class_string.html#class-string))
- [String](class_string.html#class-string) get_load_path()

The path the texture should be loaded from.

## Method Descriptions

[Error](class_%40globalscope.html#enum-globalscope-error) load(path: [String](class_string.html#class-string)) 🔗

Loads the texture at `path`.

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
