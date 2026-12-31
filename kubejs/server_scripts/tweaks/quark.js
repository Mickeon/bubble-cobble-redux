// requires: quark

ServerEvents.tags("item", event => {
	// event.add("bubble_cobble:food_storage_blocks", "farmersdelight:carrot_crate", "farmersdelight:potato_crate", "farmersdelight:beetroot_crate", "farmersdelight:cabbage_crate", "farmersdelight:tomato_crate", "farmersdelight:onion_crate", "farmersdelight:rice_bale", "farmersdelight:rice_bag", "farmersdelight:straw_bale", "quark:sugar_cane_block", "quark:cactus_block", "quark:chorus_fruit_block", "quark:stick_block", "quark:apple_crate", "quark:golden_apple_crate", "quark:golden_carrot_crate", "quark:cocoa_beans_sack", "quark:nether_wart_sack", "quark:gunpowder_sack", "quark:berry_sack", "quark:glowberry_sack", "quark:bonded_leather", "quark:bonded_rabbit_hide", "miners_delight:cave_carrot_crate", "delightful:salmonberry_sack", "delightful:acorn_sack", "corn_delight:corn_crate", "corn_delight:corn_kernel_bag", "mynethersdelight:bullet_pepper_crate", "supplementaries:flax_block", "minecraft:hay_block", "minecraft:dried_kelp_block", "estrogen:estrogen_pill_block")
	event.add("bubble_cobble:always_keep_on_death", "#quark:pickarangs", "quark:abacus")
	event.add("bubble_cobble:lanterns", "quark:paper_lantern", "quark:paper_lantern_sakura")
	event.add("c:mushrooms", "quark:glow_shroom") // Reported: https://github.com/VazkiiMods/Quark/issues/5730.
	event.add("c:buckets", "quark:slime_in_a_bucket") // Reported: https://github.com/VazkiiMods/Quark/issues/5730.
	event.add("c:buckets/entity_water", "quark:crab_bucket") // Reported: https://github.com/VazkiiMods/Quark/issues/5730.
	event.add("c:eggs", /^quark:egg_parrot/) // Reported: https://github.com/VazkiiMods/Quark/issues/5730.
	event.add("c:foods/fruit", "quark:ancient_fruit") // Reported: https://github.com/VazkiiMods/Quark/issues/5730.
	event.add("minecraft:pressure_plates", "quark:obsidian_pressure_plate") // Reported: https://github.com/VazkiiMods/Quark/issues/5722.
	event.add("minecraft:fence_gates", "quark:nether_brick_fence_gate") // Reported: https://github.com/VazkiiMods/Quark/issues/5725
	event.add("supplementaries:blackboard_green", "quark:moss_paste")

	event.add("quark:counts_as_armor_for_expanded_item_interactions/head",
		"#cobblemon:held/visibility/hat", // Unideal, but there's no proper way to check.
		"#cobblemon:held/visibility/face", // Unideal, but there's no proper way to check.
		"farmersdelight:skillet"
	)
	event.add("quark:glow_shroom_feedables", "biomesoplenty:glowshroom")
	event.add("quark:seed_pouch_fertilizers", "create:tree_fertilizer")
	event.add("quark:shiba_lights", "#supplementaries:sconces", "minecraft:copper_torch", "mynethersdelight:powdery_torch")
})

ServerEvents.tags("block", event => {
	event.add("bubble_cobble:very_cold", /^quark:permafrost/)
	event.add("bubble_cobble:very_hot", "quark:blaze_lantern")
	event.add("carryon:block_blacklist", "#quark:pike_throphies") // When carried and placed down again, the Skull Pike entity doesn't spawn.
	event.add("create:seats", "#quark:stools") // Allows sitting on them on Create contraptions.
	event.add("create:fan_transparent", "quark:grate")
	event.add("create:windmill_sails", "quark:paper_wall", "quark:paper_wall_big", "quark:paper_wall_sakura")
	event.add("create:wrench_pickup", "quark:ender_watcher", "quark:redstone_randomizer")
	event.add("minecraft:pressure_plates", "quark:obsidian_pressure_plate") // Reported: https://github.com/VazkiiMods/Quark/issues/5722.
	event.add("minecraft:fence_gates", "quark:nether_brick_fence_gate") // Reported: https://github.com/VazkiiMods/Quark/issues/5725
	event.add("minecraft:ice", "quark:permafrost", "quark:permafrost_bricks") // Reported: https://github.com/VazkiiMods/Quark/issues/5730
	event.add("minecraft:combination_step_sound_blocks", "quark:bamboo_mat_carpet") // Reported: https://github.com/VazkiiMods/Quark/issues/5730.
	event.add("supplementaries:brick_breakable_recursive", /^quark:paper/)
	event.add("yo_hooks:fragile", /^quark:paper/)

	event.add("quark:pickarang_immune",
		"#cobblemon:machines", // No annoying accidents.
		"#farmersdelight:feasts",
		"cobblemon:display_case",
		"create:blaze_burner",
		"create:creative_crate",
		"create:creative_fluid_tank",
		"create:creative_motor",
		"create:schematicannon",
		"minecraft:spawner", // No cheese.
		"mega_showdown:deoxys_meteorite",
		"mega_showdown:keystone_ore",
		/mega_showdown:mega_meteorid/, // Gives a "Ha-ha" kind of reaction.
		"mega_showdown:mega_stone_crystal",
		"mega_showdown:pedestal",
		"mega_showdown:power_spot",
		/^numismatics:/,
		"quark:sturdy_stone",
		"cobblemonraiddens:raid_crystal_block",
		/sophisticatedstorage:(limited_)?(iron|gold|diamond|netherite)/,
		"supplementaries:speaker_block", // No annoying accidents.
		"supplementaries:pedestal", // No annoying accidents.
		/^waterframes:/,
	)
	event.add("quark:pike_trophies", "minecraft:piglin_head") // TODO: Report this(???)
	event.add("quark:crab_spawnable", "#minecraft:sand")
})

