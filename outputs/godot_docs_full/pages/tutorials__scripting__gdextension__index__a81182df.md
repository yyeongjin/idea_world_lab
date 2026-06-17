# Source: https://docs.godotengine.org/en/stable/tutorials/scripting/gdextension/index.html

# The GDExtension system

- Godot Engine 4.6 documentation in English
  
  - Scripting
- The GDExtension system
- - Edit on GitHub
  
  
Learn how to contribute!

# The GDExtension system

GDExtension is a Godot-specific technology that lets the engine interact with
native [shared libraries](https://en.wikipedia.org/wiki/Shared_library)
at runtime. You can use it to run native code without compiling it with the engine.

Note

GDExtension is not a scripting language and has no relation to
[GDScript](../gdscript/index.html#doc-gdscript).

This section describes how GDExtension works, and is generally aimed at people wanting to make a GDExtension from
scratch, for example to create language bindings. If you want to use existing language bindings, please refer to other
articles instead, such as the articles about [C++ (godot-cpp)](../cpp/index.html#doc-godot-cpp) or one of the
[community-made ones](../other_languages.html#doc-what-is-gdnative-third-party-bindings).

 Previous
Next 

© Copyright 2014-present Juan Linietsky, Ariel Manzur and the Godot community (CC BY 3.0).

  Built with Sphinx using a
    theme
    provided by Read the Docs.
