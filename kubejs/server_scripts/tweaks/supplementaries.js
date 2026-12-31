// requires: supplementaries
// requires: lootr

// Supplementaries is a "fundamental" mod.
// So normally these interactions would be written in more generalized scripts (e.g. `tags.js`, `misc.js`)
// This script focuses on Supplementaries-sided interactions (blackboard, hourglass dusts, flute)
// and targeted fixes, in order to keep focus in check.

ServerEvents.tags("item", event => {
	// Why not? It's fun.
	event.add("supplementaries:blackboard_white",      "arts_and_crafts:white_chalk_stick",      "arts_and_crafts:white_paintbrush",      "cobblemon:white_apricorn", "cobblemon:white_mint_leaf", "minecraft:sugar")
	event.add("supplementaries:blackboard_light_gray", "arts_and_crafts:light_gray_chalk_stick", "arts_and_crafts:light_gray_paintbrush", "minecraft:clay_ball", "minecraft:iron_ingot")
	event.add("supplementaries:blackboard_gray",       "arts_and_crafts:gray_chalk_stick",       "arts_and_crafts:gray_paintbrush",       "supplementaries:ash", "supplementaries:ash_brick")
	event.add("supplementaries:blackboard_black",      "arts_and_crafts:black_chalk_stick",      "arts_and_crafts:black_paintbrush",      "cobblemon:black_apricorn", "minecraft:flint", "minecraft:ink_sac", "minecraft:netherite_ingot")
	event.add("supplementaries:blackboard_brown",      "arts_and_crafts:brown_chalk_stick",      "arts_and_crafts:brown_paintbrush",      "create:bar_of_chocolate",)
	event.add("supplementaries:blackboard_red",        "arts_and_crafts:red_chalk_stick",        "arts_and_crafts:red_paintbrush",        "biomeswevegone:red_glowcane_powder", "cobblemon:red_apricorn", "cobblemon:red_mint_leaf", "minecraft:beetroot", "minecraft:brick", "minecraft:nether_wart", "minecraft:redstone")
	event.add("supplementaries:blackboard_orange",     "arts_and_crafts:orange_chalk_stick",     "arts_and_crafts:orange_paintbrush",     "minecraft:copper_ingot")
	event.add("supplementaries:blackboard_yellow",     "arts_and_crafts:yellow_chalk_stick",     "arts_and_crafts:yellow_paintbrush",     "biomeswevegone:yellow_glowcane_powder", "cobblemon:yellow_apricorn", "minecraft:gold_ingot")
	event.add("supplementaries:blackboard_lime",       "arts_and_crafts:lime_chalk_stick",       "arts_and_crafts:lime_paintbrush",       "biomeswevegone:green_glowcane_powder", "cobblemon:green_mint_leaf", "minecraft:emerald")
	event.add("supplementaries:blackboard_green",      "arts_and_crafts:green_chalk_stick",      "arts_and_crafts:green_paintbrush",      "cobblemon:green_apricorn", "minecraft:moss_block", "minecraft:moss_carpet", "minersdelight:moss")
	event.add("supplementaries:blackboard_cyan",       "arts_and_crafts:cyan_chalk_stick",       "arts_and_crafts:cyan_paintbrush",       "cobblemon:cyan_mint_leaf", "minecraft:prismarine_shard")
	event.add("supplementaries:blackboard_light_blue", "arts_and_crafts:light_blue_chalk_stick", "arts_and_crafts:light_blue_paintbrush", "biomesoplenty:glowworm_silk", "biomeswevegone:blue_glowcane_powder", "minecraft:diamond")
	event.add("supplementaries:blackboard_blue",       "arts_and_crafts:blue_chalk_stick",       "arts_and_crafts:blue_paintbrush",       "biomeswevegone:blueberries", "cobblemon:blue_apricorn", "cobblemon:blue_mint_leaf", "minecraft:lapis_lazuli")
	event.add("supplementaries:blackboard_purple",     "arts_and_crafts:purple_chalk_stick",     "arts_and_crafts:purple_paintbrush",     "minecraft:amethyst_shard")
	event.add("supplementaries:blackboard_magenta",    "arts_and_crafts:magenta_chalk_stick",    "arts_and_crafts:magenta_paintbrush")
	event.add("supplementaries:blackboard_pink",       "arts_and_crafts:pink_chalk_stick",       "arts_and_crafts:pink_paintbrush",       "cobblemon:pink_apricorn")

	event.add("supplementaries:hourglass_dusts",
		"#biomeswevegone:glowcane_powder",
		"#cobblemon:remedies",
		"create:powdered_obsidian",
		"cobblemon:soft_sand",
		"mynethersdelight:pepper_powder",
		"reliquified_artifacts:mimi_dust",
	)
	event.add("supplementaries:pancake_syrup", "create:chocolate_bucket")
	event.add("supplementaries:overencumbering", "#create:toolboxes", "#create:packages", /^sophisticatedstorage:.*shulker_box/)
	event.add("supplementaries:pedestal_downright", "#c:tools/spear")
	event.add("supplementaries:pedestal_upright", "#c:tools/knives", "mega_showdown:rusted_sword")
	event.add("supplementaries:statue_tools", "minecraft:mace", "bubble_cobble:trowel", "bubble_cobble:ruler")

	if (Item.exists("minecraft:copper_sword")) {
		event.add("supplementaries:causes_lightning_when_held", "minecraft:copper_sword", "minecraft:copper_axe")
	}
})

