# Source: https://docs.godotengine.org/en/stable/classes/class_skeletonmodification2dlookat.html

# SkeletonModification2DLookAt

- Godot Engine 4.6 documentation in English
  
  - All classes
- SkeletonModification2DLookAt

# SkeletonModification2DLookAt

Experimental: This class may be changed or removed in future versions.

Inherits: [SkeletonModification2D](class_skeletonmodification2d.html#class-skeletonmodification2d) < [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

A modification that rotates a [Bone2D](class_bone2d.html#class-bone2d) node to look at a target.

## Description

This [SkeletonModification2D](class_skeletonmodification2d.html#class-skeletonmodification2d) rotates a bone to look a target. This is extremely helpful for moving character's head to look at the player, rotating a turret to look at a target, or any other case where you want to make a bone rotate towards something quickly and easily.

## Properties

| NodePath | bone2d_node | NodePath("") |
| --- | --- | --- |
| int | bone_index | -1 |
| NodePath | target_nodepath | NodePath("") |

## Methods

| float | get_additional_rotation () const |
| --- | --- |
| bool | get_constraint_angle_invert () const |
| float | get_constraint_angle_max () const |
| float | get_constraint_angle_min () const |
| bool | get_enable_constraint () const |
| void | set_additional_rotation (rotation: float ) |
| void | set_constraint_angle_invert (invert: bool ) |
| void | set_constraint_angle_max (angle_max: float ) |
| void | set_constraint_angle_min (angle_min: float ) |
| void | set_enable_constraint (enable_constraint: bool ) |

## Property Descriptions

[NodePath](class_nodepath.html#class-nodepath) bone2d_node = `NodePath("")` 🔗

- void set_bone2d_node(value: [NodePath](class_nodepath.html#class-nodepath))
- [NodePath](class_nodepath.html#class-nodepath) get_bone2d_node()

The [Bone2D](class_bone2d.html#class-bone2d) node that the modification will operate on.

[int](class_int.html#class-int) bone_index = `-1` 🔗

- void set_bone_index(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_bone_index()

The index of the [Bone2D](class_bone2d.html#class-bone2d) node that the modification will operate on.

[NodePath](class_nodepath.html#class-nodepath) target_nodepath = `NodePath("")` 🔗

- void set_target_node(value: [NodePath](class_nodepath.html#class-nodepath))
- [NodePath](class_nodepath.html#class-nodepath) get_target_node()

The NodePath to the node that is the target for the LookAt modification. This node is what the modification will rotate the [Bone2D](class_bone2d.html#class-bone2d) to.

## Method Descriptions

[float](class_float.html#class-float) get_additional_rotation() const 🔗

Returns the amount of additional rotation that is applied after the LookAt modification executes.

[bool](class_bool.html#class-bool) get_constraint_angle_invert() const 🔗

Returns whether the constraints to this modification are inverted or not.

[float](class_float.html#class-float) get_constraint_angle_max() const 🔗

Returns the constraint's maximum allowed angle.

[float](class_float.html#class-float) get_constraint_angle_min() const 🔗

Returns the constraint's minimum allowed angle.

[bool](class_bool.html#class-bool) get_enable_constraint() const 🔗

Returns `true` if the LookAt modification is using constraints.

void set_additional_rotation(rotation: [float](class_float.html#class-float)) 🔗

Sets the amount of additional rotation that is to be applied after executing the modification. This allows for offsetting the results by the inputted rotation amount.

void set_constraint_angle_invert(invert: [bool](class_bool.html#class-bool)) 🔗

When `true`, the modification will use an inverted joint constraint.

An inverted joint constraint only constraints the [Bone2D](class_bone2d.html#class-bone2d) to the angles outside of the inputted minimum and maximum angles. For this reason, it is referred to as an inverted joint constraint, as it constraints the joint to the outside of the inputted values.

void set_constraint_angle_max(angle_max: [float](class_float.html#class-float)) 🔗

Sets the constraint's maximum allowed angle.

void set_constraint_angle_min(angle_min: [float](class_float.html#class-float)) 🔗

Sets the constraint's minimum allowed angle.

void set_enable_constraint(enable_constraint: [bool](class_bool.html#class-bool)) 🔗

Sets whether this modification will use constraints or not. When `true`, constraints will be applied when solving the LookAt modification.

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
