# Source: https://docs.godotengine.org/en/stable/classes/class_spriteframes.html

# SpriteFrames

- Godot Engine 4.6 documentation in English
  
  - All classes
- SpriteFrames

# SpriteFrames

Inherits: [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Sprite frame library for AnimatedSprite2D and AnimatedSprite3D.

## Description

Sprite frame library for an [AnimatedSprite2D](class_animatedsprite2d.html#class-animatedsprite2d) or [AnimatedSprite3D](class_animatedsprite3d.html#class-animatedsprite3d) node. Contains frames and animation data for playback.

## Methods

| void | add_animation (anim: StringName ) |
| --- | --- |
| void | add_frame (anim: StringName , texture: Texture2D , duration: float = 1.0, at_position: int = -1) |
| void | clear (anim: StringName ) |
| void | clear_all () |
| void | duplicate_animation (anim_from: StringName , anim_to: StringName ) |
| bool | get_animation_loop (anim: StringName ) const |
| PackedStringArray | get_animation_names () const |
| float | get_animation_speed (anim: StringName ) const |
| int | get_frame_count (anim: StringName ) const |
| float | get_frame_duration (anim: StringName , idx: int ) const |
| Texture2D | get_frame_texture (anim: StringName , idx: int ) const |
| bool | has_animation (anim: StringName ) const |
| void | remove_animation (anim: StringName ) |
| void | remove_frame (anim: StringName , idx: int ) |
| void | rename_animation (anim: StringName , newname: StringName ) |
| void | set_animation_loop (anim: StringName , loop: bool ) |
| void | set_animation_speed (anim: StringName , fps: float ) |
| void | set_frame (anim: StringName , idx: int , texture: Texture2D , duration: float = 1.0) |

## Method Descriptions

void add_animation(anim: [StringName](class_stringname.html#class-stringname)) 🔗

Adds a new `anim` animation to the library.

void add_frame(anim: [StringName](class_stringname.html#class-stringname), texture: [Texture2D](class_texture2d.html#class-texture2d), duration: [float](class_float.html#class-float) = 1.0, at_position: [int](class_int.html#class-int) = -1) 🔗

Adds a frame to the `anim` animation. If `at_position` is `-1`, the frame will be added to the end of the animation. `duration` specifies the relative duration, see get_frame_duration() for details.

void clear(anim: [StringName](class_stringname.html#class-stringname)) 🔗

Removes all frames from the `anim` animation.

void clear_all() 🔗

Removes all animations. An empty `default` animation will be created.

void duplicate_animation(anim_from: [StringName](class_stringname.html#class-stringname), anim_to: [StringName](class_stringname.html#class-stringname)) 🔗

Duplicates the animation `anim_from` to a new animation named `anim_to`. Fails if `anim_to` already exists, or if `anim_from` does not exist.

[bool](class_bool.html#class-bool) get_animation_loop(anim: [StringName](class_stringname.html#class-stringname)) const 🔗

Returns `true` if the given animation is configured to loop when it finishes playing. Otherwise, returns `false`.

[PackedStringArray](class_packedstringarray.html#class-packedstringarray) get_animation_names() const 🔗

Returns an array containing the names associated to each animation. Values are placed in alphabetical order.

[float](class_float.html#class-float) get_animation_speed(anim: [StringName](class_stringname.html#class-stringname)) const 🔗

Returns the speed in frames per second for the `anim` animation.

[int](class_int.html#class-int) get_frame_count(anim: [StringName](class_stringname.html#class-stringname)) const 🔗

Returns the number of frames for the `anim` animation.

[float](class_float.html#class-float) get_frame_duration(anim: [StringName](class_stringname.html#class-stringname), idx: [int](class_int.html#class-int)) const 🔗

Returns a relative duration of the frame `idx` in the `anim` animation (defaults to `1.0`). For example, a frame with a duration of `2.0` is displayed twice as long as a frame with a duration of `1.0`. You can calculate the absolute duration (in seconds) of a frame using the following formula:

```
absolute_duration
 
=
 
relative_duration
 
/
 
(
animation_fps
 
*
 
abs
(
playing_speed
))
```

In this example, `playing_speed` refers to either [AnimatedSprite2D.get_playing_speed()](class_animatedsprite2d.html#class-animatedsprite2d-method-get-playing-speed) or [AnimatedSprite3D.get_playing_speed()](class_animatedsprite3d.html#class-animatedsprite3d-method-get-playing-speed).

[Texture2D](class_texture2d.html#class-texture2d) get_frame_texture(anim: [StringName](class_stringname.html#class-stringname), idx: [int](class_int.html#class-int)) const 🔗

Returns the texture of the frame `idx` in the `anim` animation.

[bool](class_bool.html#class-bool) has_animation(anim: [StringName](class_stringname.html#class-stringname)) const 🔗

Returns `true` if the `anim` animation exists.

void remove_animation(anim: [StringName](class_stringname.html#class-stringname)) 🔗

Removes the `anim` animation.

void remove_frame(anim: [StringName](class_stringname.html#class-stringname), idx: [int](class_int.html#class-int)) 🔗

Removes the `anim` animation's frame `idx`.

void rename_animation(anim: [StringName](class_stringname.html#class-stringname), newname: [StringName](class_stringname.html#class-stringname)) 🔗

Changes the `anim` animation's name to `newname`.

void set_animation_loop(anim: [StringName](class_stringname.html#class-stringname), loop: [bool](class_bool.html#class-bool)) 🔗

If `loop` is `true`, the `anim` animation will loop when it reaches the end, or the start if it is played in reverse.

void set_animation_speed(anim: [StringName](class_stringname.html#class-stringname), fps: [float](class_float.html#class-float)) 🔗

Sets the speed for the `anim` animation in frames per second.

void set_frame(anim: [StringName](class_stringname.html#class-stringname), idx: [int](class_int.html#class-int), texture: [Texture2D](class_texture2d.html#class-texture2d), duration: [float](class_float.html#class-float) = 1.0) 🔗

Sets the `texture` and the `duration` of the frame `idx` in the `anim` animation. `duration` specifies the relative duration, see get_frame_duration() for details.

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
