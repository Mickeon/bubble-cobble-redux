// requires: create
// requires: biomesoplenty
// requires: supplementaries

// DO NOT USE the { output: } filter unless Brewin' and Chewin' recipes are filtered out, because on a dedicated server the script fails with this:
// UnknownKubeRecipe.java#64: Error in 'ServerEvents.recipes': java.lang.NullPointerException:
// Cannot invoke "umpaz.brewinandchewin.common.BnCConfiguration$Common.keg()"
// because the return value of "house.greenhouse.greenhouseconfig.api.GreenhouseConfigHolder.get()" is null
// `/reload` "fixes" it but I'd rather not have to reload Datapacks every server reboot.
// event.remove({ output: "create:gearbox" }) // Big no-no, indeed.

const MINECRAFT_WOOD_TYPES = ["oak", "birch", "spruce", "jungle", "dark_oak", "acacia", "warped", "crimson", "mangrove", "cherry", "bamboo"]

ServerEvents.tags("item", event => {
	event.add("bubble_cobble:diamond_tools",
		"minecraft:diamond_sword", "minecraft:diamond_shovel", "minecraft:diamond_pickaxe",
		"minecraft:diamond_axe", "minecraft:diamond_hoe", "minecraft:diamond_spear",
	)
	event.add("bubble_cobble:diamond_armor",
		"minecraft:diamond_helmet", "minecraft:diamond_chestplate",
		"minecraft:diamond_leggings", "minecraft:diamond_boots",
	)
	event.add("bubble_cobble:cattails", "biomesoplenty:cattail", "biomeswevegone:cattail_sprout")
	if (Platform.isLoaded("crittersandcompanions")) {
		event.add("bubble_cobble:diamond_armor", "crittersandcompanions:diamond_dragonfly_armor")
	}
})

