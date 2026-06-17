# Source: https://docs.godotengine.org/en/stable/engine_details/development/configuring_an_ide/index.html

Godot Engine 4.6 documentation in English
Engine development
Configuring an IDE
Edit on GitHub
Learn how to contribute!
Configuring an IDE

We assume that you have already
cloned
and
compiled
Godot.
You can easily develop Godot with any text editor and by invoking
scons
on the command line, but if you want to work with an IDE (Integrated
Development Environment), here are setup instructions for some popular ones:
Android Studio
CLion
Code::Blocks
KDevelop
Qt Creator
JetBrains Rider
Visual Studio
Visual Studio Code
Xcode
It is possible to use other IDEs, but their setup is not documented yet.
If your editor supports the
language server protocol
,
you can use
clangd
for completion, diagnostics, and more.
You can generate a compilation database for use with clangd one of two ways:
# Generate compile_commands.json while compiling
scons
compiledb
=
yes
# Generate compile_commands.json without compiling
scons
compiledb
=
yes
compile_commands.json
Copy to clipboard