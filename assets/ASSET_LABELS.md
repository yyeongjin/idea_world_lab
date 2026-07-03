# Idea World Asset Labels

This catalog is written for coding agents that need to pick game assets without opening every sprite sheet. All dimensions are in pixels. Most assets are pixel art with transparent backgrounds and should be imported with nearest-neighbor filtering, no mipmaps, and no texture smoothing.

## Global Notes

- Primary style: cute top-down farming / nature RPG pixel art.
- Common tile size: many sheets are arranged around 16x16 tiles; some character animations use 32x32 or larger frame cells.
- Recommended Godot import: `Filter = Nearest`, `Mipmaps = Off`, `Repeat = Disabled` unless a tilemap specifically needs repeat.
- File names contain duplicated variants using both title case and snake case. Treat same-size, same-looking duplicates as aliases, not different content.
- The `https___img.craftpix.net_2025_11_discord_welcome_1.png` files are CraftPix community banner images, not gameplay sprites. Do not use them as in-game art.
- Contact-sheet previews were generated in `idea_world/docs/asset_contact_sheets/` for quick visual scanning.

## Rights Tracking

This file describes what each asset appears to be useful for. It does not override the original asset license. External assets remain under their upstream licenses or terms, as summarized in `THIRD_PARTY_NOTICES.md`.

Before using any external asset in a release, paid material, model training dataset, public redistribution bundle, or tutorial/course content, track the following fields:

| Field | Meaning |
| --- | --- |
| `source_url` | Original asset page or download URL |
| `creator` | Original author, studio, or uploader |
| `license` | Exact upstream license or terms label |
| `license_url` | URL to the license or asset terms |
| `attribution_required` | Whether attribution is required by upstream |
| `redistribution_allowed` | Whether the asset can be redistributed in this repo or a release bundle |
| `commercial_allowed_by_upstream` | Whether upstream permits commercial use |
| `changes_made` | Renames, crops, previews, contact sheets, format changes, or edits |
| `verification_status` | `verified`, `needs_review`, or `remove_before_public_release` |

Current source groups:

| Source group | Likely local paths | License / terms status | Action |
| --- | --- | --- | --- |
| Kenney | Any Kenney-origin files if present | Kenney asset pages are described by Kenney as CC0 | Keep source URL per file before release reuse |
| SpriteCook | `assets/tiles/farm/index.json` and any SpriteCook-origin assets | SpriteCook free assets are listed as CC0-1.0 on GitHub | Keep source URL per file before release reuse |
| OpenGameArt | Any OpenGameArt-origin files | License varies per asset page | Verify each file separately |
| Sprout Lands / Cup Nooble / itch.io | `assets/ui/Sprout Lands - UI Pack - Basic pack/`, `assets/characters/free_character_spritesheet_by-cupnooble.png`, and related files | License varies by creator/page | Verify each file separately |
| CraftPix | `assets/**/craftpix-*/https___img.craftpix.net_2025_11_discord_welcome_1.png` | Page-specific terms; current files appear to be banners, not gameplay sprites | Keep out of gameplay usage unless source/terms are confirmed |
| CC-BY-SA top-down tileset | `assets/tiles/topdown_tileset/pixel_art_top_down_tileset/` | Adjacent `CC-BY-SA-4.0.txt` exists | Preserve attribution/share-alike requirements |

## Characters

