# Source: https://docs.godotengine.org/en/stable/classes/class_semaphore.html

# Semaphore

- Godot Engine 4.6 documentation in English
  
  - All classes
- Semaphore

# Semaphore

Inherits: [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

A synchronization mechanism used to control access to a shared resource by [Thread](class_thread.html#class-thread)s.

## Description

A synchronization semaphore that can be used to synchronize multiple [Thread](class_thread.html#class-thread)s. Initialized to zero on creation. For a binary version, see [Mutex](class_mutex.html#class-mutex).

Warning: Semaphores must be used carefully to avoid deadlocks.

Warning: To guarantee that the operating system is able to perform proper cleanup (no crashes, no deadlocks), these conditions must be met:

- When a Semaphore's reference count reaches zero and it is therefore destroyed, no threads must be waiting on it.
- When a [Thread](class_thread.html#class-thread)'s reference count reaches zero and it is therefore destroyed, it must not be waiting on any semaphore.

## Tutorials

- [Using multiple threads](../tutorials/performance/using_multiple_threads.html)
- [Thread-safe APIs](../tutorials/performance/thread_safe_apis.html)

## Methods

| void | post (count: int = 1) |
| --- | --- |
| bool | try_wait () |
| void | wait () |

## Method Descriptions

void post(count: [int](class_int.html#class-int) = 1) 🔗

Lowers the Semaphore, allowing one thread in, or more if `count` is specified.

[bool](class_bool.html#class-bool) try_wait() 🔗

Like wait(), but won't block, so if the value is zero, fails immediately and returns `false`. If non-zero, it returns `true` to report success.

void wait() 🔗

Waits for the Semaphore, if its value is zero, blocks until non-zero.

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
