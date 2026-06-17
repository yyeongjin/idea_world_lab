# Source: https://docs.godotengine.org/en/stable/classes/class_inputeventaction.html

# InputEventAction

- Godot Engine 4.6 documentation in English
  
  - All classes
- InputEventAction

# InputEventAction

Inherits: [InputEvent](class_inputevent.html#class-inputevent) < [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

An input event type for actions.

## Description

Contains a generic action which can be targeted from several types of inputs. Actions and their events can be set in the Input Map tab in Project > Project Settings, or with the [InputMap](class_inputmap.html#class-inputmap) class.

Note: Unlike the other [InputEvent](class_inputevent.html#class-inputevent) subclasses which map to unique physical events, this virtual one is not emitted by the engine. This class is useful to emit actions manually with [Input.parse_input_event()](class_input.html#class-input-method-parse-input-event), which are then received in [Node._input()](class_node.html#class-node-private-method-input). To check if a physical event matches an action from the Input Map, use [InputEvent.is_action()](class_inputevent.html#class-inputevent-method-is-action) and [InputEvent.is_action_pressed()](class_inputevent.html#class-inputevent-method-is-action-pressed).

## Tutorials

- [Using InputEvent: Actions](../tutorials/inputs/inputevent.html#actions)
- [2D Dodge The Creeps Demo](https://godotengine.org/asset-library/asset/2712)
- [3D Voxel Demo](https://godotengine.org/asset-library/asset/2755)

## Properties

| StringName | action | &"" |
| --- | --- | --- |
| int | event_index | -1 |
| bool | pressed | false |
| float | strength | 1.0 |

## Property Descriptions

[StringName](class_stringname.html#class-stringname) action = `&""` 🔗

- void set_action(value: [StringName](class_stringname.html#class-stringname))
- [StringName](class_stringname.html#class-stringname) get_action()

The action's name. This is usually the name of an existing action in the [InputMap](class_inputmap.html#class-inputmap) which you want this custom event to match.

[int](class_int.html#class-int) event_index = `-1` 🔗

- void set_event_index(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_event_index()

The real event index in action this event corresponds to (from events defined for this action in the [InputMap](class_inputmap.html#class-inputmap)). If `-1`, a unique ID will be used and actions pressed with this ID will need to be released with another InputEventAction.

[bool](class_bool.html#class-bool) pressed = `false` 🔗

- void set_pressed(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_pressed()

If `true`, the action's state is pressed. If `false`, the action's state is released.

[float](class_float.html#class-float) strength = `1.0` 🔗

- void set_strength(value: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_strength()

The action's strength between 0 and 1. This value is considered as equal to 0 if pressed is `false`. The event strength allows faking analog joypad motion events, by specifying how strongly the joypad axis is bent or pressed.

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
