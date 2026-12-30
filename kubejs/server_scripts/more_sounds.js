// We actually do not want to forcefully require both Sounds and More Sounds for these.
// Otherwise this code doesn't run on dedicated servers.
// Note that Sounds's block definitions only refresh after a full restart.

ServerEvents.tags("block", event => {
	/**
	 * @param {SpecialTypes.ModId} namespace
	 * @param {string} wood_type
	 * @param {"birch" | "spruce" | "jungle" | "acacia" | "mangrove"} sound_type
	 */
	function associate_wood_type_with_sound(namespace, wood_type, sound_type) {
		const combined_prefix = `${namespace}:${wood_type}`
		const combined_stripped_prefix = `${namespace}:stripped_${wood_type}`

		event.add(`bubble_cobble:sounds/${sound_type}_leaves`,
			`${combined_prefix}_leaves`,
			`${combined_prefix}_sapling`,
		)
		event.add(`bubble_cobble:sounds/${sound_type}_log`,
			`${combined_prefix}_log`,
			`${combined_prefix}_wood`,
		)
		event.add(`bubble_cobble:sounds/${sound_type}_planks`,
			`${combined_stripped_prefix}_log`,
			`${combined_stripped_prefix}_wood`,
			`${combined_prefix}_planks`,
			`${combined_prefix}_slab`,
			`${combined_prefix}_stairs`,
		)
		event.add(`bubble_cobble:sounds/${sound_type}_object`,
			`${combined_prefix}_button`,
			`${combined_prefix}_door`,
			`${combined_prefix}_fence`,
			`${combined_prefix}_fence_gate`,
			`${combined_prefix}_pressure_plate`,
			`${combined_prefix}_sign`,
			`${combined_prefix}_wall_sign`,
			`${combined_prefix}_trapdoor`,
		)

		const wood_crafting_table_id = `${combined_prefix}_crafting_table`
		if (Block.getBlock(wood_crafting_table_id)) {
			event.add(`bubble_cobble:sounds/${sound_type}_planks`, wood_crafting_table_id)
		}
	}

	// TODO: Cherry sound for Sakura wood type.
	associate_wood_type_with_sound("biomeswevegone", "aspen", "birch")
	associate_wood_type_with_sound("biomeswevegone", "baobab", "birch")
	associate_wood_type_with_sound("biomeswevegone", "cika", "jungle")
	associate_wood_type_with_sound("biomeswevegone", "cypress", "mangrove")
	associate_wood_type_with_sound("biomeswevegone", "ebony", "spruce")
	associate_wood_type_with_sound("biomeswevegone", "fir", "jungle")
	associate_wood_type_with_sound("biomeswevegone", "holly", "birch")
	associate_wood_type_with_sound("biomeswevegone", "ironwood", "birch")
	associate_wood_type_with_sound("biomeswevegone", "jacaranda", "birch")
	associate_wood_type_with_sound("biomeswevegone", "mahogany", "jungle")
	associate_wood_type_with_sound("biomeswevegone", "maple", "jungle")
	associate_wood_type_with_sound("biomeswevegone", "palm", "birch")
	associate_wood_type_with_sound("biomeswevegone", "pine", "spruce")
	associate_wood_type_with_sound("biomeswevegone", "redwood", "spruce")
	associate_wood_type_with_sound("biomeswevegone", "skyris", "acacia")
	associate_wood_type_with_sound("biomeswevegone", "spirit", "mangrove")
	associate_wood_type_with_sound("biomeswevegone", "white_mangrove", "mangrove")
	associate_wood_type_with_sound("biomeswevegone", "willow", "spruce")
	associate_wood_type_with_sound("biomeswevegone", "witch_hazel", "jungle")
	associate_wood_type_with_sound("biomeswevegone", "zelkova", "acacia")

	// Many sounds are also defined in their respective sounds/blocks files. This script is for the more programmatic ones.
	// These sound like coins shattering.
	event.add("bubble_cobble:sounds/raw_gold_block", "#bubble_cobble:coinstacks")
	event.add("bubble_cobble:sounds/sandstone", "#c:sandstone/blocks") // Mutes Presence Footsteps for some reason.

	for (const wood_type of ["birch", "spruce", "jungle", "acacia", "mangrove"]) {
		event.add(`bubble_cobble:sounds/${wood_type}_planks`,
			`farmersdelight:${wood_type}_cabinet`,
			`sophisticatedstorage:${wood_type}_storage_connector`,
		)
		event.add(`bubble_cobble:sounds/${wood_type}_object`,
			`handcrafted:${wood_type}_bench`,
			`handcrafted:${wood_type}_chair`,
			`handcrafted:${wood_type}_corner_trim`,
			`handcrafted:${wood_type}_couch`,
			`handcrafted:${wood_type}_counter`,
			`handcrafted:${wood_type}_cupboard`,
			`handcrafted:${wood_type}_desk`,
			`handcrafted:${wood_type}_dining_bench`,
			`handcrafted:${wood_type}_drawer`,
			`handcrafted:${wood_type}_fancy_bed`,
			`handcrafted:${wood_type}_nightstand`,
			`handcrafted:${wood_type}_pillar_trim`,
			`handcrafted:${wood_type}_shelf`,
			`handcrafted:${wood_type}_side_table`,
			`handcrafted:${wood_type}_table`,
			`urban_decor:${wood_type}_box`,
			`urban_decor:${wood_type}_calendar`,
			`urban_decor:${wood_type}_grandfather_clock`,
			`urban_decor:${wood_type}_piano`,
		)
		if (Platform.isLoaded("quark")) {
			event.add(`bubble_cobble:sounds/${wood_type}_log`,
				`quark:hollow_${wood_type}_log`,
				`quark:${wood_type}_post`
			)
			event.add(`bubble_cobble:sounds/${wood_type}_object`,
				`quark:stripped_${wood_type}_post`,
				`quark:${wood_type}_ladder`
			)
			// event.add(`bubble_cobble:sounds/${wood_type}_planks`,
			// 	`quark:vertical_${wood_type}_planks`,
			// 	`quark:${wood_type}_vertical_slab`,
			// )
			// event.add(`bubble_cobble:sounds/${wood_type}_leaves`,
			// 	`quark:${wood_type}_hedge`,
			// 	`quark:${wood_type}_leaf_carpet`
			// )
		}
	}
	// A bit arbitrary.
	event.add("bubble_cobble:sounds/clay_bricks", /^createdeco:.*brick/, "supplementaries:gravel_bricks", "supplementaries:suspicious_gravel_bricks")
	event.add("bubble_cobble:sounds/end_stone_bricks", /^create:.*brick/, "supplementaries:ash_bricks", "supplementaries:ash_bricks_stairs", "supplementaries:ash_bricks_slab", "supplementaries:ash_bricks_wall")
	if (Platform.isLoaded("urban_decor")) {
		event.add("bubble_cobble:sounds/quartz", /^urban_decor:.*porcelain/).remove("urban_decor:porcelain_table")
	}
	if (Platform.isLoaded("vanillabackport")) {
		// Because it is using sounds from Vanilla Backport.
		event.add("bubble_cobble:sounds/resin_bricks", /^biomeswevegone:.*dacite_brick/)
	}
	if (Platform.isLoaded("quark")) {
		event.add("bubble_cobble:sounds/raw_gold_block", /^quark:raw_gold/, "quark:golden_apple_crate", "quark:golden_carrot_crate")
		event.add("bubble_cobble:sounds/clay_bricks", /^quark:cobblestone/)
	}
})

