# Source: https://docs.godotengine.org/en/stable/classes/class_tubetrailmesh.html

# TubeTrailMesh

- Godot Engine 4.6 documentation in English
  
  - All classes
- TubeTrailMesh

# TubeTrailMesh

Inherits: [PrimitiveMesh](class_primitivemesh.html#class-primitivemesh) < [Mesh](class_mesh.html#class-mesh) < [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Represents a straight tube-shaped [PrimitiveMesh](class_primitivemesh.html#class-primitivemesh) with variable width.

## Description

TubeTrailMesh represents a straight tube-shaped mesh with variable width. The tube is composed of a number of cylindrical sections, each with the same section_length and number of section_rings. A curve is sampled along the total length of the tube, meaning that the curve determines the radius of the tube along its length.

This primitive mesh is usually used for particle trails.

## Tutorials

- [3D Particle trails](../tutorials/3d/particles/trails.html)
- [Particle systems (3D)](../tutorials/3d/particles/index.html)

## Properties

| bool | cap_bottom | true |
| --- | --- | --- |
| bool | cap_top | true |
| Curve | curve |  |
| int | radial_steps | 8 |
| float | radius | 0.5 |
| float | section_length | 0.2 |
| int | section_rings | 3 |
| int | sections | 5 |

## Property Descriptions

[bool](class_bool.html#class-bool) cap_bottom = `true` 🔗

- void set_cap_bottom(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_cap_bottom()

If `true`, generates a cap at the bottom of the tube. This can be set to `false` to speed up generation and rendering when the cap is never seen by the camera.

[bool](class_bool.html#class-bool) cap_top = `true` 🔗

- void set_cap_top(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_cap_top()

If `true`, generates a cap at the top of the tube. This can be set to `false` to speed up generation and rendering when the cap is never seen by the camera.

[Curve](class_curve.html#class-curve) curve 🔗

- void set_curve(value: [Curve](class_curve.html#class-curve))
- [Curve](class_curve.html#class-curve) get_curve()

Determines the radius of the tube along its length. The radius of a particular section ring is obtained by multiplying the baseline radius by the value of this curve at the given distance. For values smaller than `0`, the faces will be inverted. Should be a unit [Curve](class_curve.html#class-curve).

[int](class_int.html#class-int) radial_steps = `8` 🔗

- void set_radial_steps(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_radial_steps()

The number of sides on the tube. For example, a value of `5` means the tube will be pentagonal. Higher values result in a more detailed tube at the cost of performance.

[float](class_float.html#class-float) radius = `0.5` 🔗

- void set_radius(value: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_radius()

The baseline radius of the tube. The radius of a particular section ring is obtained by multiplying this radius by the value of the curve at the given distance.

[float](class_float.html#class-float) section_length = `0.2` 🔗

- void set_section_length(value: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_section_length()

The length of a section of the tube.

[int](class_int.html#class-int) section_rings = `3` 🔗

- void set_section_rings(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_section_rings()

The number of rings in a section. The curve is sampled on each ring to determine its radius. Higher values result in a more detailed tube at the cost of performance.

[int](class_int.html#class-int) sections = `5` 🔗

- void set_sections(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_sections()

The total number of sections on the tube.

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
