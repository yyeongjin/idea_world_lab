# Source: https://docs.godotengine.org/en/stable/classes/class_packeddatacontainer.html

# PackedDataContainer

- Godot Engine 4.6 documentation in English
  
  - All classes
- PackedDataContainer

# PackedDataContainer

Deprecated: Use [@GlobalScope.var_to_bytes()](class_%40globalscope.html#class-globalscope-method-var-to-bytes) or [FileAccess.store_var()](class_fileaccess.html#class-fileaccess-method-store-var) instead. To enable data compression, use [PackedByteArray.compress()](class_packedbytearray.html#class-packedbytearray-method-compress) or [FileAccess.open_compressed()](class_fileaccess.html#class-fileaccess-method-open-compressed).

Inherits: [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Efficiently packs and serializes [Array](class_array.html#class-array) or [Dictionary](class_dictionary.html#class-dictionary).

## Description

PackedDataContainer can be used to efficiently store data from untyped containers. The data is packed into raw bytes and can be saved to file. Only [Array](class_array.html#class-array) and [Dictionary](class_dictionary.html#class-dictionary) can be stored this way.

You can retrieve the data by iterating on the container, which will work as if iterating on the packed data itself. If the packed container is a [Dictionary](class_dictionary.html#class-dictionary), the data can be retrieved by key names ([String](class_string.html#class-string)/[StringName](class_stringname.html#class-stringname) only).

```
var
 
data
 
=
 
{
 
"key"
:
 
"value"
,
 
"another_key"
:
 
123
,
 
"lock"
:
 
Vector2
()
 
}

var
 
packed
 
=
 
PackedDataContainer
.
new
()

packed
.
pack
(
data
)

ResourceSaver
.
save
(
packed
,
 
"packed_data.res"
)
```

```
var
 
container
 
=
 
load
(
"packed_data.res"
)

for
 
key
 
in
 
container
:

    
prints
(
key
,
 
container
[
key
])
```

Prints:

```
key value
lock (0, 0)
another_key 123
```

Nested containers will be packed recursively. While iterating, they will be returned as [PackedDataContainerRef](class_packeddatacontainerref.html#class-packeddatacontainerref).

## Methods

| Error | pack (value: Variant ) |
| --- | --- |
| int | size () const |

## Method Descriptions

[Error](class_%40globalscope.html#enum-globalscope-error) pack(value: [Variant](class_variant.html#class-variant)) 🔗

Packs the given container into a binary representation. The `value` must be either [Array](class_array.html#class-array) or [Dictionary](class_dictionary.html#class-dictionary), any other type will result in invalid data error.

Note: Subsequent calls to this method will overwrite the existing data.

[int](class_int.html#class-int) size() const 🔗

Returns the size of the packed container (see [Array.size()](class_array.html#class-array-method-size) and [Dictionary.size()](class_dictionary.html#class-dictionary-method-size)).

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
