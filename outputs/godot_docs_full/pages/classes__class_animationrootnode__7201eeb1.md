# Source: https://docs.godotengine.org/en/stable/classes/class_animationrootnode.html

Godot Engine 4.6 documentation in English
All classes
AnimationRootNode
AnimationRootNode

Inherits:
AnimationNode
<
Resource
<
RefCounted
<
Object
Inherited By:
AnimationNodeAnimation
,
AnimationNodeBlendSpace1D
,
AnimationNodeBlendSpace2D
,
AnimationNodeBlendTree
,
AnimationNodeStateMachine
Base class for
AnimationNode
s that hold one or multiple composite animations. Usually used for
AnimationTree.tree_root
.
Description

AnimationRootNode
is a base class for
AnimationNode
s that hold a complete animation. A complete animation refers to the output of an
AnimationNodeOutput
in an
AnimationNodeBlendTree
or the output of another
AnimationRootNode
. Used for
AnimationTree.tree_root
or in other
AnimationRootNode
s.
Examples of built-in root nodes include
AnimationNodeBlendTree
(allows blending nodes between each other using various modes),
AnimationNodeStateMachine
(allows to configure blending and transitions between nodes using a state machine pattern),
AnimationNodeBlendSpace2D
(allows linear blending between
three
AnimationNode
s),
AnimationNodeBlendSpace1D
(allows linear blending only between
two
AnimationNode
s).
Tutorials

Using AnimationTree
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.