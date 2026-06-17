# Source: https://docs.godotengine.org/en/stable/classes/class_navigationregion3d.html

# NavigationRegion3D

- Godot Engine 4.6 documentation in English
  
  - All classes
- NavigationRegion3D

# NavigationRegion3D

Experimental: This class may be changed or removed in future versions.

Inherits: [Node3D](class_node3d.html#class-node3d) < [Node](class_node.html#class-node) < [Object](class_object.html#class-object)

A traversable 3D region that [NavigationAgent3D](class_navigationagent3d.html#class-navigationagent3d)s can use for pathfinding.

## Description

A traversable 3D region based on a [NavigationMesh](class_navigationmesh.html#class-navigationmesh) that [NavigationAgent3D](class_navigationagent3d.html#class-navigationagent3d)s can use for pathfinding.

Two regions can be connected to each other if they share a similar edge. You can set the minimum distance between two vertices required to connect two edges by using [NavigationServer3D.map_set_edge_connection_margin()](class_navigationserver3d.html#class-navigationserver3d-method-map-set-edge-connection-margin).

Note: Overlapping two regions' navigation meshes is not enough for connecting two regions. They must share a similar edge.

The cost of entering this region from another region can be controlled with the enter_cost value.

Note: This value is not added to the path cost when the start position is already inside this region.

The cost of traveling distances inside this region can be controlled with the travel_cost multiplier.

Note: This node caches changes to its properties, so if you make changes to the underlying region [RID](class_rid.html#class-rid) in [NavigationServer3D](class_navigationserver3d.html#class-navigationserver3d), they will not be reflected in this node's properties.

## Tutorials

- [Using NavigationRegions](../tutorials/navigation/navigation_using_navigationregions.html)

## Properties

| bool | enabled | true |
| --- | --- | --- |
| float | enter_cost | 0.0 |
| int | navigation_layers | 1 |
| NavigationMesh | navigation_mesh |  |
| float | travel_cost | 1.0 |
| bool | use_edge_connections | true |

## Methods

| void | bake_navigation_mesh (on_thread: bool = true) |
| --- | --- |
| AABB | get_bounds () const |
| bool | get_navigation_layer_value (layer_number: int ) const |
| RID | get_navigation_map () const |
| RID | get_region_rid () const |
| RID | get_rid () const |
| bool | is_baking () const |
| void | set_navigation_layer_value (layer_number: int , value: bool ) |
| void | set_navigation_map (navigation_map: RID ) |

## Signals

bake_finished() 🔗

Notifies when the navigation mesh bake operation is completed.

navigation_mesh_changed() 🔗

Notifies when the [NavigationMesh](class_navigationmesh.html#class-navigationmesh) has changed.

## Property Descriptions

[bool](class_bool.html#class-bool) enabled = `true` 🔗

- void set_enabled(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) is_enabled()

Determines if the NavigationRegion3D is enabled or disabled.

[float](class_float.html#class-float) enter_cost = `0.0` 🔗

- void set_enter_cost(value: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_enter_cost()

When pathfinding enters this region's navigation mesh from another regions navigation mesh the enter_cost value is added to the path distance for determining the shortest path.

[int](class_int.html#class-int) navigation_layers = `1` 🔗

- void set_navigation_layers(value: [int](class_int.html#class-int))
- [int](class_int.html#class-int) get_navigation_layers()

A bitfield determining all navigation layers the region belongs to. These navigation layers can be checked upon when requesting a path with [NavigationServer3D.map_get_path()](class_navigationserver3d.html#class-navigationserver3d-method-map-get-path).

[NavigationMesh](class_navigationmesh.html#class-navigationmesh) navigation_mesh 🔗

- void set_navigation_mesh(value: [NavigationMesh](class_navigationmesh.html#class-navigationmesh))
- [NavigationMesh](class_navigationmesh.html#class-navigationmesh) get_navigation_mesh()

The [NavigationMesh](class_navigationmesh.html#class-navigationmesh) resource to use.

[float](class_float.html#class-float) travel_cost = `1.0` 🔗

- void set_travel_cost(value: [float](class_float.html#class-float))
- [float](class_float.html#class-float) get_travel_cost()

When pathfinding moves inside this region's navigation mesh the traveled distances are multiplied with travel_cost for determining the shortest path.

[bool](class_bool.html#class-bool) use_edge_connections = `true` 🔗

- void set_use_edge_connections(value: [bool](class_bool.html#class-bool))
- [bool](class_bool.html#class-bool) get_use_edge_connections()

If enabled the navigation region will use edge connections to connect with other navigation regions within proximity of the navigation map edge connection margin.

## Method Descriptions

void bake_navigation_mesh(on_thread: [bool](class_bool.html#class-bool) = true) 🔗

Bakes the [NavigationMesh](class_navigationmesh.html#class-navigationmesh). If `on_thread` is set to `true` (default), the baking is done on a separate thread. Baking on separate thread is useful because navigation baking is not a cheap operation. When it is completed, it automatically sets the new [NavigationMesh](class_navigationmesh.html#class-navigationmesh). Please note that baking on separate thread may be very slow if geometry is parsed from meshes as async access to each mesh involves heavy synchronization. Also, please note that baking on a separate thread is automatically disabled on operating systems that cannot use threads (such as Web with threads disabled).

[AABB](class_aabb.html#class-aabb) get_bounds() const 🔗

Returns the axis-aligned bounding box for the region's transformed navigation mesh.

[bool](class_bool.html#class-bool) get_navigation_layer_value(layer_number: [int](class_int.html#class-int)) const 🔗

Returns whether or not the specified layer of the navigation_layers bitmask is enabled, given a `layer_number` between 1 and 32.

[RID](class_rid.html#class-rid) get_navigation_map() const 🔗

Returns the current navigation map [RID](class_rid.html#class-rid) used by this region.

[RID](class_rid.html#class-rid) get_region_rid() const 🔗

Deprecated: Use get_rid() instead.

Returns the [RID](class_rid.html#class-rid) of this region on the [NavigationServer3D](class_navigationserver3d.html#class-navigationserver3d).

[RID](class_rid.html#class-rid) get_rid() const 🔗

Returns the [RID](class_rid.html#class-rid) of this region on the [NavigationServer3D](class_navigationserver3d.html#class-navigationserver3d). Combined with [NavigationServer3D.map_get_closest_point_owner()](class_navigationserver3d.html#class-navigationserver3d-method-map-get-closest-point-owner) can be used to identify the NavigationRegion3D closest to a point on the merged navigation map.

[bool](class_bool.html#class-bool) is_baking() const 🔗

Returns `true` when the [NavigationMesh](class_navigationmesh.html#class-navigationmesh) is being baked on a background thread.

void set_navigation_layer_value(layer_number: [int](class_int.html#class-int), value: [bool](class_bool.html#class-bool)) 🔗

Based on `value`, enables or disables the specified layer in the navigation_layers bitmask, given a `layer_number` between 1 and 32.

void set_navigation_map(navigation_map: [RID](class_rid.html#class-rid)) 🔗

Sets the [RID](class_rid.html#class-rid) of the navigation map this region should use. By default the region will automatically join the [World3D](class_world3d.html#class-world3d) default navigation map so this function is only required to override the default map.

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