| Path | Size | English label / description |
| --- | ---: | --- |
| `assets/characters/basic_character_sprites.png` | 192x192 | Small white/purple cat-like mascot character sheet. Multiple walk/idle directions, likely 16x16 frames arranged in a 12x12 grid. Good for NPC/player prototype. |
| `assets/characters/Basic Charakter Spritesheet.png` | 192x192 | Same mascot character sheet as `basic_character_sprites.png`; duplicate/alias. |
| `assets/characters/character_sprites.png` | 96x576 | Tall action animation sheet for the same mascot character. Likely 16x16 frames in 6 columns by 36 rows. Use for extended actions. |
| `assets/characters/Basic Charakter Actions.png` | 96x576 | Same action animation sheet as `character_sprites.png`; duplicate/alias. |
| `assets/characters/Character_FrontWalk.png` | 96x32 | Front-walk strip for the mascot. Three 32x32 frames, suitable for simple down-facing walk animation. |
| `assets/characters/free_character_spritesheet_by-cupnooble.png` | 128x96 | Human farmer character sheet with hats/clothing, several directions and poses. Likely 16x16 frames in an 8x6 grid. |
| `assets/characters/teemo 8 directions.png` | 128x48 | Mascot movement sheet with eight directions. Likely 16x16 frames in an 8x3 grid. |
| `assets/characters/swimming.png` | 384x384 | Large swimming animation sheet for a character. Many tiny frames spread across a 384x384 canvas; use only after slicing carefully. |
| `assets/characters/cow_sprites.png` | 96x64 | Beige cow sprite sheet. Likely 32x32 frames in 3 columns by 2 rows, idle/walk variants. |
| `assets/characters/Free Cow Sprites.png` | 96x64 | Same cow sheet as `cow_sprites.png`; duplicate/alias. |
| `assets/characters/Free Chicken Sprites.png` | 64x32 | Chicken sprite sheet. Likely four 16x16 or two 32x32 cells depending on animation use. |
| `assets/characters/egg_and_nest.png` | 64x16 | Four 16x16 farm items: egg, cracked egg/egg variant, empty nest, nest with eggs. |
| `assets/characters/enemy.png` | 16x16 | Single square blue enemy/slime-like face with red eyes and sad mouth. One 16x16 sprite. |
| `assets/characters/Fish Sprites.png` | 160x80 | Multi-color fish and aquatic item icon sheet. Likely 16x16 icons in a 10x5 grid. |
| `assets/characters/small fish.png` | 240x16 | Small blue fish swimming strip. About fifteen 16x16 frames in one row. |
| `assets/characters/mediuml fish.png` | 240x16 | Medium fish swimming strip. About fifteen 16x16 frames in one row. |
| `assets/characters/big fish 2 swimming in cirkels.png` | 240x16 | Larger fish circular-swim animation strip. About fifteen 16x16 frames in one row. |
| `assets/characters/fishing animation back.png` | 1536x288 | Back-facing fishing animation sheet. Large transparent canvas with sparse frames; likely 32x32 or 48x48 action frames laid out across rows. |
| `assets/characters/fishing animation front.png` | 1536x288 | Front-facing fishing animation sheet. Large transparent canvas with sparse character/rod frames. |
| `assets/characters/fishing animation side.png` | 1536x288 | Side-facing fishing animation sheet. Large transparent canvas with sparse character/rod frames. |
| `assets/characters/fishing water splash frames and rod.png` | 192x240 | Fishing rod and water splash animation pieces. Likely 16x16 cells, useful for bobber/splash effects. |
| `assets/characters/tools.png` | 96x96 | Tool action/item sprite sheet: watering can, hoe, axe, pickaxe, rods, and swing frames. Likely 16x16 cells in a 6x6 grid. |
| `assets/characters/tool_axe.png` | 11x11 | Single tiny axe icon/sprite. |
| `assets/characters/tool_hoe.png` | 11x11 | Single tiny hoe icon/sprite. |
| `assets/characters/tool_water.png` | 16x16 | Single watering-can icon/sprite. |
| `assets/characters/slot.png` | 18x18 | Empty circular slot/ring UI marker, not a character. |
| `assets/characters/animals/craftpix-farm-animals/https___img.craftpix.net_2025_11_discord_welcome_1.png` | 1870x954 | CraftPix community banner. Not a usable animal sprite sheet. |

## Objects