ServerEvents.tags("block", event => {
	event.add("create:wrench_pickup", "supplementaries:bellows", "supplementaries:crank", "supplementaries:cog_block", "supplementaries:crystal_display", "supplementaries:faucet", "supplementaries:gunpowder", "supplementaries:relayer", "supplementaries:redstone_illuminator", "supplementaries:spring_launcher", "supplementaries:gunpowder", "supplementaries:sconce_lever", "supplementaries:turn_table", "supplementaries:grouper", "supplementaries:cannon", "supplementaries:pulley_block", "supplementaries:speaker_block", "supplementaries:wind_vane") // TODO: Report this.
	event.add("minecraft:all_signs", "supplementaries:way_sign_wall") // https://github.com/MehVahdJukaar/Supplementaries/pull/1921
	event.add("minecraft:combination_step_sound_blocks", "supplementaries:crank") // I forgot to report here: https://github.com/MehVahdJukaar/Supplementaries/pull/1932
	event.add("supplementaries:un_rotatable", "#c:relocation_not_supported", "#lootr:containers") // Weird, and bugged.
})

ServerEvents.tags("entity_type", event => {
	// event.add("supplementaries:ash_blacklist", "minecraft:allay", "") // TODO: Report this. No mob seems to drop ash for some reason?
	event.add("c:boats", "supplementaries:cannon_boat") // TODO: Report this.
	event.add("supplementaries:flute_pet", "biomeswevegone:bizzar", "minecraft:iron_golem", "minecraft:snow_golem", "minecraft:player", "minecraft:turtle")
	event.add("supplementaries:urn_spawn", "minecraft:tropical_fish", "minecraft:rabbit") // Funny.

	if (Platform.isLoaded("subterrous")) {
		event.add("supplementaries:urn_spawn", "subterrous:erythmite")
	}
})

ServerEvents.tags("enchantment", event => {
	event.add("supplementaries:galleon_treasure", "nova_structures:illagers_bane", "nova_structures:power", "usefulspyglass:precision")
	if (Platform.isLoaded("allurement")) {
		event.add("supplementaries:galleon_treasure", "allurement:reeling", "allurement:spread_of_ailments", "allurement:vengeance")
	}
})


