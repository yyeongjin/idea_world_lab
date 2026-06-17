# Source: https://docs.godotengine.org/en/stable/classes/class_offlinemultiplayerpeer.html

Godot Engine 4.6 documentation in English
All classes
OfflineMultiplayerPeer
OfflineMultiplayerPeer

Inherits:
MultiplayerPeer
<
PacketPeer
<
RefCounted
<
Object
A
MultiplayerPeer
which is always connected and acts as a server.
Description

This is the default
MultiplayerAPI.multiplayer_peer
for the
Node.multiplayer
. It mimics the behavior of a server with no peers connected.
This means that the
SceneTree
will act as the multiplayer authority by default. Calls to
MultiplayerAPI.is_server()
will return
true
, and calls to
MultiplayerAPI.get_unique_id()
will return
MultiplayerPeer.TARGET_PEER_SERVER
.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.