| Path | Size | English label / description |
| --- | ---: | --- |
| `assets/objects/basic_furniture.png` | 144x96 | Basic interior furniture sheet: beds, chairs, small tables, wall decor, rugs, shelves, and plant pots. Likely 16x16 object cells with some larger objects. |
| `assets/objects/Basic Furniture.png` | 144x96 | Same basic furniture sheet as `basic_furniture.png`; duplicate/alias. |
| `assets/objects/basic_grass_biom_things.png` | 144x80 | Grass biome props: leafy trees, fruit tree, mushrooms, rocks, flowers, logs, shrubs, and ground clutter. |
| `assets/objects/Basic Grass Biom things 1.png` | 144x80 | Same grass biome prop sheet as `basic_grass_biom_things.png`; duplicate/alias. |
| `assets/objects/basic_plants.png` | 96x32 | Small plant/crop item sheet: seeds, seedlings, wheat/corn-like crops, flowers, and harvested produce. |
| `assets/objects/Basic Plants.png` | 96x32 | Same small plant sheet as `basic_plants.png`; duplicate/alias. |
| `assets/objects/basic_tools_and_materials.png` | 48x32 | Basic tools and materials: watering can, axe/pickaxe, stone, dirt/soil, and wood/log item. |
| `assets/objects/Basic tools and meterials.png` | 48x32 | Same tools/materials sheet as `basic_tools_and_materials.png`; duplicate/alias with typo in file name. |
| `assets/objects/Birch wood Biom.png` | 160x64 | Birch forest biome props: pale trees, saplings, logs, stumps, mushrooms, rocks, and birch-colored ground objects. |
| `assets/objects/Birch wood Biom water plants.png` | 144x32 | Birch biome water-edge plants: reeds, lily pads, small aquatic grass, rocks, and water flowers. |
| `assets/objects/Cherry Blossom Biom.png` | 160x80 | Cherry blossom biome props: pink trees, pink mushrooms, petals, rocks, logs, stumps, and soft pink ground clutter. |
| `assets/objects/Cherry Blossom Biom water plants.png` | 96x32 | Cherry blossom water plants: lily pads, pink water flowers, reeds, and small aquatic clutter. |
| `assets/objects/Pine Tree Biome.png` | 160x64 | Pine forest biome props: evergreen trees, pine stumps/logs, rocks, mushrooms, and dark green shrubs. |
| `assets/objects/Pine Tree Biome water plants.png` | 144x32 | Pine biome water-edge plants: reeds, lily pads, stones, and aquatic grasses. |
| `assets/objects/Trees, stumps and bushes v2.png` | 192x128 | Larger environment prop sheet containing trees, bushes, stumps, flowers, mushrooms, rocks, fruit tree variations, and small ground objects. |
| `assets/objects/wood n shroms.png` | 96x80 | Logs, sticks, branches, cut wood, mushrooms, and small forest gatherable items. |
| `assets/objects/paths.png` | 64x64 | Wooden path/bridge path pieces, planks, and radial plank decoration. Likely 16x16 tiles in a 4x4 layout. |
| `assets/objects/wood_bridge.png` | 80x48 | Wooden bridge pieces: vertical bridge, horizontal bridge, and plank connectors. |
| `assets/objects/Wood Bridge.png` | 80x48 | Same wooden bridge sheet as `wood_bridge.png`; duplicate/alias. |
| `assets/objects/chicken_house.png` | 48x48 | Single chicken coop building with green roof and wooden walls. |
| `assets/objects/Free_Chicken_House.png` | 48x48 | Same chicken coop building as `chicken_house.png`; duplicate/alias. |
| `assets/objects/egg_item.png` | 16x16 | Single egg item icon. |
| `assets/objects/Egg item.png` | 16x16 | Same egg item icon as `egg_item.png`; duplicate/alias. |
| `assets/objects/simple_milk_and_grass_item.png` | 64x16 | Four 16x16 item icons: milk jars and grass/fodder. |
| `assets/objects/Simple Milk and grass item.png` | 64x16 | Same milk/grass item strip as `simple_milk_and_grass_item.png`; duplicate/alias. |
| `assets/objects/Farming Plants v2.png` | 112x528 | Tall crop growth sheet. Multiple crop types with growth stages; likely 16x16 cells in 7 columns by 33 rows. Dry/unwatered version. |
| `assets/objects/Farming Plants v2 watered.png` | 112x528 | Watered crop growth sheet matching `Farming Plants v2.png`; use for wet/irrigated crop states. |
| `assets/objects/Farming Plants items v2.png` | 80x224 | Harvested crop item icons. Likely 16x16 icons in 5 columns by 14 rows. |
| `assets/objects/chest.png` | 240x96 | Multi-material chest sheet with closed/open/front/side variants. Likely 16x16 or 32x32 object cells. |
| `assets/objects/Birch_Chest.png` | 160x64 | Birch chest variations: closed, open, side/front, and lock/opening states. |
| `assets/objects/Cherry_Chest.png` | 160x64 | Cherry/pink chest variations. |
| `assets/objects/Golden_Chest.png` | 160x64 | Gold chest variations. |
| `assets/objects/Oak_Chest.png` | 160x64 | Oak chest variations. |
| `assets/objects/Pine_Chest.png` | 160x64 | Pine chest variations. |
| `assets/objects/Silver_Chest.png` | 160x64 | Silver/metal chest variations. |
| `assets/objects/Furniture/Birch_Chest.png` | 160x64 | Duplicate/organized copy of birch chest sheet. |
| `assets/objects/Furniture/Cherry_Chest.png` | 160x64 | Duplicate/organized copy of cherry chest sheet. |
| `assets/objects/Furniture/Golden_Chest.png` | 160x64 | Duplicate/organized copy of gold chest sheet. |
| `assets/objects/Furniture/Oak_Chest.png` | 160x64 | Duplicate/organized copy of oak chest sheet. |
| `assets/objects/Furniture/Pine_Chest.png` | 160x64 | Duplicate/organized copy of pine chest sheet. |
| `assets/objects/Furniture/Silver_Chest.png` | 160x64 | Duplicate/organized copy of silver chest sheet. |
| `assets/objects/new Wooden Furniture.png` | 240x128 | Expanded wooden furniture sheet: beds, chairs, tables, shelves, counters, cabinets, benches, and storage pieces in several wood tones. |
| `assets/objects/new Wooden Furniture items.png` | 192x80 | Item/icon version of wooden furniture pieces; useful for inventory icons or placement previews. |
| `assets/objects/Furniture/new Wooden Furniture.png` | 240x128 | Duplicate/organized copy of expanded wooden furniture sheet. |
| `assets/objects/Furniture/new Wooden Furniture items.png` | 192x80 | Duplicate/organized copy of wooden furniture item icons. |
| `assets/objects/Ground tilesets/Grass_Tile_Layers.png` | 176x400 | Grass terrain autotile sheet with paths, edges, corners, layered grass, flowers, and ground transition pieces. |
| `assets/objects/Ground tilesets/Grass_Tile_layers2.png` | 160x400 | Alternate grass terrain layer sheet, same family as `Grass_Tile_Layers`. |
| `assets/objects/Ground tilesets/Grass_Tile_layers3.png` | 176x400 | Alternate grass terrain layer sheet with slightly different tint/detail. |
| `assets/objects/Ground tilesets/Grass_Tile_layers4.png` | 176x400 | Alternate grass terrain layer sheet with extra layer/variant pieces. |
| `assets/objects/Ground tilesets/blue_tint_Grass_Tile_Layers.png` | 176x400 | Blue-tinted grass terrain sheet for cooler biome or shaded variant. |
| `assets/objects/Ground tilesets/blue_tint_Grass_Tile_Layers2.png` | 176x400 | Blue-tinted grass terrain variant 2. |
| `assets/objects/Ground tilesets/blue_tint_Grass_Tile_Layers3.png` | 176x400 | Blue-tinted grass terrain variant 3. |
| `assets/objects/Ground tilesets/blue_tint_Grass_Tile_Layers4.png` | 176x400 | Blue-tinted grass terrain variant 4. |
| `assets/objects/crops/craftpix-farm-plants/https___img.craftpix.net_2025_11_discord_welcome_1.png` | 1870x954 | CraftPix community banner. Not a crop sprite sheet. |

