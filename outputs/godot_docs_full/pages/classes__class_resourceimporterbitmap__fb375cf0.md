# Source: https://docs.godotengine.org/en/stable/classes/class_resourceimporterbitmap.html

# ResourceImporterBitMap

- Godot Engine 4.6 documentation in English
  
  - All classes
- ResourceImporterBitMap

# ResourceImporterBitMap

Inherits: [ResourceImporter](class_resourceimporter.html#class-resourceimporter) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Imports a [BitMap](class_bitmap.html#class-bitmap) resource (2D array of boolean values).

## Description

[BitMap](class_bitmap.html#class-bitmap) resources are typically used as click masks in [TextureButton](class_texturebutton.html#class-texturebutton) and [TouchScreenButton](class_touchscreenbutton.html#class-touchscreenbutton).

## Tutorials

- [Importing images](../tutorials/assets_pipeline/importing_images.html)

## Properties

| int | create_from | 0 |
| --- | --- | --- |
| float | threshold | 0.5 |

## Property Descriptions

[int](class_int.html#class-int) create_from = `0` 🔗

The data source to use for generating the bitmap.

Black & White: Pixels whose HSV value is greater than the threshold will be considered as "enabled" (bit is `true`). If the pixel is lower than or equal to the threshold, it will be considered as "disabled" (bit is `false`).

Alpha: Pixels whose alpha value is greater than the threshold will be considered as "enabled" (bit is `true`). If the pixel is lower than or equal to the threshold, it will be considered as "disabled" (bit is `false`).

[float](class_float.html#class-float) threshold = `0.5` 🔗

The threshold to use to determine which bits should be considered enabled or disabled. See also create_from.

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