ServerEvents.tags("item", event => {
	event.add("more_sounds:crystal", "cobblemonraiddens:raidite")
	event.add("more_sounds:equipment", "relics:kinetic_belt", "relics:piglin_mask", "relics:reflective_necklace", "relics:shield_of_retaliation")
	event.add("more_sounds:dark_magic", "relics:sphere_of_self_sacrifice", "relics:ring_of_the_seven_deadly_sins")
	event.add("more_sounds:interference", "cobblemonraiddens:raid_shard", "relics:clot_of_time")
	event.add("more_sounds:leather_things", "relics:hunting_belt", "relics:chef_hat")
	event.add("more_sounds:filled_sacks", "herbalbrews:herbal_infusion", "relics:astral_satchel")
	event.add("more_sounds:plates", "create:schedule", "cobblemonraiddens:catching_charm", "cobblemonraiddens:wishing_piece", "mega_showdown:booster_energy", "relics:golden_tooth")
	// event.add("more_sounds:wooden", "relics:chorus_staff") // Uses sounds:block.spruce_planks.place. Sounds like sturdy, thick wood.
	if (Platform.isLoaded("numismatics")) {
		event.add("more_sounds:plates", "#numismatics:cards", "#numismatics:id_cards", "#numismatics:authorized_cards", "numismatics:banking_guide")
	}
	event.add("more_sounds:leather_things",
		"#arts_and_crafts:paintbrushes",
		"#handcrafted:sheets",
		"cobblemon:black_belt",
		"cobblemon:choice_band",
		"cobblemon:choice_scarf",
		"cobblemon:covert_cloak",
		"cobblemon:destiny_knot",
		"cobblemon:expert_belt",
		"cobblemon:focus_band",
		"cobblemon:focus_sash",
		"cobblemon:muscle_band",
		"cobblemon:room_service",
		"cobblemon:sachet",
		"cobblemon:silk_scarf",
		"herbalbrews:top_hat",
		"herbalbrews:witch_hat",
		"mega_showdown:ash_cap",
		"mowziesmobs:geomancer_beads",
		"mowziesmobs:geomancer_robe",
		"mowziesmobs:geomancer_belt",
		"mowziesmobs:geomancer_sandals",
		"sophisticatedstorage:paintbrush",
		"supplementaries:quiver",
		"undergroundworlds:spider_helmet",
		"undergroundworlds:spider_chestplate",
		"undergroundworlds:spider_leggings",
		"undergroundworlds:spider_boots",
		"undergroundworlds:winter_helmet",
		"undergroundworlds:winter_chestplate",
		"undergroundworlds:winter_leggings",
		"undergroundworlds:winter_boots"
	)

	// For the Sounds mod, using a single tag is considerably more performant, especially for so many individual item entries.
	// The above is no longer the case as of 2.8.0. Still worth keeping because there's a lot of these, I guess.
	event.add("bubble_cobble:sounds/sticky_sturdy",
		"#brewinandchewin:foods/cheese_wedge",
		"#cobblemon:regional_delicacies",
		"#c:foods/fruit",
		"#farmersdelight:snacks",
		"#mega_showdown:oricorio_nectar",
		"#mynethersdelight:stuffed_hoglin_items",
		"biomeswevegone:blooming_oddion",
		"brewinandchewin:cheesy_pasta",
		"brewinandchewin:cocoa_fudge",
		"brewinandchewin:horror_lasagna",
		"brewinandchewin:jerky",
		"brewinandchewin:kimchi",
		"brewinandchewin:kippers",
		"brewinandchewin:scarlet_pierogi",
		"brewinandchewin:pickled_pickles",
		"brewinandchewin:pizza",
		"brewinandchewin:pizza_slice",
		"brewinandchewin:quiche",
		"brewinandchewin:quiche_slice",
		"brewinandchewin:vegetable_omelet",
		"biomeswevegone:green_apple_pie",
		"biomeswevegone:blueberry_pie",
		"cobblemon:candied_apple",
		"cobblemon:candied_berry",
		"cobblemon:leftovers",
		"cobblemon:sinister_tea",
		"cobblemon:vivichoke_dip",
		"create:blaze_cake",
		"create:blaze_cake_base",
		"create:bar_of_chocolate",
		"create:chocolate_glazed_berries",
		"create_bic_bit:chocolate_glazed_stroopwafel",
		"create_bic_bit:churros",
		"create_bic_bit:coated_churros",
		"create_bic_bit:wrapped_stroopwafel",
		"create_bic_bit:wrapped_chocolate_glazed_stroopwafel",
		"create_bic_bit:wrapped_churros",
		"create_bic_bit:wrapped_coated_churros",
		"create_bic_bit:raw_fries",
		"create_bic_bit:raw_churros",
		"create_bic_bit:stamppot_bowl",
		"create_bic_bit:stroopwafel",
		"create_deepfried:berliner",
		"create_deepfried:blooming_onion",
		"create_deepfried:chicken_nuggets",
		"create_deepfried:chocolate_filled_berliner",
		"create_deepfried:coated_chocolate_berliner",
		"create_deepfried:coated_honey_berliner",
		"create_deepfried:deepfried_chocolate_bar",
		"create_deepfried:glow_berry_chocolate_glazed_donut",
		"create_deepfried:glow_berry_honey_glazed_donut",
		"create_deepfried:honey_filled_berliner",
		"create_deepfried:honey_glazed_donut",
		"create_deepfried:lava_chicken",
		"create_deepfried:onion_rings",
		"create_deepfried:raw_chicken_nuggets",
		"create_deepfried:raw_onion_rings",
		"create_deepfried:raw_springroll",
		"create_deepfried:raw_tempura",
		"create_deepfried:sweet_berry_chocolate_glazed_donut",
		"create_deepfried:sweet_berry_honey_glazed_donut",
		"farmersdelight:apple_pie",
		"farmersdelight:apple_pie_slice",
		"farmersdelight:cake_slice",
		"farmersdelight:chocolate_pie",
		"farmersdelight:chocolate_pie_slice",
		"farmersdelight:dog_food",
		"farmersdelight:ham",
		"farmersdelight:honey_glazed_ham",
		"farmersdelight:honey_glazed_ham_block",
		"farmersdelight:pie_crust",
		"farmersdelight:shepherds_pie_block",
		"farmersdelight:shepherds_pie",
		"farmersdelight:smoked_ham",
		"farmersdelight:sweet_berry_cheesecake",
		"farmersdelight:sweet_berry_cheesecake_slice",
		"farmersdelight:raw_pasta",
		"farmersdelight:roast_chicken",
		"mega_showdown:max_honey",
		"minecraft:honeycomb",
		"minecraft:honeycomb_block",
		"minecraft:pumpkin_pie",
		"minersdelight:baked_squid",
		"minersdelight:baked_tentacles",
		"minersdelight:bat_rolls",
		"minersdelight:bowl_of_stuffed_squid",
		"minersdelight:glow_ink_pasta",
		"minersdelight:golden_nutritional_bar",
		"minersdelight:improvised_barbecue_stick",
		"minersdelight:nutritional_bar",
		"minersdelight:pasta_with_veggieballs",
		"minersdelight:plate_of_fake_meatloaf",
		"minersdelight:plate_of_glazed_arachnid_limbs",
		"minersdelight:squid_sandwich",
		"minersdelight:takoyaki",
		"minersdelight:tentacles_on_a_stick",
		"minersdelight:vegan_steak_and_potatoes",
		"minersdelight:vegan_wrap",
		"mynethersdelight:bacon-wrapped_sausage_on_a_stick",
		"mynethersdelight:bleeding_tartar",
		"mynethersdelight:breakfast_sampler",
		"mynethersdelight:crimson_stroganoff",
		"mynethersdelight:giant_takoyaki",
		"mynethersdelight:hotdog",
		"mynethersdelight:hotdog_with_mixed_salad",
		"mynethersdelight:hotdog_with_nether_salad",
		"mynethersdelight:sausage_and_potatoes",
		"mynethersdelight:scotch_eggs",
		"mynethersdelight:strider_with_grilled_fungus",
		"mynethersdelight:raw_stuffed_hoglin",
		"mynethersdelight:red_loin_on_a_stick",
    	"supplementaries:pancake",
    	"supplementaries:soap",
	)
	event.add("bubble_cobble:sounds/grass_crunchy",
		"arts_and_crafts:lotus_pistils",
		"biomeswevegone:cooked_oddion_bulb",
		"biomeswevegone:cooked_white_puffball_cap",
		"biomeswevegone:white_puffball_cap",
		"cobblemon:ability_patch",
		"cobblemon:link_cable",
		"create_bic_bit:crushed_nether_wart",
		"farmersdelight:canvas",
		"farmersdelight:cooked_rice",
		"farmersdelight:fried_rice",
		"farmersdelight:fried_egg",
		"farmersdelight:fruit_salad",
		"farmersdelight:gleaming_salad",
		"farmersdelight:horse_feed",
		"farmersdelight:mushroom_rice",
		"farmersdelight:rotten_tomato",
		"farmersdelight:tree_bark",
		"herbalbrews:dried_black_tea",
		"herbalbrews:dried_green_tea",
		"herbalbrews:dried_oolong_tea",
		"herbalbrews:lavender_blossom",  // Better than nothing...
		"minecraft:baked_potato",
		"minecraft:dried_kelp",
		"minecraft:feather", // Better than nothing...
		"minecraft:firework_star",
		"minecraft:glow_ink_sac", // Better than nothing...
		"minecraft:ink_sac", // Better than nothing...
		"minecraft:phantom_membrane", // Better than nothing...
		"minecraft:string", // Better than nothing...
		"minecraft:sugar",
		"minecraft:poisonous_potato",
		"minersdelight:bat_wing",
		"minersdelight:smoked_bat_wing",
    	"mynethersdelight:dried_ghast_with_milk",
    	"mynethersdelight:fries_ghasta",
    	"mynethersdelight:ghasmati",
    	"mynethersdelight:ghast_salad",
		"mynethersdelight:strider_egg",
		"relics:cooked_meatball", // Better than nothing...
		"relics:raw_meatball", // Better than nothing...
		"undergroundworlds:jungle_spores",
	)
	event.add("bubble_cobble:sounds/glass_frozen",
		"brewinandchewin:apple_jelly",
		"brewinandchewin:glow_berry_marmalade",
		"brewinandchewin:sweet_berry_jam",
		"cobblemon:never_melt_ice",
		"farmersdelight:glow_berry_custard",
		"farmersdelight:melon_popsicle",
		"mowziesmobs:ice_crystal",
		"mynethersdelight:tear_popsicle",
		"undergroundworlds:freezing_axe",
		"undergroundworlds:freezing_hoe",
		"undergroundworlds:freezing_pickaxe",
		"undergroundworlds:freezing_shovel",
		"undergroundworlds:freezing_sword",
		"undergroundworlds:frozen_core",
	)
	event.add("bubble_cobble:sounds/glass_hollow",
		"bits_n_bobs:headlamp",
		"bits_n_bobs:large_nixie_tube",
		"bits_n_bobs:lightbulb",
		"bits_n_bobs:nixie_board",
    	"herbalbrews:jug",
		"mega_showdown:adrenaline_orb",
		"minecraft:ender_pearl",
		"minecraft:ender_eye",
		"minecraft:glass_bottle",
		"relics:cut_glass_boot",
	)
	event.add("bubble_cobble:sounds/spicy_food",
		"minersdelight:rock_soup_cup",
		"minersdelight:spicy_hoglin_stew_cup",
		"minersdelight:spicy_noodle_soup_cup",
		"mynethersdelight:bullet_pepper",
		"mynethersdelight:burnt_roll",
		"mynethersdelight:chilidog",
		"mynethersdelight:deviled_egg",
		"mynethersdelight:fried_hoglin_chop",
		"mynethersdelight:hot_wings",
		"mynethersdelight:hot_cream_cone",
		"mynethersdelight:magma_cake_slice",
		"mynethersdelight:sizzling_pudding",
		"mynethersdelight:spicy_curry",
		"mynethersdelight:spicy_hoglin_stew",
		"mynethersdelight:spicy_noodle_soup",
		"mynethersdelight:stuffed_pepper",
		"mynethersdelight:spicy_skewer",
		"mynethersdelight:plate_of_ghasta_with_cream",
		"mynethersdelight:rock_soup"
	)
	event.add("bubble_cobble:sounds/discs",
		"#c:music_discs",
		"#mega_showdown:silvally_memory",
		"cobblemon:technical_machine",
	)
	event.add("bubble_cobble:sounds/fangs",
		"cobblemon:deep_sea_tooth",
		"cobblemon:dragon_fang",
		"cobblemon:quick_claw",
		"cobblemon:razor_fang",
		"cobblemon:razor_claw",
		"cobblemon:sharp_beak",
		"cobblemon:shed_shell",
		"crittersandcompanions:pearl",
		"mowziesmobs:naga_fang",
		"mowziesmobs:naga_fang_dagger",
		"mynethersdelight:strider_rock",
		"relics:pet_bone",
		"undergroundworlds:spider_fang"
	)
	event.add("bubble_cobble:sounds/spawn_eggs", /spawn_egg$/)

	if (Platform.isLoaded("crittersandcompanions")) {
		event.add("bubble_cobble:sounds/grass_crunchy", "crittersandcompanions:silk")
		event.add("bubble_cobble:sounds/sticky_sturdy", "crittersandcompanions:koi_fish")
		event.add("more_sounds:equipment", /^crittersandcompanions:.*dragonfly_armor/)
	}

	if (Platform.isLoaded("vanillabackport")) {
		event.add("more_sounds:leather_things", "#minecraft:bundles", "#minecraft:harnesses")
		event.add("bubble_cobble:sounds/sticky_sturdy", "minecraft:resin_brick")
	}

	if (Platform.isLoaded("quark")) {
		event.add("more_sounds:magic_items", "quark:smithing_template_rune")
		event.add("more_sounds:dark_magic", "quark:monster_box", "quark:soul_bead")
		event.add("more_sounds:filled_bottles", "quark:bottled_cloud")
		event.add("more_sounds:leather_things", "quark:forgotten_hat", "quark:seed_pouch")
		event.add("more_sounds:netherite_equip", "quark:flamerang")
		event.add("more_sounds:wooden", /^quark:egg_parrot/, "quark:pickarang") // TODO: Parrot Eggs should use egg sound.
		event.add("bubble_cobble:sounds/glass_frozen", "quark:diamond_heart") // Better than nothing...
		event.add("bubble_cobble:sounds/grass_crunchy", "quark:moss_paste", "quark:pathfinders_quill")
	}

	if (Platform.isLoaded("subterrous")) {
		event.add("bubble_cobble:sounds/sticky_sturdy", "subterrous:marl_ball")
		event.add("more_sounds:wet", "subterrous:sparkgel")
	}
})
