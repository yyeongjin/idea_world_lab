# Source: https://docs.godotengine.org/en/stable/classes/class_convexpolygonshape3d.html

# ConvexPolygonShape3D

- Godot Engine 4.6 documentation in English
  
  - All classes
- ConvexPolygonShape3D

# ConvexPolygonShape3D

Inherits: [Shape3D](class_shape3d.html#class-shape3d) < [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

A 3D convex polyhedron shape used for physics collision.

## Description

A 3D convex polyhedron shape, intended for use in physics. Usually used to provide a shape for a [CollisionShape3D](class_collisionshape3d.html#class-collisionshape3d).

ConvexPolygonShape3D is solid, which means it detects collisions from objects that are fully inside it, unlike [ConcavePolygonShape3D](class_concavepolygonshape3d.html#class-concavepolygonshape3d) which is hollow. This makes it more suitable for both detection and physics.

Convex decomposition: A concave polyhedron can be split up into several convex polyhedra. This allows dynamic physics bodies to have complex concave collisions (at a performance cost) and can be achieved by using several ConvexPolygonShape3D nodes. To generate a convex decomposition from a mesh, select the [MeshInstance3D](class_meshinstance3d.html#class-meshinstance3d) node, go to the Mesh menu that appears above the viewport, and choose Create Multiple Convex Collision Siblings. Alternatively, [MeshInstance3D.create_multiple_convex_collisions()](class_meshinstance3d.html#class-meshinstance3d-method-create-multiple-convex-collisions) can be called in a script to perform this decomposition at run-time.

Performance: ConvexPolygonShape3D is faster to check collisions against compared to [ConcavePolygonShape3D](class_concavepolygonshape3d.html#class-concavepolygonshape3d), but it is slower than primitive collision shapes such as [SphereShape3D](class_sphereshape3d.html#class-sphereshape3d) and [BoxShape3D](class_boxshape3d.html#class-boxshape3d). Its use should generally be limited to medium-sized objects that cannot have their collision accurately represented by primitive shapes.

## Tutorials

- [3D Physics Tests Demo](https://godotengine.org/asset-library/asset/2747)

## Properties

| PackedVector3Array | points | PackedVector3Array() |
| --- | --- | --- |

## Property Descriptions

[PackedVector3Array](class_packedvector3array.html#class-packedvector3array) points = `PackedVector3Array()` 🔗

- void set_points(value: [PackedVector3Array](class_packedvector3array.html#class-packedvector3array))
- [PackedVector3Array](class_packedvector3array.html#class-packedvector3array) get_points()

The list of 3D points forming the convex polygon shape.

Note: The returned array is copied and any changes to it will not update the original property value. See [PackedVector3Array](class_packedvector3array.html#class-packedvector3array) for more details.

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
