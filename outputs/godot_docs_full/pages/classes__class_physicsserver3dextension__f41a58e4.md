# Source: https://docs.godotengine.org/en/stable/classes/class_physicsserver3dextension.html

# PhysicsServer3DExtension

- Godot Engine 4.6 documentation in English
  
  - All classes
- PhysicsServer3DExtension

# PhysicsServer3DExtension

Inherits: [PhysicsServer3D](class_physicsserver3d.html#class-physicsserver3d) < [Object](class_object.html#class-object)

Provides virtual methods that can be overridden to create custom [PhysicsServer3D](class_physicsserver3d.html#class-physicsserver3d) implementations.

## Description

This class extends [PhysicsServer3D](class_physicsserver3d.html#class-physicsserver3d) by providing additional virtual methods that can be overridden. When these methods are overridden, they will be called instead of the internal methods of the physics server.

Intended for use with GDExtension to create custom implementations of [PhysicsServer3D](class_physicsserver3d.html#class-physicsserver3d).

## Methods

| void | _area_add_shape (area: RID , shape: RID , transform: Transform3D , disabled: bool ) virtual required |
| --- | --- |
| void | _area_attach_object_instance_id (area: RID , id: int ) virtual required |
| void | _area_clear_shapes (area: RID ) virtual required |
| RID | _area_create () virtual required |
| int | _area_get_collision_layer (area: RID ) virtual required const |
| int | _area_get_collision_mask (area: RID ) virtual required const |
| int | _area_get_object_instance_id (area: RID ) virtual required const |
| Variant | _area_get_param (area: RID , param: AreaParameter ) virtual required const |
| RID | _area_get_shape (area: RID , shape_idx: int ) virtual required const |
| int | _area_get_shape_count (area: RID ) virtual required const |
| Transform3D | _area_get_shape_transform (area: RID , shape_idx: int ) virtual required const |
| RID | _area_get_space (area: RID ) virtual required const |
| Transform3D | _area_get_transform (area: RID ) virtual required const |
| void | _area_remove_shape (area: RID , shape_idx: int ) virtual required |
| void | _area_set_area_monitor_callback (area: RID , callback: Callable ) virtual required |
| void | _area_set_collision_layer (area: RID , layer: int ) virtual required |
| void | _area_set_collision_mask (area: RID , mask: int ) virtual required |
| void | _area_set_monitor_callback (area: RID , callback: Callable ) virtual required |
| void | _area_set_monitorable (area: RID , monitorable: bool ) virtual required |
| void | _area_set_param (area: RID , param: AreaParameter , value: Variant ) virtual required |
| void | _area_set_ray_pickable (area: RID , enable: bool ) virtual required |
| void | _area_set_shape (area: RID , shape_idx: int , shape: RID ) virtual required |
| void | _area_set_shape_disabled (area: RID , shape_idx: int , disabled: bool ) virtual required |
| void | _area_set_shape_transform (area: RID , shape_idx: int , transform: Transform3D ) virtual required |
| void | _area_set_space (area: RID , space: RID ) virtual required |
| void | _area_set_transform (area: RID , transform: Transform3D ) virtual required |
| void | _body_add_collision_exception (body: RID , excepted_body: RID ) virtual required |
| void | _body_add_constant_central_force (body: RID , force: Vector3 ) virtual required |
| void | _body_add_constant_force (body: RID , force: Vector3 , position: Vector3 ) virtual required |
| void | _body_add_constant_torque (body: RID , torque: Vector3 ) virtual required |
| void | _body_add_shape (body: RID , shape: RID , transform: Transform3D , disabled: bool ) virtual required |
| void | _body_apply_central_force (body: RID , force: Vector3 ) virtual required |
| void | _body_apply_central_impulse (body: RID , impulse: Vector3 ) virtual required |
| void | _body_apply_force (body: RID , force: Vector3 , position: Vector3 ) virtual required |
| void | _body_apply_impulse (body: RID , impulse: Vector3 , position: Vector3 ) virtual required |
| void | _body_apply_torque (body: RID , torque: Vector3 ) virtual required |
| void | _body_apply_torque_impulse (body: RID , impulse: Vector3 ) virtual required |
| void | _body_attach_object_instance_id (body: RID , id: int ) virtual required |
| void | _body_clear_shapes (body: RID ) virtual required |
| RID | _body_create () virtual required |
| Array [ RID ] | _body_get_collision_exceptions (body: RID ) virtual required const |
| int | _body_get_collision_layer (body: RID ) virtual required const |
| int | _body_get_collision_mask (body: RID ) virtual required const |
| float | _body_get_collision_priority (body: RID ) virtual required const |
| Vector3 | _body_get_constant_force (body: RID ) virtual required const |
| Vector3 | _body_get_constant_torque (body: RID ) virtual required const |
| float | _body_get_contacts_reported_depth_threshold (body: RID ) virtual required const |
| PhysicsDirectBodyState3D | _body_get_direct_state (body: RID ) virtual required |
| int | _body_get_max_contacts_reported (body: RID ) virtual required const |
| BodyMode | _body_get_mode (body: RID ) virtual required const |
| int | _body_get_object_instance_id (body: RID ) virtual required const |
| Variant | _body_get_param (body: RID , param: BodyParameter ) virtual required const |
| RID | _body_get_shape (body: RID , shape_idx: int ) virtual required const |
| int | _body_get_shape_count (body: RID ) virtual required const |
| Transform3D | _body_get_shape_transform (body: RID , shape_idx: int ) virtual required const |
| RID | _body_get_space (body: RID ) virtual required const |
| Variant | _body_get_state (body: RID , state: BodyState ) virtual required const |
| int | _body_get_user_flags (body: RID ) virtual required const |
| bool | _body_is_axis_locked (body: RID , axis: BodyAxis ) virtual required const |
| bool | _body_is_continuous_collision_detection_enabled (body: RID ) virtual required const |
| bool | _body_is_omitting_force_integration (body: RID ) virtual required const |
| void | _body_remove_collision_exception (body: RID , excepted_body: RID ) virtual required |
| void | _body_remove_shape (body: RID , shape_idx: int ) virtual required |
| void | _body_reset_mass_properties (body: RID ) virtual required |
| void | _body_set_axis_lock (body: RID , axis: BodyAxis , lock: bool ) virtual required |
| void | _body_set_axis_velocity (body: RID , axis_velocity: Vector3 ) virtual required |
| void | _body_set_collision_layer (body: RID , layer: int ) virtual required |
| void | _body_set_collision_mask (body: RID , mask: int ) virtual required |
| void | _body_set_collision_priority (body: RID , priority: float ) virtual required |
| void | _body_set_constant_force (body: RID , force: Vector3 ) virtual required |
| void | _body_set_constant_torque (body: RID , torque: Vector3 ) virtual required |
| void | _body_set_contacts_reported_depth_threshold (body: RID , threshold: float ) virtual required |
| void | _body_set_enable_continuous_collision_detection (body: RID , enable: bool ) virtual required |
| void | _body_set_force_integration_callback (body: RID , callable: Callable , userdata: Variant ) virtual required |
| void | _body_set_max_contacts_reported (body: RID , amount: int ) virtual required |
| void | _body_set_mode (body: RID , mode: BodyMode ) virtual required |
| void | _body_set_omit_force_integration (body: RID , enable: bool ) virtual required |
| void | _body_set_param (body: RID , param: BodyParameter , value: Variant ) virtual required |
| void | _body_set_ray_pickable (body: RID , enable: bool ) virtual required |
| void | _body_set_shape (body: RID , shape_idx: int , shape: RID ) virtual required |
| void | _body_set_shape_disabled (body: RID , shape_idx: int , disabled: bool ) virtual required |
| void | _body_set_shape_transform (body: RID , shape_idx: int , transform: Transform3D ) virtual required |
| void | _body_set_space (body: RID , space: RID ) virtual required |
| void | _body_set_state (body: RID , state: BodyState , value: Variant ) virtual required |
| void | _body_set_state_sync_callback (body: RID , callable: Callable ) virtual required |
| void | _body_set_user_flags (body: RID , flags: int ) virtual required |
| bool | _body_test_motion (body: RID , from: Transform3D , motion: Vector3 , margin: float , max_collisions: int , collide_separation_ray: bool , recovery_as_collision: bool , result: PhysicsServer3DExtensionMotionResult* ) virtual required const |
| RID | _box_shape_create () virtual required |
| RID | _capsule_shape_create () virtual required |
| RID | _concave_polygon_shape_create () virtual required |
| float | _cone_twist_joint_get_param (joint: RID , param: ConeTwistJointParam ) virtual required const |
| void | _cone_twist_joint_set_param (joint: RID , param: ConeTwistJointParam , value: float ) virtual required |
| RID | _convex_polygon_shape_create () virtual required |
| RID | _custom_shape_create () virtual required |
| RID | _cylinder_shape_create () virtual required |
| void | _end_sync () virtual required |
| void | _finish () virtual required |
| void | _flush_queries () virtual required |
| void | _free_rid (rid: RID ) virtual required |
| bool | _generic_6dof_joint_get_flag (joint: RID , axis: Axis , flag: G6DOFJointAxisFlag ) virtual required const |
| float | _generic_6dof_joint_get_param (joint: RID , axis: Axis , param: G6DOFJointAxisParam ) virtual required const |
| void | _generic_6dof_joint_set_flag (joint: RID , axis: Axis , flag: G6DOFJointAxisFlag , enable: bool ) virtual required |
| void | _generic_6dof_joint_set_param (joint: RID , axis: Axis , param: G6DOFJointAxisParam , value: float ) virtual required |
| int | _get_process_info (process_info: ProcessInfo ) virtual required |
| RID | _heightmap_shape_create () virtual required |
| bool | _hinge_joint_get_flag (joint: RID , flag: HingeJointFlag ) virtual required const |
| float | _hinge_joint_get_param (joint: RID , param: HingeJointParam ) virtual required const |
| void | _hinge_joint_set_flag (joint: RID , flag: HingeJointFlag , enabled: bool ) virtual required |
| void | _hinge_joint_set_param (joint: RID , param: HingeJointParam , value: float ) virtual required |
| void | _init () virtual required |
| bool | _is_flushing_queries () virtual required const |
| void | _joint_clear (joint: RID ) virtual required |
| RID | _joint_create () virtual required |
| void | _joint_disable_collisions_between_bodies (joint: RID , disable: bool ) virtual required |
| int | _joint_get_solver_priority (joint: RID ) virtual required const |
| JointType | _joint_get_type (joint: RID ) virtual required const |
| bool | _joint_is_disabled_collisions_between_bodies (joint: RID ) virtual required const |
| void | _joint_make_cone_twist (joint: RID , body_A: RID , local_ref_A: Transform3D , body_B: RID , local_ref_B: Transform3D ) virtual required |
| void | _joint_make_generic_6dof (joint: RID , body_A: RID , local_ref_A: Transform3D , body_B: RID , local_ref_B: Transform3D ) virtual required |
| void | _joint_make_hinge (joint: RID , body_A: RID , hinge_A: Transform3D , body_B: RID , hinge_B: Transform3D ) virtual required |
| void | _joint_make_hinge_simple (joint: RID , body_A: RID , pivot_A: Vector3 , axis_A: Vector3 , body_B: RID , pivot_B: Vector3 , axis_B: Vector3 ) virtual required |
| void | _joint_make_pin (joint: RID , body_A: RID , local_A: Vector3 , body_B: RID , local_B: Vector3 ) virtual required |
| void | _joint_make_slider (joint: RID , body_A: RID , local_ref_A: Transform3D , body_B: RID , local_ref_B: Transform3D ) virtual required |
| void | _joint_set_solver_priority (joint: RID , priority: int ) virtual required |
| Vector3 | _pin_joint_get_local_a (joint: RID ) virtual required const |
| Vector3 | _pin_joint_get_local_b (joint: RID ) virtual required const |
| float | _pin_joint_get_param (joint: RID , param: PinJointParam ) virtual required const |
| void | _pin_joint_set_local_a (joint: RID , local_A: Vector3 ) virtual required |
| void | _pin_joint_set_local_b (joint: RID , local_B: Vector3 ) virtual required |
| void | _pin_joint_set_param (joint: RID , param: PinJointParam , value: float ) virtual required |
| RID | _separation_ray_shape_create () virtual required |
| void | _set_active (active: bool ) virtual required |
| float | _shape_get_custom_solver_bias (shape: RID ) virtual required const |
| Variant | _shape_get_data (shape: RID ) virtual required const |
| float | _shape_get_margin (shape: RID ) virtual required const |
| ShapeType | _shape_get_type (shape: RID ) virtual required const |
| void | _shape_set_custom_solver_bias (shape: RID , bias: float ) virtual required |
| void | _shape_set_data (shape: RID , data: Variant ) virtual required |
| void | _shape_set_margin (shape: RID , margin: float ) virtual required |
| float | _slider_joint_get_param (joint: RID , param: SliderJointParam ) virtual required const |
| void | _slider_joint_set_param (joint: RID , param: SliderJointParam , value: float ) virtual required |
| void | _soft_body_add_collision_exception (body: RID , body_b: RID ) virtual required |
| void | _soft_body_apply_central_force (body: RID , force: Vector3 ) virtual required |
| void | _soft_body_apply_central_impulse (body: RID , impulse: Vector3 ) virtual required |
| void | _soft_body_apply_point_force (body: RID , point_index: int , force: Vector3 ) virtual required |
| void | _soft_body_apply_point_impulse (body: RID , point_index: int , impulse: Vector3 ) virtual required |
| RID | _soft_body_create () virtual required |
| AABB | _soft_body_get_bounds (body: RID ) virtual required const |
| Array [ RID ] | _soft_body_get_collision_exceptions (body: RID ) virtual required const |
| int | _soft_body_get_collision_layer (body: RID ) virtual required const |
| int | _soft_body_get_collision_mask (body: RID ) virtual required const |
| float | _soft_body_get_damping_coefficient (body: RID ) virtual required const |
| float | _soft_body_get_drag_coefficient (body: RID ) virtual required const |
| float | _soft_body_get_linear_stiffness (body: RID ) virtual required const |
| Vector3 | _soft_body_get_point_global_position (body: RID , point_index: int ) virtual required const |
| float | _soft_body_get_pressure_coefficient (body: RID ) virtual required const |
| float | _soft_body_get_shrinking_factor (body: RID ) virtual required const |
| int | _soft_body_get_simulation_precision (body: RID ) virtual required const |
| RID | _soft_body_get_space (body: RID ) virtual required const |
| Variant | _soft_body_get_state (body: RID , state: BodyState ) virtual required const |
| float | _soft_body_get_total_mass (body: RID ) virtual required const |
| bool | _soft_body_is_point_pinned (body: RID , point_index: int ) virtual required const |
| void | _soft_body_move_point (body: RID , point_index: int , global_position: Vector3 ) virtual required |
| void | _soft_body_pin_point (body: RID , point_index: int , pin: bool ) virtual required |
| void | _soft_body_remove_all_pinned_points (body: RID ) virtual required |
| void | _soft_body_remove_collision_exception (body: RID , body_b: RID ) virtual required |
| void | _soft_body_set_collision_layer (body: RID , layer: int ) virtual required |
| void | _soft_body_set_collision_mask (body: RID , mask: int ) virtual required |
| void | _soft_body_set_damping_coefficient (body: RID , damping_coefficient: float ) virtual required |
| void | _soft_body_set_drag_coefficient (body: RID , drag_coefficient: float ) virtual required |
| void | _soft_body_set_linear_stiffness (body: RID , linear_stiffness: float ) virtual required |
| void | _soft_body_set_mesh (body: RID , mesh: RID ) virtual required |
| void | _soft_body_set_pressure_coefficient (body: RID , pressure_coefficient: float ) virtual required |
| void | _soft_body_set_ray_pickable (body: RID , enable: bool ) virtual required |
| void | _soft_body_set_shrinking_factor (body: RID , shrinking_factor: float ) virtual required |
| void | _soft_body_set_simulation_precision (body: RID , simulation_precision: int ) virtual required |
| void | _soft_body_set_space (body: RID , space: RID ) virtual required |
| void | _soft_body_set_state (body: RID , state: BodyState , variant: Variant ) virtual required |
| void | _soft_body_set_total_mass (body: RID , total_mass: float ) virtual required |
| void | _soft_body_set_transform (body: RID , transform: Transform3D ) virtual required |
| void | _soft_body_update_rendering_server (body: RID , rendering_server_handler: PhysicsServer3DRenderingServerHandler ) virtual required |
| RID | _space_create () virtual required |
| int | _space_get_contact_count (space: RID ) virtual required const |
| PackedVector3Array | _space_get_contacts (space: RID ) virtual required const |
| PhysicsDirectSpaceState3D | _space_get_direct_state (space: RID ) virtual required |
| float | _space_get_param (space: RID , param: SpaceParameter ) virtual required const |
| bool | _space_is_active (space: RID ) virtual required const |
| void | _space_set_active (space: RID , active: bool ) virtual required |
| void | _space_set_debug_contacts (space: RID , max_contacts: int ) virtual required |
| void | _space_set_param (space: RID , param: SpaceParameter , value: float ) virtual required |
| RID | _sphere_shape_create () virtual required |
| void | _step (step: float ) virtual required |
| void | _sync () virtual required |
| RID | _world_boundary_shape_create () virtual required |
| bool | body_test_motion_is_excluding_body (body: RID ) const |
| bool | body_test_motion_is_excluding_object (object: int ) const |

## Method Descriptions

void _area_add_shape(area: [RID](class_rid.html#class-rid), shape: [RID](class_rid.html#class-rid), transform: [Transform3D](class_transform3d.html#class-transform3d), disabled: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_attach_object_instance_id(area: [RID](class_rid.html#class-rid), id: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_clear_shapes(area: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _area_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _area_get_collision_layer(area: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _area_get_collision_mask(area: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _area_get_object_instance_id(area: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Variant](class_variant.html#class-variant) _area_get_param(area: [RID](class_rid.html#class-rid), param: [AreaParameter](class_physicsserver3d.html#enum-physicsserver3d-areaparameter)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _area_get_shape(area: [RID](class_rid.html#class-rid), shape_idx: [int](class_int.html#class-int)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _area_get_shape_count(area: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Transform3D](class_transform3d.html#class-transform3d) _area_get_shape_transform(area: [RID](class_rid.html#class-rid), shape_idx: [int](class_int.html#class-int)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _area_get_space(area: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Transform3D](class_transform3d.html#class-transform3d) _area_get_transform(area: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_remove_shape(area: [RID](class_rid.html#class-rid), shape_idx: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_set_area_monitor_callback(area: [RID](class_rid.html#class-rid), callback: [Callable](class_callable.html#class-callable)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_set_collision_layer(area: [RID](class_rid.html#class-rid), layer: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_set_collision_mask(area: [RID](class_rid.html#class-rid), mask: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_set_monitor_callback(area: [RID](class_rid.html#class-rid), callback: [Callable](class_callable.html#class-callable)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_set_monitorable(area: [RID](class_rid.html#class-rid), monitorable: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_set_param(area: [RID](class_rid.html#class-rid), param: [AreaParameter](class_physicsserver3d.html#enum-physicsserver3d-areaparameter), value: [Variant](class_variant.html#class-variant)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_set_ray_pickable(area: [RID](class_rid.html#class-rid), enable: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_set_shape(area: [RID](class_rid.html#class-rid), shape_idx: [int](class_int.html#class-int), shape: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_set_shape_disabled(area: [RID](class_rid.html#class-rid), shape_idx: [int](class_int.html#class-int), disabled: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_set_shape_transform(area: [RID](class_rid.html#class-rid), shape_idx: [int](class_int.html#class-int), transform: [Transform3D](class_transform3d.html#class-transform3d)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_set_space(area: [RID](class_rid.html#class-rid), space: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _area_set_transform(area: [RID](class_rid.html#class-rid), transform: [Transform3D](class_transform3d.html#class-transform3d)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_add_collision_exception(body: [RID](class_rid.html#class-rid), excepted_body: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_add_constant_central_force(body: [RID](class_rid.html#class-rid), force: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_add_constant_force(body: [RID](class_rid.html#class-rid), force: [Vector3](class_vector3.html#class-vector3), position: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_add_constant_torque(body: [RID](class_rid.html#class-rid), torque: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_add_shape(body: [RID](class_rid.html#class-rid), shape: [RID](class_rid.html#class-rid), transform: [Transform3D](class_transform3d.html#class-transform3d), disabled: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_apply_central_force(body: [RID](class_rid.html#class-rid), force: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_apply_central_impulse(body: [RID](class_rid.html#class-rid), impulse: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_apply_force(body: [RID](class_rid.html#class-rid), force: [Vector3](class_vector3.html#class-vector3), position: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_apply_impulse(body: [RID](class_rid.html#class-rid), impulse: [Vector3](class_vector3.html#class-vector3), position: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_apply_torque(body: [RID](class_rid.html#class-rid), torque: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_apply_torque_impulse(body: [RID](class_rid.html#class-rid), impulse: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_attach_object_instance_id(body: [RID](class_rid.html#class-rid), id: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_clear_shapes(body: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _body_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Array](class_array.html#class-array)[[RID](class_rid.html#class-rid)] _body_get_collision_exceptions(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _body_get_collision_layer(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _body_get_collision_mask(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _body_get_collision_priority(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Vector3](class_vector3.html#class-vector3) _body_get_constant_force(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Vector3](class_vector3.html#class-vector3) _body_get_constant_torque(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _body_get_contacts_reported_depth_threshold(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[PhysicsDirectBodyState3D](class_physicsdirectbodystate3d.html#class-physicsdirectbodystate3d) _body_get_direct_state(body: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _body_get_max_contacts_reported(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[BodyMode](class_physicsserver3d.html#enum-physicsserver3d-bodymode) _body_get_mode(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _body_get_object_instance_id(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Variant](class_variant.html#class-variant) _body_get_param(body: [RID](class_rid.html#class-rid), param: [BodyParameter](class_physicsserver3d.html#enum-physicsserver3d-bodyparameter)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _body_get_shape(body: [RID](class_rid.html#class-rid), shape_idx: [int](class_int.html#class-int)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _body_get_shape_count(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Transform3D](class_transform3d.html#class-transform3d) _body_get_shape_transform(body: [RID](class_rid.html#class-rid), shape_idx: [int](class_int.html#class-int)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _body_get_space(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Variant](class_variant.html#class-variant) _body_get_state(body: [RID](class_rid.html#class-rid), state: [BodyState](class_physicsserver3d.html#enum-physicsserver3d-bodystate)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _body_get_user_flags(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[bool](class_bool.html#class-bool) _body_is_axis_locked(body: [RID](class_rid.html#class-rid), axis: [BodyAxis](class_physicsserver3d.html#enum-physicsserver3d-bodyaxis)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[bool](class_bool.html#class-bool) _body_is_continuous_collision_detection_enabled(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[bool](class_bool.html#class-bool) _body_is_omitting_force_integration(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_remove_collision_exception(body: [RID](class_rid.html#class-rid), excepted_body: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_remove_shape(body: [RID](class_rid.html#class-rid), shape_idx: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_reset_mass_properties(body: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_axis_lock(body: [RID](class_rid.html#class-rid), axis: [BodyAxis](class_physicsserver3d.html#enum-physicsserver3d-bodyaxis), lock: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_axis_velocity(body: [RID](class_rid.html#class-rid), axis_velocity: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_collision_layer(body: [RID](class_rid.html#class-rid), layer: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_collision_mask(body: [RID](class_rid.html#class-rid), mask: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_collision_priority(body: [RID](class_rid.html#class-rid), priority: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_constant_force(body: [RID](class_rid.html#class-rid), force: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_constant_torque(body: [RID](class_rid.html#class-rid), torque: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_contacts_reported_depth_threshold(body: [RID](class_rid.html#class-rid), threshold: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_enable_continuous_collision_detection(body: [RID](class_rid.html#class-rid), enable: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_force_integration_callback(body: [RID](class_rid.html#class-rid), callable: [Callable](class_callable.html#class-callable), userdata: [Variant](class_variant.html#class-variant)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_max_contacts_reported(body: [RID](class_rid.html#class-rid), amount: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_mode(body: [RID](class_rid.html#class-rid), mode: [BodyMode](class_physicsserver3d.html#enum-physicsserver3d-bodymode)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_omit_force_integration(body: [RID](class_rid.html#class-rid), enable: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_param(body: [RID](class_rid.html#class-rid), param: [BodyParameter](class_physicsserver3d.html#enum-physicsserver3d-bodyparameter), value: [Variant](class_variant.html#class-variant)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_ray_pickable(body: [RID](class_rid.html#class-rid), enable: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_shape(body: [RID](class_rid.html#class-rid), shape_idx: [int](class_int.html#class-int), shape: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_shape_disabled(body: [RID](class_rid.html#class-rid), shape_idx: [int](class_int.html#class-int), disabled: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_shape_transform(body: [RID](class_rid.html#class-rid), shape_idx: [int](class_int.html#class-int), transform: [Transform3D](class_transform3d.html#class-transform3d)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_space(body: [RID](class_rid.html#class-rid), space: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_state(body: [RID](class_rid.html#class-rid), state: [BodyState](class_physicsserver3d.html#enum-physicsserver3d-bodystate), value: [Variant](class_variant.html#class-variant)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_state_sync_callback(body: [RID](class_rid.html#class-rid), callable: [Callable](class_callable.html#class-callable)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _body_set_user_flags(body: [RID](class_rid.html#class-rid), flags: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[bool](class_bool.html#class-bool) _body_test_motion(body: [RID](class_rid.html#class-rid), from: [Transform3D](class_transform3d.html#class-transform3d), motion: [Vector3](class_vector3.html#class-vector3), margin: [float](class_float.html#class-float), max_collisions: [int](class_int.html#class-int), collide_separation_ray: [bool](class_bool.html#class-bool), recovery_as_collision: [bool](class_bool.html#class-bool), result: `PhysicsServer3DExtensionMotionResult*`) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _box_shape_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _capsule_shape_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _concave_polygon_shape_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _cone_twist_joint_get_param(joint: [RID](class_rid.html#class-rid), param: [ConeTwistJointParam](class_physicsserver3d.html#enum-physicsserver3d-conetwistjointparam)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _cone_twist_joint_set_param(joint: [RID](class_rid.html#class-rid), param: [ConeTwistJointParam](class_physicsserver3d.html#enum-physicsserver3d-conetwistjointparam), value: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _convex_polygon_shape_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _custom_shape_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _cylinder_shape_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _end_sync() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _finish() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _flush_queries() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _free_rid(rid: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[bool](class_bool.html#class-bool) _generic_6dof_joint_get_flag(joint: [RID](class_rid.html#class-rid), axis: [Axis](class_vector3.html#enum-vector3-axis), flag: [G6DOFJointAxisFlag](class_physicsserver3d.html#enum-physicsserver3d-g6dofjointaxisflag)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _generic_6dof_joint_get_param(joint: [RID](class_rid.html#class-rid), axis: [Axis](class_vector3.html#enum-vector3-axis), param: [G6DOFJointAxisParam](class_physicsserver3d.html#enum-physicsserver3d-g6dofjointaxisparam)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _generic_6dof_joint_set_flag(joint: [RID](class_rid.html#class-rid), axis: [Axis](class_vector3.html#enum-vector3-axis), flag: [G6DOFJointAxisFlag](class_physicsserver3d.html#enum-physicsserver3d-g6dofjointaxisflag), enable: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _generic_6dof_joint_set_param(joint: [RID](class_rid.html#class-rid), axis: [Axis](class_vector3.html#enum-vector3-axis), param: [G6DOFJointAxisParam](class_physicsserver3d.html#enum-physicsserver3d-g6dofjointaxisparam), value: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _get_process_info(process_info: [ProcessInfo](class_physicsserver3d.html#enum-physicsserver3d-processinfo)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _heightmap_shape_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[bool](class_bool.html#class-bool) _hinge_joint_get_flag(joint: [RID](class_rid.html#class-rid), flag: [HingeJointFlag](class_physicsserver3d.html#enum-physicsserver3d-hingejointflag)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _hinge_joint_get_param(joint: [RID](class_rid.html#class-rid), param: [HingeJointParam](class_physicsserver3d.html#enum-physicsserver3d-hingejointparam)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _hinge_joint_set_flag(joint: [RID](class_rid.html#class-rid), flag: [HingeJointFlag](class_physicsserver3d.html#enum-physicsserver3d-hingejointflag), enabled: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _hinge_joint_set_param(joint: [RID](class_rid.html#class-rid), param: [HingeJointParam](class_physicsserver3d.html#enum-physicsserver3d-hingejointparam), value: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _init() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[bool](class_bool.html#class-bool) _is_flushing_queries() virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _joint_clear(joint: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _joint_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _joint_disable_collisions_between_bodies(joint: [RID](class_rid.html#class-rid), disable: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _joint_get_solver_priority(joint: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[JointType](class_physicsserver3d.html#enum-physicsserver3d-jointtype) _joint_get_type(joint: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[bool](class_bool.html#class-bool) _joint_is_disabled_collisions_between_bodies(joint: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _joint_make_cone_twist(joint: [RID](class_rid.html#class-rid), body_A: [RID](class_rid.html#class-rid), local_ref_A: [Transform3D](class_transform3d.html#class-transform3d), body_B: [RID](class_rid.html#class-rid), local_ref_B: [Transform3D](class_transform3d.html#class-transform3d)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _joint_make_generic_6dof(joint: [RID](class_rid.html#class-rid), body_A: [RID](class_rid.html#class-rid), local_ref_A: [Transform3D](class_transform3d.html#class-transform3d), body_B: [RID](class_rid.html#class-rid), local_ref_B: [Transform3D](class_transform3d.html#class-transform3d)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _joint_make_hinge(joint: [RID](class_rid.html#class-rid), body_A: [RID](class_rid.html#class-rid), hinge_A: [Transform3D](class_transform3d.html#class-transform3d), body_B: [RID](class_rid.html#class-rid), hinge_B: [Transform3D](class_transform3d.html#class-transform3d)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _joint_make_hinge_simple(joint: [RID](class_rid.html#class-rid), body_A: [RID](class_rid.html#class-rid), pivot_A: [Vector3](class_vector3.html#class-vector3), axis_A: [Vector3](class_vector3.html#class-vector3), body_B: [RID](class_rid.html#class-rid), pivot_B: [Vector3](class_vector3.html#class-vector3), axis_B: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _joint_make_pin(joint: [RID](class_rid.html#class-rid), body_A: [RID](class_rid.html#class-rid), local_A: [Vector3](class_vector3.html#class-vector3), body_B: [RID](class_rid.html#class-rid), local_B: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _joint_make_slider(joint: [RID](class_rid.html#class-rid), body_A: [RID](class_rid.html#class-rid), local_ref_A: [Transform3D](class_transform3d.html#class-transform3d), body_B: [RID](class_rid.html#class-rid), local_ref_B: [Transform3D](class_transform3d.html#class-transform3d)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _joint_set_solver_priority(joint: [RID](class_rid.html#class-rid), priority: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Vector3](class_vector3.html#class-vector3) _pin_joint_get_local_a(joint: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Vector3](class_vector3.html#class-vector3) _pin_joint_get_local_b(joint: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _pin_joint_get_param(joint: [RID](class_rid.html#class-rid), param: [PinJointParam](class_physicsserver3d.html#enum-physicsserver3d-pinjointparam)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _pin_joint_set_local_a(joint: [RID](class_rid.html#class-rid), local_A: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _pin_joint_set_local_b(joint: [RID](class_rid.html#class-rid), local_B: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _pin_joint_set_param(joint: [RID](class_rid.html#class-rid), param: [PinJointParam](class_physicsserver3d.html#enum-physicsserver3d-pinjointparam), value: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _separation_ray_shape_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _set_active(active: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _shape_get_custom_solver_bias(shape: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Variant](class_variant.html#class-variant) _shape_get_data(shape: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _shape_get_margin(shape: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[ShapeType](class_physicsserver3d.html#enum-physicsserver3d-shapetype) _shape_get_type(shape: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _shape_set_custom_solver_bias(shape: [RID](class_rid.html#class-rid), bias: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _shape_set_data(shape: [RID](class_rid.html#class-rid), data: [Variant](class_variant.html#class-variant)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _shape_set_margin(shape: [RID](class_rid.html#class-rid), margin: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _slider_joint_get_param(joint: [RID](class_rid.html#class-rid), param: [SliderJointParam](class_physicsserver3d.html#enum-physicsserver3d-sliderjointparam)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _slider_joint_set_param(joint: [RID](class_rid.html#class-rid), param: [SliderJointParam](class_physicsserver3d.html#enum-physicsserver3d-sliderjointparam), value: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_add_collision_exception(body: [RID](class_rid.html#class-rid), body_b: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_apply_central_force(body: [RID](class_rid.html#class-rid), force: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_apply_central_impulse(body: [RID](class_rid.html#class-rid), impulse: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_apply_point_force(body: [RID](class_rid.html#class-rid), point_index: [int](class_int.html#class-int), force: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_apply_point_impulse(body: [RID](class_rid.html#class-rid), point_index: [int](class_int.html#class-int), impulse: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _soft_body_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[AABB](class_aabb.html#class-aabb) _soft_body_get_bounds(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Array](class_array.html#class-array)[[RID](class_rid.html#class-rid)] _soft_body_get_collision_exceptions(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _soft_body_get_collision_layer(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _soft_body_get_collision_mask(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _soft_body_get_damping_coefficient(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _soft_body_get_drag_coefficient(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _soft_body_get_linear_stiffness(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Vector3](class_vector3.html#class-vector3) _soft_body_get_point_global_position(body: [RID](class_rid.html#class-rid), point_index: [int](class_int.html#class-int)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _soft_body_get_pressure_coefficient(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _soft_body_get_shrinking_factor(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _soft_body_get_simulation_precision(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _soft_body_get_space(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[Variant](class_variant.html#class-variant) _soft_body_get_state(body: [RID](class_rid.html#class-rid), state: [BodyState](class_physicsserver3d.html#enum-physicsserver3d-bodystate)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _soft_body_get_total_mass(body: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[bool](class_bool.html#class-bool) _soft_body_is_point_pinned(body: [RID](class_rid.html#class-rid), point_index: [int](class_int.html#class-int)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_move_point(body: [RID](class_rid.html#class-rid), point_index: [int](class_int.html#class-int), global_position: [Vector3](class_vector3.html#class-vector3)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_pin_point(body: [RID](class_rid.html#class-rid), point_index: [int](class_int.html#class-int), pin: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_remove_all_pinned_points(body: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_remove_collision_exception(body: [RID](class_rid.html#class-rid), body_b: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_set_collision_layer(body: [RID](class_rid.html#class-rid), layer: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_set_collision_mask(body: [RID](class_rid.html#class-rid), mask: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_set_damping_coefficient(body: [RID](class_rid.html#class-rid), damping_coefficient: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_set_drag_coefficient(body: [RID](class_rid.html#class-rid), drag_coefficient: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_set_linear_stiffness(body: [RID](class_rid.html#class-rid), linear_stiffness: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_set_mesh(body: [RID](class_rid.html#class-rid), mesh: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_set_pressure_coefficient(body: [RID](class_rid.html#class-rid), pressure_coefficient: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_set_ray_pickable(body: [RID](class_rid.html#class-rid), enable: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_set_shrinking_factor(body: [RID](class_rid.html#class-rid), shrinking_factor: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_set_simulation_precision(body: [RID](class_rid.html#class-rid), simulation_precision: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_set_space(body: [RID](class_rid.html#class-rid), space: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_set_state(body: [RID](class_rid.html#class-rid), state: [BodyState](class_physicsserver3d.html#enum-physicsserver3d-bodystate), variant: [Variant](class_variant.html#class-variant)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_set_total_mass(body: [RID](class_rid.html#class-rid), total_mass: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_set_transform(body: [RID](class_rid.html#class-rid), transform: [Transform3D](class_transform3d.html#class-transform3d)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _soft_body_update_rendering_server(body: [RID](class_rid.html#class-rid), rendering_server_handler: [PhysicsServer3DRenderingServerHandler](class_physicsserver3drenderingserverhandler.html#class-physicsserver3drenderingserverhandler)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _space_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[int](class_int.html#class-int) _space_get_contact_count(space: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[PackedVector3Array](class_packedvector3array.html#class-packedvector3array) _space_get_contacts(space: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[PhysicsDirectSpaceState3D](class_physicsdirectspacestate3d.html#class-physicsdirectspacestate3d) _space_get_direct_state(space: [RID](class_rid.html#class-rid)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[float](class_float.html#class-float) _space_get_param(space: [RID](class_rid.html#class-rid), param: [SpaceParameter](class_physicsserver3d.html#enum-physicsserver3d-spaceparameter)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[bool](class_bool.html#class-bool) _space_is_active(space: [RID](class_rid.html#class-rid)) virtual required const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _space_set_active(space: [RID](class_rid.html#class-rid), active: [bool](class_bool.html#class-bool)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _space_set_debug_contacts(space: [RID](class_rid.html#class-rid), max_contacts: [int](class_int.html#class-int)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _space_set_param(space: [RID](class_rid.html#class-rid), param: [SpaceParameter](class_physicsserver3d.html#enum-physicsserver3d-spaceparameter), value: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _sphere_shape_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _step(step: [float](class_float.html#class-float)) virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

void _sync() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[RID](class_rid.html#class-rid) _world_boundary_shape_create() virtual required 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[bool](class_bool.html#class-bool) body_test_motion_is_excluding_body(body: [RID](class_rid.html#class-rid)) const 🔗

There is currently no description for this method. Please help us by [contributing one](https://contributing.godotengine.org/en/latest/documentation/class_reference.html)!

[bool](class_bool.html#class-bool) body_test_motion_is_excluding_object(object: [int](class_int.html#class-int)) const 🔗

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
