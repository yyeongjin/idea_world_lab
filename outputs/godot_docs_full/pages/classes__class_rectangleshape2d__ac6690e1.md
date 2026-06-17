# Source: https://docs.godotengine.org/en/stable/classes/class_rectangleshape2d.html

Godot Engine 4.6 documentation in English
All classes
RectangleShape2D
RectangleShape2D

Inherits:
Shape2D
<
Resource
<
RefCounted
<
Object
A 2D rectangle shape used for physics collision.
Description

A 2D rectangle shape, intended for use in physics. Usually used to provide a shape for a
CollisionShape2D
.
Performance:
RectangleShape2D
is fast to check collisions against. It is faster than
CapsuleShape2D
, but slower than
CircleShape2D
.
Tutorials

2D Pong Demo
2D Kinematic Character Demo
Properties

Vector2
size
Vector2(20,
20)
Property Descriptions

Vector2
size
=
Vector2(20,
20)
🔗
void
set_size
(value:
Vector2
)
Vector2
get_size
()
The rectangle's width and height.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.