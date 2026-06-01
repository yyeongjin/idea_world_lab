extends TileMap

const MAP_WIDTH := 80
const MAP_HEIGHT := 45

var grass_source_id: int
var water_source_id: int
var nature_source_id: int
var hills_source_id: int


func _ready() -> void:
	tile_set = _create_tileset()
	generate_gongju_map()


func _create_tileset() -> TileSet:
	var tileset := TileSet.new()
	tileset.tile_size = Vector2i(16, 16)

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
	var source := TileSetAtlasSource.new()
	source.texture = texture
	source.texture_region_size = Vector2i(16, 16)
	var source_id := tileset.add_source(source)

	for coord in coords:
		if _atlas_coord_exists(texture, coord):
			source.create_tile(coord)
		else:
			push_warning("Skipping missing atlas coord %s in %s" % [coord, texture_path])

	return source_id


func _atlas_coord_exists(texture: Texture2D, coord: Vector2i) -> bool:
	if texture == null:
		return false
	var size := texture.get_size()
	return coord.x >= 0 and coord.y >= 0 and (coord.x + 1) * 16 <= size.x and (coord.y + 1) * 16 <= size.y


func generate_gongju_map() -> void:
	clear()

	for x in range(MAP_WIDTH):
		for y in range(MAP_HEIGHT):
			set_cell(0, Vector2i(x, y), grass_source_id, Vector2i(0, 0))

	var river_tiles := _build_river_tiles()
	for point in river_tiles:
		set_cell(0, point, water_source_id, Vector2i(0, 0))

	_add_river_banks(river_tiles)
	_add_edge_hills(river_tiles)
	_add_village(river_tiles)
	_add_trees_and_bushes(river_tiles)


func _build_river_tiles() -> Dictionary:
	var river := {}
	for y in range(MAP_HEIGHT):
		var center_x := 39 + int(round(sin(float(y) * 0.42) * 4.0))
		var half_width := 2
		if y > 9 and y < 28:
			half_width = 3
		for x in range(center_x - half_width, center_x + half_width + 1):
			var pos := Vector2i(x, y)
			if _inside_map(pos):
				river[pos] = true
	return river


func _add_river_banks(river_tiles: Dictionary) -> void:
	for pos in river_tiles.keys():
		for offset in [Vector2i.LEFT, Vector2i.RIGHT]:
			var bank_pos: Vector2i = pos + offset
			if _inside_map(bank_pos) and not river_tiles.has(bank_pos):
				set_cell(0, bank_pos, grass_source_id, Vector2i(6, 0))


func _add_edge_hills(river_tiles: Dictionary) -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 2106

	for x in range(MAP_WIDTH):
		for y in range(MAP_HEIGHT):
			var pos := Vector2i(x, y)
			if river_tiles.has(pos):
				continue

			var dist_from_edge: int = min(x, MAP_WIDTH - 1 - x)
			if dist_from_edge < 4 and rng.randf() < 0.22:
				set_cell(0, pos, hills_source_id, Vector2i(rng.randi_range(0, 2), 0))


func _add_village(river_tiles: Dictionary) -> void:
	var village_center := Vector2i(56, 21)

	for dx in range(-6, 7):
		var road_pos := village_center + Vector2i(dx, 0)
		if _inside_map(road_pos) and not river_tiles.has(road_pos):
			set_cell(0, road_pos, grass_source_id, Vector2i(5, 0))

	for dy in range(-4, 5):
		var road_pos := village_center + Vector2i(0, dy)
		if _inside_map(road_pos) and not river_tiles.has(road_pos):
			set_cell(0, road_pos, grass_source_id, Vector2i(5, 0))

	for house_pos in [
		village_center + Vector2i(-3, -3),
		village_center + Vector2i(4, -2),
		village_center + Vector2i(-4, 3),
		village_center + Vector2i(3, 3),
	]:
		_place_house_marker(house_pos, river_tiles)


func _place_house_marker(top_left: Vector2i, river_tiles: Dictionary) -> void:
	for dx in range(2):
		for dy in range(2):
			var pos := top_left + Vector2i(dx, dy)
			if _inside_map(pos) and not river_tiles.has(pos):
				set_cell(0, pos, grass_source_id, Vector2i(7, 0))


func _add_trees_and_bushes(river_tiles: Dictionary) -> void:
	var rng := RandomNumberGenerator.new()
	rng.seed = 42

	for x in range(MAP_WIDTH):
		for y in range(MAP_HEIGHT):
			var pos := Vector2i(x, y)
			if river_tiles.has(pos) or _near_village(pos):
				continue

			var distance_from_river: int = abs(x - 39)
			if distance_from_river > 8 and rng.randf() < 0.045:
				set_cell(0, pos, nature_source_id, Vector2i(rng.randi_range(0, 2), 0))
			elif distance_from_river > 6 and rng.randf() < 0.035:
				set_cell(0, pos, nature_source_id, Vector2i(rng.randi_range(0, 1), 3))


func _near_village(pos: Vector2i) -> bool:
	return pos.x >= 48 and pos.x <= 64 and pos.y >= 14 and pos.y <= 29


func _inside_map(pos: Vector2i) -> bool:
	return pos.x >= 0 and pos.x < MAP_WIDTH and pos.y >= 0 and pos.y < MAP_HEIGHT
