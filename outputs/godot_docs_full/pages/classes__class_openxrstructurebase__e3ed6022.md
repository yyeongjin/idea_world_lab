# Source: https://docs.godotengine.org/en/stable/classes/class_openxrstructurebase.html

# OpenXRStructureBase

- Godot Engine 4.6 documentation in English
  
  - All classes
- OpenXRStructureBase

# OpenXRStructureBase

Inherits: [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Inherited By: [OpenXRSpatialContextPersistenceConfig](class_openxrspatialcontextpersistenceconfig.html#class-openxrspatialcontextpersistenceconfig)

Object for storing OpenXR structure data.

## Description

Object for storing OpenXR structure data that is passed when calling into OpenXR APIs.

## Properties

| OpenXRStructureBase | next |
| --- | --- |

## Methods

| int | _get_header (next: int ) virtual |
| --- | --- |
| int | get_structure_type () |

## Property Descriptions

OpenXRStructureBase next 🔗

- void set_next(value: OpenXRStructureBase)
- OpenXRStructureBase get_next()

Setting another structure object here chains these structures together to extend the API functionality. Consult the OpenXR documentation for which structures can be used with a given API call.

## Method Descriptions

[int](class_int.html#class-int) _get_header(next: [int](class_int.html#class-int)) virtual 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) get_structure_type() 🔗

Returns the structure type (OpenXR `XrStructureType`) used for this structure.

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
