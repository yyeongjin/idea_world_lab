# Source: https://docs.godotengine.org/en/stable/classes/class_navigationpathqueryresult2d.html

# NavigationPathQueryResult2D

- Godot Engine 4.6 documentation in English
  
  - All classes
- NavigationPathQueryResult2D

# NavigationPathQueryResult2D

Experimental: This class may be changed or removed in future versions.

Inherits: [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Represents the result of a 2D pathfinding query.

## Description

This class stores the result of a 2D navigation path query from the [NavigationServer2D](class_navigationserver2d.html#class-navigationserver2d).

## Tutorials

- [Using NavigationPathQueryObjects](../tutorials/navigation/navigation_using_navigationpathqueryobjects.html)

## Properties

| PackedVector2Array | path | PackedVector2Array() |
| --- | --- | --- |
| float | path_length | 0.0 |
| PackedInt64Array | path_owner_ids | PackedInt64Array() |
| Array [ RID ] | path_rids | [] |
| PackedInt32Array | path_types | PackedInt32Array() |

## Methods

| void | reset () |
| --- | --- |

## Enumerations

enum PathSegmentType: 🔗

PathSegmentType PATH_SEGMENT_TYPE_REGION = `0`

This segment of the path goes through a region.

PathSegmentType PATH_SEGMENT_TYPE_LINK = `1`

This segment of the path goes through a link.

## Property Descriptions

[PackedVector2Array](class_packedvector2array.html#class-packedvector2array) path = `PackedVector2Array()` 🔗

- void set_path(value: [PackedVector2Array](class_packedvector2array.html#class-packedvector2array))
- [PackedVector2Array](class_packedvector2array.html#class-packedvector2array) get_path()

The resulting path array from the navigation query. All path array positions are in global coordinates. Without customized query parameters this is the same path as returned by [NavigationServer2D.map_get_path()](class_navigationserver2d.html#class-navigationserver2d-method-map-get-path).

Note: The returned array is copied and any changes to it will not update the original property value. See [PackedVector2Array](class_packedvector2array.html#class-packedvector2array) for more details.

[float](class_float.html#class-float) path_length = `0.0` 🔗

- void set_path_length(value: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_path_length()

Returns the length of the path.

[PackedInt64Array](class_packedint64array.html#class-packedint64array) path_owner_ids = `PackedInt64Array()` 🔗

- void set_path_owner_ids(value: [PackedInt64Array](class_packedint64array.html#class-packedint64array))
- [PackedInt64Array](class_packedint64array.html#class-packedint64array) get_path_owner_ids()

The `ObjectID`s of the [Object](class_object.html#class-object)s which manage the regions and links each point of the path goes through.

Note: The returned array is copied and any changes to it will not update the original property value. See [PackedInt64Array](class_packedint64array.html#class-packedint64array) for more details.

[Array](class_array.html#class-array)[[RID](class_rid.html#class-rid)] path_rids = `[]` 🔗

- void set_path_rids(value: [Array](class_array.html#class-array)[[RID](class_rid.html#class-rid)])
- [Array](class_array.html#class-array)[[RID](class_rid.html#class-rid)] get_path_rids()

The [RID](class_rid.html#class-rid)s of the regions and links that each point of the path goes through.

[PackedInt32Array](class_packedint32array.html#class-packedint32array) path_types = `PackedInt32Array()` 🔗

- void set_path_types(value: [PackedInt32Array](class_packedint32array.html#class-packedint32array))
- [PackedInt32Array](class_packedint32array.html#class-packedint32array) get_path_types()

The type of navigation primitive (region or link) that each point of the path goes through.

Note: The returned array is copied and any changes to it will not update the original property value. See [PackedInt32Array](class_packedint32array.html#class-packedint32array) for more details.

## Method Descriptions

void reset() 🔗

Reset the result object to its initial state. This is useful to reuse the object across multiple queries.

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
