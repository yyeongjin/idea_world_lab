# Source: https://docs.godotengine.org/en/stable/tutorials/scripting/c_sharp/diagnostics/GD0101.html

Godot Engine 4.6 documentation in English
Scripting
C#/.NET
C# diagnostics
GD0101: The exported member is static
Edit on GitHub
Learn how to contribute!
GD0101: The exported member is static

Rule ID
GD0101
Category
Usage
Fix is breaking or non-breaking
Breaking - If the
static
keyword is removed
Non-breaking - If the
[Export]
attribute is removed
Enabled by default
Yes
Cause

A static member is annotated with the
[Export]
attribute. Static members
can't be exported.
Rule description

Godot doesn't allow exporting static members.
// Static members can't be exported.
[Export]
public
static
int
InvalidProperty
{
get
;
set
;
}
// Instance members can be exported.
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
Copy to clipboard
How to fix violations

To fix a violation of this rule, remove the
[Export]
attribute or remove the
static
keyword.
When to suppress warnings

Do not suppress a warning from this rule. Static members can't be exported so
they will be ignored by Godot, resulting in runtime errors.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.