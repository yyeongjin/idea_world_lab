# Source: https://docs.godotengine.org/en/stable/classes/class_graphelement.html

# GraphElement

- Godot Engine 4.6 documentation in English
  
  - All classes
- GraphElement

# GraphElement

Inherits: [Container](class_container.html#class-container) < [Control](class_control.html#class-control) < [CanvasItem](class_canvasitem.html#class-canvasitem) < [Node](class_node.html#class-node) < [Object](class_object.html#class-object)

Inherited By: [GraphFrame](class_graphframe.html#class-graphframe), [GraphNode](class_graphnode.html#class-graphnode)

A container that represents a basic element that can be placed inside a [GraphEdit](class_graphedit.html#class-graphedit) control.

## Description

GraphElement allows to create custom elements for a [GraphEdit](class_graphedit.html#class-graphedit) graph. By default such elements can be selected, resized, and repositioned, but they cannot be connected. For a graph element that allows for connections see [GraphNode](class_graphnode.html#class-graphnode).

## Properties

| bool | draggable | true |
| --- | --- | --- |
| Vector2 | position_offset | Vector2(0, 0) |
| bool | resizable | false |
| bool | scaling_menus | false |
| bool | selectable | true |
| bool | selected | false |

## Theme Properties

| Texture2D | resizer |
| --- | --- |

## Signals

delete_request() 🔗

Emitted when removing the GraphElement is requested.

dragged(from: [Vector2](class_vector2.html#class-vector2), to: [Vector2](class_vector2.html#class-vector2)) 🔗

Emitted when the GraphElement is dragged.

node_deselected() 🔗

Emitted when the GraphElement is deselected.

node_selected() 🔗

Emitted when the GraphElement is selected.

position_offset_changed() 🔗

Emitted when the GraphElement is moved.

raise_request() 🔗

Emitted when displaying the GraphElement over other ones is requested. Happens on focusing (clicking into) the GraphElement.

resize_end(new_size: [Vector2](class_vector2.html#class-vector2)) 🔗

Emitted when releasing the mouse button after dragging the resizer handle (see resizable).

resize_request(new_size: [Vector2](class_vector2.html#class-vector2)) 🔗

Emitted when resizing the GraphElement is requested. Happens on dragging the resizer handle (see resizable).

## Property Descriptions

[bool](class_bool.html#class-bool) draggable = `true` 🔗

- void set_draggable(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_draggable()

If `true`, the user can drag the GraphElement.

[Vector2](class_vector2.html#class-vector2) position_offset = `Vector2(0, 0)` 🔗

- void set_position_offset(value: [Vector2](class_vector2.html#class-vector2))
- [Vector2](class_vector2.html#class-vector2) get_position_offset()

The offset of the GraphElement, relative to the scroll offset of the [GraphEdit](class_graphedit.html#class-graphedit).

[bool](class_bool.html#class-bool) resizable = `false` 🔗

- void set_resizable(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_resizable()

If `true`, the user can resize the GraphElement.

Note: Dragging the handle will only emit the resize_request and resize_end signals, the GraphElement needs to be resized manually.

[bool](class_bool.html#class-bool) scaling_menus = `false` 🔗

- void set_scaling_menus(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_scaling_menus()

If `true`, [PopupMenu](class_popupmenu.html#class-popupmenu)s that are descendants of the GraphElement are scaled with the [GraphEdit](class_graphedit.html#class-graphedit) zoom.

[bool](class_bool.html#class-bool) selectable = `true` 🔗

- void set_selectable(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_selectable()

If `true`, the user can select the GraphElement.

[bool](class_bool.html#class-bool) selected = `false` 🔗

- void set_selected(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_selected()

If `true`, the GraphElement is selected.

## Theme Property Descriptions

[Texture2D](class_texture2d.html#class-texture2d) resizer 🔗

The icon used for the resizer, visible when resizable is enabled.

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