ServerEvents.recipes(event => {
	// Make Ash easier to obtain. Note that fire does not destroy blocks in the modpack (due to Fire Spread Tweaks).
	event.smelting("supplementaries:ash", "minecraft:rotten_flesh")

	// Require a Slingshot for Cannon, and require Cannon for Schematicannon.
	event.remove({id: "supplementaries:cannon"})
	event.shaped("create:schematicannon", [" I ", "LCL", "SSS"], {I: "minecraft:iron_block", L: "#minecraft:logs", S: "minecraft:smooth_stone", C: "supplementaries:cannon"}).id("create:crafting/schematics/schematicannon")

	// Require Iron Ingots and Iron Ball for Cannon Balls? Makes them notably cheaper, too.
	event.shaped(Item.of("supplementaries:cannonball", 4), [" I ", "IBI", " I "], {I: "minecraft:iron_ingot", B: "cobblemon:iron_ball"}).id("supplementaries:cannonball")

	// Soap also craftable from Bleachdew, which can be more convenient.
	event.shapeless(Item.of("supplementaries:soap", 6), [Ingredient.of("minecraft:water_bucket"), Ingredient.of("arts_and_crafts:bleachdew", 3)])
	event.recipes.create.mixing(CreateItem.of(Item.of("supplementaries:soap", 6)), [Fluid.sizedIngredientOf("#c:water", 500), Ingredient.of("arts_and_crafts:bleachdew", 3)])

	// Make Candle Holders less expensive. Also allow Zinc.
	event.forEachRecipe({mod: "supplementaries", id: /candle_holders/}, recipe => {
		const recipe_id = recipe.getId()
		if (recipe_id.endsWith("dye")) {
			return
		}
		const json = JSON.parse(recipe.json)
		json.pattern = [
			"ACA",
			" N "
		],
		json.key.A = Ingredient.of("minecraft:iron_nugget").or("create:zinc_nugget")

		event.custom(json).id(recipe_id)
	})

	// Allow Way Signs to be crafted by cutting Signs with a saw.
	for (const way_sign_id of Ingredient.of("#supplementaries:way_signs").itemIds) {
		let path = ID.path(way_sign_id)
		let wood_type = path.split("way_sign_")[1]
		let original_namespace = path.includes("/") ? path.split("/")[0] : "minecraft"
		let original_sign_id = `${original_namespace}:${wood_type}_sign`
		// console.log(`${way_sign_id} -> ${original_sign_id}`)
		event.recipes.create.cutting(CreateItem.of(Item.of(way_sign_id, 2)), Ingredient.of(original_sign_id))
	}
})


