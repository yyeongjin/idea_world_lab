# Source: https://docs.godotengine.org/en/stable/classes/class_labelsettings.html

# LabelSettings

- Godot Engine 4.6 documentation in English
  
  - All classes
- LabelSettings

# LabelSettings

Inherits: [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Provides common settings to customize the text in a [Label](class_label.html#class-label).

## Description

LabelSettings is a resource that provides common settings to customize the text in a [Label](class_label.html#class-label). It will take priority over the properties defined in [Control.theme](class_control.html#class-control-property-theme). The resource can be shared between multiple labels and changed on the fly, so it's convenient and flexible way to setup text style.

## Properties

| Font | font |  |
| --- | --- | --- |
| Color | font_color | Color(1, 1, 1, 1) |
| int | font_size | 16 |
| float | line_spacing | 3.0 |
| Color | outline_color | Color(1, 1, 1, 1) |
| int | outline_size | 0 |
| float | paragraph_spacing | 0.0 |
| Color | shadow_color | Color(0, 0, 0, 0) |
| Vector2 | shadow_offset | Vector2(1, 1) |
| int | shadow_size | 1 |
| int | stacked_outline_count | 0 |
| int | stacked_shadow_count | 0 |

## Methods

| void | add_stacked_outline (index: int = -1) |
| --- | --- |
| void | add_stacked_shadow (index: int = -1) |
| Color | get_stacked_outline_color (index: int ) const |
| int | get_stacked_outline_size (index: int ) const |
| Color | get_stacked_shadow_color (index: int ) const |
| Vector2 | get_stacked_shadow_offset (index: int ) const |
| int | get_stacked_shadow_outline_size (index: int ) const |
| void | move_stacked_outline (from_index: int , to_position: int ) |
| void | move_stacked_shadow (from_index: int , to_position: int ) |
| void | remove_stacked_outline (index: int ) |
| void | remove_stacked_shadow (index: int ) |
| void | set_stacked_outline_color (index: int , color: Color ) |
| void | set_stacked_outline_size (index: int , size: int ) |
| void | set_stacked_shadow_color (index: int , color: Color ) |
| void | set_stacked_shadow_offset (index: int , offset: Vector2 ) |
| void | set_stacked_shadow_outline_size (index: int , size: int ) |

## Property Descriptions

[Font](class_font.html#class-font) font 🔗

- void set_font(value: [Font](class_font.html#class-font))
- [Font](class_font.html#class-font) get_font()

[Font](class_font.html#class-font) used for the text.

[Color](class_color.html#class-color) font_color = `Color(1, 1, 1, 1)` 🔗

- void set_font_color(value: [Color](class_color.html#class-color))
- [Color](class_color.html#class-color) get_font_color()

Color of the text.

[int](class_int.html#class-int) font_size = `16` 🔗

- void set_font_size(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_font_size()

Size of the text.

[float](class_float.html#class-float) line_spacing = `3.0` 🔗

- void set_line_spacing(value: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_line_spacing()

Additional vertical spacing between lines (in pixels), spacing is added to line descent. This value can be negative.

[Color](class_color.html#class-color) outline_color = `Color(1, 1, 1, 1)` 🔗

- void set_outline_color(value: [Color](class_color.html#class-color))
- [Color](class_color.html#class-color) get_outline_color()

The color of the outline.

[int](class_int.html#class-int) outline_size = `0` 🔗

- void set_outline_size(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_outline_size()

Text outline size.

[float](class_float.html#class-float) paragraph_spacing = `0.0` 🔗

- void set_paragraph_spacing(value: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_paragraph_spacing()

Vertical space between paragraphs. Added on top of line_spacing.

[Color](class_color.html#class-color) shadow_color = `Color(0, 0, 0, 0)` 🔗

- void set_shadow_color(value: [Color](class_color.html#class-color))
- [Color](class_color.html#class-color) get_shadow_color()

Color of the shadow effect. If alpha is `0`, no shadow will be drawn.

[Vector2](class_vector2.html#class-vector2) shadow_offset = `Vector2(1, 1)` 🔗

- void set_shadow_offset(value: [Vector2](class_vector2.html#class-vector2))
- [Vector2](class_vector2.html#class-vector2) get_shadow_offset()

Offset of the shadow effect, in pixels.

[int](class_int.html#class-int) shadow_size = `1` 🔗

- void set_shadow_size(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_shadow_size()

Size of the shadow effect.

[int](class_int.html#class-int) stacked_outline_count = `0` 🔗

- void set_stacked_outline_count(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_stacked_outline_count()

The number of stacked outlines.

[int](class_int.html#class-int) stacked_shadow_count = `0` 🔗

- void set_stacked_shadow_count(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_stacked_shadow_count()

The number of stacked shadows.

## Method Descriptions

void add_stacked_outline(index: [int](class_int.html#class-int) = -1) 🔗

Adds a new stacked outline to the label at the given `index`. If `index` is `-1`, the new stacked outline will be added at the end of the list.

void add_stacked_shadow(index: [int](class_int.html#class-int) = -1) 🔗

Adds a new stacked shadow to the label at the given `index`. If `index` is `-1`, the new stacked shadow will be added at the end of the list.

[Color](class_color.html#class-color) get_stacked_outline_color(index: [int](class_int.html#class-int)) const 🔗

Returns the color of the stacked outline at `index`.

[int](class_int.html#class-int) get_stacked_outline_size(index: [int](class_int.html#class-int)) const 🔗

Returns the size of the stacked outline at `index`.

[Color](class_color.html#class-color) get_stacked_shadow_color(index: [int](class_int.html#class-int)) const 🔗

Returns the color of the stacked shadow at `index`.

[Vector2](class_vector2.html#class-vector2) get_stacked_shadow_offset(index: [int](class_int.html#class-int)) const 🔗

Returns the offset of the stacked shadow at `index`.

[int](class_int.html#class-int) get_stacked_shadow_outline_size(index: [int](class_int.html#class-int)) const 🔗

Returns the outline size of the stacked shadow at `index`.

void move_stacked_outline(from_index: [int](class_int.html#class-int), to_position: [int](class_int.html#class-int)) 🔗

Moves the stacked outline at index `from_index` to the given position `to_position` in the array.

void move_stacked_shadow(from_index: [int](class_int.html#class-int), to_position: [int](class_int.html#class-int)) 🔗

Moves the stacked shadow at index `from_index` to the given position `to_position` in the array.

void remove_stacked_outline(index: [int](class_int.html#class-int)) 🔗

Removes the stacked outline at index `index`.

void remove_stacked_shadow(index: [int](class_int.html#class-int)) 🔗

Removes the stacked shadow at index `index`.

void set_stacked_outline_color(index: [int](class_int.html#class-int), color: [Color](class_color.html#class-color)) 🔗

Sets the color of the stacked outline identified by the given `index` to `color`.

void set_stacked_outline_size(index: [int](class_int.html#class-int), size: [int](class_int.html#class-int)) 🔗

Sets the size of the stacked outline identified by the given `index` to `size`.

void set_stacked_shadow_color(index: [int](class_int.html#class-int), color: [Color](class_color.html#class-color)) 🔗

Sets the color of the stacked shadow identified by the given `index` to `color`.

void set_stacked_shadow_offset(index: [int](class_int.html#class-int), offset: [Vector2](class_vector2.html#class-vector2)) 🔗

Sets the offset of the stacked shadow identified by the given `index` to `offset`.

void set_stacked_shadow_outline_size(index: [int](class_int.html#class-int), size: [int](class_int.html#class-int)) 🔗

Sets the outline size of the stacked shadow identified by the given `index` to `size`.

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
