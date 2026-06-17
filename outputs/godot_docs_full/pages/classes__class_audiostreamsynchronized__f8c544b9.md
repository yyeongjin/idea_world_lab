# Source: https://docs.godotengine.org/en/stable/classes/class_audiostreamsynchronized.html

# AudioStreamSynchronized

- Godot Engine 4.6 documentation in English
  
  - All classes
- AudioStreamSynchronized

# AudioStreamSynchronized

Inherits: [AudioStream](class_audiostream.html#class-audiostream) < [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Stream that can be fitted with sub-streams, which will be played in-sync.

## Description

This is a stream that can be fitted with sub-streams, which will be played in-sync. The streams begin at exactly the same time when play is pressed, and will end when the last of them ends. If one of the sub-streams loops, then playback will continue.

## Properties

| int | stream_count | 0 |
| --- | --- | --- |

## Methods

| AudioStream | get_sync_stream (stream_index: int ) const |
| --- | --- |
| float | get_sync_stream_volume (stream_index: int ) const |
| void | set_sync_stream (stream_index: int , audio_stream: AudioStream ) |
| void | set_sync_stream_volume (stream_index: int , volume_db: float ) |

## Constants

MAX_STREAMS = `32` 🔗

Maximum amount of streams that can be synchronized.

## Property Descriptions

[int](class_int.html#class-int) stream_count = `0` 🔗

- void set_stream_count(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_stream_count()

Set the total amount of streams that will be played back synchronized.

## Method Descriptions

[AudioStream](class_audiostream.html#class-audiostream) get_sync_stream(stream_index: [int](class_int.html#class-int)) const 🔗

Get one of the synchronized streams, by index.

[float](class_float.html#class-float) get_sync_stream_volume(stream_index: [int](class_int.html#class-int)) const 🔗

Get the volume of one of the synchronized streams, by index.

void set_sync_stream(stream_index: [int](class_int.html#class-int), audio_stream: [AudioStream](class_audiostream.html#class-audiostream)) 🔗

Set one of the synchronized streams, by index.

void set_sync_stream_volume(stream_index: [int](class_int.html#class-int), volume_db: [float](class_float.html#class-float)) 🔗

Set the volume of one of the synchronized streams, by index.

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
