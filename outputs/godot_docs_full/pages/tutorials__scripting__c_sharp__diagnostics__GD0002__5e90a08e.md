# Source: https://docs.godotengine.org/en/stable/tutorials/scripting/c_sharp/diagnostics/GD0002.html

# GD0002: Missing partial modifier on declaration of type which contains nested classes that derive from GodotObject

- Godot Engine 4.6 documentation in English
  
  - Scripting
- C#/.NET
- C# diagnostics
- GD0002: Missing partial modifier on declaration of type which contains nested classes that derive from GodotObject
- - Edit on GitHub
  
  
Learn how to contribute!

# GD0002: Missing partial modifier on declaration of type which contains nested classes that derive from GodotObject

|  |  |
| --- | --- |
| Rule ID | GD0002 |
| Category | Usage |
| Fix is breaking or non-breaking | Non-breaking |
| Enabled by default | Yes |

## Cause

A type that derives from `GodotObject` is contained in a non-partial type declaration.

## Rule description

Godot source generators add generated code to user-defined types to implement
the integration with the engine. Source generators can't add generated code to
types that aren't declared partial.

```
public
 
class
 
InvalidParentType

{

    
// MyNode is contained in a non-partial type so the source generators

    
// can't enhance this type to work with Godot.

    
public
 
partial
 
class
 
MyNode
 
:
 
Node
 
{
 
}

}

public
 
partial
 
class
 
ValidParentType

{

    
// MyNode is contained in a partial type so the source generators

    
// can enhance this type to work with Godot.

    
public
 
partial
 
class
 
MyNode
 
:
 
Node
 
{
 
}

}
```

## How to fix violations

To fix a violation of this rule, add the `partial` keyword to the type
declaration.

## When to suppress warnings

Do not suppress a warning from this rule. Types that derive from `GodotObject`
but aren't partial can't be enhanced by the source generators, resulting in
unexpected runtime errors.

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