ServerEvents.recipes(event => {
	/** @param {import("@package/dev/latvian.mods.kubejs.recipe.filter.RecipeFilter").RecipeFilterObject} filter @param {number} new_count  */
	function change_result_count(filter, new_count) {
		event.forEachRecipe(filter, recipe => {
			const json = JSON.parse(recipe.json)
			const type_id = recipe.typeKey
			if (type_id == "minecraft:crafting_shaped") {
				json.result.count = new_count
			} else if (type_id == "create:sequenced_assembly") {
				json.results[0].count = new_count
			} else {
				console.warn(`Unsupported recipe type to change result's count for: ${type_id}`)
				return
			}
			event.custom(json).id(recipe.getId())
		})
	}

	console.log("Changing recipes in misc.js")
	// Lower overall cost of Gearbox.
	event.shapeless(Item.of("create:gearbox"), ["create:andesite_casing", Item.of("create:large_cogwheel", 2)]).id("create:crafting/kinetics/gearbox")

	// Recycle diamond tools & armor.
	event.recipes.create.crushing([
			CreateItem.of(Item.of("create:experience_nugget", 3)),
			CreateItem.of(Item.of("create:experience_nugget", 1), 0.20),
			CreateItem.of(Item.of("minecraft:diamond", 1), 0.1),
			CreateItem.of(Item.of("minecraft:stick", 1), 0.1),
		],
		Ingredient.of("#bubble_cobble:diamond_tools"),
		10 * SEC
	)
	event.recipes.create.crushing([
			CreateItem.of(Item.of("create:experience_nugget", 4)),
			CreateItem.of(Item.of("create:experience_nugget", 2), 0.75),
			CreateItem.of(Item.of("minecraft:diamond", 1), 0.1),
		],
		Ingredient.of("#bubble_cobble:diamond_armor"),
		15 * SEC
	)

	// Make Precision Mechanisms and basically every other similar recipe guaranteed.
	// The loop is kinda redudant right now, as the only non-guaranteed recipe is the Precision Mechanism.
	// event.forEachRecipe({type: "create:sequenced_assembly"}, recipe => {
	event.forEachRecipe({id: "create:sequenced_assembly/precision_mechanism"}, recipe => {
		const json = JSON.parse(recipe.json)
		json.results = [json.results[0]]
		event.custom(json).id(recipe.getId())
	})

	// Remove Prismarine Crystals from Lapis haunting.
	// Add haunting Glowstone dust to Prismarine Shards.
	// event.remove({id: "create:haunting/lapis_recycling"})
	// event.recipes.create.haunting("minecraft:prismarine_shard", "minecraft:lapis_lazuli")
	// event.recipes.create.haunting("minecraft:prismarine_crystals", "minecraft:glowstone_dust")

	// Nether Rose Quartz (Biomes 'o Plenty) to Rose Quartz.
	// Nerf to be less immediate.
	event.recipes.create.sandpaper_polishing("create:polished_rose_quartz", "create:rose_quartz").id("create:sandpaper_polishing/rose_quartz")
	event.recipes.create.sandpaper_polishing("create:rose_quartz", "biomesoplenty:rose_quartz_chunk")
	event.recipes.create.crushing([
			CreateItem.of(Item.of("biomesoplenty:rose_quartz_chunk", 3)),
			CreateItem.of(Item.of("biomesoplenty:rose_quartz_chunk", 1), 0.5)
		],
		"biomesoplenty:rose_quartz_block"
	)

	// Sequenced assembly for Ability Patch.
	const incomplete_thing = "create:incomplete_precision_mechanism"
	event.recipes.create.sequenced_assembly([
			Item.of("cobblemon:ability_patch"),
		],
		Ingredient.of("farmersdelight:canvas"),
		[
			event.recipes.create.deploying(incomplete_thing, [incomplete_thing, "create:golden_sheet"]),
			event.recipes.create.deploying(incomplete_thing, [incomplete_thing, "minecraft:diamond_block"]),
			event.recipes.create.filling(incomplete_thing, [incomplete_thing, Fluid.sizedIngredientOf("#c:honey", 250)]),
			event.recipes.create.pressing(incomplete_thing, [incomplete_thing])
		]
	).transitionalItem(incomplete_thing).loops(1)

	// Crush Auspicious Armor and Malicious Armor.
	event.recipes.create.crushing([
			CreateItem.of(Item.of( "minecraft:leather", 1)),
			CreateItem.of(Item.of( "minecraft:gold_nugget", 8)),
			CreateItem.of(Item.of( "create:brass_nugget", 8)),
			CreateItem.of(Item.of( "minecraft:ancient_debris", 1), 0.1)
		],
		"cobblemon:auspicious_armor"
	)
	event.recipes.create.crushing([
			CreateItem.of(Item.of("minecraft:string", 3)),
			CreateItem.of(Item.of( "minecraft:iron_nugget", 8)),
			CreateItem.of(Item.of( "minecraft:obsidian", 4)),
			CreateItem.of(Item.of( "minecraft:netherite_scrap", 1), 0.1)
		],
		"cobblemon:malicious_armor"
	)

	// Haunt all seafood for Zinc nuggets.
	event.recipes.create.haunting([
			CreateItem.of(Item.of("create:zinc_nugget", 3)),
			CreateItem.of(Item.of("create:zinc_nugget", 3), 0.75),
		],
		[Ingredient.of("#c:foods/raw_fish")]
	)

	// Backport Lodestone recipe from 25w02a (1.21.5).
	event.replaceInput({id: "minecraft:lodestone"}, "minecraft:netherite_ingot", "minecraft:iron_ingot")
	// Backport Saddle recipe from 25w20a (1.21.6).
	event.shaped("minecraft:saddle", [" L ", "LIL"], {L: "minecraft:leather", I: "minecraft:iron_ingot"})

	change_result_count({id: "immersive_paintings:graffiti"}, 4) // Lower from 8.
	change_result_count({id: "create:sequenced_assembly/track"}, 2) // Double output for Train Tracks recipe.

	// See https://modrinth.com/mod/create-copper-zinc.
	// TODO: Reconsider. People in the past have expressed that the recipes are not worth it.
	event.recipes.create.mixing(CreateItem.of("create:asurine"), [
		Item.of("minecraft:clay_ball", 3),
		Item.of("minecraft:flint", 1),
		Fluid.sizedIngredientOf("#minecraft:water", 250)
	])
	event.recipes.create.mixing(CreateItem.of("create:veridium"), [
		Item.of("minecraft:clay_ball", 3),
		Item.of("minecraft:flint", 1),
		Fluid.sizedIngredientOf("#minecraft:lava", 250)
	])

	// Make Rails considerably cheaper. See also https://modrinth.com/datapack/rail-recipe-rebalance.
	event.replaceInput({id: "minecraft:rail" }, "minecraft:iron_ingot", "minecraft:iron_nugget")
	event.replaceInput({id: "minecraft:detector_rail" }, "minecraft:iron_ingot", "minecraft:iron_nugget")
	event.replaceInput({id: "minecraft:activator_rail" }, "minecraft:iron_ingot", "minecraft:iron_nugget")
	event.replaceInput({id: "minecraft:powered_rail" }, "minecraft:gold_ingot", "minecraft:gold_nugget")
	change_result_count({id: "minecraft:powered_rail" }, 8)

	// Merge Biomes o' Plenty and Biomes We've Gone's Cattail.
	event.replaceInput({input: "biomesoplenty:cattail"}, "biomesoplenty:cattail", "#bubble_cobble:cattails")
	event.replaceInput({input: "biomeswevegone:cattail_sprout"}, "biomeswevegone:cattail_sprout", "#bubble_cobble:cattails")

	// Remove Mega Showdown's recipes for these two. These recipes are too relatively cheap and boring.
	event.remove({id: "mega_showdown:ability_patch"})
	event.remove({id: "mega_showdown:ability_capsule"})

	// Make held item recipes more integrated.
	event.replaceInput({id: "cobblemon:binding_band"}, "minecraft:string", "#c:ropes")
	event.replaceInput({id: "cobblemon:luminous_moss"}, "minecraft:glow_berries", "mowziesmobs:glowing_jelly")
	event.replaceInput({id: "mega_showdown:likos_pendant"}, "minecraft:string", "#c:ropes")
	// Recipes for Applin evolution items, leftover from when they were unobtainable.
	event.shaped(Item.of("cobblemon:sweet_apple"), ["SSS", "SAS", "SSS"], {A: "minecraft:apple", S: "minecraft:sweet_berries"})
	event.shaped(Item.of("cobblemon:tart_apple"), ["SSS", "SAS", "SSS"], {A: "minecraft:apple", S: "biomeswevegone:blueberries"})
	event.shaped(Item.of("cobblemon:syrupy_apple"), ["SSS", "SAS", "SSS"], {A: "minecraft:apple", S: "minecraft:glow_berries"})
	// FIXME: What do? This was unobtainable before, but now Cobblemon also has a recipe for it.
	event.shaped(Item.of("cobblemon:metal_alloy"), ["ZAZ", "ANA", "ZAZ"], {Z: "create:zinc_nugget", A: "create:andesite_alloy", N: "minecraft:netherite_scrap"})
	// Apparently a relatively innocuous Quality of Life.
	event.shaped("mega_showdown:sparkling_stone_light", ["AAA", "ASA", "AAA"], {A: "minecraft:white_dye", S: "mega_showdown:sparkling_stone_dark"})
	event.shaped("mega_showdown:sparkling_stone_dark", ["AAA", "ASA", "AAA"], {A: "minecraft:black_dye", S: "mega_showdown:sparkling_stone_light"})

	// Waigee's request. Pale Oak Shelf from Jacaranda wood.
	if (Item.exists("minecraft:pale_oak_shelf")) {
		event.shaped(Item.of("minecraft:pale_oak_shelf", 6), ["SSS", "   ", "SSS"], {S: "biomesoplenty:stripped_jacaranda_log"})
	}

	// Make Lanterns craftable with Zinc Nuggets, too.
	event.replaceInput({id: "minecraft:lantern"},  "minecraft:iron_nugget", ["minecraft:iron_nugget", "create:zinc_nugget"])

	// Crush Honeycomb Block to get a few Honeycombs.
	event.recipes.create.crushing([
			CreateItem.of(Item.of("minecraft:honeycomb", 2)),
			CreateItem.of(Item.of("minecraft:honeycomb", 1), 0.5),
			CreateItem.of(Item.of("minecraft:honeycomb", 1), 0.5)
		],
		"minecraft:honeycomb_block"
	)

	if (Platform.isLoaded("waterframes")) {
		event.remove({mod: "waterframes"})
		let copper_bulbs = Ingredient.of(/^minecraft:.*copper_bulb/)
		event.shaped("waterframes:remote", ["ZCZ", "ZTZ", "BBB"], {Z: "createdeco:zinc_sheet", C: "minecraft:copper_block", T: "create:transmitter", B: "#minecraft:stone_buttons"})
		event.shaped("waterframes:frame", ["ZCZ", "STS", "ZRZ"], {Z: "createdeco:zinc_sheet", C: copper_bulbs, T: "minecraft:tinted_glass", S: "supplementaries:speaker_block", R: "waterframes:remote"})
		event.shaped("waterframes:projector", ["ZZA", "SCS", "ZRZ"], {Z: "create:zinc_block", C: copper_bulbs, A: "minecraft:amethyst_shard", S: "supplementaries:speaker_block", R: "waterframes:remote"})
		event.shaped("waterframes:tv", ["ZTZ", "SCS", "ZRZ"], {Z: "create:zinc_ingot", C: copper_bulbs, T: "minecraft:tinted_glass", S: "supplementaries:speaker_block", R: "waterframes:remote"})
		event.shaped("waterframes:big_tv", [" T ", "TRT", " T "], {T: "minecraft:tinted_glass", R: "waterframes:tv"})
		event.shapeless("waterframes:tv_box", [Ingredient.of("minecraft:note_block").or("create:cardboard_block"), "waterframes:frame"])
	}

	// Luigi's bequest.
	event.recipes.create.compacting("minecraft:tuff", Ingredient.of("supplementaries:ash").withCount(8)).heated()

	// All any Crafting Table type to be used for recipes, not just vanilla.
	event.replaceInput({input: "minecraft:crafting_table"}, "minecraft:crafting_table", "#c:player_workstations/crafting_tables")
	event.replaceInput({id: "minecraft:lectern"}, "minecraft:bookshelf", "#c:bookshelves")

	// Part of the "Candle rebalancing act".
	event.remove({id: "biomeswevegone:white_sand"}) // This recipe uses dye, which is somewhat gamebreaking for what we're going to do with this item.
	event.recipes.create.milling(CreateItem.of(Item.of("biomeswevegone:white_sand")), Ingredient.of("minecraft:calcite"), 10 * SEC)
	event.recipes.create.splashing([
			CreateItem.of(Item.of("create:zinc_nugget", 3), 0.12),
			CreateItem.of(Item.of("biomesoplenty:dead_branch"), 0.05)
		],
		Ingredient.of("biomeswevegone:white_sand").or("biomesoplenty:white_sand")
	)
	event.recipes.create.milling(CreateItem.of(Item.of("biomesoplenty:orange_sand")), Ingredient.of("arts_and_crafts:gypsum"), 10 * SEC)
	event.recipes.create.splashing([
			CreateItem.of(Item.of(Item.exists("minecraft:copper_nugget") ? "minecraft:copper_nugget" : "create:copper_nugget", 3), 0.12),
			CreateItem.of(Item.of("biomesoplenty:dead_branch"), 0.05)
		],
		Ingredient.of("biomesoplenty:orange_sand")
	)
	event.recipes.create.milling(CreateItem.of(Item.of("biomesoplenty:black_sand")), Ingredient.of("minecraft:blackstone"), 10 * SEC)
	event.recipes.create.splashing([
			CreateItem.of(Item.of("minecraft:gold_nugget", 3), 0.12),
			CreateItem.of(Item.of("biomesoplenty:dead_branch"), 0.05)
		],
		Ingredient.of("biomesoplenty:black_sand")
	)

	// if (Platform.isLoaded("immersive_furniture")) {
	// 	event.replaceInput({id: "immersive_furniture:crafting_material"}, "minecraft:iron_ingot", "create:zinc_ingot")
	// }

	if (Platform.isLoaded("urban_decor")) {
		event.replaceInput({id: "urban_decor:chromite"}, "urban_decor:stainless_steel_nugget", "minecraft:iron_nugget")
		event.replaceInput({id: "urban_decor:chromite"}, "minecraft:andesite", Ingredient.of("minecraft:prismarine").or("create:veridium").or("create:asurine"))
		if (Platform.isLoaded("immersive_furniture")) {
			// Make it more inaccessible (Crafting Material can be found as loot).
			event.replaceInput({id: "immersive_furniture:crafting_material"}, "minecraft:iron_ingot", "urban_decor:stainless_steel_ingot")
		}
	}

	// Flourescent Cattail into Glowstone.
	event.recipes.create.milling(CreateItem.of(Item.of("minecraft:glowstone_dust"), 0.75), Ingredient.of("biomeswevegone:fluorescent_cattail_sprout"), 10 * SEC)

	// Luminous Jelly from Glowberries and and berries.
	event.recipes.create.mixing(CreateItem.of(Item.of("mowziesmobs:glowing_jelly")), [Ingredient.of("minecraft:glow_berries"), Ingredient.of("#c:foods/berry").except("minecraft:glow_berries"), Ingredient.of("minecraft:sugar")]).heated()

	// TODO: This doesn't work. Likely because there's no recipe schema for deepfrying.
	// event.replaceInput({id: "create_deepfried:deep_frying/calamari"}, "minecraft:ink_sac", "#c:foods/raw_squid")

	if (Platform.isLoaded("crittersandcompanions")) {
		event.remove({id: "crittersandcompanions:grappling_hook"})
		event.shaped("crittersandcompanions:grappling_hook", [" SS", " IS", "S  "], {S: "crittersandcompanions:silk", I: "#c:slimeballs"})
		event.remove({id: "crittersandcompanions:silk_lead"})
		event.shaped("crittersandcompanions:silk_lead", ["SS ", "SS ", "  S"], {S: "crittersandcompanions:silk"})

		event.replaceInput({id: "cobblemon:silk_scarf"}, "#minecraft:wool", "crittersandcompanions:silk")
		event.shaped(Item.of("biomesoplenty:webbing", 4), ["SS", "SS"], {S: "crittersandcompanions:silk"})
		event.shaped(Item.of("biomesoplenty:hanging_cobweb", 3), ["SS", "SS", "SS"], {S: "crittersandcompanions:silk"})
	}

	if (Platform.isLoaded("vanillabackport")) {
		let surrounding_shape = ["AAA", "ABA", "ABA"]
		// Soul Fruit can make Pale Mud, so let's allow for something similar.
		event.shaped("minecraft:pale_moss_block", surrounding_shape, {A: "minecraft:moss_block", B: "biomeswevegone:soul_fruit"})
		event.shaped("minecraft:pale_moss_carpet", surrounding_shape, {A: "minecraft:moss_carpet", B: "biomeswevegone:soul_fruit"})
	}

	// TODO: Add recipes for (this modpack's) Pale Jacaranda and Redder Wood.
	// event.shaped("biomesoplenty:stripped_jacaranda_log", ["DAD", "ADA", "DAD"], {D: "minecraft:white_dye", A: "biomeswevegone:stripped_jacaranda_log"})
	// event.shaped("biomesoplenty:stripped_redwood_log", ["DAD", "ADA", "DAD"], {D: "minecraft:red_dye", A: "biomeswevegone:stripped_redwood_log"})

	// TODO: Add recipes for all Music Discs whose method of obtaining them is genuinely obtuse.
	// event.shaped("minecraft:music_disc_blocks", ["DAD", "AMA", "DAD"], {M: "minecraft:music_disc_13", A: "minecraft:copper_ingot", D: "create:sturdy_sheet"})
})

