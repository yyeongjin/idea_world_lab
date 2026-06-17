# Source: https://docs.godotengine.org/en/stable/classes/class_animationnodeblendtree.html

# AnimationNodeBlendTree

- Godot Engine 4.6 documentation in English
  
  - All classes
- AnimationNodeBlendTree

# AnimationNodeBlendTree

Inherits: [AnimationRootNode](class_animationrootnode.html#class-animationrootnode) < [AnimationNode](class_animationnode.html#class-animationnode) < [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

A sub-tree of many type [AnimationNode](class_animationnode.html#class-animationnode)s used for complex animations. Used by [AnimationTree](class_animationtree.html#class-animationtree).

## Description

This animation node may contain a sub-tree of any other type animation nodes, such as [AnimationNodeTransition](class_animationnodetransition.html#class-animationnodetransition), [AnimationNodeBlend2](class_animationnodeblend2.html#class-animationnodeblend2), [AnimationNodeBlend3](class_animationnodeblend3.html#class-animationnodeblend3), [AnimationNodeOneShot](class_animationnodeoneshot.html#class-animationnodeoneshot), etc. This is one of the most commonly used animation node roots.

An [AnimationNodeOutput](class_animationnodeoutput.html#class-animationnodeoutput) node named `output` is created by default.

## Tutorials

- [Using AnimationTree](../tutorials/animation/animation_tree.html)

## Properties

| Vector2 | graph_offset | Vector2(0, 0) |
| --- | --- | --- |

## Methods

| void | add_node (name: StringName , node: AnimationNode , position: Vector2 = Vector2(0, 0)) |
| --- | --- |
| void | connect_node (input_node: StringName , input_index: int , output_node: StringName ) |
| void | disconnect_node (input_node: StringName , input_index: int ) |
| AnimationNode | get_node (name: StringName ) const |
| Array [ StringName ] | get_node_list () const |
| Vector2 | get_node_position (name: StringName ) const |
| bool | has_node (name: StringName ) const |
| void | remove_node (name: StringName ) |
| void | rename_node (name: StringName , new_name: StringName ) |
| void | set_node_position (name: StringName , position: Vector2 ) |

## Signals

node_changed(node_name: [StringName](class_stringname.html#class-stringname)) 🔗

Emitted when the input port information is changed.

## Constants

CONNECTION_OK = `0` 🔗

The connection was successful.

CONNECTION_ERROR_NO_INPUT = `1` 🔗

The input node is `null`.

CONNECTION_ERROR_NO_INPUT_INDEX = `2` 🔗

The specified input port is out of range.

CONNECTION_ERROR_NO_OUTPUT = `3` 🔗

The output node is `null`.

CONNECTION_ERROR_SAME_NODE = `4` 🔗

Input and output nodes are the same.

CONNECTION_ERROR_CONNECTION_EXISTS = `5` 🔗

The specified connection already exists.

## Property Descriptions

[Vector2](class_vector2.html#class-vector2) graph_offset = `Vector2(0, 0)` 🔗

- void set_graph_offset(value: [Vector2](class_vector2.html#class-vector2))
- [Vector2](class_vector2.html#class-vector2) get_graph_offset()

The global offset of all sub animation nodes.

## Method Descriptions

void add_node(name: [StringName](class_stringname.html#class-stringname), node: [AnimationNode](class_animationnode.html#class-animationnode), position: [Vector2](class_vector2.html#class-vector2) = Vector2(0, 0)) 🔗

Adds an [AnimationNode](class_animationnode.html#class-animationnode) at the given `position`. The `name` is used to identify the created sub animation node later.

void connect_node(input_node: [StringName](class_stringname.html#class-stringname), input_index: [int](class_int.html#class-int), output_node: [StringName](class_stringname.html#class-stringname)) 🔗

Connects the output of an [AnimationNode](class_animationnode.html#class-animationnode) as input for another [AnimationNode](class_animationnode.html#class-animationnode), at the input port specified by `input_index`.

void disconnect_node(input_node: [StringName](class_stringname.html#class-stringname), input_index: [int](class_int.html#class-int)) 🔗

Disconnects the animation node connected to the specified input.

[AnimationNode](class_animationnode.html#class-animationnode) get_node(name: [StringName](class_stringname.html#class-stringname)) const 🔗

Returns the sub animation node with the specified `name`.

[Array](class_array.html#class-array)[[StringName](class_stringname.html#class-stringname)] get_node_list() const 🔗

Returns a list containing the names of all sub animation nodes in this blend tree.

[Vector2](class_vector2.html#class-vector2) get_node_position(name: [StringName](class_stringname.html#class-stringname)) const 🔗

Returns the position of the sub animation node with the specified `name`.

[bool](class_bool.html#class-bool) has_node(name: [StringName](class_stringname.html#class-stringname)) const 🔗

Returns `true` if a sub animation node with specified `name` exists.

void remove_node(name: [StringName](class_stringname.html#class-stringname)) 🔗

Removes a sub animation node.

void rename_node(name: [StringName](class_stringname.html#class-stringname), new_name: [StringName](class_stringname.html#class-stringname)) 🔗

Changes the name of a sub animation node.

void set_node_position(name: [StringName](class_stringname.html#class-stringname), position: [Vector2](class_vector2.html#class-vector2)) 🔗

Modifies the position of a sub animation node.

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
