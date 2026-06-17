# Source: https://docs.godotengine.org/en/stable/classes/class_xrinterfaceextension.html

# XRInterfaceExtension

- Godot Engine 4.6 documentation in English
  
  - All classes
- XRInterfaceExtension

# XRInterfaceExtension

Inherits: [XRInterface](class_xrinterface.html#class-xrinterface) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Base class for XR interface extensions (plugins).

## Description

External XR interface plugins should inherit from this class.

## Tutorials

- [XR documentation index](../tutorials/xr/index.html)

## Methods

| void | _end_frame () virtual |
| --- | --- |
| bool | _get_anchor_detection_is_enabled () virtual const |
| int | _get_camera_feed_id () virtual const |
| Transform3D | _get_camera_transform () virtual |
| int | _get_capabilities () virtual const |
| RID | _get_color_texture () virtual |
| RID | _get_depth_texture () virtual |
| StringName | _get_name () virtual const |
| PackedVector3Array | _get_play_area () virtual const |
| PlayAreaMode | _get_play_area_mode () virtual const |
| PackedFloat64Array | _get_projection_for_view (view: int , aspect: float , z_near: float , z_far: float ) virtual |
| Vector2 | _get_render_target_size () virtual |
| PackedStringArray | _get_suggested_pose_names (tracker_name: StringName ) virtual const |
| PackedStringArray | _get_suggested_tracker_names () virtual const |
| Dictionary | _get_system_info () virtual const |
| TrackingStatus | _get_tracking_status () virtual const |
| Transform3D | _get_transform_for_view (view: int , cam_transform: Transform3D ) virtual |
| RID | _get_velocity_texture () virtual |
| int | _get_view_count () virtual |
| RID | _get_vrs_texture () virtual |
| VRSTextureFormat | _get_vrs_texture_format () virtual |
| bool | _initialize () virtual |
| bool | _is_initialized () virtual const |
| void | _post_draw_viewport (render_target: RID , screen_rect: Rect2 ) virtual |
| bool | _pre_draw_viewport (render_target: RID ) virtual |
| void | _pre_render () virtual |
| void | _process () virtual |
| void | _set_anchor_detection_is_enabled (enabled: bool ) virtual |
| bool | _set_play_area_mode (mode: PlayAreaMode ) virtual const |
| bool | _supports_play_area_mode (mode: PlayAreaMode ) virtual const |
| void | _trigger_haptic_pulse (action_name: String , tracker_name: StringName , frequency: float , amplitude: float , duration_sec: float , delay_sec: float ) virtual |
| void | _uninitialize () virtual |
| void | add_blit (render_target: RID , src_rect: Rect2 , dst_rect: Rect2i , use_layer: bool , layer: int , apply_lens_distortion: bool , eye_center: Vector2 , k1: float , k2: float , upscale: float , aspect_ratio: float ) |
| RID | get_color_texture () |
| RID | get_depth_texture () |
| RID | get_render_target_texture (render_target: RID ) |
| RID | get_velocity_texture () |

## Method Descriptions

void _end_frame() virtual 🔗

Called if interface is active and queues have been submitted.

[bool](class_bool.html#class-bool) _get_anchor_detection_is_enabled() virtual const 🔗

Return `true` if anchor detection is enabled for this interface.

[int](class_int.html#class-int) _get_camera_feed_id() virtual const 🔗

Returns the camera feed ID for the [CameraFeed](class_camerafeed.html#class-camerafeed) registered with the [CameraServer](class_cameraserver.html#class-cameraserver) that should be presented as the background on an AR capable device (if applicable).

[Transform3D](class_transform3d.html#class-transform3d) _get_camera_transform() virtual 🔗

Returns the [Transform3D](class_transform3d.html#class-transform3d) that positions the [XRCamera3D](class_xrcamera3d.html#class-xrcamera3d) in the world.

[int](class_int.html#class-int) _get_capabilities() virtual const 🔗

Returns the capabilities of this interface.

[RID](class_rid.html#class-rid) _get_color_texture() virtual 🔗

Return color texture into which to render (if applicable).

[RID](class_rid.html#class-rid) _get_depth_texture() virtual 🔗

Return depth texture into which to render (if applicable).

[StringName](class_stringname.html#class-stringname) _get_name() virtual const 🔗

Returns the name of this interface.

[PackedVector3Array](class_packedvector3array.html#class-packedvector3array) _get_play_area() virtual const 🔗

Returns a [PackedVector3Array](class_packedvector3array.html#class-packedvector3array) that represents the play areas boundaries (if applicable).

[PlayAreaMode](class_xrinterface.html#enum-xrinterface-playareamode) _get_play_area_mode() virtual const 🔗

Returns the play area mode that sets up our play area.

[PackedFloat64Array](class_packedfloat64array.html#class-packedfloat64array) _get_projection_for_view(view: [int](class_int.html#class-int), aspect: [float](class_float.html#class-float), z_near: [float](class_float.html#class-float), z_far: [float](class_float.html#class-float)) virtual 🔗

Returns the projection matrix for the given view as a [PackedFloat64Array](class_packedfloat64array.html#class-packedfloat64array).

[Vector2](class_vector2.html#class-vector2) _get_render_target_size() virtual 🔗

Returns the size of our render target for this interface, this overrides the size of the [Viewport](class_viewport.html#class-viewport) marked as the xr viewport.

[PackedStringArray](class_packedstringarray.html#class-packedstringarray) _get_suggested_pose_names(tracker_name: [StringName](class_stringname.html#class-stringname)) virtual const 🔗

Returns a [PackedStringArray](class_packedstringarray.html#class-packedstringarray) with pose names configured by this interface. Note that user configuration can override this list.

[PackedStringArray](class_packedstringarray.html#class-packedstringarray) _get_suggested_tracker_names() virtual const 🔗

Returns a [PackedStringArray](class_packedstringarray.html#class-packedstringarray) with tracker names configured by this interface. Note that user configuration can override this list.

[Dictionary](class_dictionary.html#class-dictionary) _get_system_info() virtual const 🔗

Returns a [Dictionary](class_dictionary.html#class-dictionary) with system information related to this interface.

[TrackingStatus](class_xrinterface.html#enum-xrinterface-trackingstatus) _get_tracking_status() virtual const 🔗

Returns the current status of our tracking.

[Transform3D](class_transform3d.html#class-transform3d) _get_transform_for_view(view: [int](class_int.html#class-int), cam_transform: [Transform3D](class_transform3d.html#class-transform3d)) virtual 🔗

Returns a [Transform3D](class_transform3d.html#class-transform3d) for a given view.

[RID](class_rid.html#class-rid) _get_velocity_texture() virtual 🔗

Return velocity texture into which to render (if applicable).

[int](class_int.html#class-int) _get_view_count() virtual 🔗

Returns the number of views this interface requires, 1 for mono, 2 for stereoscopic.

[RID](class_rid.html#class-rid) _get_vrs_texture() virtual 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[VRSTextureFormat](class_xrinterface.html#enum-xrinterface-vrstextureformat) _get_vrs_texture_format() virtual 🔗

Returns the format of the texture returned by _get_vrs_texture().

[bool](class_bool.html#class-bool) _initialize() virtual 🔗

Initializes the interface, returns `true` on success.

[bool](class_bool.html#class-bool) _is_initialized() virtual const 🔗

Returns `true` if this interface has been initialized.

void _post_draw_viewport(render_target: [RID](class_rid.html#class-rid), screen_rect: [Rect2](class_rect2.html#class-rect2)) virtual 🔗

Called after the XR [Viewport](class_viewport.html#class-viewport) draw logic has completed.

[bool](class_bool.html#class-bool) _pre_draw_viewport(render_target: [RID](class_rid.html#class-rid)) virtual 🔗

Called if this is our primary XRInterfaceExtension before we start processing a [Viewport](class_viewport.html#class-viewport) for every active XR [Viewport](class_viewport.html#class-viewport), returns `true` if that viewport should be rendered. An XR interface may return `false` if the user has taken off their headset and we can pause rendering.

void _pre_render() virtual 🔗

Called if this XRInterfaceExtension is active before rendering starts. Most XR interfaces will sync tracking at this point in time.

void _process() virtual 🔗

Called if this XRInterfaceExtension is active before our physics and game process is called. Most XR interfaces will update its [XRPositionalTracker](class_xrpositionaltracker.html#class-xrpositionaltracker)s at this point in time.

void _set_anchor_detection_is_enabled(enabled: [bool](class_bool.html#class-bool)) virtual 🔗

Enables anchor detection on this interface if supported.

[bool](class_bool.html#class-bool) _set_play_area_mode(mode: [PlayAreaMode](class_xrinterface.html#enum-xrinterface-playareamode)) virtual const 🔗

Set the play area mode for this interface.

[bool](class_bool.html#class-bool) _supports_play_area_mode(mode: [PlayAreaMode](class_xrinterface.html#enum-xrinterface-playareamode)) virtual const 🔗

Returns `true` if this interface supports this play area mode.

void _trigger_haptic_pulse(action_name: [String](class_string.html#class-string), tracker_name: [StringName](class_stringname.html#class-stringname), frequency: [float](class_float.html#class-float), amplitude: [float](class_float.html#class-float), duration_sec: [float](class_float.html#class-float), delay_sec: [float](class_float.html#class-float)) virtual 🔗

Triggers a haptic pulse to be emitted on the specified tracker.

void _uninitialize() virtual 🔗

Uninitialize the interface.

void add_blit(render_target: [RID](class_rid.html#class-rid), src_rect: [Rect2](class_rect2.html#class-rect2), dst_rect: [Rect2i](class_rect2i.html#class-rect2i), use_layer: [bool](class_bool.html#class-bool), layer: [int](class_int.html#class-int), apply_lens_distortion: [bool](class_bool.html#class-bool), eye_center: [Vector2](class_vector2.html#class-vector2), k1: [float](class_float.html#class-float), k2: [float](class_float.html#class-float), upscale: [float](class_float.html#class-float), aspect_ratio: [float](class_float.html#class-float)) 🔗

Blits our render results to screen optionally applying lens distortion. This can only be called while processing `_commit_views`.

[RID](class_rid.html#class-rid) get_color_texture() 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) get_depth_texture() 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) get_render_target_texture(render_target: [RID](class_rid.html#class-rid)) 🔗

Returns a valid [RID](class_rid.html#class-rid) for a texture to which we should render the current frame if supported by the interface.

[RID](class_rid.html#class-rid) get_velocity_texture() 🔗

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
