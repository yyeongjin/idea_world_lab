# Source: https://docs.godotengine.org/en/stable/classes/class_audioeffectchorus.html

# AudioEffectChorus

- Godot Engine 4.6 documentation in English
  
  - All classes
- AudioEffectChorus

# AudioEffectChorus

Inherits: [AudioEffect](class_audioeffect.html#class-audioeffect) < [Resource](class_resource.html#class-resource) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Adds a chorus audio effect.

## Description

Adds a chorus audio effect. The effect applies a filter with voices to duplicate the audio source and manipulate it through the filter.

## Tutorials

- [Audio buses](../tutorials/audio/audio_buses.html)

## Properties

| float | dry | 1.0 |
| --- | --- | --- |
| float | voice/1/cutoff_hz | 8000.0 |
| float | voice/1/delay_ms | 15.0 |
| float | voice/1/depth_ms | 2.0 |
| float | voice/1/level_db | 0.0 |
| float | voice/1/pan | -0.5 |
| float | voice/1/rate_hz | 0.8 |
| float | voice/2/cutoff_hz | 8000.0 |
| float | voice/2/delay_ms | 20.0 |
| float | voice/2/depth_ms | 3.0 |
| float | voice/2/level_db | 0.0 |
| float | voice/2/pan | 0.5 |
| float | voice/2/rate_hz | 1.2 |
| float | voice/3/cutoff_hz |  |
| float | voice/3/delay_ms |  |
| float | voice/3/depth_ms |  |
| float | voice/3/level_db |  |
| float | voice/3/pan |  |
| float | voice/3/rate_hz |  |
| float | voice/4/cutoff_hz |  |
| float | voice/4/delay_ms |  |
| float | voice/4/depth_ms |  |
| float | voice/4/level_db |  |
| float | voice/4/pan |  |
| float | voice/4/rate_hz |  |
| int | voice_count | 2 |
| float | wet | 0.5 |

## Methods

| float | get_voice_cutoff_hz (voice_idx: int ) const |
| --- | --- |
| float | get_voice_delay_ms (voice_idx: int ) const |
| float | get_voice_depth_ms (voice_idx: int ) const |
| float | get_voice_level_db (voice_idx: int ) const |
| float | get_voice_pan (voice_idx: int ) const |
| float | get_voice_rate_hz (voice_idx: int ) const |
| void | set_voice_cutoff_hz (voice_idx: int , cutoff_hz: float ) |
| void | set_voice_delay_ms (voice_idx: int , delay_ms: float ) |
| void | set_voice_depth_ms (voice_idx: int , depth_ms: float ) |
| void | set_voice_level_db (voice_idx: int , level_db: float ) |
| void | set_voice_pan (voice_idx: int , pan: float ) |
| void | set_voice_rate_hz (voice_idx: int , rate_hz: float ) |

## Property Descriptions

[float](class_float.html#class-float) dry = `1.0` 🔗

- void set_dry(value: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_dry()

The effect's raw signal.

[float](class_float.html#class-float) voice/1/cutoff_hz = `8000.0` 🔗

- void set_voice_cutoff_hz(voice_idx: [int](class_int.html#class-int), cutoff_hz: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_cutoff_hz(voice_idx: [int](class_int.html#class-int)) const

The voice's cutoff frequency.

[float](class_float.html#class-float) voice/1/delay_ms = `15.0` 🔗

- void set_voice_delay_ms(voice_idx: [int](class_int.html#class-int), delay_ms: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_delay_ms(voice_idx: [int](class_int.html#class-int)) const

The voice's signal delay.

[float](class_float.html#class-float) voice/1/depth_ms = `2.0` 🔗

- void set_voice_depth_ms(voice_idx: [int](class_int.html#class-int), depth_ms: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_depth_ms(voice_idx: [int](class_int.html#class-int)) const

The voice filter's depth.

[float](class_float.html#class-float) voice/1/level_db = `0.0` 🔗

- void set_voice_level_db(voice_idx: [int](class_int.html#class-int), level_db: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_level_db(voice_idx: [int](class_int.html#class-int)) const

The voice's volume.

[float](class_float.html#class-float) voice/1/pan = `-0.5` 🔗

- void set_voice_pan(voice_idx: [int](class_int.html#class-int), pan: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_pan(voice_idx: [int](class_int.html#class-int)) const

The voice's pan level.

[float](class_float.html#class-float) voice/1/rate_hz = `0.8` 🔗

- void set_voice_rate_hz(voice_idx: [int](class_int.html#class-int), rate_hz: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_rate_hz(voice_idx: [int](class_int.html#class-int)) const

The voice's filter rate.

[float](class_float.html#class-float) voice/2/cutoff_hz = `8000.0` 🔗

- void set_voice_cutoff_hz(voice_idx: [int](class_int.html#class-int), cutoff_hz: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_cutoff_hz(voice_idx: [int](class_int.html#class-int)) const

The voice's cutoff frequency.

[float](class_float.html#class-float) voice/2/delay_ms = `20.0` 🔗

- void set_voice_delay_ms(voice_idx: [int](class_int.html#class-int), delay_ms: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_delay_ms(voice_idx: [int](class_int.html#class-int)) const

The voice's signal delay.

[float](class_float.html#class-float) voice/2/depth_ms = `3.0` 🔗

- void set_voice_depth_ms(voice_idx: [int](class_int.html#class-int), depth_ms: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_depth_ms(voice_idx: [int](class_int.html#class-int)) const

The voice filter's depth.

[float](class_float.html#class-float) voice/2/level_db = `0.0` 🔗

- void set_voice_level_db(voice_idx: [int](class_int.html#class-int), level_db: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_level_db(voice_idx: [int](class_int.html#class-int)) const

The voice's volume.

[float](class_float.html#class-float) voice/2/pan = `0.5` 🔗

- void set_voice_pan(voice_idx: [int](class_int.html#class-int), pan: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_pan(voice_idx: [int](class_int.html#class-int)) const

The voice's pan level.

[float](class_float.html#class-float) voice/2/rate_hz = `1.2` 🔗

- void set_voice_rate_hz(voice_idx: [int](class_int.html#class-int), rate_hz: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_rate_hz(voice_idx: [int](class_int.html#class-int)) const

The voice's filter rate.

[float](class_float.html#class-float) voice/3/cutoff_hz 🔗

- void set_voice_cutoff_hz(voice_idx: [int](class_int.html#class-int), cutoff_hz: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_cutoff_hz(voice_idx: [int](class_int.html#class-int)) const

The voice's cutoff frequency.

[float](class_float.html#class-float) voice/3/delay_ms 🔗

- void set_voice_delay_ms(voice_idx: [int](class_int.html#class-int), delay_ms: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_delay_ms(voice_idx: [int](class_int.html#class-int)) const

The voice's signal delay.

[float](class_float.html#class-float) voice/3/depth_ms 🔗

- void set_voice_depth_ms(voice_idx: [int](class_int.html#class-int), depth_ms: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_depth_ms(voice_idx: [int](class_int.html#class-int)) const

The voice filter's depth.

[float](class_float.html#class-float) voice/3/level_db 🔗

- void set_voice_level_db(voice_idx: [int](class_int.html#class-int), level_db: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_level_db(voice_idx: [int](class_int.html#class-int)) const

The voice's volume.

[float](class_float.html#class-float) voice/3/pan 🔗

- void set_voice_pan(voice_idx: [int](class_int.html#class-int), pan: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_pan(voice_idx: [int](class_int.html#class-int)) const

The voice's pan level.

[float](class_float.html#class-float) voice/3/rate_hz 🔗

- void set_voice_rate_hz(voice_idx: [int](class_int.html#class-int), rate_hz: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_rate_hz(voice_idx: [int](class_int.html#class-int)) const

The voice's filter rate.

[float](class_float.html#class-float) voice/4/cutoff_hz 🔗

- void set_voice_cutoff_hz(voice_idx: [int](class_int.html#class-int), cutoff_hz: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_cutoff_hz(voice_idx: [int](class_int.html#class-int)) const

The voice's cutoff frequency.

[float](class_float.html#class-float) voice/4/delay_ms 🔗

- void set_voice_delay_ms(voice_idx: [int](class_int.html#class-int), delay_ms: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_delay_ms(voice_idx: [int](class_int.html#class-int)) const

The voice's signal delay.

[float](class_float.html#class-float) voice/4/depth_ms 🔗

- void set_voice_depth_ms(voice_idx: [int](class_int.html#class-int), depth_ms: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_depth_ms(voice_idx: [int](class_int.html#class-int)) const

The voice filter's depth.

[float](class_float.html#class-float) voice/4/level_db 🔗

- void set_voice_level_db(voice_idx: [int](class_int.html#class-int), level_db: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_level_db(voice_idx: [int](class_int.html#class-int)) const

The voice's volume.

[float](class_float.html#class-float) voice/4/pan 🔗

- void set_voice_pan(voice_idx: [int](class_int.html#class-int), pan: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_pan(voice_idx: [int](class_int.html#class-int)) const

The voice's pan level.

[float](class_float.html#class-float) voice/4/rate_hz 🔗

- void set_voice_rate_hz(voice_idx: [int](class_int.html#class-int), rate_hz: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_voice_rate_hz(voice_idx: [int](class_int.html#class-int)) const

The voice's filter rate.

[int](class_int.html#class-int) voice_count = `2` 🔗

- void set_voice_count(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_voice_count()

The number of voices in the effect.

[float](class_float.html#class-float) wet = `0.5` 🔗

- void set_wet(value: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_wet()

The effect's processed signal.

## Method Descriptions

[float](class_float.html#class-float) get_voice_cutoff_hz(voice_idx: [int](class_int.html#class-int)) const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) get_voice_delay_ms(voice_idx: [int](class_int.html#class-int)) const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) get_voice_depth_ms(voice_idx: [int](class_int.html#class-int)) const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) get_voice_level_db(voice_idx: [int](class_int.html#class-int)) const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) get_voice_pan(voice_idx: [int](class_int.html#class-int)) const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) get_voice_rate_hz(voice_idx: [int](class_int.html#class-int)) const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void set_voice_cutoff_hz(voice_idx: [int](class_int.html#class-int), cutoff_hz: [float](class_float.html#class-float)) 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void set_voice_delay_ms(voice_idx: [int](class_int.html#class-int), delay_ms: [float](class_float.html#class-float)) 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void set_voice_depth_ms(voice_idx: [int](class_int.html#class-int), depth_ms: [float](class_float.html#class-float)) 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void set_voice_level_db(voice_idx: [int](class_int.html#class-int), level_db: [float](class_float.html#class-float)) 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void set_voice_pan(voice_idx: [int](class_int.html#class-int), pan: [float](class_float.html#class-float)) 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void set_voice_rate_hz(voice_idx: [int](class_int.html#class-int), rate_hz: [float](class_float.html#class-float)) 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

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
