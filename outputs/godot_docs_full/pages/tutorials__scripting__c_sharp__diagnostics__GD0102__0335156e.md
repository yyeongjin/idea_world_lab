# Source: https://docs.godotengine.org/en/stable/tutorials/scripting/c_sharp/diagnostics/GD0102.html

# GD0102: The type of the exported member is not supported

- Godot Engine 4.6 documentation in English
  
  - Scripting
- C#/.NET
- C# diagnostics
- GD0102: The type of the exported member is not supported
- - Edit on GitHub
  
  
Learn how to contribute!

# GD0102: The type of the exported member is not supported

|  |  |
| --- | --- |
| Rule ID | GD0102 |
| Category | Usage |
| Fix is breaking or non-breaking | Breaking - If the member type is changed Non-breaking - If the [Export] attribute is removed |
| Enabled by default | Yes |

## Cause

An unsupported type is specified for a member annotated with the `[Export]`
attribute when a
[Variant-compatible type](../c_sharp_variant.html#c-sharp-variant-compatible-types) is expected.

## Rule description

Every exported member must be Variant-compatible so it can be marshalled by
the engine.

```
class
 
SomeType
 
{
 
}

// SomeType is not a valid member type because it doesn't derive from GodotObject,

// so it's not compatible with Variant.

[Export]

public
 
SomeType
 
InvalidProperty
 
{
 
get
;
 
set
;
 
}

// System.Int32 is a valid type because it's compatible with Variant.

[Export]

public
 
int
 
ValidProperty
 
{
 
get
;
 
set
;
 
}
```

## How to fix violations

To fix a violation of this rule, change the member's type to be Variant-compatible
or remove the `[Export]` attribute.

## When to suppress warnings

Do not suppress a warning from this rule. Members with types that can't be marshalled
will result in runtime errors.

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