## Tiles

| Path | Size | English label / description |
| --- | ---: | --- |
| `assets/tiles/grass.png` | 160x128 | Main grass terrain sheet: plain grass, rounded corners, edge pieces, holes/patches, and organic terrain transitions. |
| `assets/tiles/Grass_Tile_Layers.png` | 176x400 | Grass autotile/layer sheet with many 16x16 terrain pieces, edges, corners, flowers, and path transitions. |
| `assets/tiles/Grass_Tile_layers2.png` | 160x400 | Alternate grass layer/autotile sheet. |
| `assets/tiles/Grass_Tile_layers3.png` | 176x400 | Alternate grass layer/autotile sheet with different shade/detail. |
| `assets/tiles/Grass_Tile_layers4.png` | 176x400 | Alternate grass layer/autotile sheet with additional variation. |
| `assets/tiles/blue_tint_Grass_Tile_Layers.png` | 176x400 | Cool blue-tinted grass terrain/autotile sheet. |
| `assets/tiles/blue_tint_Grass_Tile_Layers2.png` | 176x400 | Cool blue-tinted grass terrain variant 2. |
| `assets/tiles/blue_tint_Grass_Tile_Layers3.png` | 176x400 | Cool blue-tinted grass terrain variant 3. |
| `assets/tiles/blue_tint_Grass_Tile_Layers4.png` | 176x400 | Cool blue-tinted grass terrain variant 4. |
| `assets/tiles/Tilled Dirt.png` | 128x128 | Tilled dirt / farm soil tiles with edges, corners, small patches, and transitional pieces. |
| `assets/tiles/tilled_dirt_wide.png` | 176x112 | Wider tilled soil tile sheet with large patches, borders, and farming plot pieces. |
| `assets/tiles/tilled_dirt_wide_cropfield.png` | 176x112 | Cropfield version of wide tilled soil, includes dotted planted soil markers. |
| `assets/tiles/hills.png` | 96x96 | Raised grass hill/cliff pieces, rounded hill edges, slopes, and bridge/step transition details. |
| `assets/tiles/water.png` | 64x16 | Four-frame 16x16 water tile animation strip. Light blue water with subtle wave marks. |
| `assets/tiles/fences.png` | 64x64 | Wooden fence tile sheet with posts, horizontal rails, corners, and gate-like segments. Likely 16x16 tiles. |
| `assets/tiles/doors.png` | 16x64 | Vertical door animation/state strip, four 16x16 frames. |
| `assets/tiles/Wooden House.png` | 112x80 | Combined wooden house parts: wall, door, roof, fence/side pieces. |
| `assets/tiles/wooden_house_roof.png` | 112x80 | Wooden house roof and roof-edge tiles; includes shingles and corner pieces. |
| `assets/tiles/wooden_house_walls.png` | 80x48 | Wooden house wall/door/window pieces. |
| `assets/tiles/topdown_tileset/pixel_art_top_down_tileset/tileset/tileset.png` | 120x216 | Different top-down pixel tileset: dark stone/grass/dirt/water-like tiles. Licensed under CC-BY-SA-4.0 from adjacent license file. |
| `assets/tiles/farm/craftpix-tiny-farm-kit/https___img.craftpix.net_2025_11_discord_welcome_1.png` | 1870x954 | CraftPix community banner. Not a farm tile sheet. |

