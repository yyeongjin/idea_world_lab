# Source: https://docs.godotengine.org/en/stable/classes/class_staticbody2d.html

# StaticBody2D

- Godot Engine 4.6 documentation in English
  
  - All classes
- StaticBody2D

# StaticBody2D

Inherits: [PhysicsBody2D](class_physicsbody2d.html#class-physicsbody2d) < [CollisionObject2D](class_collisionobject2d.html#class-collisionobject2d) < [Node2D](class_node2d.html#class-node2d) < [CanvasItem](class_canvasitem.html#class-canvasitem) < [Node](class_node.html#class-node) < [Object](class_object.html#class-object)

Inherited By: [AnimatableBody2D](class_animatablebody2d.html#class-animatablebody2d)

A 2D physics body that can't be moved by external forces. When moved manually, it doesn't affect other bodies in its path.

## Description

A static 2D physics body. It can't be moved by external forces or contacts, but can be moved manually by other means such as code, [AnimationMixer](class_animationmixer.html#class-animationmixer)s (with [AnimationMixer.callback_mode_process](class_animationmixer.html#class-animationmixer-property-callback-mode-process) set to [AnimationMixer.ANIMATION_CALLBACK_MODE_PROCESS_PHYSICS](class_animationmixer.html#class-animationmixer-constant-animation-callback-mode-process-physics)), and [RemoteTransform2D](class_remotetransform2d.html#class-remotetransform2d).

When StaticBody2D is moved, it is teleported to its new position without affecting other physics bodies in its path. If this is not desired, use [AnimatableBody2D](class_animatablebody2d.html#class-animatablebody2d) instead.

StaticBody2D is useful for completely static objects like floors and walls, as well as moving surfaces like conveyor belts and circular revolving platforms (by using constant_linear_velocity and constant_angular_velocity).

## Tutorials

- [Physics introduction](../tutorials/physics/physics_introduction.html)
- [Troubleshooting physics issues](../tutorials/physics/troubleshooting_physics_issues.html)

## Properties

| float | constant_angular_velocity | 0.0 |
| --- | --- | --- |
| Vector2 | constant_linear_velocity | Vector2(0, 0) |
| PhysicsMaterial | physics_material_override |  |

## Property Descriptions

[float](class_float.html#class-float) constant_angular_velocity = `0.0` 🔗

- void set_constant_angular_velocity(value: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_constant_angular_velocity()

The body's constant angular velocity. This does not rotate the body, but affects touching bodies, as if it were rotating.

[Vector2](class_vector2.html#class-vector2) constant_linear_velocity = `Vector2(0, 0)` 🔗

- void set_constant_linear_velocity(value: [Vector2](class_vector2.html#class-vector2))
- [Vector2](class_vector2.html#class-vector2) get_constant_linear_velocity()

The body's constant linear velocity. This does not move the body, but affects touching bodies, as if it were moving.

[PhysicsMaterial](class_physicsmaterial.html#class-physicsmaterial) physics_material_override 🔗

- void set_physics_material_override(value: [PhysicsMaterial](class_physicsmaterial.html#class-physicsmaterial))
- [PhysicsMaterial](class_physicsmaterial.html#class-physicsmaterial) get_physics_material_override()

The physics material override for the body.

If a material is assigned to this property, it will be used instead of any other physics material, such as an inherited one.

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
