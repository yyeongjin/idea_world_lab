# Source: https://docs.godotengine.org/en/stable/classes/class_packetpeer.html

# PacketPeer

- Godot Engine 4.6 documentation in English
  
  - All classes
- PacketPeer

# PacketPeer

Inherits: [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Inherited By: [ENetPacketPeer](class_enetpacketpeer.html#class-enetpacketpeer), [MultiplayerPeer](class_multiplayerpeer.html#class-multiplayerpeer), [PacketPeerDTLS](class_packetpeerdtls.html#class-packetpeerdtls), [PacketPeerExtension](class_packetpeerextension.html#class-packetpeerextension), [PacketPeerStream](class_packetpeerstream.html#class-packetpeerstream), [PacketPeerUDP](class_packetpeerudp.html#class-packetpeerudp), [WebRTCDataChannel](class_webrtcdatachannel.html#class-webrtcdatachannel), [WebSocketPeer](class_websocketpeer.html#class-websocketpeer)

Abstraction and base class for packet-based protocols.

## Description

PacketPeer is an abstraction and base class for packet-based protocols (such as UDP). It provides an API for sending and receiving packets both as raw data or variables. This makes it easy to transfer data over a protocol, without having to encode data as low-level bytes or having to worry about network ordering.

Note: When exporting to Android, make sure to enable the `INTERNET` permission in the Android export preset before exporting the project or using one-click deploy. Otherwise, network communication of any kind will be blocked by Android.

## Properties

| int | encode_buffer_max_size | 8388608 |
| --- | --- | --- |

## Methods

| int | get_available_packet_count () const |
| --- | --- |
| PackedByteArray | get_packet () |
| Error | get_packet_error () const |
| Variant | get_var (allow_objects: bool = false) |
| Error | put_packet (buffer: PackedByteArray ) |
| Error | put_var (var: Variant , full_objects: bool = false) |

## Property Descriptions

[int](class_int.html#class-int) encode_buffer_max_size = `8388608` 🔗

- void set_encode_buffer_max_size(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_encode_buffer_max_size()

Maximum buffer size allowed when encoding [Variant](class_variant.html#class-variant)s. Raise this value to support heavier memory allocations.

The put_var() method allocates memory on the stack, and the buffer used will grow automatically to the closest power of two to match the size of the [Variant](class_variant.html#class-variant). If the [Variant](class_variant.html#class-variant) is bigger than encode_buffer_max_size, the method will error out with [@GlobalScope.ERR_OUT_OF_MEMORY](class_%40globalscope.html#class-globalscope-constant-err-out-of-memory).

## Method Descriptions

[int](class_int.html#class-int) get_available_packet_count() const 🔗

Returns the number of packets currently available in the ring-buffer.

[PackedByteArray](class_packedbytearray.html#class-packedbytearray) get_packet() 🔗

Gets a raw packet.

[Error](class_%40globalscope.html#enum-globalscope-error) get_packet_error() const 🔗

Returns the error state of the last packet received (via get_packet() and get_var()).

[Variant](class_variant.html#class-variant) get_var(allow_objects: [bool](class_bool.html#class-bool) = false) 🔗

Gets a Variant. If `allow_objects` is `true`, decoding objects is allowed.

Internally, this uses the same decoding mechanism as the [@GlobalScope.bytes_to_var()](class_%40globalscope.html#class-globalscope-method-bytes-to-var) method.

Warning: Deserialized objects can contain code which gets executed. Do not use this option if the serialized object comes from untrusted sources to avoid potential security threats such as remote code execution.

[Error](class_%40globalscope.html#enum-globalscope-error) put_packet(buffer: [PackedByteArray](class_packedbytearray.html#class-packedbytearray)) 🔗

Sends a raw packet.

[Error](class_%40globalscope.html#enum-globalscope-error) put_var(var: [Variant](class_variant.html#class-variant), full_objects: [bool](class_bool.html#class-bool) = false) 🔗

Sends a [Variant](class_variant.html#class-variant) as a packet. If `full_objects` is `true`, encoding objects is allowed (and can potentially include code).

Internally, this uses the same encoding mechanism as the [@GlobalScope.var_to_bytes()](class_%40globalscope.html#class-globalscope-method-var-to-bytes) method.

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