LootJS.lootTables(event => {
	event.modifyLootTables(["supplementaries:loot/urn_loot/common", "supplementaries:loot/urn_loot/uncommon", "supplementaries:loot/urn_loot/rare"])
		.removeItem("supplementaries:flax_seeds")
		.removeItem("minecraft:emerald")

	event.getLootTable("supplementaries:loot/urn_loot/common").firstPool()
		.addEntry(LootEntry.of("farmersdelight:straw").withWeight(20).setCount([1, 2]))
		.addEntry(LootEntry.of("farmersdelight:canvas").withWeight(15).setCount([1, 2]))
		.addEntry(LootEntry.of("minersdelight:bat_wing").withWeight(10).setCount([1, 2]))
		.addEntry(LootEntry.of("supplementaries:rope").withWeight(10).setCount([2, 4]))
		.addEntry(LootEntry.of("cobblemon:slate_ball").withWeight(7).setCount([2, 4]))
		.addEntry(LootEntry.of("cobblemon:potion").withWeight(2).setCount([1, 4]))

	event.getLootTable("supplementaries:loot/urn_loot/uncommon").firstPool()
		.addEntry(LootEntry.of("create:zinc_nugget").withWeight(10).setCount([8, 32]))
		.addEntry(LootEntry.of(Item.exists("minecraft:copper_nugget") ? "minecraft:copper_nugget" : "create:copper_nugget").withWeight(10).setCount([8, 32]))
		.addEntry(LootEntry.of("supplementaries:rope").withWeight(10).setCount([3, 6]))
		.addEntry(LootEntry.of("farmersdelight:canvas").withWeight(10).setCount([2, 4]))
		.addEntry(LootEntry.of("farmersdelight:straw").withWeight(10).setCount([2, 4]))
		.addEntry(LootEntry.of("minersdelight:cave_carrot").withWeight(8).setCount([1, 5]))
		.addEntry(LootEntry.of("cobblemon:ancient_slate_ball").withWeight(8).setCount([2, 5]))
		.addEntry(LootEntry.of("cobblemon:ancient_heavy_ball").withWeight(8).setCount([3, 5]))
		.addEntry(LootEntry.of("cobblemon:ancient_leaden_ball").withWeight(5).setCount([3, 5]))
		.addEntry(LootEntry.of("cobblemon:dusk_ball").withWeight(5).setCount([1, 2]))
		.addEntry(LootEntry.of("cobblemon:super_potion").withWeight(5).setCount([1, 4]))
		.addEntry(LootEntry.of("cobblemon:revive").withWeight(5))
		.addEntry(LootEntry.of("cobblemon:exp_candy_xs").withWeight(5).setCount([1, 8]))
		.addEntry(LootEntry.of("minersdelight:smoked_bat_wing").withWeight(5).setCount([1, 4]))
		.addEntry(LootEntry.of("minersdelight:baked_cave_carrot").withWeight(5).setCount([1, 4]))
		.addEntry(LootEntry.of("minersdelight:silverfish_eggs").withWeight(2).setCount([1, 3]))
		.addEntry(LootEntry.of("brewinandchewin:flaxen_cheese_wedge").withWeight(2).setCount([2, 4]))
		.addEntry(LootEntry.of(Platform.isLoaded("quark") ? "quark:glow_shroom" : "supplementaries:rope").withWeight(2).setCount([2, 3]))
		.addEntry(LootEntry.of(Platform.isLoaded("subterrous") ? "subterrous:root_fruit" : "supplementaries:rope").withWeight(8).setCount([1, 5]))
		.addEntry(LootEntry.of(Platform.isLoaded("subterrous") ? "subterrous:citrine_shard" : "supplementaries:rope").withWeight(5).setCount([3, 5]))
		.addEntry(LootEntry.of(Platform.isLoaded("subterrous") ? "subterrous:erythmite_eggs" : "supplementaries:rope").withWeight(2).setCount([1, 2]))
		.addEntry(LootEntry.of(Platform.isLoaded("immersive_furniture") ? "immersive_furniture:crafting_material" : "supplementaries:rope").withWeight(5).setCount([2, 8]))

	event.getLootTable("supplementaries:loot/urn_loot/rare").firstPool()
		.addEntry(LootEntry.of("minersdelight:bat_cookie").withWeight(15).setCount([2, 6]))
		.addEntry(LootEntry.of("minersdelight:bat_soup_cup").withWeight(15).setCount([1, 2]))
		.addEntry(LootEntry.of("minersdelight:rabbit_stew_cup").withWeight(10).setCount([1, 2]))
		.addEntry(LootEntry.of("minersdelight:cave_soup_cup").withWeight(10).setCount([1, 2]))
		.addEntry(LootEntry.of("minersdelight:bat_rolls").withWeight(10).setCount([1, 2]))
		.addEntry(LootEntry.of("create:raw_zinc").withWeight(10).setCount([3, 8]))
		.addEntry(LootEntry.of("gag:escape_rope").withWeight(10).setCount([1, 2]))
		.addEntry(LootEntry.of("cobblemon:ancient_gigaton_ball").withWeight(7).setCount([3, 4]))
		.addEntry(LootEntry.of(Platform.isLoaded("subterrous") ? "subterrous:throwing_pick" : "supplementaries:rope").withWeight(5).setCount([3, 5]))
		.addEntry(LootEntry.of(Platform.isLoaded("subterrous") ? "subterrous:tool_cladding_smithing_template" : "supplementaries:rope").withWeight(2).setCount([3, 5]))
		// TODO: This should be one of a random "rare" ground-type TM. This is a placeholder.
		.addEntry(LootEntry.of("cobblemon:technical_machine")
			.jsonFunction({function: "minecraft:set_components", components: {"cobblemon:tm_move": {move: "dig"}}})
			.withWeight(5))
		.addEntry(LootEntry.of("bubble_cobble:doublemint_gum").withWeight(1).setCount([1, 2]))

	event.getLootTable("supplementaries:loot/urn_loot/epic").firstPool()
		.addEntry(LootEntry.of("minersdelight:nutritional_bar").withWeight(10).setCount([2, 6]))
		.addEntry(LootEntry.of(Platform.isLoaded("subterrous") ? "subterrous:golden_root_fruit" : "supplementaries:rope").withWeight(8).setCount([2, 6]))
		.addEntry(LootEntry.of(Platform.isLoaded("quark") ? "quark:tiny_potato" : "create:raw_zinc").withWeight(5))
		// TODO: This should be one of a random "epic" ground-type TM. This is a placeholder.
		.addEntry(LootEntry.of("cobblemon:technical_machine")
			.jsonFunction({function: "minecraft:set_components", components: {"cobblemon:tm_move": {move: "earthquake"}}})
			.withWeight(10))
		.addEntry(LootEntry.of("cobblemon:ability_patch").withWeight(2))
})
