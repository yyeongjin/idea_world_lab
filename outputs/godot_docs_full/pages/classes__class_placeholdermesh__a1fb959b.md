# Source: https://docs.godotengine.org/en/stable/classes/class_placeholdermesh.html

# PlaceholderMesh

- Godot Engine 4.6 documentation in English
  
  - All classes
- PlaceholderMesh

# PlaceholderMesh

Inherits: [Mesh](class_mesh.html#class-mesh) < [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Placeholder class for a mesh.

## Description

This class is used when loading a project that uses a [Mesh](class_mesh.html#class-mesh) subclass in 2 conditions:

- When running the project exported in dedicated server mode, only the texture's dimensions are kept (as they may be relied upon for gameplay purposes or positioning of other elements). This allows reducing the exported PCK's size significantly.
- When this subclass is missing due to using a different engine version or build (e.g. modules disabled).

## Properties

| AABB | aabb | AABB(0, 0, 0, 0, 0, 0) |
| --- | --- | --- |

## Property Descriptions

[AABB](class_aabb.html#class-aabb) aabb = `AABB(0, 0, 0, 0, 0, 0)` 🔗

- void set_aabb(value: [AABB](class_aabb.html#class-aabb))
- [AABB](class_aabb.html#class-aabb) get_aabb()

The smallest [AABB](class_aabb.html#class-aabb) enclosing this mesh in local space.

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
