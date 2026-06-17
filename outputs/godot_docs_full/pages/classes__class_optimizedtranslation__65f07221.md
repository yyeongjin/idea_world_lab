# Source: https://docs.godotengine.org/en/stable/classes/class_optimizedtranslation.html

Godot Engine 4.6 documentation in English
All classes
OptimizedTranslation
OptimizedTranslation

Inherits:
Translation
<
Resource
<
RefCounted
<
Object
An optimized translation.
Description

An optimized translation. Uses real-time compressed translations, which results in very small dictionaries.
This class does not store the untranslated strings for optimization purposes. Therefore,
Translation.get_message_list()
always returns an empty array, and
Translation.get_message_count()
always returns
0
.
Methods

void
generate
(from:
Translation
)
Method Descriptions

void
generate
(from:
Translation
)
🔗
Generates and sets an optimized translation from the given
Translation
resource.
Note:
Messages in
from
should not use context or plural forms.
Note:
This method is intended to be used in the editor. It does nothing when called from an exported project.
Previous
Next
User-contributed notes
Please read the
User-contributed notes policy
before submitting a comment.