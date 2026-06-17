# Source: https://docs.godotengine.org/en/stable/classes/class_rdpipelinecolorblendstate.html

# RDPipelineColorBlendState

- Godot Engine 4.6 documentation in English
  
  - All classes
- RDPipelineColorBlendState

# RDPipelineColorBlendState

Inherits: [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Pipeline color blend state (used by [RenderingDevice](class_renderingdevice.html#class-renderingdevice)).

## Description

This object is used by [RenderingDevice](class_renderingdevice.html#class-renderingdevice).

## Properties

| Array [ RDPipelineColorBlendStateAttachment ] | attachments | [] |
| --- | --- | --- |
| Color | blend_constant | Color(0, 0, 0, 1) |
| bool | enable_logic_op | false |
| LogicOperation | logic_op | 0 |

## Property Descriptions

[Array](class_array.html#class-array)[[RDPipelineColorBlendStateAttachment](class_rdpipelinecolorblendstateattachment.html#class-rdpipelinecolorblendstateattachment)] attachments = `[]` 🔗

- void set_attachments(value: [Array](class_array.html#class-array)[[RDPipelineColorBlendStateAttachment](class_rdpipelinecolorblendstateattachment.html#class-rdpipelinecolorblendstateattachment)])
- [Array](class_array.html#class-array)[[RDPipelineColorBlendStateAttachment](class_rdpipelinecolorblendstateattachment.html#class-rdpipelinecolorblendstateattachment)] get_attachments()

The attachments that are blended together.

[Color](class_color.html#class-color) blend_constant = `Color(0, 0, 0, 1)` 🔗

- void set_blend_constant(value: [Color](class_color.html#class-color))
- [Color](class_color.html#class-color) get_blend_constant()

The constant color to blend with. See also [RenderingDevice.draw_list_set_blend_constants()](class_renderingdevice.html#class-renderingdevice-method-draw-list-set-blend-constants).

[bool](class_bool.html#class-bool) enable_logic_op = `false` 🔗

- void set_enable_logic_op(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) get_enable_logic_op()

If `true`, performs the logic operation defined in logic_op.

[LogicOperation](class_renderingdevice.html#enum-renderingdevice-logicoperation) logic_op = `0` 🔗

- void set_logic_op(value: [LogicOperation](class_renderingdevice.html#enum-renderingdevice-logicoperation))
- [LogicOperation](class_renderingdevice.html#enum-renderingdevice-logicoperation) get_logic_op()

The logic operation to perform for blending. Only effective if enable_logic_op is `true`.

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
