# Source: https://docs.godotengine.org/en/stable/classes/class_skeleton2d.html

# Skeleton2D

- Godot Engine 4.6 documentation in English
  
  - All classes
- Skeleton2D

# Skeleton2D

Inherits: [Node2D](class_node2d.html#class-node2d) < [CanvasItem](class_canvasitem.html#class-canvasitem) < [Node](class_node.html#class-node) < [Object](class_object.html#class-object)

The parent of a hierarchy of [Bone2D](class_bone2d.html#class-bone2d)s, used to create a 2D skeletal animation.

## Description

Skeleton2D parents a hierarchy of [Bone2D](class_bone2d.html#class-bone2d) nodes. It holds a reference to each [Bone2D](class_bone2d.html#class-bone2d)'s rest pose and acts as a single point of access to its bones.

To set up different types of inverse kinematics for the given Skeleton2D, a [SkeletonModificationStack2D](class_skeletonmodificationstack2d.html#class-skeletonmodificationstack2d) should be created. The inverse kinematics be applied by increasing [SkeletonModificationStack2D.modification_count](class_skeletonmodificationstack2d.html#class-skeletonmodificationstack2d-property-modification-count) and creating the desired number of modifications.

## Tutorials

- [2D skeletons](../tutorials/animation/2d_skeletons.html)

## Methods

| void | execute_modifications (delta: float , execution_mode: int ) |
| --- | --- |
| Bone2D | get_bone (idx: int ) |
| int | get_bone_count () const |
| Transform2D | get_bone_local_pose_override (bone_idx: int ) |
| SkeletonModificationStack2D | get_modification_stack () const |
| RID | get_skeleton () const |
| void | set_bone_local_pose_override (bone_idx: int , override_pose: Transform2D , strength: float , persistent: bool ) |
| void | set_modification_stack (modification_stack: SkeletonModificationStack2D ) |

## Signals

bone_setup_changed() 🔗

Emitted when the [Bone2D](class_bone2d.html#class-bone2d) setup attached to this skeletons changes. This is primarily used internally within the skeleton.

## Method Descriptions

void execute_modifications(delta: [float](class_float.html#class-float), execution_mode: [int](class_int.html#class-int)) 🔗

Executes all the modifications on the [SkeletonModificationStack2D](class_skeletonmodificationstack2d.html#class-skeletonmodificationstack2d), if the Skeleton2D has one assigned.

[Bone2D](class_bone2d.html#class-bone2d) get_bone(idx: [int](class_int.html#class-int)) 🔗

Returns a [Bone2D](class_bone2d.html#class-bone2d) from the node hierarchy parented by Skeleton2D. The object to return is identified by the parameter `idx`. Bones are indexed by descending the node hierarchy from top to bottom, adding the children of each branch before moving to the next sibling.

[int](class_int.html#class-int) get_bone_count() const 🔗

Returns the number of [Bone2D](class_bone2d.html#class-bone2d) nodes in the node hierarchy parented by Skeleton2D.

[Transform2D](class_transform2d.html#class-transform2d) get_bone_local_pose_override(bone_idx: [int](class_int.html#class-int)) 🔗

Returns the local pose override transform for `bone_idx`.

[SkeletonModificationStack2D](class_skeletonmodificationstack2d.html#class-skeletonmodificationstack2d) get_modification_stack() const 🔗

Returns the [SkeletonModificationStack2D](class_skeletonmodificationstack2d.html#class-skeletonmodificationstack2d) attached to this skeleton, if one exists.

[RID](class_rid.html#class-rid) get_skeleton() const 🔗

Returns the [RID](class_rid.html#class-rid) of a Skeleton2D instance.

void set_bone_local_pose_override(bone_idx: [int](class_int.html#class-int), override_pose: [Transform2D](class_transform2d.html#class-transform2d), strength: [float](class_float.html#class-float), persistent: [bool](class_bool.html#class-bool)) 🔗

Sets the local pose transform, `override_pose`, for the bone at `bone_idx`.

`strength` is the interpolation strength that will be used when applying the pose, and `persistent` determines if the applied pose will remain.

Note: The pose transform needs to be a local transform relative to the [Bone2D](class_bone2d.html#class-bone2d) node at `bone_idx`!

void set_modification_stack(modification_stack: [SkeletonModificationStack2D](class_skeletonmodificationstack2d.html#class-skeletonmodificationstack2d)) 🔗

Sets the [SkeletonModificationStack2D](class_skeletonmodificationstack2d.html#class-skeletonmodificationstack2d) attached to this skeleton.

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