## UI

| Path | Size | English label / description |
| --- | ---: | --- |
| `assets/ui/basic_ui_sprites.png` | 896x304 | Large Sprout Lands UI sprite sheet: windows, panels, buttons, sliders, icons, inventory elements, arrows, dialog components, and small controls. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Sprite sheet for Basic Pack.png` | 896x240 | Similar Sprout Lands basic UI sheet without the extra lower section from `basic_ui_sprites.png`. |
| `assets/ui/GoN Bg.png` | 1344x768 | Guardian of Nature title/background image showing a farm landscape and mascot. Use as menu/background art, not a tile. |
| `assets/ui/emotes.png` | 160x480 | Mascot emote animation sheet. Likely 16x16 frames in 10 columns by 30 rows. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Dialouge UI/Emotes/Teemo Basic emote animations sprite sheet.png` | 160x480 | Same emote animation sheet as `emotes.png`; duplicate/alias. |
| `assets/ui/mouse_icon.png` | 16x16 | White triangular pixel cursor. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Mouse sprites/Triangle Mouse icon 1.png` | 16x16 | Same white triangular cursor as `mouse_icon.png`; duplicate/alias. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Mouse sprites/Triangle Mouse icon 2.png` | 16x16 | White triangular cursor variant with slightly different outline/shadow. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Mouse sprites/Triangle Mouse icon 3.png` | 16x16 | White triangular cursor variant 3. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Mouse sprites/Catpaw Mouse icon.png` | 16x16 | Cat-paw cursor icon. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Mouse sprites/Catpaw pointing Mouse icon.png` | 16x16 | Pointing cat-paw cursor icon. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Mouse sprites/Catpaw holding Mouse icon.png` | 16x16 | Holding/grabbing cat-paw cursor icon. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/buttons/Small Square Buttons.png` | 32x128 | Small square button state strip. Likely two columns by eight states or stacked state variants. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/buttons/Square Buttons 19x26.png` | 128x96 | Square/rectangular button sheet sized around 19x26 cells, multiple colors and states. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/buttons/Square Buttons 26x19.png` | 96x128 | Square/rectangular button sheet sized around 26x19 cells, multiple colors and states. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/buttons/Square Buttons 26x26.png` | 96x192 | 26x26 square button sheet with multiple color/state rows. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/UI Big Play Button.png` | 192x64 | Large beige play button sheet, likely four states in a 2x2 layout. Contains `PLAY` text and arrow icon variants. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/UI Settings Buttons.png` | 128x240 | Settings menu controls and buttons: labels, knobs, sliders, toggles, and small UI state pieces. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Setting menu.png` | 256x144 | Premade settings menu panel/background. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Dialouge UI/dialog box.png` | 48x48 | Small speech/dialog bubble piece or compact dialog box. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Dialouge UI/dialog box small.png` | 112x48 | Small beige dialog box. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Dialouge UI/dialog box medium.png` | 128x48 | Medium beige dialog box. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Dialouge UI/dialog box big.png` | 176x48 | Wide beige dialog box. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Dialouge UI/Premade dialog box small.png` | 176x64 | Premade dialog box with portrait/name area on the left and text area on the right. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Dialouge UI/Premade dialog box medium.png` | 240x64 | Medium premade dialog box with portrait/name area. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Dialouge UI/Premade dialog box  big.png` | 304x64 | Large premade dialog box with portrait/name area. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Dialouge UI/dialog box character finished talking click to continue indicator - spritesheet .png` | 112x16 | Small click-to-continue indicator animation strip for dialog. Likely seven 16x16 frames. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Icons/All Icons.png` | 288x48 | Beige/gold UI icon sheet: arrows, check marks, stars, hearts, tools, settings-like symbols, and menu glyphs. Likely 16x16 icons. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Icons/white icons.png` | 96x48 | White monochrome UI icon sheet, likely 16x16 icons in a 6x3 grid. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Icons/special icons/Special Icons.png` | 112x64 | Colored special icons: stars, trophies, gems, medals/coins, and status collectibles. |
| `assets/ui/Sprout Lands - UI Pack - Basic pack/Sprite sheets/Icons/special icons/Small Happines-Sadness icons.png` | 96x32 | Small mood icons: happy-to-sad faces in colored variants. |

