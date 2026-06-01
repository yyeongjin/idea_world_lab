extends TileMap

const MAP_WIDTH := 80
const MAP_HEIGHT := 45
const TILE_SIZE := Vector2i(16, 16)
const RIVER_BASE_X := 39
const RIVER_WAVE_FREQUENCY := 0.42
const RIVER_WAVE_AMPLITUDE := 4.0
const RIVER_NARROW_HALF_WIDTH := 2
const RIVER_WIDE_HALF_WIDTH := 3
const RIVER_WIDE_START_Y := 10
const RIVER_WIDE_END_Y := 28
const HILL_SEED := 2106
const VEGETATION_SEED := 42
const TREE_MIN_RIVER_DISTANCE := 6
const BUSH_MIN_RIVER_DISTANCE := 4
const VILLAGE_CENTER := Vector2i(56, 21)
const VILLAGE_EXCLUSION_RADIUS := Vector2i(8, 7)

var grass_source_id: int
var water_source_id: int
var nature_source_id: int
var hills_source_id: int


func _ready() -> void:
	tile_set = _create_tileset()
	generate_gongju_map()


func _create_tileset() -> TileSet:
	var tileset := TileSet.new()
	tileset.tile_size = TILE_SIZE

	grass_source_id = _add_atlas_source(
		tileset,
		"res://assets/tiles/grass.png",
		[Vector2i(0, 0), Vector2i(5, 0), Vector2i(6, 0), Vector2i(7, 0)]
	)
	water_source_id = _add_atlas_source(
		tileset,
		"res://assets/tiles/water.png",
		[Vector2i(0, 0), Vector2i(1, 0), Vector2i(2, 0), Vector2i(3, 0)]
	)
	nature_source_id = _add_atlas_source(
		tileset,
		"res://assets/tiles/topdown_tileset/pixel_art_top_down_tileset/tileset/tileset.png",
		[Vector2i(0, 0), Vector2i(1, 0), Vector2i(2, 0), Vector2i(0, 3), Vector2i(1, 3)]
	)
	hills_source_id = _add_atlas_source(
		tileset,
		"res://assets/tiles/hills.png",
		[Vector2i(0, 0), Vector2i(1, 0), Vector2i(2, 0)]
	)

	return tileset


func _add_atlas_source(tileset: TileSet, texture_path: String, coords: Array[Vector2i]) -> int:
	var texture: Texture2D = load(texture_path)
	if texture == null:
		push_error("Failed to load texture: %s" % texture_path)
		return -1

	var source := TileSetAtlasSource.new()
	source.texture = texture
	source.texture_region_size = TILE_SIZE
	var source_id := tileset.add_source(source)
	var created_tiles := 0

	for coord in coords:
		if _atlas_coord_exists(texture, coord, source.texture_region_size):
			source.create_tile(coord)
			created_tiles += 1
		else:
			push_warning("Skipping missing atlas coord %s in %s" % [coord, texture_path])

	if created_tiles == 0:
		push_error("No valid atlas coords found for texture: %s" % texture_path)
		tileset.remove_source(source_id)
		return -1

	return source_id


func _atlas_coord_exists(texture: Texture2D, coord: Vector2i, tile_size: Vector2i) -> bool:
	if texture == null:
		return false
	var size := texture.get_size()
	return (
		coord.x >= 0
		and coord.y >= 0
		and (coord.x + 1) * tile_size.x <= size.x
		and (coord.y + 1) * tile_size.y <= size.y
	)


func generate_gongju_map() -> void:
	clear()

	if not _source_available(grass_source_id):
		push_error("Cannot generate map without a valid grass tile source.")
		return

	for x in range(MAP_WIDTH):
		for y in range(MAP_HEIGHT):
			_set_map_cell(Vector2i(x, y), grass_source_id, Vector2i(0, 0))

	var river_tiles: Dictionary[Vector2i, bool] = _build_river_tiles()
	if _source_available(water_source_id):
		for point in river_tiles:
			_set_map_cell(point, water_source_id, Vector2i(0, 0))

	_add_river_banks(river_tiles)
	_add_edge_hills(river_tiles)
	_add_village(river_tiles)
	_add_trees_and_bushes(river_tiles)


func _build_river_tiles() -> Dictionary[Vector2i, bool]:
	var river: Dictionary[Vector2i, bool] = {}
	for y in range(MAP_HEIGHT):
		var center_x := _river_center_x(y)
		var half_width := _river_half_width(y)
		for x in range(center_x - half_width, center_x + half_width + 1):
			var pos := Vector2i(x, y)
			if _inside_map(pos):
				river[pos] = true
	return river


