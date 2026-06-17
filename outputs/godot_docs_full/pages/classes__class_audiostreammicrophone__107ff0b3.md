# Source: https://docs.godotengine.org/en/stable/classes/class_audiostreammicrophone.html

Godot Engine 4.6 documentation in English
All classes
AudioStreamMicrophone
AudioStreamMicrophone

Inherits:
AudioStream
<
Resource
<
RefCounted
<
Object
Plays real-time audio input data.
Description

When used directly in an
AudioStreamPlayer
node,
AudioStreamMicrophone
plays back microphone input in real-time. This can be used in conjunction with
AudioEffectCapture
to process the data or save it.
Note:
ProjectSettings.audio/driver/enable_input
must be
true
for audio input to work. See also that setting's description for caveats related to permissions and operating system privacy settings.
Tutorials

Recording with microphone
Audio Mic Record Demo
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.