## Non-PNG Metadata / License Files

| Path | Label / description |
| --- | --- |
| `assets/tiles/farm/index.json` | SpriteCook example metadata. It is not a tile atlas for the local PNG files; it lists online example prompts, categories, and source URLs. |
| `assets/tiles/topdown_tileset/pixel_art_top_down_tileset/CC-BY-SA-4.0.txt` | License text for the adjacent top-down tileset. Preserve attribution/share-alike requirements if this tileset is used. |
| `assets/README.md` | Existing asset-source/license notes, but the text currently appears mojibake/encoding-corrupted. |

## Suggested Usage Map

| Gameplay need | Recommended assets |
| --- | --- |
| Player prototype | `basic_character_sprites.png`, `character_sprites.png`, `teemo 8 directions.png` |
| Human farmer NPC | `free_character_spritesheet_by-cupnooble.png` |
| Animals | `cow_sprites.png`, `Free Chicken Sprites.png`, `egg_and_nest.png` |
| Farming crops | `Farming Plants v2.png`, `Farming Plants v2 watered.png`, `Farming Plants items v2.png`, `basic_plants.png` |
| Terrain map | `tiles/grass.png`, `tiles/Grass_Tile_Layers*.png`, `tiles/Tilled Dirt.png`, `tiles/water.png`, `tiles/fences.png` |
| Biome decoration | `Basic Grass Biom things 1.png`, `Birch wood Biom.png`, `Cherry Blossom Biom.png`, `Pine Tree Biome.png`, `Trees, stumps and bushes v2.png` |
| Buildings | `tiles/Wooden House.png`, `wooden_house_roof.png`, `wooden_house_walls.png`, `chicken_house.png` |
| Inventory / furniture | `basic_furniture.png`, `new Wooden Furniture items.png`, `*_Chest.png`, `basic_tools_and_materials.png` |
| Menu and HUD | `basic_ui_sprites.png`, `Sprite sheet for Basic Pack.png`, `UI Big Play Button.png`, `All Icons.png`, dialog box sheets |
