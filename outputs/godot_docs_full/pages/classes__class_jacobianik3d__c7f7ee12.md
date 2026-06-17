# Source: https://docs.godotengine.org/en/stable/classes/class_jacobianik3d.html

Godot Engine 4.6 documentation in English
All classes
JacobianIK3D
JacobianIK3D

Inherits:
IterateIK3D
<
ChainIK3D
<
IKModifier3D
<
SkeletonModifier3D
<
Node3D
<
Node
<
Object
Jacobian transpose based inverse kinematics solver.
Description

JacobianIK3D
calculates rotations for all joints simultaneously, producing natural and smooth movement. It is particularly suited for biological animations.
The resulting twist around the forward vector will always be kept from the previous pose.
Note:
It converges more slowly than other IK solvers, leading to gentler and less immediate tracking of targets.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.