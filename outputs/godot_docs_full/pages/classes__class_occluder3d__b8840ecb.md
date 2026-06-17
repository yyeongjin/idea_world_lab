# Source: https://docs.godotengine.org/en/stable/classes/class_occluder3d.html

# Occluder3D

- Godot Engine 4.6 documentation in English
  
  - All classes
- Occluder3D

# Occluder3D

Inherits: [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Inherited By: [ArrayOccluder3D](class_arrayoccluder3d.html#class-arrayoccluder3d), [BoxOccluder3D](class_boxoccluder3d.html#class-boxoccluder3d), [PolygonOccluder3D](class_polygonoccluder3d.html#class-polygonoccluder3d), [QuadOccluder3D](class_quadoccluder3d.html#class-quadoccluder3d), [SphereOccluder3D](class_sphereoccluder3d.html#class-sphereoccluder3d)

Occluder shape resource for use with occlusion culling in [OccluderInstance3D](class_occluderinstance3d.html#class-occluderinstance3d).

## Description

Occluder3D stores an occluder shape that can be used by the engine's occlusion culling system.

See [OccluderInstance3D](class_occluderinstance3d.html#class-occluderinstance3d)'s documentation for instructions on setting up occlusion culling.

## Tutorials

- [Occlusion culling](../tutorials/3d/occlusion_culling.html)

## Methods

| PackedInt32Array | get_indices () const |
| --- | --- |
| PackedVector3Array | get_vertices () const |

## Method Descriptions

[PackedInt32Array](class_packedint32array.html#class-packedint32array) get_indices() const 🔗

Returns the occluder shape's vertex indices.

[PackedVector3Array](class_packedvector3array.html#class-packedvector3array) get_vertices() const 🔗

Returns the occluder shape's vertex positions.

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