func _add_river_banks(river_tiles: Dictionary[Vector2i, bool]) -> void:
	for pos in river_tiles.keys():
		# The river runs north-south, so bank tiles are placed on its east/west edges.
		for offset in [Vector2i.LEFT, Vector2i.RIGHT]:
			var bank_pos: Vector2i = pos + offset
			if _inside_map(bank_pos) and not river_tiles.has(bank_pos):
				_set_map_cell(bank_pos, grass_source_id, Vector2i(6, 0))


func _add_edge_hills(river_tiles: Dictionary[Vector2i, bool]) -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = HILL_SEED

	for x in range(MAP_WIDTH):
		for y in range(MAP_HEIGHT):
			var pos := Vector2i(x, y)
			if river_tiles.has(pos):
				continue

			var dist_from_edge: int = min(x, MAP_WIDTH - 1 - x)
			if dist_from_edge < 4 and rng.randf() < 0.22:
				_set_map_cell(pos, hills_source_id, Vector2i(rng.randi_range(0, 2), 0))


func _add_village(river_tiles: Dictionary[Vector2i, bool]) -> void:
	for dx in range(-6, 7):
		var road_pos := VILLAGE_CENTER + Vector2i(dx, 0)
		if _inside_map(road_pos) and not river_tiles.has(road_pos):
			_set_map_cell(road_pos, grass_source_id, Vector2i(5, 0))

	for dy in range(-4, 5):
		var road_pos := VILLAGE_CENTER + Vector2i(0, dy)
		if _inside_map(road_pos) and not river_tiles.has(road_pos):
			_set_map_cell(road_pos, grass_source_id, Vector2i(5, 0))

	for house_pos in [
		VILLAGE_CENTER + Vector2i(-3, -3),
		VILLAGE_CENTER + Vector2i(4, -2),
		VILLAGE_CENTER + Vector2i(-4, 3),
		VILLAGE_CENTER + Vector2i(3, 3),
	]:
		_place_house_marker(house_pos, river_tiles)


func _place_house_marker(top_left: Vector2i, river_tiles: Dictionary[Vector2i, bool]) -> void:
	for dx in range(2):
		for dy in range(2):
			var pos := top_left + Vector2i(dx, dy)
			if _inside_map(pos) and not river_tiles.has(pos):
				_set_map_cell(pos, grass_source_id, Vector2i(7, 0))


func _add_trees_and_bushes(river_tiles: Dictionary[Vector2i, bool]) -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = VEGETATION_SEED

	for x in range(MAP_WIDTH):
		for y in range(MAP_HEIGHT):
			var pos := Vector2i(x, y)
			if river_tiles.has(pos) or _near_village(pos):
				continue
			if not _is_plain_grass(pos):
				continue

			var distance_from_river := _distance_from_river_span(pos)
			var roll := rng.randf()
			if distance_from_river > TREE_MIN_RIVER_DISTANCE and roll < 0.045:
				_set_map_cell(pos, nature_source_id, Vector2i(rng.randi_range(0, 2), 0))
			elif distance_from_river > BUSH_MIN_RIVER_DISTANCE and roll < 0.08:
				_set_map_cell(pos, nature_source_id, Vector2i(rng.randi_range(0, 1), 3))


func _river_center_x(y: int) -> int:
	return RIVER_BASE_X + int(round(sin(float(y) * RIVER_WAVE_FREQUENCY) * RIVER_WAVE_AMPLITUDE))


func _river_half_width(y: int) -> int:
	if y >= RIVER_WIDE_START_Y and y <= RIVER_WIDE_END_Y:
		return RIVER_WIDE_HALF_WIDTH
	return RIVER_NARROW_HALF_WIDTH


func _distance_from_river_span(pos: Vector2i) -> int:
	var center_x := _river_center_x(pos.y)
	var half_width := _river_half_width(pos.y)
	return max(0, abs(pos.x - center_x) - half_width)


func _is_plain_grass(pos: Vector2i) -> bool:
	return (
		get_cell_source_id(0, pos) == grass_source_id
		and get_cell_atlas_coords(0, pos) == Vector2i(0, 0)
	)


func _set_map_cell(pos: Vector2i, source_id: int, atlas_coords: Vector2i) -> bool:
	if not _source_available(source_id):
		return false
	set_cell(0, pos, source_id, atlas_coords)
	return true


func _source_available(source_id: int) -> bool:
	return source_id >= 0


func _near_village(pos: Vector2i) -> bool:
	return (
		abs(pos.x - VILLAGE_CENTER.x) <= VILLAGE_EXCLUSION_RADIUS.x
		and abs(pos.y - VILLAGE_CENTER.y) <= VILLAGE_EXCLUSION_RADIUS.y
	)


func _inside_map(pos: Vector2i) -> bool:
	return pos.x >= 0 and pos.x < MAP_WIDTH and pos.y >= 0 and pos.y < MAP_HEIGHT