ServerEvents.tags("entity_type", event => {
	event.add("c:boats", "quark:quark_boat", "quark:quark_chest_boat") // Reported: https://github.com/VazkiiMods/Quark/issues/5730.
	event.add("farmersdelight:dog_food_users", "quark:shiba", "quark:foxhound")
	if (Platform.isLoaded("quark_oddities")) {
		event.add("quark:affected_by_magnets", /_minecart$/)
		if (Platform.isLoaded("vanillabackport")) {
			event.add("quark:affected_by_magnets", "minecraft:copper_golem", "supplementaries:cannonball", "mowziesmobs:ferrous_wroughtnaut")
		}
	}
})

ServerEvents.tags("worldgen/biome", event => {
	event.add("quark:has_fallen_acacia", "#cobblemon:has_block/acacia_log")
	event.add("quark:has_fallen_birch", "#cobblemon:has_block/birch_log")
	event.add("quark:has_fallen_cherry", "#cobblemon:has_block/cherry_log")
	event.add("quark:has_fallen_dark_oak", "#cobblemon:has_block/dark_oak_log")
	event.add("quark:has_fallen_jungle", "#cobblemon:has_block/jungle_log")
	event.add("quark:has_fallen_mangrove", "#cobblemon:has_block/mangrove_log")
	event.add("quark:has_fallen_oak", "#cobblemon:has_block/oak_log")
	event.add("quark:has_fallen_spruce", "#cobblemon:has_block/spruce_log")
	if (Platform.isLoaded("vanillabackport")) {
		event.add("quark:has_lower_fallen_tree_density", "#minecraft:spawns_fallen_spruce_trees_rarely")
	}
})

ServerEvents.tags("worldgen/structure", event => {
	event.add("quark:acacia_chest_structures", "mss:desert_pyramid", "mvs:beach_bar")
	event.add("quark:ancient_chest_structures", "mvs:deepslate_house", "mvs:diorite_and_deepslate_house", "mvs:large_floating_island")
	event.add("quark:azalea_chest_structures", "mvs:azelea_house", "mvs:flower_hole", "mvs:lamp_chest")
	event.add("quark:birch_chest_structures", "mss:birch_river")
	event.add("quark:crimson_chest_structures", /^mns/, "mss:nether_portal", "mss:volcano")
	event.add("quark:dark_oak_chest_structures", "mvs:small_pillager_tower", "mvs:tall_house")
	event.add("quark:jungle_chest_structures", "mss:jungle", "mss:palm_island")
	event.add("quark:mangrove_chest_structures", "mss:mangrove")
	event.add("quark:nether_brick_chest_structures", /^mns/)
	event.add("quark:oak_chest_structures",
		"#biomeswevegone:prairie_houses",
		"mss:castle_tower", "mss:castle_ruin", "mss:diorite_house", "mss:small_oak_house", "mss:small_tower", "mss:white_house", "mss:small_deepslate_house",
		"mvs:cartographer_tower", "mvs:house", "mvs:shed",
		"ribbits:ribbit_village"
	)
	event.add("quark:prismarine_chest_structures", "mvs:ocean_tower", "mvs:prismarine_house_1", "mvs:prismarine_house_2")
	event.add("quark:spruce_chest_structures",
		"mss:calcite_house", "mss:frozen_pond", "mss:spruce_huts", "mss:taiga", "mvs:campsite",
		"mvs:large_cart_1", "mvs:large_cart_2", "mvs:medium_igloo_1", "mvs:medium_igloo_2", "mvs:pile", "mvs:small_ruin"
	)
	event.add("quark:warped_chest_structures", /^mns/, "mvs:large_warped_tower", "mvs:warped_house")
})
