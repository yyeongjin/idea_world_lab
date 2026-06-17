# Source: https://docs.godotengine.org/en/stable/classes/class_filedialog.html

# FileDialog

- Godot Engine 4.6 documentation in English
  
  - All classes
- FileDialog

# FileDialog

Inherits: [ConfirmationDialog](class_confirmationdialog.html#class-confirmationdialog) < [AcceptDialog](class_acceptdialog.html#class-acceptdialog) < [Window](class_window.html#class-window) < [Viewport](class_viewport.html#class-viewport) < [Node](class_node.html#class-node) < [Object](class_object.html#class-object)

Inherited By: [EditorFileDialog](class_editorfiledialog.html#class-editorfiledialog)

A dialog for selecting files or directories in the filesystem.

## Description

FileDialog is a preset dialog used to choose files and directories in the filesystem. It supports filter masks. FileDialog automatically sets its window title according to the file_mode. If you want to use a custom title, disable this by setting mode_overrides_title to `false`.

Note: FileDialog is invisible by default. To make it visible, call one of the `popup_*` methods from [Window](class_window.html#class-window) on the node, such as [Window.popup_centered_clamped()](class_window.html#class-window-method-popup-centered-clamped).

## Properties

| Access | access | 0 |
| --- | --- | --- |
| String | current_dir |  |
| String | current_file |  |
| String | current_path |  |
| bool | deleting_enabled | true |
| bool | dialog_hide_on_ok | false (overrides AcceptDialog ) |
| DisplayMode | display_mode | 0 |
| bool | favorites_enabled | true |
| bool | file_filter_toggle_enabled | true |
| FileMode | file_mode | 4 |
| bool | file_sort_options_enabled | true |
| String | filename_filter | "" |
| PackedStringArray | filters | PackedStringArray() |
| bool | folder_creation_enabled | true |
| bool | hidden_files_toggle_enabled | true |
| bool | layout_toggle_enabled | true |
| bool | mode_overrides_title | true |
| int | option_count | 0 |
| bool | overwrite_warning_enabled | true |
| bool | recent_list_enabled | true |
| String | root_subfolder | "" |
| bool | show_hidden_files | false |
| Vector2i | size | Vector2i(640, 360) (overrides Window ) |
| String | title | "Save a File" (overrides Window ) |
| bool | use_native_dialog | false |

## Methods

| void | add_filter (filter: String , description: String = "", mime_type: String = "") |
| --- | --- |
| void | add_option (name: String , values: PackedStringArray , default_value_index: int ) |
| void | clear_filename_filter () |
| void | clear_filters () |
| void | deselect_all () |
| PackedStringArray | get_favorite_list () static |
| LineEdit | get_line_edit () |
| int | get_option_default (option: int ) const |
| String | get_option_name (option: int ) const |
| PackedStringArray | get_option_values (option: int ) const |
| PackedStringArray | get_recent_list () static |
| Dictionary | get_selected_options () const |
| VBoxContainer | get_vbox () |
| void | invalidate () |
| bool | is_customization_flag_enabled (flag: Customization ) const |
| void | popup_file_dialog () |
| void | set_customization_flag_enabled (flag: Customization , enabled: bool ) |
| void | set_favorite_list (favorites: PackedStringArray ) static |
| void | set_get_icon_callback (callback: Callable ) static |
| void | set_get_thumbnail_callback (callback: Callable ) static |
| void | set_option_default (option: int , default_value_index: int ) |
| void | set_option_name (option: int , name: String ) |
| void | set_option_values (option: int , values: PackedStringArray ) |
| void | set_recent_list (recents: PackedStringArray ) static |

## Theme Properties

| Color | file_disabled_color | Color(1, 1, 1, 0.25) |
| --- | --- | --- |
| Color | file_icon_color | Color(1, 1, 1, 1) |
| Color | folder_icon_color | Color(1, 1, 1, 1) |
| int | thumbnail_size | 64 |
| Texture2D | back_folder |  |
| Texture2D | create_folder |  |
| Texture2D | favorite |  |
| Texture2D | favorite_down |  |
| Texture2D | favorite_up |  |
| Texture2D | file |  |
| Texture2D | file_thumbnail |  |
| Texture2D | folder |  |
| Texture2D | folder_thumbnail |  |
| Texture2D | forward_folder |  |
| Texture2D | list_mode |  |
| Texture2D | parent_folder |  |
| Texture2D | reload |  |
| Texture2D | sort |  |
| Texture2D | thumbnail_mode |  |
| Texture2D | toggle_filename_filter |  |
| Texture2D | toggle_hidden |  |

## Signals

dir_selected(dir: [String](class_string.html#class-string)) 🔗

Emitted when the user selects a directory.

file_selected(path: [String](class_string.html#class-string)) 🔗

Emitted when the user selects a file by double-clicking it or pressing the OK button.

filename_filter_changed(filter: [String](class_string.html#class-string)) 🔗

Emitted when the filter for file names changes.

files_selected(paths: [PackedStringArray](class_packedstringarray.html#class-packedstringarray)) 🔗

Emitted when the user selects multiple files.

## Enumerations

enum FileMode: 🔗

FileMode FILE_MODE_OPEN_FILE = `0`

The dialog allows selecting one, and only one file.

FileMode FILE_MODE_OPEN_FILES = `1`

The dialog allows selecting multiple files.

FileMode FILE_MODE_OPEN_DIR = `2`

The dialog only allows selecting a directory, disallowing the selection of any file.

FileMode FILE_MODE_OPEN_ANY = `3`

The dialog allows selecting one file or directory.

FileMode FILE_MODE_SAVE_FILE = `4`

The dialog will warn when a file exists.

enum Access: 🔗

Access ACCESS_RESOURCES = `0`

The dialog only allows accessing files under the [Resource](class_resource.html#class-resource) path (`res://`).

Access ACCESS_USERDATA = `1`

The dialog only allows accessing files under user data path (`user://`).

Access ACCESS_FILESYSTEM = `2`

The dialog allows accessing files on the whole file system.

enum DisplayMode: 🔗

DisplayMode DISPLAY_THUMBNAILS = `0`

The dialog displays files as a grid of thumbnails. Use thumbnail_size to adjust their size.

DisplayMode DISPLAY_LIST = `1`

The dialog displays files as a list of filenames.

enum Customization: 🔗

Customization CUSTOMIZATION_HIDDEN_FILES = `0`

Toggles visibility of the favorite button, and the favorite list on the left side of the dialog.

Equivalent to hidden_files_toggle_enabled.

Customization CUSTOMIZATION_CREATE_FOLDER = `1`

If enabled, shows the button for creating new directories (when using FILE_MODE_OPEN_DIR, FILE_MODE_OPEN_ANY, or FILE_MODE_SAVE_FILE).

Equivalent to folder_creation_enabled.

Customization CUSTOMIZATION_FILE_FILTER = `2`

If enabled, shows the toggle file filter button.

Equivalent to file_filter_toggle_enabled.

Customization CUSTOMIZATION_FILE_SORT = `3`

If enabled, shows the file sorting options button.

Equivalent to file_sort_options_enabled.

Customization CUSTOMIZATION_FAVORITES = `4`

If enabled, shows the toggle favorite button and favorite list on the left side of the dialog.

Equivalent to favorites_enabled.

Customization CUSTOMIZATION_RECENT = `5`

If enabled, shows the recent directories list on the left side of the dialog.

Equivalent to recent_list_enabled.

Customization CUSTOMIZATION_LAYOUT = `6`

If enabled, shows the layout switch buttons (list/thumbnails).

Equivalent to layout_toggle_enabled.

Customization CUSTOMIZATION_OVERWRITE_WARNING = `7`

If enabled, the FileDialog will warn the user before overwriting files in save mode.

Equivalent to overwrite_warning_enabled.

Customization CUSTOMIZATION_DELETE = `8`

If enabled, the context menu will show the "Delete" option, which allows moving files and folders to trash.

Equivalent to deleting_enabled.

## Property Descriptions

Access access = `0` 🔗

- void set_access(value: Access)
- Access get_access()

The file system access scope.

Warning: In Web builds, FileDialog cannot access the host file system. In sandboxed Linux and macOS environments, use_native_dialog is automatically used to allow limited access to host file system.

[String](class_string.html#class-string) current_dir 🔗

- void set_current_dir(value: [String](class_string.html#class-string))
- [String](class_string.html#class-string) get_current_dir()

The current working directory of the file dialog.

Note: For native file dialogs, this property is only treated as a hint and may not be respected by specific OS implementations.

[String](class_string.html#class-string) current_file 🔗

- void set_current_file(value: [String](class_string.html#class-string))
- [String](class_string.html#class-string) get_current_file()

The currently selected file of the file dialog.

[String](class_string.html#class-string) current_path 🔗

- void set_current_path(value: [String](class_string.html#class-string))
- [String](class_string.html#class-string) get_current_path()

The currently selected file path of the file dialog.

[bool](class_bool.html#class-bool) deleting_enabled = `true` 🔗

- void set_customization_flag_enabled(flag: Customization, enabled: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_customization_flag_enabled(flag: Customization) const

If `true`, the context menu will show the "Delete" option, which allows moving files and folders to trash.

DisplayMode display_mode = `0` 🔗

- void set_display_mode(value: DisplayMode)
- DisplayMode get_display_mode()

Display mode of the dialog's file list.

[bool](class_bool.html#class-bool) favorites_enabled = `true` 🔗

- void set_customization_flag_enabled(flag: Customization, enabled: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_customization_flag_enabled(flag: Customization) const

If `true`, shows the toggle favorite button and favorite list on the left side of the dialog.

[bool](class_bool.html#class-bool) file_filter_toggle_enabled = `true` 🔗

- void set_customization_flag_enabled(flag: Customization, enabled: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_customization_flag_enabled(flag: Customization) const

If `true`, shows the toggle file filter button.

FileMode file_mode = `4` 🔗

- void set_file_mode(value: FileMode)
- FileMode get_file_mode()

The dialog's open or save mode, which affects the selection behavior.

[bool](class_bool.html#class-bool) file_sort_options_enabled = `true` 🔗

- void set_customization_flag_enabled(flag: Customization, enabled: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_customization_flag_enabled(flag: Customization) const

If `true`, shows the file sorting options button.

[String](class_string.html#class-string) filename_filter = `""` 🔗

- void set_filename_filter(value: [String](class_string.html#class-string))
- [String](class_string.html#class-string) get_filename_filter()

The filter for file names (case-insensitive). When set to a non-empty string, only files that contains the substring will be shown. filename_filter can be edited by the user with the filter button at the top of the file dialog.

See also filters, which should be used to restrict the file types that can be selected instead of filename_filter which is meant to be set by the user.

[PackedStringArray](class_packedstringarray.html#class-packedstringarray) filters = `PackedStringArray()` 🔗

- void set_filters(value: [PackedStringArray](class_packedstringarray.html#class-packedstringarray))
- [PackedStringArray](class_packedstringarray.html#class-packedstringarray) get_filters()

The available file type filters. Each filter string in the array should be formatted like this: `*.png,*.jpg,*.jpeg;Image Files;image/png,image/jpeg`. The description text of the filter is optional and can be omitted. Both file extensions and MIME type should be always set.

Note: Embedded file dialogs and Windows file dialogs support only file extensions, while Android, Linux, and macOS file dialogs also support MIME types.

Note: The returned array is copied and any changes to it will not update the original property value. See [PackedStringArray](class_packedstringarray.html#class-packedstringarray) for more details.

[bool](class_bool.html#class-bool) folder_creation_enabled = `true` 🔗

- void set_customization_flag_enabled(flag: Customization, enabled: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_customization_flag_enabled(flag: Customization) const

If `true`, shows the button for creating new directories (when using FILE_MODE_OPEN_DIR, FILE_MODE_OPEN_ANY, or FILE_MODE_SAVE_FILE), and the context menu will have the "New Folder..." option.

[bool](class_bool.html#class-bool) hidden_files_toggle_enabled = `true` 🔗

- void set_customization_flag_enabled(flag: Customization, enabled: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_customization_flag_enabled(flag: Customization) const

If `true`, shows the toggle hidden files button.

[bool](class_bool.html#class-bool) layout_toggle_enabled = `true` 🔗

- void set_customization_flag_enabled(flag: Customization, enabled: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_customization_flag_enabled(flag: Customization) const

If `true`, shows the layout switch buttons (list/thumbnails).

[bool](class_bool.html#class-bool) mode_overrides_title = `true` 🔗

- void set_mode_overrides_title(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_mode_overriding_title()

If `true`, changing the file_mode property will set the window title accordingly (e.g. setting file_mode to FILE_MODE_OPEN_FILE will change the window title to "Open a File").

[int](class_int.html#class-int) option_count = `0` 🔗

- void set_option_count(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_option_count()

The number of additional [OptionButton](class_optionbutton.html#class-optionbutton)s and [CheckBox](class_checkbox.html#class-checkbox)es in the dialog.

[bool](class_bool.html#class-bool) overwrite_warning_enabled = `true` 🔗

- void set_customization_flag_enabled(flag: Customization, enabled: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_customization_flag_enabled(flag: Customization) const

If `true`, the FileDialog will warn the user before overwriting files in save mode.

[bool](class_bool.html#class-bool) recent_list_enabled = `true` 🔗

- void set_customization_flag_enabled(flag: Customization, enabled: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_customization_flag_enabled(flag: Customization) const

If `true`, shows the recent directories list on the left side of the dialog.

[String](class_string.html#class-string) root_subfolder = `""` 🔗

- void set_root_subfolder(value: [String](class_string.html#class-string))
- [String](class_string.html#class-string) get_root_subfolder()

If non-empty, the given sub-folder will be "root" of this FileDialog, i.e. user won't be able to go to its parent directory.

Note: This property is ignored by native file dialogs.

[bool](class_bool.html#class-bool) show_hidden_files = `false` 🔗

- void set_show_hidden_files(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_showing_hidden_files()

If `true`, the dialog will show hidden files.

Note: This property is ignored by native file dialogs on Android and Linux.

[bool](class_bool.html#class-bool) use_native_dialog = `false` 🔗

- void set_use_native_dialog(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) get_use_native_dialog()

If `true`, and if supported by the current [DisplayServer](class_displayserver.html#class-displayserver), OS native dialog will be used instead of custom one.

Note: On Android, it is only supported for Android 10+ devices and when using ACCESS_FILESYSTEM. For access mode ACCESS_RESOURCES and ACCESS_USERDATA, the system will fall back to custom FileDialog.

Note: On Linux and macOS, sandboxed apps always use native dialogs to access the host file system.

Note: On macOS, sandboxed apps will save security-scoped bookmarks to retain access to the opened folders across multiple sessions. Use [OS.get_granted_permissions()](class_os.html#class-os-method-get-granted-permissions) to get a list of saved bookmarks.

Note: Native dialogs are isolated from the base process, file dialog properties can't be modified once the dialog is shown.

Note: This property is ignored in [EditorFileDialog](class_editorfiledialog.html#class-editorfiledialog).

## Method Descriptions

void add_filter(filter: [String](class_string.html#class-string), description: [String](class_string.html#class-string) = "", mime_type: [String](class_string.html#class-string) = "") 🔗

Adds a comma-separated file extension `filter` and comma-separated MIME type `mime_type` option to the FileDialog with an optional `description`, which restricts what files can be picked.

A `filter` should be of the form `"filename.extension"`, where filename and extension can be `*` to match any string. Filters starting with `.` (i.e. empty filenames) are not allowed.

For example, a `filter` of `"*.png, *.jpg"`, a `mime_type` of `image/png, image/jpeg`, and a `description` of `"Images"` results in filter text "Images (*.png, *.jpg)".

Note: Embedded file dialogs and Windows file dialogs support only file extensions, while Android, Linux, and macOS file dialogs also support MIME types.

void add_option(name: [String](class_string.html#class-string), values: [PackedStringArray](class_packedstringarray.html#class-packedstringarray), default_value_index: [int](class_int.html#class-int)) 🔗

Adds an additional [OptionButton](class_optionbutton.html#class-optionbutton) to the file dialog. If `values` is empty, a [CheckBox](class_checkbox.html#class-checkbox) is added instead.

`default_value_index` should be an index of the value in the `values`. If `values` is empty it should be either `1` (checked), or `0` (unchecked).

void clear_filename_filter() 🔗

Clear the filter for file names.

void clear_filters() 🔗

Clear all the added filters in the dialog.

void deselect_all() 🔗

Clear all currently selected items in the dialog.

[PackedStringArray](class_packedstringarray.html#class-packedstringarray) get_favorite_list() static 🔗

Returns the list of favorite directories, which is shared by all FileDialog nodes. Useful to store the list of favorites between project sessions. This method can be called only from the main thread.

[LineEdit](class_lineedit.html#class-lineedit) get_line_edit() 🔗

Returns the LineEdit for the selected file.

Warning: This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [CanvasItem.visible](class_canvasitem.html#class-canvasitem-property-visible) property.

[int](class_int.html#class-int) get_option_default(option: [int](class_int.html#class-int)) const 🔗

Returns the default value index of the [OptionButton](class_optionbutton.html#class-optionbutton) or [CheckBox](class_checkbox.html#class-checkbox) with index `option`.

[String](class_string.html#class-string) get_option_name(option: [int](class_int.html#class-int)) const 🔗

Returns the name of the [OptionButton](class_optionbutton.html#class-optionbutton) or [CheckBox](class_checkbox.html#class-checkbox) with index `option`.

[PackedStringArray](class_packedstringarray.html#class-packedstringarray) get_option_values(option: [int](class_int.html#class-int)) const 🔗

Returns an array of values of the [OptionButton](class_optionbutton.html#class-optionbutton) with index `option`.

[PackedStringArray](class_packedstringarray.html#class-packedstringarray) get_recent_list() static 🔗

Returns the list of recent directories, which is shared by all FileDialog nodes. Useful to store the list of recents between project sessions. This method can be called only from the main thread.

[Dictionary](class_dictionary.html#class-dictionary) get_selected_options() const 🔗

Returns a [Dictionary](class_dictionary.html#class-dictionary) with the selected values of the additional [OptionButton](class_optionbutton.html#class-optionbutton)s and/or [CheckBox](class_checkbox.html#class-checkbox)es. [Dictionary](class_dictionary.html#class-dictionary) keys are names and values are selected value indices.

[VBoxContainer](class_vboxcontainer.html#class-vboxcontainer) get_vbox() 🔗

Returns the vertical box container of the dialog, custom controls can be added to it.

Warning: This is a required internal node, removing and freeing it may cause a crash. If you wish to hide it or any of its children, use their [CanvasItem.visible](class_canvasitem.html#class-canvasitem-property-visible) property.

Note: Changes to this node are ignored by native file dialogs, use add_option() to add custom elements to the dialog instead.

void invalidate() 🔗

Invalidates and updates this dialog's content list.

Note: This method does nothing on native file dialogs.

[bool](class_bool.html#class-bool) is_customization_flag_enabled(flag: Customization) const 🔗

Returns `true` if the provided `flag` is enabled.

void popup_file_dialog() 🔗

Shows the FileDialog using the default size and position for file dialogs, and selects the file name if there is a current file.

void set_customization_flag_enabled(flag: Customization, enabled: [bool](class_bool.html#class-bool)) 🔗

Sets the specified customization `flag`, allowing to customize the features available in this FileDialog.

void set_favorite_list(favorites: [PackedStringArray](class_packedstringarray.html#class-packedstringarray)) static 🔗

Sets the list of favorite directories, which is shared by all FileDialog nodes. Useful to restore the list of favorites saved with get_favorite_list(). This method can be called only from the main thread.

Note: FileDialog will update its internal [ItemList](class_itemlist.html#class-itemlist) of favorites when its visibility changes. Be sure to call this method earlier if you want your changes to have effect.

void set_get_icon_callback(callback: [Callable](class_callable.html#class-callable)) static 🔗

Sets the callback used by the FileDialog nodes to get a file icon, when DISPLAY_LIST mode is used. The callback should take a single [String](class_string.html#class-string) argument (file path), and return a [Texture2D](class_texture2d.html#class-texture2d). If an invalid texture is returned, the file icon will be used instead.

void set_get_thumbnail_callback(callback: [Callable](class_callable.html#class-callable)) static 🔗

Sets the callback used by the FileDialog nodes to get a file icon, when DISPLAY_THUMBNAILS mode is used. The callback should take a single [String](class_string.html#class-string) argument (file path), and return a [Texture2D](class_texture2d.html#class-texture2d). If an invalid texture is returned, the file_thumbnail icon will be used instead.

Thumbnails are usually more complex and may take a while to load. To avoid stalling the application, you can use [ImageTexture](class_imagetexture.html#class-imagetexture) to asynchronously create the thumbnail.

```
func
 
_ready
():

    
FileDialog
.
set_get_thumbnail_callback
(
thumbnail_method
)

func
 
thumbnail_method
(
path
):

    
var
 
image_texture
 
=
 
ImageTexture
.
new
()

    
make_thumbnail_async
(
path
,
 
image_texture
)

    
return
 
image_texture

func
 
make_thumbnail_async
(
path
,
 
image_texture
):

    
var
 
thumbnail_texture
 
=
 
await
 
generate_thumbnail
(
path
)
 
# Some method that generates a thumbnail.

    
image_texture
.
set_image
(
thumbnail_texture
.
get_image
())
```

void set_option_default(option: [int](class_int.html#class-int), default_value_index: [int](class_int.html#class-int)) 🔗

Sets the default value index of the [OptionButton](class_optionbutton.html#class-optionbutton) or [CheckBox](class_checkbox.html#class-checkbox) with index `option`.

void set_option_name(option: [int](class_int.html#class-int), name: [String](class_string.html#class-string)) 🔗

Sets the name of the [OptionButton](class_optionbutton.html#class-optionbutton) or [CheckBox](class_checkbox.html#class-checkbox) with index `option`.

void set_option_values(option: [int](class_int.html#class-int), values: [PackedStringArray](class_packedstringarray.html#class-packedstringarray)) 🔗

Sets the option values of the [OptionButton](class_optionbutton.html#class-optionbutton) with index `option`.

void set_recent_list(recents: [PackedStringArray](class_packedstringarray.html#class-packedstringarray)) static 🔗

Sets the list of recent directories, which is shared by all FileDialog nodes. Useful to restore the list of recents saved with set_recent_list(). This method can be called only from the main thread.

Note: FileDialog will update its internal [ItemList](class_itemlist.html#class-itemlist) of recent directories when its visibility changes. Be sure to call this method earlier if you want your changes to have effect.

## Theme Property Descriptions

[Color](class_color.html#class-color) file_disabled_color = `Color(1, 1, 1, 0.25)` 🔗

The color tint for disabled files (when the FileDialog is used in open folder mode).

[Color](class_color.html#class-color) file_icon_color = `Color(1, 1, 1, 1)` 🔗

The color modulation applied to the file icon.

[Color](class_color.html#class-color) folder_icon_color = `Color(1, 1, 1, 1)` 🔗

The color modulation applied to the folder icon.

[int](class_int.html#class-int) thumbnail_size = `64` 🔗

The size of thumbnail icons when DISPLAY_THUMBNAILS is enabled.

[Texture2D](class_texture2d.html#class-texture2d) back_folder 🔗

Custom icon for the back arrow.

[Texture2D](class_texture2d.html#class-texture2d) create_folder 🔗

Custom icon for the create folder button.

[Texture2D](class_texture2d.html#class-texture2d) favorite 🔗

Custom icon for favorite folder button.

[Texture2D](class_texture2d.html#class-texture2d) favorite_down 🔗

Custom icon for button to move down a favorite entry.

[Texture2D](class_texture2d.html#class-texture2d) favorite_up 🔗

Custom icon for button to move up a favorite entry.

[Texture2D](class_texture2d.html#class-texture2d) file 🔗

Custom icon for files.

[Texture2D](class_texture2d.html#class-texture2d) file_thumbnail 🔗

Icon for files when in thumbnail mode.

[Texture2D](class_texture2d.html#class-texture2d) folder 🔗

Custom icon for folders.

[Texture2D](class_texture2d.html#class-texture2d) folder_thumbnail 🔗

Icon for folders when in thumbnail mode.

[Texture2D](class_texture2d.html#class-texture2d) forward_folder 🔗

Custom icon for the forward arrow.

[Texture2D](class_texture2d.html#class-texture2d) list_mode 🔗

Icon for the button that enables list mode.

[Texture2D](class_texture2d.html#class-texture2d) parent_folder 🔗

Custom icon for the parent folder arrow.

[Texture2D](class_texture2d.html#class-texture2d) reload 🔗

Custom icon for the reload button.

[Texture2D](class_texture2d.html#class-texture2d) sort 🔗

Custom icon for the sorting options menu.

[Texture2D](class_texture2d.html#class-texture2d) thumbnail_mode 🔗

Icon for the button that enables thumbnail mode.

[Texture2D](class_texture2d.html#class-texture2d) toggle_filename_filter 🔗

Custom icon for the toggle button for the filter for file names.

[Texture2D](class_texture2d.html#class-texture2d) toggle_hidden 🔗

Custom icon for the toggle hidden button.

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
