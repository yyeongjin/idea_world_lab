# Source: https://docs.godotengine.org/en/stable/classes/class_multiplayerpeerextension.html

# MultiplayerPeerExtension

- Godot Engine 4.6 documentation in English
  
  - All classes
- MultiplayerPeerExtension

# MultiplayerPeerExtension

Inherits: [MultiplayerPeer](class_multiplayerpeer.html#class-multiplayerpeer) < [PacketPeer](class_packetpeer.html#class-packetpeer) < [RefCounted](class_refcounted.html#class-refcounted) < [Object](class_object.html#class-object)

Class that can be inherited to implement custom multiplayer API networking layers via GDExtension.

## Description

This class is designed to be inherited from a GDExtension plugin to implement custom networking layers for the multiplayer API (such as WebRTC). All the methods below must be implemented to have a working custom multiplayer implementation. See also [MultiplayerAPI](class_multiplayerapi.html#class-multiplayerapi).

## Methods

| void | _close () virtual required |
| --- | --- |
| void | _disconnect_peer (p_peer: int , p_force: bool ) virtual required |
| int | _get_available_packet_count () virtual required const |
| ConnectionStatus | _get_connection_status () virtual required const |
| int | _get_max_packet_size () virtual required const |
| Error | _get_packet (r_buffer: const uint8_t ** , r_buffer_size: int32_t* ) virtual |
| int | _get_packet_channel () virtual required const |
| TransferMode | _get_packet_mode () virtual required const |
| int | _get_packet_peer () virtual required const |
| PackedByteArray | _get_packet_script () virtual |
| int | _get_transfer_channel () virtual required const |
| TransferMode | _get_transfer_mode () virtual required const |
| int | _get_unique_id () virtual required const |
| bool | _is_refusing_new_connections () virtual const |
| bool | _is_server () virtual required const |
| bool | _is_server_relay_supported () virtual const |
| void | _poll () virtual required |
| Error | _put_packet (p_buffer: const uint8_t* , p_buffer_size: int ) virtual |
| Error | _put_packet_script (p_buffer: PackedByteArray ) virtual |
| void | _set_refuse_new_connections (p_enable: bool ) virtual |
| void | _set_target_peer (p_peer: int ) virtual required |
| void | _set_transfer_channel (p_channel: int ) virtual required |
| void | _set_transfer_mode (p_mode: TransferMode ) virtual required |

## Method Descriptions

void _close() virtual required 🔗

Called when the multiplayer peer should be immediately closed (see [MultiplayerPeer.close()](class_multiplayerpeer.html#class-multiplayerpeer-method-close)).

void _disconnect_peer(p_peer: [int](class_int.html#class-int), p_force: [bool](class_bool.html#class-bool)) virtual required 🔗

Called when the connected `p_peer` should be forcibly disconnected (see [MultiplayerPeer.disconnect_peer()](class_multiplayerpeer.html#class-multiplayerpeer-method-disconnect-peer)).

[int](class_int.html#class-int) _get_available_packet_count() virtual required const 🔗

Called when the available packet count is internally requested by the [MultiplayerAPI](class_multiplayerapi.html#class-multiplayerapi).

[ConnectionStatus](class_multiplayerpeer.html#enum-multiplayerpeer-connectionstatus) _get_connection_status() virtual required const 🔗

Called when the connection status is requested on the [MultiplayerPeer](class_multiplayerpeer.html#class-multiplayerpeer) (see [MultiplayerPeer.get_connection_status()](class_multiplayerpeer.html#class-multiplayerpeer-method-get-connection-status)).

[int](class_int.html#class-int) _get_max_packet_size() virtual required const 🔗

Called when the maximum allowed packet size (in bytes) is requested by the [MultiplayerAPI](class_multiplayerapi.html#class-multiplayerapi).

[Error](class_%40globalscope.html#enum-globalscope-error) _get_packet(r_buffer: `const uint8_t **`, r_buffer_size: `int32_t*`) virtual 🔗

Called when a packet needs to be received by the [MultiplayerAPI](class_multiplayerapi.html#class-multiplayerapi), with `r_buffer_size` being the size of the binary `r_buffer` in bytes.

[int](class_int.html#class-int) _get_packet_channel() virtual required const 🔗

Called to get the channel over which the next available packet was received. See [MultiplayerPeer.get_packet_channel()](class_multiplayerpeer.html#class-multiplayerpeer-method-get-packet-channel).

[TransferMode](class_multiplayerpeer.html#enum-multiplayerpeer-transfermode) _get_packet_mode() virtual required const 🔗

Called to get the transfer mode the remote peer used to send the next available packet. See [MultiplayerPeer.get_packet_mode()](class_multiplayerpeer.html#class-multiplayerpeer-method-get-packet-mode).

[int](class_int.html#class-int) _get_packet_peer() virtual required const 🔗

Called when the ID of the [MultiplayerPeer](class_multiplayerpeer.html#class-multiplayerpeer) who sent the most recent packet is requested (see [MultiplayerPeer.get_packet_peer()](class_multiplayerpeer.html#class-multiplayerpeer-method-get-packet-peer)).

[PackedByteArray](class_packedbytearray.html#class-packedbytearray) _get_packet_script() virtual 🔗

Called when a packet needs to be received by the [MultiplayerAPI](class_multiplayerapi.html#class-multiplayerapi), if _get_packet() isn't implemented. Use this when extending this class via GDScript.

[int](class_int.html#class-int) _get_transfer_channel() virtual required const 🔗

Called when the transfer channel to use is read on this [MultiplayerPeer](class_multiplayerpeer.html#class-multiplayerpeer) (see [MultiplayerPeer.transfer_channel](class_multiplayerpeer.html#class-multiplayerpeer-property-transfer-channel)).

[TransferMode](class_multiplayerpeer.html#enum-multiplayerpeer-transfermode) _get_transfer_mode() virtual required const 🔗

Called when the transfer mode to use is read on this [MultiplayerPeer](class_multiplayerpeer.html#class-multiplayerpeer) (see [MultiplayerPeer.transfer_mode](class_multiplayerpeer.html#class-multiplayerpeer-property-transfer-mode)).

[int](class_int.html#class-int) _get_unique_id() virtual required const 🔗

Called when the unique ID of this [MultiplayerPeer](class_multiplayerpeer.html#class-multiplayerpeer) is requested (see [MultiplayerPeer.get_unique_id()](class_multiplayerpeer.html#class-multiplayerpeer-method-get-unique-id)). The value must be between `1` and `2147483647`.

[bool](class_bool.html#class-bool) _is_refusing_new_connections() virtual const 🔗

Called when the "refuse new connections" status is requested on this [MultiplayerPeer](class_multiplayerpeer.html#class-multiplayerpeer) (see [MultiplayerPeer.refuse_new_connections](class_multiplayerpeer.html#class-multiplayerpeer-property-refuse-new-connections)).

[bool](class_bool.html#class-bool) _is_server() virtual required const 🔗

Called when the "is server" status is requested on the [MultiplayerAPI](class_multiplayerapi.html#class-multiplayerapi). See [MultiplayerAPI.is_server()](class_multiplayerapi.html#class-multiplayerapi-method-is-server).

[bool](class_bool.html#class-bool) _is_server_relay_supported() virtual const 🔗

Called to check if the server can act as a relay in the current configuration. See [MultiplayerPeer.is_server_relay_supported()](class_multiplayerpeer.html#class-multiplayerpeer-method-is-server-relay-supported).

void _poll() virtual required 🔗

Called when the [MultiplayerAPI](class_multiplayerapi.html#class-multiplayerapi) is polled. See [MultiplayerAPI.poll()](class_multiplayerapi.html#class-multiplayerapi-method-poll).

[Error](class_%40globalscope.html#enum-globalscope-error) _put_packet(p_buffer: `const uint8_t*`, p_buffer_size: [int](class_int.html#class-int)) virtual 🔗

Called when a packet needs to be sent by the [MultiplayerAPI](class_multiplayerapi.html#class-multiplayerapi), with `p_buffer_size` being the size of the binary `p_buffer` in bytes.

[Error](class_%40globalscope.html#enum-globalscope-error) _put_packet_script(p_buffer: [PackedByteArray](class_packedbytearray.html#class-packedbytearray)) virtual 🔗

Called when a packet needs to be sent by the [MultiplayerAPI](class_multiplayerapi.html#class-multiplayerapi), if _put_packet() isn't implemented. Use this when extending this class via GDScript.

void _set_refuse_new_connections(p_enable: [bool](class_bool.html#class-bool)) virtual 🔗

Called when the "refuse new connections" status is set on this [MultiplayerPeer](class_multiplayerpeer.html#class-multiplayerpeer) (see [MultiplayerPeer.refuse_new_connections](class_multiplayerpeer.html#class-multiplayerpeer-property-refuse-new-connections)).

void _set_target_peer(p_peer: [int](class_int.html#class-int)) virtual required 🔗

Called when the target peer to use is set for this [MultiplayerPeer](class_multiplayerpeer.html#class-multiplayerpeer) (see [MultiplayerPeer.set_target_peer()](class_multiplayerpeer.html#class-multiplayerpeer-method-set-target-peer)).

void _set_transfer_channel(p_channel: [int](class_int.html#class-int)) virtual required 🔗

Called when the channel to use is set for this [MultiplayerPeer](class_multiplayerpeer.html#class-multiplayerpeer) (see [MultiplayerPeer.transfer_channel](class_multiplayerpeer.html#class-multiplayerpeer-property-transfer-channel)).

void _set_transfer_mode(p_mode: [TransferMode](class_multiplayerpeer.html#enum-multiplayerpeer-transfermode)) virtual required 🔗

Called when the transfer mode is set on this [MultiplayerPeer](class_multiplayerpeer.html#class-multiplayerpeer) (see [MultiplayerPeer.transfer_mode](class_multiplayerpeer.html#class-multiplayerpeer-property-transfer-mode)).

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
