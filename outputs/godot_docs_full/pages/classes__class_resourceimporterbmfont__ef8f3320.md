# Source: https://docs.godotengine.org/en/stable/classes/class_resourceimporterbmfont.html

# ResourceImporterBMFont

- Godot Engine 4.6 documentation in English
  
  - All classes
- ResourceImporterBMFont

# ResourceImporterBMFont

Inherits: [ResourceImporter](class_resourceimporter.html#class-resourceimporter) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Imports a bitmap font in the BMFont (`.fnt`) format.

## Description

The BMFont format is a format created by the [BMFont](https://www.angelcode.com/products/bmfont/) program. Many BMFont-compatible programs also exist, like [BMGlyph](https://www.bmglyph.com/).

Compared to [ResourceImporterImageFont](class_resourceimporterimagefont.html#class-resourceimporterimagefont), ResourceImporterBMFont supports bitmap fonts with varying glyph widths/heights.

See also [ResourceImporterDynamicFont](class_resourceimporterdynamicfont.html#class-resourceimporterdynamicfont).

## Tutorials

- [Bitmap fonts - Using fonts](../tutorials/ui/gui_using_fonts.html#bitmap-fonts)

## Properties

| bool | compress | true |
| --- | --- | --- |
| Array | fallbacks | [] |
| int | scaling_mode | 2 |

## Property Descriptions

[bool](class_bool.html#class-bool) compress = `true` 🔗

If `true`, uses lossless compression for the resulting font.

[Array](class_array.html#class-array) fallbacks = `[]` 🔗

List of font fallbacks to use if a glyph isn't found in this bitmap font. Fonts at the beginning of the array are attempted first.

[int](class_int.html#class-int) scaling_mode = `2` 🔗

Font scaling mode.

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
