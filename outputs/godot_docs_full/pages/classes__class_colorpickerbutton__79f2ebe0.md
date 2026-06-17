# Source: https://docs.godotengine.org/en/stable/classes/class_colorpickerbutton.html

# ColorPickerButton

- Godot Engine 4.6 documentation in English
  
  - All classes
- ColorPickerButton

# ColorPickerButton

Inherits: [Button](class_button.html#class-button) < [BaseButton](class_basebutton.html#class-basebutton) < [Control](class_control.html#class-control) < [CanvasItem](class_canvasitem.html#class-canvasitem) < [Node](class_node.html#class-node) < [Object](class_object.html#class-object)

A button that brings up a [ColorPicker](class_colorpicker.html#class-colorpicker) when pressed.

## Description

Encapsulates a [ColorPicker](class_colorpicker.html#class-colorpicker), making it accessible by pressing a button. Pressing the button will toggle the [ColorPicker](class_colorpicker.html#class-colorpicker)'s visibility.

See also [BaseButton](class_basebutton.html#class-basebutton) which contains common properties and methods associated with this node.

Note: By default, the button may not be wide enough for the color preview swatch to be visible. Make sure to set [Control.custom_minimum_size](class_control.html#class-control-property-custom-minimum-size) to a big enough value to give the button enough space.

## Tutorials

- [2D GD Paint Demo](https://godotengine.org/asset-library/asset/2768)
- [GUI Drag And Drop Demo](https://godotengine.org/asset-library/asset/2767)

## Properties

| Color | color | Color(0, 0, 0, 1) |
| --- | --- | --- |
| bool | edit_alpha | true |
| bool | edit_intensity | true |
| bool | toggle_mode | true (overrides BaseButton ) |

## Methods

| ColorPicker | get_picker () |
| --- | --- |
| PopupPanel | get_popup () |

## Theme Properties

| Texture2D | bg |
| --- | --- |

## Signals

color_changed(color: [Color](class_color.html#class-color)) 🔗

Emitted when the color changes.

picker_created() 🔗

Emitted when the [ColorPicker](class_colorpicker.html#class-colorpicker) is created (the button is pressed for the first time).

popup_closed() 🔗

Emitted when the [ColorPicker](class_colorpicker.html#class-colorpicker) is closed.

## Property Descriptions

[Color](class_color.html#class-color) color = `Color(0, 0, 0, 1)` 🔗

- void set_pick_color(value: [Color](class_color.html#class-color))
- [Color](class_color.html#class-color) get_pick_color()

The currently selected color.

[bool](class_bool.html#class-bool) edit_alpha = `true` 🔗

- void set_edit_alpha(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_editing_alpha()

If `true`, the alpha channel in the displayed [ColorPicker](class_colorpicker.html#class-colorpicker) will be visible.

[bool](class_bool.html#class-bool) edit_intensity = `true` 🔗

- void set_edit_intensity(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_editing_intensity()

If `true`, the intensity slider in the displayed [ColorPicker](class_colorpicker.html#class-colorpicker) will be visible.

## Method Descriptions

[ColorPicker](class_colorpicker.html#class-colorpicker) get_picker() 🔗

Returns the [ColorPicker](class_colorpicker.html#class-colorpicker) that this node toggles.

Warning: This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [CanvasItem.visible](class_canvasitem.html#class-canvasitem-property-visible) property.

[PopupPanel](class_popuppanel.html#class-popuppanel) get_popup() 🔗

Returns the control's [PopupPanel](class_popuppanel.html#class-popuppanel) which allows you to connect to popup signals. This allows you to handle events when the ColorPicker is shown or hidden.

Warning: This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [Window.visible](class_window.html#class-window-property-visible) property.

## Theme Property Descriptions

[Texture2D](class_texture2d.html#class-texture2d) bg 🔗

The background of the color preview rect on the button.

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
