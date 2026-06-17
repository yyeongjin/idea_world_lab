# Source: https://docs.godotengine.org/en/stable/classes/class_boxmesh.html

# BoxMesh

- Godot Engine 4.6 documentation in English
  
  - All classes
- BoxMesh

# BoxMesh

Inherits: [PrimitiveMesh](class_primitivemesh.html#class-primitivemesh) < [Mesh](class_mesh.html#class-mesh) < [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Generate an axis-aligned box [PrimitiveMesh](class_primitivemesh.html#class-primitivemesh).

## Description

Generate an axis-aligned box [PrimitiveMesh](class_primitivemesh.html#class-primitivemesh).

The box's UV layout is arranged in a 3×2 layout that allows texturing each face individually. To apply the same texture on all faces, change the material's UV property to `Vector3(3, 2, 1)`. This is equivalent to adding `UV *= vec2(3.0, 2.0)` in a vertex shader.

Note: When using a large textured BoxMesh (e.g. as a floor), you may stumble upon UV jittering issues depending on the camera angle. To solve this, increase subdivide_depth, subdivide_height and subdivide_width until you no longer notice UV jittering.

## Properties

| Vector3 | size | Vector3(1, 1, 1) |
| --- | --- | --- |
| int | subdivide_depth | 0 |
| int | subdivide_height | 0 |
| int | subdivide_width | 0 |

## Property Descriptions

[Vector3](class_vector3.html#class-vector3) size = `Vector3(1, 1, 1)` 🔗

- void set_size(value: [Vector3](class_vector3.html#class-vector3))
- [Vector3](class_vector3.html#class-vector3) get_size()

The box's width, height and depth.

[int](class_int.html#class-int) subdivide_depth = `0` 🔗

- void set_subdivide_depth(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_subdivide_depth()

Number of extra edge loops inserted along the Z axis.

[int](class_int.html#class-int) subdivide_height = `0` 🔗

- void set_subdivide_height(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_subdivide_height()

Number of extra edge loops inserted along the Y axis.

[int](class_int.html#class-int) subdivide_width = `0` 🔗

- void set_subdivide_width(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_subdivide_width()

Number of extra edge loops inserted along the X axis.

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
