# Source: https://docs.godotengine.org/en/stable/classes/class_expression.html

# Expression

- Godot Engine 4.6 documentation in English
  
  - All classes
- Expression

# Expression

Inherits: [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

A class that stores an expression you can execute.

## Description

An expression can be made of any arithmetic operation, built-in math function call, method call of a passed instance, or built-in type construction call.

An example expression text using the built-in math functions could be `sqrt(pow(3, 2) + pow(4, 2))`.

In the following example we use a [LineEdit](class_lineedit.html#class-lineedit) node to write our expression and show the result.

```
var
 
expression
 
=
 
Expression
.
new
()

func
 
_ready
():

    
$LineEdit
.
text_submitted
.
connect
(
self
.
_on_text_submitted
)

func
 
_on_text_submitted
(
command
):

    
var
 
error
 
=
 
expression
.
parse
(
command
)

    
if
 
error
 
!=
 
OK
:

        
print
(
expression
.
get_error_text
())

        
return

    
var
 
result
 
=
 
expression
.
execute
()

    
if
 
not
 
expression
.
has_execute_failed
():

        
$LineEdit
.
text
 
=
 
str
(
result
)
```

```
private
 
Expression
 
_expression
 
=
 
new
 
Expression
();

public
 
override
 
void
 
_Ready
()

{

    
GetNode
<
LineEdit
>
(
"LineEdit"
).
TextSubmitted
 
+=
 
OnTextEntered
;

}

private
 
void
 
OnTextEntered
(
string
 
command
)

{

    
Error
 
error
 
=
 
_expression
.
Parse
(
command
);

    
if
 
(
error
 
!=
 
Error
.
Ok
)

    
{

        
GD
.
Print
(
_expression
.
GetErrorText
());

        
return
;

    
}

    
Variant
 
result
 
=
 
_expression
.
Execute
();

    
if
 
(
!
_expression
.
HasExecuteFailed
())

    
{

        
GetNode
<
LineEdit
>
(
"LineEdit"
).
Text
 
=
 
result
.
ToString
();

    
}

}
```

## Tutorials

- [Evaluating Expressions](../tutorials/scripting/evaluating_expressions.html)

## Methods

| Variant | execute (inputs: Array = [], base_instance: Object = null, show_error: bool = true, const_calls_only: bool = false) |
| --- | --- |
| String | get_error_text () const |
| bool | has_execute_failed () const |
| Error | parse (expression: String , input_names: PackedStringArray = PackedStringArray()) |

## Method Descriptions

[Variant](class_variant.html#class-variant) execute(inputs: [Array](class_array.html#class-array) = [], base_instance: [Object](class_object.html#class-object) = null, show_error: [bool](class_bool.html#class-bool) = true, const_calls_only: [bool](class_bool.html#class-bool) = false) 🔗

Executes the expression that was previously parsed by parse() and returns the result. Before you use the returned object, you should check if the method failed by calling has_execute_failed().

If you defined input variables in parse(), you can specify their values in the inputs array, in the same order.

[String](class_string.html#class-string) get_error_text() const 🔗

Returns the error text if parse() or execute() has failed.

[bool](class_bool.html#class-bool) has_execute_failed() const 🔗

Returns `true` if execute() has failed.

[Error](class_%40globalscope.html#enum-globalscope-error) parse(expression: [String](class_string.html#class-string), input_names: [PackedStringArray](class_packedstringarray.html#class-packedstringarray) = PackedStringArray()) 🔗

Parses the expression and returns an [Error](class_%40globalscope.html#enum-globalscope-error) code.

You can optionally specify names of variables that may appear in the expression with `input_names`, so that you can bind them when it gets executed.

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
