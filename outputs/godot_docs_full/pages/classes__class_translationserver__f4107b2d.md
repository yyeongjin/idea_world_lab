# Source: https://docs.godotengine.org/en/stable/classes/class_translationserver.html

# TranslationServer

- Godot Engine 4.6 documentation in English
  
  - All classes
- TranslationServer

# TranslationServer

Inherits: [Object](class_object.html#class-object)

The server responsible for language translations.

## Description

The translation server is the API backend that manages all language translations.

Translations are stored in [TranslationDomain](class_translationdomain.html#class-translationdomain)s, which can be accessed by name. The most commonly used translation domain is the main translation domain. It always exists and can be accessed using an empty [StringName](class_stringname.html#class-stringname). The translation server provides wrapper methods for accessing the main translation domain directly, without having to fetch the translation domain first. Custom translation domains are mainly for advanced usages like editor plugins. Names starting with `godot.` are reserved for engine internals.

## Tutorials

- [Internationalizing games](../tutorials/i18n/internationalizing_games.html)
- [Locales](../tutorials/i18n/locales.html)

## Properties

| bool | pseudolocalization_enabled | false |
| --- | --- | --- |

## Methods

| void | add_translation (translation: Translation ) |
| --- | --- |
| void | clear () |
| int | compare_locales (locale_a: String , locale_b: String ) const |
| Array [ Translation ] | find_translations (locale: String , exact: bool ) const |
| String | format_number (number: String , locale: String ) const |
| PackedStringArray | get_all_countries () const |
| PackedStringArray | get_all_languages () const |
| PackedStringArray | get_all_scripts () const |
| String | get_country_name (country: String ) const |
| String | get_language_name (language: String ) const |
| PackedStringArray | get_loaded_locales () const |
| String | get_locale () const |
| String | get_locale_name (locale: String ) const |
| TranslationDomain | get_or_add_domain (domain: StringName ) |
| String | get_percent_sign (locale: String ) const |
| String | get_plural_rules (locale: String ) const |
| String | get_script_name (script: String ) const |
| String | get_tool_locale () |
| Translation | get_translation_object (locale: String ) |
| Array [ Translation ] | get_translations () const |
| bool | has_domain (domain: StringName ) const |
| bool | has_translation (translation: Translation ) const |
| bool | has_translation_for_locale (locale: String , exact: bool ) const |
| String | parse_number (number: String , locale: String ) const |
| StringName | pseudolocalize (message: StringName ) const |
| void | reload_pseudolocalization () |
| void | remove_domain (domain: StringName ) |
| void | remove_translation (translation: Translation ) |
| void | set_locale (locale: String ) |
| String | standardize_locale (locale: String , add_defaults: bool = false) const |
| StringName | translate (message: StringName , context: StringName = &"") const |
| StringName | translate_plural (message: StringName , plural_message: StringName , n: int , context: StringName = &"") const |

## Property Descriptions

[bool](class_bool.html#class-bool) pseudolocalization_enabled = `false` 🔗

- void set_pseudolocalization_enabled(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_pseudolocalization_enabled()

If `true`, enables the use of pseudolocalization on the main translation domain. See [ProjectSettings.internationalization/pseudolocalization/use_pseudolocalization](class_projectsettings.html#class-projectsettings-property-internationalization-pseudolocalization-use-pseudolocalization) for details.

## Method Descriptions

void add_translation(translation: [Translation](class_translation.html#class-translation)) 🔗

Adds a translation to the main translation domain.

void clear() 🔗

Removes all translations from the main translation domain.

[int](class_int.html#class-int) compare_locales(locale_a: [String](class_string.html#class-string), locale_b: [String](class_string.html#class-string)) const 🔗

Compares two locales and returns a similarity score between `0` (no match) and `10` (full match).

[Array](class_array.html#class-array)[[Translation](class_translation.html#class-translation)] find_translations(locale: [String](class_string.html#class-string), exact: [bool](class_bool.html#class-bool)) const 🔗

Returns the [Translation](class_translation.html#class-translation) instances in the main translation domain that match `locale` (see compare_locales()). If `exact` is `true`, only instances whose locale exactly equals `locale` will be returned.

[String](class_string.html#class-string) format_number(number: [String](class_string.html#class-string), locale: [String](class_string.html#class-string)) const 🔗

Converts a number from Western Arabic (0..9) to the numeral system used in the given `locale`.

[PackedStringArray](class_packedstringarray.html#class-packedstringarray) get_all_countries() const 🔗

Returns an array of known country codes.

[PackedStringArray](class_packedstringarray.html#class-packedstringarray) get_all_languages() const 🔗

Returns array of known language codes.

[PackedStringArray](class_packedstringarray.html#class-packedstringarray) get_all_scripts() const 🔗

Returns an array of known script codes.

[String](class_string.html#class-string) get_country_name(country: [String](class_string.html#class-string)) const 🔗

Returns a readable country name for the `country` code.

[String](class_string.html#class-string) get_language_name(language: [String](class_string.html#class-string)) const 🔗

Returns a readable language name for the `language` code.

[PackedStringArray](class_packedstringarray.html#class-packedstringarray) get_loaded_locales() const 🔗

Returns an array of all loaded locales of the project.

[String](class_string.html#class-string) get_locale() const 🔗

Returns the current locale of the project.

See also [OS.get_locale()](class_os.html#class-os-method-get-locale) and [OS.get_locale_language()](class_os.html#class-os-method-get-locale-language) to query the locale of the user system.

[String](class_string.html#class-string) get_locale_name(locale: [String](class_string.html#class-string)) const 🔗

Returns a locale's language and its variant (e.g. `"en_US"` would return `"English (United States)"`).

[TranslationDomain](class_translationdomain.html#class-translationdomain) get_or_add_domain(domain: [StringName](class_stringname.html#class-stringname)) 🔗

Returns the translation domain with the specified name. An empty translation domain will be created and added if it does not exist.

[String](class_string.html#class-string) get_percent_sign(locale: [String](class_string.html#class-string)) const 🔗

Returns the percent sign used in the given `locale`.

[String](class_string.html#class-string) get_plural_rules(locale: [String](class_string.html#class-string)) const 🔗

Returns the default plural rules for the `locale`.

[String](class_string.html#class-string) get_script_name(script: [String](class_string.html#class-string)) const 🔗

Returns a readable script name for the `script` code.

[String](class_string.html#class-string) get_tool_locale() 🔗

Returns the current locale of the editor.

Note: When called from an exported project returns the same value as get_locale().

[Translation](class_translation.html#class-translation) get_translation_object(locale: [String](class_string.html#class-string)) 🔗

Deprecated: Use find_translations() instead.

Returns the [Translation](class_translation.html#class-translation) instance that best matches `locale` in the main translation domain. Returns `null` if there are no matches.

[Array](class_array.html#class-array)[[Translation](class_translation.html#class-translation)] get_translations() const 🔗

Returns all available [Translation](class_translation.html#class-translation) instances in the main translation domain as added by add_translation().

[bool](class_bool.html#class-bool) has_domain(domain: [StringName](class_stringname.html#class-stringname)) const 🔗

Returns `true` if a translation domain with the specified name exists.

[bool](class_bool.html#class-bool) has_translation(translation: [Translation](class_translation.html#class-translation)) const 🔗

Returns `true` if the main translation domain contains the given `translation`.

[bool](class_bool.html#class-bool) has_translation_for_locale(locale: [String](class_string.html#class-string), exact: [bool](class_bool.html#class-bool)) const 🔗

Returns `true` if there are any [Translation](class_translation.html#class-translation) instances in the main translation domain that match `locale` (see compare_locales()). If `exact` is `true`, only instances whose locale exactly equals `locale` are considered.

[String](class_string.html#class-string) parse_number(number: [String](class_string.html#class-string), locale: [String](class_string.html#class-string)) const 🔗

Converts `number` from the numeral system used in the given `locale` to Western Arabic (0..9).

[StringName](class_stringname.html#class-stringname) pseudolocalize(message: [StringName](class_stringname.html#class-stringname)) const 🔗

Returns the pseudolocalized string based on the `message` passed in.

Note: This method always uses the main translation domain.

void reload_pseudolocalization() 🔗

Reparses the pseudolocalization options and reloads the translation for the main translation domain.

void remove_domain(domain: [StringName](class_stringname.html#class-stringname)) 🔗

Removes the translation domain with the specified name.

Note: Trying to remove the main translation domain is an error.

void remove_translation(translation: [Translation](class_translation.html#class-translation)) 🔗

Removes the given translation from the main translation domain.

void set_locale(locale: [String](class_string.html#class-string)) 🔗

Sets the locale of the project. The `locale` string will be standardized to match known locales (e.g. `en-US` would be matched to `en_US`).

If translations have been loaded beforehand for the new locale, they will be applied.

[String](class_string.html#class-string) standardize_locale(locale: [String](class_string.html#class-string), add_defaults: [bool](class_bool.html#class-bool) = false) const 🔗

Returns a `locale` string standardized to match known locales (e.g. `en-US` would be matched to `en_US`). If `add_defaults` is `true`, the locale may have a default script or country added.

[StringName](class_stringname.html#class-stringname) translate(message: [StringName](class_stringname.html#class-stringname), context: [StringName](class_stringname.html#class-stringname) = &"") const 🔗

Returns the current locale's translation for the given message and context.

Note: This method always uses the main translation domain.

[StringName](class_stringname.html#class-stringname) translate_plural(message: [StringName](class_stringname.html#class-stringname), plural_message: [StringName](class_stringname.html#class-stringname), n: [int](class_int.html#class-int), context: [StringName](class_stringname.html#class-stringname) = &"") const 🔗

Returns the current locale's translation for the given message, plural message and context.

The number `n` is the number or quantity of the plural object. It will be used to guide the translation system to fetch the correct plural form for the selected language.

Note: This method always uses the main translation domain.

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
