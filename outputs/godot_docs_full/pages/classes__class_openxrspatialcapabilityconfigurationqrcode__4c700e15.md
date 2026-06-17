# Source: https://docs.godotengine.org/en/stable/classes/class_openxrspatialcapabilityconfigurationqrcode.html

Godot Engine 4.6 documentation in English
All classes
OpenXRSpatialCapabilityConfigurationQrCode
OpenXRSpatialCapabilityConfigurationQrCode

Experimental:
This class may be changed or removed in future versions.
Inherits:
OpenXRSpatialCapabilityConfigurationBaseHeader
<
RefCounted
<
Object
Configuration header for micro QR code markers.
Description

Configuration header for micro QR code markers. Pass this to
OpenXRSpatialEntityExtension.create_spatial_context()
to create a spatial context that can detect micro QR code markers.
Methods

PackedInt64Array
get_enabled_components
()
const
Method Descriptions

PackedInt64Array
get_enabled_components
()
const
🔗
Returns the components enabled by this configuration.
Note:
Only valid after this configuration was used to create a spatial context.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.