# Source: https://docs.godotengine.org/en/stable/classes/class_subviewportcontainer.html

# SubViewportContainer

- Godot Engine 4.6 documentation in English
  
  - All classes
- SubViewportContainer

# SubViewportContainer

Inherits: [Container](class_container.html#class-container) < [Control](class_control.html#class-control) < [CanvasItem](class_canvasitem.html#class-canvasitem) < [Node](class_node.html#class-node) < [Object](class_object.html#class-object)

A container used for displaying the contents of a [SubViewport](class_subviewport.html#class-subviewport).

## Description

A container that displays the contents of underlying [SubViewport](class_subviewport.html#class-subviewport) child nodes. It uses the combined size of the [SubViewport](class_subviewport.html#class-subviewport)s as minimum size, unless stretch is enabled.

Note: Changing a SubViewportContainer's [Control.scale](class_control.html#class-control-property-scale) will cause its contents to appear distorted. To change its visual size without causing distortion, adjust the node's margins instead (if it's not already in a container).

Note: The SubViewportContainer forwards mouse-enter and mouse-exit notifications to its sub-viewports.

## Properties

| FocusMode | focus_mode | 1 (overrides Control ) |
| --- | --- | --- |
| bool | mouse_target | false |
| bool | stretch | false |
| int | stretch_shrink | 1 |

## Methods

| bool | _propagate_input_event (event: InputEvent ) virtual const |
| --- | --- |

## Property Descriptions

[bool](class_bool.html#class-bool) mouse_target = `false` 🔗

- void set_mouse_target(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_mouse_target_enabled()

Configure, if either the SubViewportContainer or alternatively the [Control](class_control.html#class-control) nodes of its [SubViewport](class_subviewport.html#class-subviewport) children should be available as targets of mouse-related functionalities, like identifying the drop target in drag-and-drop operations or cursor shape of hovered [Control](class_control.html#class-control) node.

If `false`, the [Control](class_control.html#class-control) nodes inside its [SubViewport](class_subviewport.html#class-subviewport) children are considered as targets.

If `true`, the SubViewportContainer itself will be considered as a target.

[bool](class_bool.html#class-bool) stretch = `false` 🔗

- void set_stretch(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_stretch_enabled()

If `true`, the sub-viewport will be automatically resized to the control's size.

Note: If `true`, this will prohibit changing [SubViewport.size](class_subviewport.html#class-subviewport-property-size) of its children manually.

[int](class_int.html#class-int) stretch_shrink = `1` 🔗

- void set_stretch_shrink(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_stretch_shrink()

Divides the sub-viewport's effective resolution by this value while preserving its scale. This can be used to speed up rendering.

For example, a 1280×720 sub-viewport with stretch_shrink set to `2` will be rendered at 640×360 while occupying the same size in the container.

Note: stretch must be `true` for this property to work.

## Method Descriptions

[bool](class_bool.html#class-bool) _propagate_input_event(event: [InputEvent](class_inputevent.html#class-inputevent)) virtual const 🔗

Experimental: This method may be changed or removed in future versions.

Virtual method to be implemented by the user. If it returns `true`, the `event` is propagated to [SubViewport](class_subviewport.html#class-subviewport) children. Propagation doesn't happen if it returns `false`. If the function is not implemented, all events are propagated to SubViewports.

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
