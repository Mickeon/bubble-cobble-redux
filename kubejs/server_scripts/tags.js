// priority: 10

ServerEvents.tags("item", event => {
	// Accidental omissions from the mod creators.
	// Some of these mods add them in the block tags, but not the item tags.
	event.add("minecraft:rails", "create:controller_rail") // Reported: https://github.com/Creators-of-Create/Create/pull/9685
	event.add("c:buckets",
		"biomesoplenty:blood_bucket", "biomesoplenty:liquid_null_bucket", // Reported: https://github.com/Glitchfiend/BiomesOPlenty/issues/2440.
		"sophisticatedcore:xp_bucket", // Reported: http://github.com/P3pp3rF1y/SophisticatedCore/issues/449.
	)
	event.add("c:drinks", "biomeswevegone:frost_amber_bottle")
	event.add("c:drinks/juice", "biomeswevegone:aloe_vera_juice")
	event.add("c:ice", "#biomeswevegone:black_ice", "#biomeswevegone:borealis_ice") // Not a typical common tag, cannot report. Used for Create Bitterballen.
	event.add("supplementaries:statue_swords", "#minecraft:swords", "#minecraft:spears")
	event.add("cobblemon:water_stone_ores", "mega_showdown:mega_meteorid_water_ore") // Reported: https://github.com/yajatkaul/CobblemonMegaShowdown/issues/144
	event.add("cobblemon:dawn_stone_ores", "mega_showdown:mega_meteorid_dawn_ore")
	event.add("cobblemon:dusk_stone_ores", "mega_showdown:mega_meteorid_dusk_ore")
	event.add("cobblemon:fire_stone_ores", "mega_showdown:mega_meteorid_fire_ore")
	event.add("cobblemon:ice_stone_ores", "mega_showdown:mega_meteorid_ice_ore")
	event.add("cobblemon:leaf_stone_ores", "mega_showdown:mega_meteorid_leaf_ore")
	event.add("cobblemon:moon_stone_ores", "mega_showdown:mega_meteorid_moon_ore")
	event.add("cobblemon:shiny_stone_ores", "mega_showdown:mega_meteorid_shiny_ore")
	event.add("cobblemon:sun_stone_ores", "mega_showdown:mega_meteorid_sun_ore")
	event.add("cobblemon:thunder_stone_ores", "mega_showdown:mega_meteorid_thunder_ore")
	event.add("c:tools/spear", "#minecraft:spears") // Reported on Backported Spears, but marked as "Won't fix:  https://github.com/Unknowneth/Backported-Spears/issues/60. Vanilla Backport also doesn't add it".
	event.add("mega_showdown:mega_stone", /^zamega:/).remove("zamega:ange") // TODO: Report this.
	event.add("c:ores", "#cobblemonraiddens:raidite_ores") // Reported: https://github.com/necro50n3/cobblemon-raiddens/issues/73.
	event.add("c:ores_in_ground/stone", "cobblemonraiddens:raidite_ore") // Reported: https://github.com/necro50n3/cobblemon-raiddens/issues/73.
	event.add("c:ores_in_ground/deepslate", "cobblemonraiddens:deepslate_raidite_ore") // Reported: https://github.com/necro50n3/cobblemon-raiddens/issues/73.
	event.add("c:loom_patterns", "sleep_tight:moon_banner_pattern") // https://github.com/MehVahdJukaar/sleep_tight/issues/156
	event.add("c:foods/fruit", "yungscavebiomes:prickly_peach", "biomeswevegone:vetal") // Reported one of the two: https://github.com/YUNG-GANG/YUNGs-Mods/issues/243.
	event.add("minecraft:horse_food","biomeswevegone:vetal") // TODO: Report this?

	// More compatibility.
	event.add("c:tool/knives", "mowziesmobs:naga_fang_dagger")
	event.add("cobblemon:held/leaves_leftovers", "biomeswevegone:green_apple", "biomeswevegone:vetal")
	event.add("cobblemon:held/visibility/hat", "farmersdelight:skillet", "#supplementaries:flags")
	event.add("cobblemon:pokedex_screen", "mowziesmobs:glowing_jelly")
	event.add("farmersdelight:enchantable/knife", "mowziesmobs:naga_fang_dagger")

	// Makes sense.
	event.add("c:eggs", "undergroundworlds:spider_egg", "sleep_tight:bedbug_eggs")
	event.add("c:mushrooms", "ribbits:toadstool") // No, it doesn't make sense?
	event.add("create:pulpifiable", "biomeswevegone:shrub", "biomeswevegone:firecracker_flower_bush", "cobblemon:medicinal_leek")
	event.add("create:blaze_burner_fuel/regular", "cobblemon:charcoal_stick", "cobblemon:fire_stone", "mega_showdown:fire_tera_shard", "mynethersdelight:bullet_pepper", "mynethersdelight:pepper_powder" )
	event.add("create:blaze_burner_fuel/special", "cobblemon:fire_gem", "cobblemon:fire_stone_block", "cobblemon:flame_orb", "mega_showdown:firium_z",
		"mynethersdelight:chilidog", "mynethersdelight:hot_cream", "mynethersdelight:hot_cream_cone",
		"mynethersdelight:spicy_hoglin_stew", "mynethersdelight:hot_wings", "mynethersdelight:hot_wings_bucket",
		"mynethersdelight:spicy_curry", "mynethersdelight:rock_soup", "minersdelight:rock_soup_cup",
		"minersdelight:spicy_hoglin_stew_cup", "minersdelight:spicy_noodle_soup_cup", "mynethersdelight:fried_hoglin_chop",
		"mynethersdelight:spicy_noodle_soup", "mynethersdelight:plate_of_ghasta_with_cream",
		"mynethersdelight:magma_cake_slice", "mynethersdelight:magma_cake_block", "mynethersdelight:blazier"
	)
	event.add("amendments:sets_on_fire", "#create:blaze_burner_fuel/special",
		"minecraft:campfire", "minecraft:soul_campfire", "minecraft:lava_bucket", "supplementaries:fire_pit",
		"biomesoplenty:burning_blossom", "cobblemon:fire_stone", "mega_showdown:fire_tera_shard",
		"mynethersdelight:bullet_pepper", "mynethersdelight:pepper_powder", "mynethersdelight:powdery_torch"
	)

	// Shared in a bunch of places.
	event.add("bubble_cobble:lanterns", "minecraft:lantern", "minecraft:soul_lantern", "ribbits:swamp_lantern", "supplementaries:redstone_lantern", "#biomeswevegone:glow_bottle")
	event.add("bubble_cobble:pokenavs", "#cobblenav:pokenav", "cobblenav:pokenav_item_gholdengo", "cobblenav:pokenav_item_wanderer")

	event.add("bubble_cobble:emi/chest_loot_icon","minecraft:chest", "minecraft:barrel", "lootr:lootr_barrel", "lootr:lootr_chest", "lootr:lootr_shulker", "lootr:decorated_pot", "lootrmon:gilded_chest", "cobblemonraiddens:raid_pouch")
	event.add("bubble_cobble:emi/block_drops_icon", "#c:ore_rates/singular")

	// We reserve Accessories for Mega Showdown, and use Curios for Backpacks/Artifacts.
	event.removeAll("accessories:back")
	event.removeAll("accessories:hat")
	event.removeAll("accessories:necklace")
	event.removeAll("accessories:hand")
	event.removeAll("accessories:belt")
	event.removeAll("accessories:shoes")
	event.removeAll("accessories:charm")

	event.add("curios:back", "#supplementaries:sacks")

	// Allow more tools to ride Chain Conveyors, as not everyone has a Wrench in hand.
	event.add("create:chain_rideable", "#minecraft:pickaxes", "#minecraft:hoes")

	// Note that these also require specific definitions in the `seasonings` data folder.
	event.add("cobblemon:recipe_filters/tea_seasoning",
		"arts_and_crafts:bleachdew",
		"create:builders_tea",
		"farmersdelight:hot_cocoa",
		"farmersdelight:milk_bottle",
		"bubble_cobble:blue_mascot_cat",
		"minersdelight:milk_cup",
		"supplementaries:soap",
	)
	event.add("cobblemon:recipe_filters/nutrition_seasoning",
		"arts_and_crafts:bleachdew",
		"supplementaries:soap",
		"brewinandchewin:apple_jelly",
		"brewinandchewin:glow_berry_marmalade",
		"brewinandchewin:sweet_berry_jam",
	)

	if (Platform.isLoaded("urban_decor")) {
		// Nitpicky omissions.
		event.add("c:nuggets", "urban_decor:stainless_steel_nugget")
		event.add("c:ingots", "urban_decor:stainless_steel_ingot")
	}

	if (Platform.isLoaded("crittersandcompanions")) {
		event.add("c:foods", "crittersandcompanions:koi_fish")
		event.add("c:foods/safe_raw_fish", "crittersandcompanions:koi_fish")
		event.add("c:buckets/entity_water", "crittersandcompanions:koi_fish_bucket", "crittersandcompanions:sea_bunny_bucket", "crittersandcompanions:dumbo_octopus_bucket")
		event.add("crittersandcompanions:ferret_food", "#c:foods/raw_chicken")
		event.add("crittersandcompanions:ferret_tempt_items", "#c:foods/raw_meat")
		event.add("crittersandcompanions:sea_bunny_food", "minecraft:seagrass")
		event.add("crittersandcompanions:sea_bunny_tempt_items", "#crittersandcompanions:sea_bunny_food")
		event.add("crittersandcompanions:dragonfly_food", "crittersandcompanions:dragonfly_wing")
		event.add("crittersandcompanions:dragonfly_tempt_items", "#crittersandcompanions:dragonfly_food")
		event.add("crittersandcompanions:red_panda_tempt_items", "#c:foods/berry")
		event.add("crittersandcompanions:stag_beetle_tempt_items", "#c:foods/berry")
		event.add("crittersandcompanions:snail_food", "#c:foods/cabbage", "#cobblemon:mint_leaves", "herbalbrews:yerba_mate_leaf", "herbalbrews:rooibos_leaf", "biomeswevegone:leaf_pile")
		event.add("crittersandcompanions:snail_tempt_items", "#crittersandcompanions:snail_food")
	}

	if (Platform.isLoaded("connectiblechains")) {
		event.add("connectiblechains:hangable_items", "#bubble_cobble:lanterns", "urban_decor:stainless_steel_lantern", "urban_decor:stainless_steel_soul_lantern")
		event.add("connectiblechains:catenary_items", "biomesoplenty:spanish_moss", "biomesoplenty:webbing", "biomeswevegone:skyris_vine", "minecraft:twisting_vines", "minecraft:weeping_vines")
	}

	if (Platform.isLoaded("vanillabackport")) {
		event.add("amendments:sets_on_fire", "minecraft:copper_torch")
		event.add("bubble_cobble:lanterns", "#minecraft:lanterns") // For Copper Lanterns.
		event.add("c:buckets", "minecraft:sulfur_cube_bucket") // TODO: Report this.

		event.add("minecraft:happy_ghast_food", "minecraft:snow_block", "minecraft:snow", "cobblemon:ice_gem", "cobblemon:ice_gem_cluster", "cobblemon:ice_stone") // Funny.
		event.add("minecraft:happy_ghast_tempt_items", "snowyspirit:snow_globe", "minecraft:powder_snow_bucket", "minersdelight:powder_snow_cup")
		event.add("minecraft:nautilus_bucket_food", "create_bic_bit:herring_bucket")
		event.add("minecraft:sulfur_cube_food", "mowziesmobs:glowing_jelly", "minecraft:sulfur_spike")
		event.add("minecraft:zombie_horse_food", "ribbits:toadstool", "ribbits:red_toadstool", "minecraft:red_mushroom_block", "farmersdelight:red_mushroom_colony")
		event.add("minecraft:disables_waypoint_tracking", "cobblemon:covert_cloak", "create:cardboard_helmet")
		if (Platform.isLoaded("crittersandcompanions")) {
			event.add("minecraft:nautilus_bucket_food",  "crittersandcompanions:koi_fish_bucket", "crittersandcompanions:sea_bunny_bucket", "crittersandcompanions:dumbo_octopus_bucket")
		}
	}
	if (Platform.isLoaded("fieldguide")) {
		event.add("fieldguide:blacklisted",
			"create_bic_bit:raw_bitterballen", "create_bic_bit:raw_cheese_souffle", "create_bic_bit:raw_churros", "create_bic_bit:raw_eggball", "create_bic_bit:raw_fries", "create_bic_bit:raw_frikandel", "create_bic_bit:raw_herring", "create_bic_bit:raw_kroket",
			"create_deepfried:raw_arancini", "create_deepfried:raw_chicken_nuggets", "create_deepfried:raw_corn_dog", "create_deepfried:raw_donut", "create_deepfried:raw_onion_rings", "create_deepfried:raw_panzerotto", "create_deepfried:raw_springroll", "create_deepfried:raw_tempura",
			"farmersdelight:bacon", "farmersdelight:cabbage_leaf", "farmersdelight:chicken_cuts", "farmersdelight:cod_slice", "farmersdelight:minced_beef", "farmersdelight:mutton_chops", "farmersdelight:pie_crust", "farmersdelight:raw_pasta", "farmersdelight:salmon_slice", "farmersdelight:wheat_dough",
			"herbalbrews:coffee_beans", "herbalbrews:dried_black_tea", "herbalbrews:dried_green_tea", "herbalbrews:dried_oolong_tea", "herbalbrews:rooibos_leaf", "herbalbrews:tea_blossom", "herbalbrews:yerba_mate_leaf",
			"minecraft:beef", "minecraft:chicken", "minecraft:cod", "minecraft:mutton", "minecraft:porkchop", "minecraft:rabbit", "minecraft:salmon",
			"minersdelight:arthropod", "minersdelight:bat_wing", "minersdelight:tentacles",
			"mynethersdelight:ghast_dough", "mynethersdelight:ghast_sourdough", "mynethersdelight:ghasta", "mynethersdelight:hoglin_loin", "mynethersdelight:hoglin_sausage",
			"quark:crab_leg",
			"relics:raw_meatball",
		)
	}
	if (Platform.isLoaded("subterrous")) {
		let gem_torches = ["subterrous:amethyst_torch", "subterrous:citrine_torch", "subterrous:quartz_torch", "subterrous:emerald_torch", "subterrous:lapis_torch", "subterrous:diamond_torch"]

		event.add("amendments:sets_on_fire", gem_torches)
		event.add("bubble_cobble:always_keep_on_death", "#subterrous:ledgers", "subterrous:transponder_compass", "subterrous:stopwatch")
		event.add("bubble_cobble:lanterns", "subterrous:redstone_lantern")
		event.add("cobblemon:held/visibility/hat", "subterrous:citrine_spectacles", "subterrous:yellow_azalea_crown", "subterrous:pink_azalea_crown", "subterrous:white_azalea_crown")
		if (Platform.isLoaded("connectiblechains")) {
			event.add("connectiblechains:hangable_items", "subterrous:redstone_lantern")
		}
		if (Platform.isLoaded("quark")) {
			event.add("quark:shiba_lights", "subterrous:redstone_lantern", gem_torches)
		}
	}

	if (Platform.isLoaded("idas")) {
		event.removeAll("minecraft:music_discs") // This tag does not exist since 1.21.1. This should be reported.
		event.add("c:music_discs", "idas:music_disc_slither", "idas:music_disc_calidum")
		if (Platform.isLoaded("integrated_stronghold")) {
			event.add("c:music_discs", "integrated_stronghold:music_disc_sight", "integrated_stronghold:music_disc_forlorn")
		}
	}
})

ServerEvents.tags("block", event => {
	// Accidental omissions from the mod creators.
	// event.add("create:single_block_inventories", "supplementaries:sack", "supplementaries:safe", "supplementaries:pulley_block") // Doesn't seem to be useful for us?
	event.add("minecraft:combination_step_sound_blocks",
		"#bubble_cobble:coinstacks",
		"#snowyspirit:gumdrops",
		"yungscavebiomes:ice_sheet" // Reported: https://github.com/YUNG-GANG/YUNGs-Mods/issues/244.
	)
	event.add("create:brittle", // Allows these blocks to be assembled/unassembled in contraptions without destroying themselves.
		"biomeswevegone:olive_moss_carpet", "biomeswevegone:olive_moss_sprouts",
		"cobblemon:cleanse_tag", "cobblemon:spell_tag", "cobblemon:weakness_policy", "cobblemon:blunder_policy",
	)

	// Other omissions that make sense.
	event.add("create:windmill_sails", "#supplementaries:flags")
	// event.add("create:fan_transparent", "supplementaries:wind_vane", "supplementaries:gold_bars", "supplementaries:globe", "supplementaries:globe_sepia", "cobblemon:water_stone_block", "cobblemon:fire_stone_block") // Fun.
	event.add("create:fan_transparent", "cobblemon:water_stone_block", "cobblemon:fire_stone_block") // Fun.
	event.add("create:fan_processing_catalysts/splashing", "cobblemon:water_stone_block")
	event.add("create:fan_processing_catalysts/smoking", "cobblemon:campfire")
	event.add("create:fan_processing_catalysts/blasting", "mynethersdelight:magma_cake_block", "cobblemon:fire_stone_block")
	event.add("amendments:stairs_carpets", "#bubble_cobble:coinstacks", "cobblemon:tatami_mat", "minecraft:snow", "supplementaries:ash")
	event.add("amendments:bubble_column_passable", "#create:fan_transparent")
	event.add("artifacts:rooted_boots_grass", "biomeswevegone:olive_moss_block", "biomeswevegone:olive_moss_carpet")
	event.add("cobblemon:natural", "biomeswevegone:olive_moss_carpet")


	event.add("c:relocation_not_supported",	"immersive_furniture:furniture_proxy", "immersive_furniture:furniture_entity")

	event.add("farmersdelight:heat_sources", "#toughasnails:heating_blocks") // Biomes o' Plenty fills this tag up.
	event.add("bubble_cobble:very_hot", "#farmersdelight:heat_sources")
	event.add("supplementaries:lights_gunpowder", "#bubble_cobble:very_hot") // This has weird consequences (e.g. Campfire lights up Gunpowder)
	event.add("create:passive_boiler_heaters", "#bubble_cobble:very_hot")
	event.add("minecraft:strider_warm_blocks", "#bubble_cobble:very_hot")
	event.add("bubble_cobble:very_cold", "#biomeswevegone:black_ice", "#biomeswevegone:borealis_ice", "minecraft:frosted_ice", "cobblemon:ice_stone_block", "yungscavebiomes:rare_ice", /^undergroundworlds:ice_/, "yungscavebiomes:frost_lily", "yungscavebiomes:ice_sheet", "yungscavebiomes:icicle")
	event.add("brewinandchewin:freeze_sources", "#bubble_cobble:very_cold")

	// Normally these can't be chopped, yet they essentially make up some trees.
	event.add("treechop:leaves_like", "#c:storage_blocks/allium")

	// Makes the items that drop from these fall straight instead of scattering.
	event.add("drizzleproof:static_blocks", "#c:ropes")

	// Allow Gravestones to replace way more blocks than defined normally.
	if (Platform.isLoaded("gravestone")) {
		event.add("gravestone:grave_replaceable", "#minecraft:replaceable", "#minecraft:replaceable_by_trees", "#c:ropes")
	}

	event.add("create:copycat_allow", "minecraft:beehive", "minecraft:bee_nest", "supplementaries:speaker_block", "supplementaries:notice_board", "supplementaries:turn_table")

	if (Platform.isLoaded("connectiblechains")) {
		event.add("connectiblechains:chain_connectible", /_bars$/, "#minecraft:lightning_rods")
	}

	if (Platform.isLoaded("urban_decor")) {
		event.add("amendments:stairs_carpets", /^urban_decor:.*_towel$/)
		event.add("create:brittle", /^urban_decor:.*(piano|grandfather_clock|picture_frame|plastic_lights)/, "urban_decor:vending_machine", "urban_decor:foldable_sign")
		event.add("create:fan_transparent", "urban_decor:stainless_steel_bars", "urban_decor:stainless_steel_fence", "urban_decor:plastic_chair", "urban_decor:radiator")
		event.add("minecraft:combination_step_sound_blocks", /^urban_decor:.*_towel$/) // Reported: https://github.com/Yirmiri/Urban-Decor/issues/6
		event.add("minecraft:doors", "urban_decor:stainless_steel_door") // Reported: https://github.com/Yirmiri/Urban-Decor/issues/8.
		event.add("minecraft:trapdoors", "urban_decor:stainless_steel_trapdoor")
	}

	if (Platform.isLoaded("offgrid")) {
		event.add("offgrid:blockloggable",
			"#arts_and_crafts:paintable/plaster",
			"urban_decor:bathtub",
			"urban_decor:dark_bathtub",
		)
		event.add("offgrid:can_blocklog",
			"supplementaries:stick",
			"supplementaries:blaze_rod",
			"supplementaries:breeze_rod",
			"supplementaries:wicker_fence",
			"urban_decor:steel_pipe",
		)

		event.add("bubble_cobble:offgrid/carpet_like",
			"#bubble_cobble:coinstacks",
			"#cobblemon:mint_leaf_litters",
			/^urban_decor:.*_towel$/,
			"cobblemon:tatami_mat",
		)
		event.add("bubble_cobble:offgrid/wall_torch_like",
			"#cobblemon:plaques",
			"cobblemon:cleanse_tag",
			"cobblemon:spell_tag",
			"cobblemon:blunder_policy",
			"cobblemon:weakness_policy",
			"cobblemon:ring_target",
			/^urban_decor:.*picture_frame/, // Only works for wall versions for some reason.
			/^urban_decor:towel_bar/,
			"urban_decor:toilet_paper",
			"urban_decor:wall_clock",
			"urban_decor:wall_satellite_dish",
			"urban_decor:shower",
			"urban_decor:radiator",

			// "urban_decor:faucet", // Does not work.
			// "urban_decor:wall_microwave", // Does not work properly.
		)
		event.add("offgrid:can_overlay",
			"#bubble_cobble:offgrid/carpet_like",
			"#bubble_cobble:offgrid/wall_torch_like",

			"#biomeswevegone:glow_bottle",

			"#cobblemon:campfire_pots",
			"cobblemon:poke_cake",

			"cobblemon:antidote",
			"cobblemon:awakening",
			"cobblemon:bright_powder",
			"cobblemon:burn_heal",
			"cobblemon:calcium",
			"cobblemon:carbos",
			"cobblemon:chipped_pot",
			"cobblemon:cracked_pot",
			"cobblemon:damp_rock",
			"cobblemon:destiny_knot",
			"cobblemon:dire_hit",
			"cobblemon:dubious_disc",
			"cobblemon:electirizer",
			"cobblemon:elixir",
			"cobblemon:ether",
			"cobblemon:flame_orb",
			"cobblemon:full_heal",
			"cobblemon:full_restore",
			"cobblemon:galarica_cuff",
			"cobblemon:galarica_wreath",
			"cobblemon:guard_spec",
			"cobblemon:heat_rock",
			"cobblemon:hp_up",
			"cobblemon:hyper_potion",
			"cobblemon:ice_heal",
			"cobblemon:icy_rock",
			"cobblemon:iron",
			"cobblemon:iron_ball",
			"cobblemon:kings_rock",
			"cobblemon:life_orb",
			"cobblemon:light_ball",
			"cobblemon:loaded_dice",
			"cobblemon:luminous_moss",
			"cobblemon:magmarizer",
			"cobblemon:magnet",
			"cobblemon:masterpiece_teacup",
			"cobblemon:max_elixir",
			"cobblemon:max_ether",
			"cobblemon:max_potion",
			"cobblemon:medicinal_brew",
			"cobblemon:metal_coat",
			"cobblemon:metal_powder",
			"cobblemon:moomoo_milk",
			"cobblemon:never_melt_ice",
			"cobblemon:paralyze_heal",
			"cobblemon:potion",
			"cobblemon:pp_max",
			"cobblemon:pp_up",
			"cobblemon:protein",
			"cobblemon:quick_powder",
			"cobblemon:relic_coin_pouch",
			"cobblemon:sachet",
			"cobblemon:scope_lens",
			"cobblemon:smoke_ball",
			"cobblemon:smooth_rock",
			"cobblemon:soft_sand",
			"cobblemon:super_potion",
			"cobblemon:terrain_extender",
			"cobblemon:throat_spray",
			"cobblemon:toxic_orb",
			"cobblemon:unremarkable_teacup",
			"cobblemon:upgrade",
			"cobblemon:wide_lens",
			"cobblemon:x_accuracy",
			"cobblemon:x_attack",
			"cobblemon:x_defence",
			"cobblemon:x_special_attack",
			"cobblemon:x_special_defence",
			"cobblemon:x_speed",
			"cobblemon:zinc",
			"cobblemon:zoom_lens",

			"#farmersdelight:feasts", // To also include other, non-Farmer's Delight feasts.
			"mynethersdelight:powdery_torch",
			"snowyspirit:snow_globe",

			"urban_decor:stove",
			"urban_decor:doll",
			"urban_decor:cash_register",
			"urban_decor:dark_cash_register",
			"urban_decor:stapler",
			"urban_decor:trash_can",
			"urban_decor:satellite_dish",
			"urban_decor:turbine",
			"urban_decor:air_conditioner",
			"urban_decor:desk_fan",
			"urban_decor:toaster",

			// "bits_n_bobs:headlamp", // Crashes the game, can't join world.
			// "displaydelight:plated_cabbage_rolls", // Technically works, but Display Delight does some mendling.
			// "urban_decor:sewing_machine", // Does not work properly.
			// "urban_decor:microwave", // Does not work porperly.
		)
		event.add("offgrid:layers",
			"#bubble_cobble:offgrid/carpet_like",
		)
		event.add("offgrid:facing_attaching",
			"#bubble_cobble:offgrid/wall_torch_like",
			"mynethersdelight:wall_powdery_torch",
		)
	}

	if (Platform.isLoaded("cozycafe")) {
		event.add("cozycafe:cleans_dishes", "amendments:dye_cauldron", "amendments:liquid_cauldron", "cobblemon:water_stone_block", "supplementaries:soap_block", "urban_decor:sink", "urban_decor:dark_sink", "urban_decor:faucet", "urban_decor:shower")
	}

	if (Platform.isLoaded("vanillabackport")) {
		event.add("artifacts:rooted_boots_grass", "minecraft:pale_moss_block", "minecraft:pale_moss_carpet")
		event.add("create:brittle", "minecraft:pale_moss_carpet")
		event.add("create:fan_transparent", /^minecraft:.*copper_(bars|trapdoor)$/)
		event.add("create:tree_attachment", "minecraft:pale_moss_carpet")
		event.add("create:windmill_sails", "#minecraft:wool_slabs", "#minecraft:wool_stairs")
		event.add("cobblemon:concrete_blocks", "#minecraft:concrete_slabs", "#minecraft:concrete_stairs")
		event.add("cobblemon:natural", "minecraft:pale_moss_carpet") // Possibly an oversight from them. Pale Moss is tagged properly.
		event.add("mowziesmobs:concrete", "#minecraft:concrete_slabs", "#minecraft:concrete_stairs")
		event.add("farmersdelight:mineable/knife", "#minecraft:wool_slabs", "#minecraft:wool_stairs")
		event.add("supplementaries:un_rotatable", "minecraft:straw_bed")

		let copper_lanterns = [
			"minecraft:copper_lantern",
			"minecraft:exposed_copper_lantern",
			"minecraft:oxidized_copper_lantern",
			"minecraft:waxed_copper_lantern",
			"minecraft:waxed_exposed_copper_lantern",
			"minecraft:waxed_oxidized_copper_lantern",
			"minecraft:waxed_weathered_copper_lantern",
			"minecraft:weathered_copper_lantern"
		]
		let copper_sconces = [
			"supplementaries:copper_sconce",
			"supplementaries:exposed_copper_sconce",
			"supplementaries:oxidized_copper_sconce",
			"supplementaries:waxed_copper_sconce",
			"supplementaries:waxed_exposed_copper_sconce",
			"supplementaries:waxed_oxidized_copper_sconce",
			"supplementaries:waxed_weathered_copper_sconce",
			"supplementaries:weathered_copper_sconce",
		]
		let copper_wall_sconces = [
			"supplementaries:copper_wall_sconce",
			"supplementaries:exposed_copper_wall_sconce",
			"supplementaries:oxidized_copper_wall_sconce",
			"supplementaries:waxed_copper_wall_sconce",
			"supplementaries:waxed_exposed_copper_wall_sconce",
			"supplementaries:waxed_oxidized_copper_wall_sconce",
			"supplementaries:waxed_weathered_copper_wall_sconce",
			"supplementaries:weathered_copper_wall_sconce",
		]

		if (Platform.isLoaded("offgrid")) {
			event.add("bubble_cobble:offgrid/carpet_like", "minecraft:leaf_litter", "minecraft:wildflowers", "minecraft:pale_moss_carpet")
			event.add("bubble_cobble:offgrid/wall_torch_like", "minecraft:copper_wall_torch", "minecraft:shelf_mushroom", copper_wall_sconces)
			event.add("offgrid:can_overlay", "minecraft:copper_torch", copper_lanterns, copper_sconces)
		}
		event.add("mynethersdelight:letios_flames", "minecraft:copper_torch", "minecraft:copper_wall_torch", copper_lanterns, copper_sconces, copper_wall_sconces)
		event.add("mynethersdelight:showcase_flames", "minecraft:copper_torch", "minecraft:copper_wall_torch", copper_lanterns, copper_sconces, copper_wall_sconces)

		event.add("minecraft:speleothems", "undergroundworlds:icicle", "yungscavebiomes:icicle")
		event.add("minecraft:triggers_ambient_desert_sand_block_sounds", "biomesoplenty:orange_sand", "biomesoplenty:black_sand", "biomesoplenty:mossy_black_sand", "yungscavebiomes:ancient_sand")
		event.add("minecraft:triggers_ambient_desert_dry_vegetation_block", "biomesoplenty:orange_sand", "biomesoplenty:black_sand", "biomesoplenty:mossy_black_sand", "yungscavebiomes:ancient_sand")
		event.add("minecraft:support_override_cactus_flower", "biomeswevegone:barrel_cactus", "biomeswevegone:flowering_barrel_cactus", "farmersdelight:rich_soil_farmland")
		event.add("minecraft:causes_periodic_geyser_eruptions", "#bubble_cobble:very_hot")
		event.add("minecraft:causes_continuous_geyser_eruptions", "cobblemon:fire_stone_block")
	}

	if (Platform.isLoaded("fieldguide")) {
		event.add("fieldguide:multiblock_scan", "biomeswevegone:ironwood_glow_cherries")
	}

	if (Platform.isLoaded("subterrous")) {
		let gem_torches = [
			"subterrous:amethyst_torch", "subterrous:citrine_torch", "subterrous:quartz_torch", "subterrous:emerald_torch", "subterrous:lapis_torch", "subterrous:diamond_torch",
			"subterrous:amethyst_wall_torch", "subterrous:citrine_wall_torch", "subterrous:quartz_wall_torch", "subterrous:emerald_wall_torch", "subterrous:lapis_wall_torch", "subterrous:diamond_torch"
		]

		event.add("carryon:block_blacklist", "subterrous:calibrated_daylight_detector", "subterrous:calibrated_redstone_heart", "subterrous:citrine_rose", "subterrous:miasmer_head", "subterrous:note_channel_base", "subterrous:stochastor", ) // Non-typical block entities, they don't look carryable.
		event.add("mynethersdelight:letios_flames", gem_torches)
		event.add("mynethersdelight:showcase_flames", gem_torches)
		event.add("subterrous:redrift_passes_through", "#create:fan_transparent")
		if (Platform.isLoaded("vanillabackport")) {
			event.add("subterrous:moss_setae_plantable_on", "minecraft:pale_moss_block")
		}
	}
})

ServerEvents.tags("fluid", event => {
	event.add("create:bottomless/allow", "biomesoplenty:blood")
	event.add("create:fan_processing_catalysts/smoking", "supplementaries:lumisene")
	event.add("create:fan_processing_catalysts/haunting", "biomesoplenty:liquid_null", "biomesoplenty:flowing_liquid_null")
	event.add("sliceanddice:burning", "supplementaries:lumisene")
})

ServerEvents.tags("entity_type", event => {
	event.add("artifacts:creepers", "undergroundworlds:icy_creeper")
	event.add("create:ignore_seat", "minecraft:bee")
	event.add("minecraft:powder_snow_walkable_mobs", "biomeswevegone:bizzar") // TODO: Report this?
	event.add("passablefoliage:no_slowness", "biomeswevegone:oddion", "biomeswevegone:bizzar", "cobblemon:pokemon", "minecraft:allay", "minecraft:bee", "minecraft:cat", "minecraft:fox", "minecraft:creeper", "minecraft:ocelot", "minecraft:parrot", "minecraft:rabbit", "minecraft:silverfish", "minecraft:warden", "mowziesmobs:lantern", "sleep_tight:bedbug",  "undergroundworlds:icy_creeper", "undergroundworlds:jungle_bee")

	if (Platform.isLoaded("offgrid")) {
		event.add("offgrid:surface_attaching", "immersive_paintings:glow_graffiti", "immersive_paintings:glow_painting", "immersive_paintings:graffiti", "immersive_paintings:painting", "biomeswevegone:wreath")
	}

	if (Platform.isLoaded("crittersandcompanions")) {
		event.add("farmersdelight:dog_food_users", "crittersandcompanions:ferret")
		event.add("passablefoliage:no_slowness", "crittersandcompanions:dragonfly", "crittersandcompanions:jumping_spider", "crittersandcompanions:ladybug", "crittersandcompanions:leaf_insect", "crittersandcompanions:red_panda", "crittersandcompanions:roly_poly", "crittersandcompanions:shima_enaga", "crittersandcompanions:snail", "crittersandcompanions:stag_beetle", "crittersandcompanions:stick_bug", "crittersandcompanions:weevil")
		event.add("supplementaries:urn_spawn", "crittersandcompanions:jumping_spider")
	}

	if (Platform.isLoaded("cozycafe")) {
		event.add("passablefoliage:no_slowness", "cozycafe:customer")
	}

	if (Platform.isLoaded("fieldguide")) {
		event.add("fieldguide:blacklisted", "gravestone:player_ghost", "artifacts:mimic")
		event.add("fieldguide:passive",
			"biomeswevegone:bizzar", // It doesn't care if you attack it.
			"mowziesmobs:grottol", // It runs away from you.
		)
		if (Platform.isLoaded("cozycafe")) {
			event.add("fieldguide:blacklisted", "cozycafe:customer")
		}
	}

	if (Platform.isLoaded("vanillabackport")) {
		event.add("minecraft:followable_friendly_mobs", "cobblemon:pokemon", "supplementaries:pignata", "biomeswevegone:bizzar", "biomeswevegone:oddion", "biomeswevegone:pumpkin_warden", "cobblemon:npc", "sleep_tight:bedbug", "ribbits:ribbit")
		event.add("supplementaries:cage_catchable", "minecraft:copper_golem", "minecraft:sulfur_cube")
		event.add("supplementaries:can_dismount_boats", "minecraft:creaking")
		event.add("supplementaries:flute_pet", "minecraft:copper_golem", "minecraft:sulfur_cube", "minecraft:happy_ghast", "minecraft:nautilus", "minecraft:zombie_nautilus")
		event.add("passablefoliage:no_slowness", "minecraft:creaking")
		if (Platform.isLoaded("crittersandcompanions")) {
			event.add("minecraft:followable_friendly_mobs", "crittersandcompanions:ferret", "crittersandcompanions:red_panda", "crittersandcompanions:otter", "crittersandcompanions:dumbo_octopus", "crittersandcompanions:snail", "crittersandcompanions:sea_bunny", "crittersandcompanions:roly_poly")
		}
	}
})

ServerEvents.tags("damage_type", event => {
	event.add("minecraft:bypasses_cooldown",
		"minecraft:starve",
		"minecraft:fall", // Fixes being able to avoid fall damage by taking any amount of damage.
		"#minecraft:is_projectile", // Make multi-shot way more powerful, and projectile mobs way more dangerous.
		"#minecraft:is_explosion",
	)
})

ServerEvents.tags("enchantment", event => {
	// Doesn't really work with Quark's Matrix Enchanting unless they're also removed from the is_treasure tag.
	// event.add("minecraft:in_enchanting_table", "nova_structures:antidote", "nova_structures:traveler")

	if (Platform.isLoaded("allurement")) {
		event.add("supplementaries:galleon_treasure", "allurement:reeling", "allurement:spread_of_ailments", "allurement:vengeance")
	}
})

ServerEvents.tags("worldgen/biome", event => {
// 	event.add("kubejs:is_cherry", "minecraft:cherry_grove", "biomesoplenty:snowblossom_grove")
// 	event.add("kubejs:is_snowy_forest", "biomesoplenty:auroral_garden", "biomesoplenty:muskeg", "biomesoplenty:snowy_maple_woods") // Akin to "#cobblemon:is_snowy_forest".
// 	event.add("kubejs:is_snowy_taiga", "minecraft:grove", "minecraft:snowy_taiga", "biomesoplenty:snowy_coniferous_forest", "biomesoplenty:snowy_fir_clearing", "biomesoplenty:snowy_maple_woods") // Akin to "#cobblemon:is_snowy_taiga".
// 	event.add("kubejs:is_meadow", "minecraft:meadow", "biomesoplenty:field", "biomesoplenty:highland", "biomesoplenty:highland_moor", "biomesoplenty:rocky_shrubland", "biomesoplenty:clover_patch") // Akin to "#repurposed_structures:collections/meadows".
// 	event.add("kubejs:is_regular_forest", "minecraft:forest", "biomesoplenty:cherry_blossom_grove", "biomesoplenty:orchard", "biomesoplenty:seasonal_forest", "biomesoplenty:woodland", "old_growth_woodland") // Akin to "#repurposed_structures:collections/regular_forests".

	// Reported: https://gitlab.com/cable-mc/cobblemon/-/issues/1790
	event.add("cobblemon:is_cold", "biomesoplenty:aspen_glade")
	event.add("cobblemon:is_floral", "biomesoplenty:jacaranda_glade")
	event.add("cobblemon:is_forest", "biomesoplenty:jacaranda_glade", "biomesoplenty:aspen_glade")
	event.add("cobblemon:is_lush", "biomeswevegone:lush_stacks") // Not in the common tag because it's still an ocean, I don't want funny structures generation.
	event.add("cobblemon:is_magical", "biomesoplenty:aspen_glade")
	event.add("cobblemon:is_plains", "biomesoplenty:overgrown_greens")

	event.add("cobblemon:is_cherry_blossom", "biomesoplenty:snowblossom_grove")
	event.add("cobblemon:nether/is_forest", "#c:is_nether_forest")
	event.add("cobblemon:has_block/flowering_azalea_leaves", "biomeswevegone:lush_stacks")

	event.add("c:is_dead", "biomeswevegone:pale_bog")
	event.add("c:is_floral", "biomesoplenty:lavender_field", "biomesoplenty:orchard", "biomesoplenty:lush_savanna")
	event.add("c:is_spooky", "biomeswevegone:pale_bog")

	event.add("mss:has_structure/cherry_biomes", "biomesoplenty:snowblossom_grove")
	event.add("mvs:primary_wood_type/cherry", "biomesoplenty:snowblossom_grove")

	event.add("yungsextras:has_structure/desert_decorations", "#c:is_desert") // TODO: Report this. These tags only contain #forge:is_desert.
	event.add("yungsextras:has_structure/swamp_structures", "#c:is_swamp")
	event.add("yungsextras:has_structure/vanilla_desert_well", "#c:is_desert")

	event.add("repurposed_structures:collections/caves", "#c:is_cave") // TODO: Report this. Possible typo. The tag contains #c:is_caves on its own.
	event.add("repurposed_structures:collections/taigas", "#biomeswevegone:taiga") // Maybe not using minecraft:is_taiga is intentional, as it's too encompassing?

	// There's got to be a bunch of biomes to fill here...
	event.add("nova_structures:collections/birch_forests", "#c:is_birch_forest")
	event.add("nova_structures:collections/caves", "#c:is_cave") // TODO: Report this?
	event.add("nova_structures:collections/cherry_forests", "biomesoplenty:snowblossom_grove")
	event.add("nova_structures:collections/floral", "#c:is_floral") // TODO: Report this?
	event.add("nova_structures:collections/giant_taigas", "biomeswevegone:redwood_thicket")
	event.add("nova_structures:collections/giant_trees", "biomeswevegone:cika_woods", "biomeswevegone:coniferous_forest", "biomeswevegone:frosted_coniferous_forest", "biomeswevegone:ebony_woods", "biomeswevegone:orchard", "biomeswevegone:redwood_thicket", "biomeswevegone:tropical_rainforest")
	event.add("nova_structures:collections/mountains", "#c:is_mountain")
	event.add("nova_structures:collections/regular_forests", "biomeswevegone:orchard", "biomeswevegone:sakura_grove")
	event.add("nova_structures:collections/spooky_forests", "biomeswevegone:ebony_woods")
	event.add("nova_structures:collections/snowy_forests", "biomesoplenty:snowblossom_grove", "biomesoplenty:auroral_garden", "biomeswevegone:frosted_coniferous_forest", "biomeswevegone:frosted_taiga")
	event.add("nova_structures:collections/snowy_structures", "biomesoplenty:snowblossom_grove")
	event.add("nova_structures:collections/snowy_plains", "#c:is_snowy_plains") // TODO: Report this? Accidentally includes non-existent "c:snowy_plains". Doesn't change anything for us.
	event.add("nova_structures:collections/taiga", "#minecraft:is_taiga")
	// event.add("nova_structures:collections/rocky_mountains", "")

	// Inferring by where else they're usually in.
	event.add("supplementaries:has_basalt_ash", "biomesoplenty:volcanic_plains", "biomesoplenty:volcano")

	// Potentially worth reporting some of these?
	event.add("arts_and_crafts:gypsum_can_generate_in", "#c:is_desert")
	event.add("arts_and_crafts:marlot_pietraforte_patch", "#minecraft:is_jungle", "#minecraft:is_badlands")
	event.add("arts_and_crafts:ochre_pietraforte_patch", "#c:is_desert", "#minecraft:is_beach")
	event.add("arts_and_crafts:shore_chalk_patch", "biomeswevegone:dacite_shore")
	event.add("arts_and_crafts:soapstone_can_generate_in", "#c:is_lush")
	event.add("arts_and_crafts:verdant_pietraforte_patch", "#minecraft:is_jungle", "#minecraft:is_forest")

	event.add("mowziesmobs:is_magical", "#c:is_magical")

	event.add("undergroundworlds:has_structure/jungle_treehouse", "#c:is_jungle")
	event.add("undergroundworlds:has_structure/swamp_house", "#c:is_swamp")

	// This usually only spawns in the Mystic Grove, otherwise.
	event.add("biomesoplenty:has_wolf_variant/spectral", "biomesoplenty:ominous_woods", "biomeswevegone:pale_bog")
	event.add("biomeswevegone:has_structure/prairie_house", "biomesoplenty:prairie")
	event.add("biomeswevegone:has_structure/lonely_cabin", "biomesoplenty:coniferous_forest", "biomesoplenty:snowy_coniferous_forest")
	event.add("biomeswevegone:has_structure/eroded_fortress", "biomesoplenty:muskeg", "biomesoplenty:snowy_coniferous_forest", "minecraft:snowy_plains") // Otherwise no one will see this thing in their lifetime.

	if (Platform.isLoaded("urban_decor")) {
		event.add("urban_decor:azure_polyanthous_generates_in", "#minecraft:is_jungle", "#c:is_snowy", "#c:is_flower_forest")
		event.add("urban_decor:cherry_polyanthous_generates_in", "#minecraft:is_jungle", "#minecraft:is_forest", "#c:is_flower_forest")
		event.add("urban_decor:daffodil_polyanthous_generates_in", "#c:is_plains", "#c:is_birch_forest", "#c:is_flower_forest")
		event.add("urban_decor:mint_polyanthous_generates_in", "#minecraft:is_taiga", "#c:is_old_growth", "#c:is_mountain/peak", "#c:is_flower_forest")
		event.add("urban_decor:ruby_polyanthous_generates_in", "biomesoplenty:snowblossom_grove", "#c:is_flower_forest")
		event.add("urban_decor:spring_polyanthous_generates_in", "#c:is_dark_forest", "#c:is_flower_forest")
	}
	if (Platform.isLoaded("idas")) {
		let floral_except_lush_stacks = event.get("c:is_floral").getObjectIds()
		floral_except_lush_stacks.remove(ID.mc("biomeswevegone:lush_stacks")) // Monasteries in the freaking ocean.
		// Ooookay... Both differ in tags slightly. I'm just merging the two for the most part.
		// Notably, these and Nova Structures are eerily similar, almost identical.
		event.add("integrated_api:collections/birch_forests", "#c:is_birch_forest")
		event.add("integrated_api:collections/floral", floral_except_lush_stacks)
		event.add("integrated_api:collections/flower_forests", "#c:is_floral", "biomesoplenty:jacaranda_glade", "biomesoplenty:mystic_grove")
		event.add("integrated_api:collections/plains", "#c:is_plains")
		event.add("integrated_api:collections/giant_taigas", "biomeswevegone:redwood_thicket")
		event.add("integrated_api:collections/giant_trees", "biomeswevegone:cika_woods", "biomeswevegone:coniferous_forest", "biomeswevegone:frosted_coniferous_forest", "biomeswevegone:ebony_woods", "biomeswevegone:orchard", "biomeswevegone:redwood_thicket", "biomeswevegone:tropical_rainforest")
		event.add("integrated_api:collections/mountains", "#c:is_mountain")
		event.add("integrated_api:collections/regular_forests", "biomeswevegone:orchard", "biomeswevegone:sakura_grove") // Odd Sakura Grove but why not.
		event.add("integrated_api:collections/snowy_forests", "biomesoplenty:snowblossom_grove", "biomesoplenty:auroral_garden", "biomeswevegone:frosted_coniferous_forest", "biomeswevegone:frosted_taiga")
		event.add("integrated_api:collections/snowy_plains", "#c:is_snowy_plains") // TODO: Report this? Accidentally includes non-existent "c:snowy_plains". Doesn't change anything for us.
		event.add("integrated_api:collections/spooky_forests", "biomeswevegone:ebony_woods")
		event.add("integrated_api:collections/taigas", "#minecraft:is_taiga")
		event.add("integrated_api:collections/windswept_deserts", "biomeswevegone:windswept_desert")

		event.add("idas:collections/idasfloral", "#integrated_api:collections/floral")
		event.add("idas:collections/idasflower_forests", "#integrated_api:collections/flower_forests")
		event.add("idas:collections/idasplains", "#integrated_api:collections/plains")
		event.add("idas:collections/idasgiant_taigas", "#integrated_api:collections/giant_taigas")
		event.add("idas:collections/idasgiant_trees", "#integrated_api:collections/giant_trees")
		event.add("idas:collections/idasmountains", "#integrated_api:collections/mountains")
		event.add("idas:collections/idasregular_forests", "#integrated_api:collections/regular_forests")
		event.add("idas:collections/idassnowy_forests", "#integrated_api:collections/snowy_forests")
		event.add("idas:collections/idassnowy_plains", "#integrated_api:collections/snowy_plains")
		event.add("idas:collections/idasspooky_forests", "#integrated_api:collections/spooky_forests")
		event.add("idas:collections/idastaigas", "#integrated_api:collections/taigas")
		event.add("idas:collections/idaswindswept_deserts", "#integrated_api:collections/windswept_deserts")
		// event.add("idas:collections/idasblack_deserts", "biomesoplenty:volcanic_plains", "biomesoplenty:volcano") // Doesn't appear to be used.

		event.add("idas:has_structure/hunters_cabin_biomes", "biomeswevegone:pumpkin_valley", "biomesoplenty:pumpkin_patch") // For Punpkin Cafe.
		event.add("idas:has_structure/bazaar_biomes", "biomeswevegone:windswept_desert") // The sand color has to match roughly.
		event.remove("idas:has_structure/byg_redwood_biomes", "byg:redwood_thicket") // This one ID was required for some reason, so tag failed to load.
		event.add("idas:has_structure/byg_redwood_biomes", "biomeswevegone:redwood_thicket") // We replace it with its equivalent anyhow.
		event.remove("idas:has_structure/bygmohogany_biomes", "byg:tropical_rainforest") // This one ID was required for some reason, so tag failed to load.
		event.add("idas:has_structure/bygmohogany_biomes", "biomeswevegone:tropical_rainforest") // We replace it with its equivalent anyhow.

		event.add("idas:has_structure/acacia_biomes", "#cobblemon:has_block/acacia_log")
		event.add("idas:has_structure/birch_biomes", "#cobblemon:has_block/birch_log")
		event.add("idas:has_structure/dark_oak_biomes", "#cobblemon:has_block/dark_oak_log")
		event.add("idas:has_structure/oak_biomes", "#cobblemon:has_block/oak_log")
		event.add("idas:has_structure/spruce_biomes", "#cobblemon:has_block/spruce_log")

		if (Platform.isLoaded("integrated_stronghold")) {
			event.add("lootr:convert/item_frames", "#minecraft:buttons") // There's a room that puts these on top of smokers.
			event.add("integrated_stronghold:has_structure/integrated_stronghold", "#minecraft:is_savanna")
		}

		if (Platform.isLoaded("integrated_mowzies_mobs")) {
			// event.remove("mowziesmobs:has_structure/monastery_biomes", "biomeswevegone:lush_stacks") // Monasteries in the freaking ocean.
			event.add("mowziesmobs:has_structure/monastery_biomes", "#c:is_mountain", "#c:is_snowy")
			event.add("mowziesmobs:has_structure/frostmaw_arena_biomes", "#c:is_mountain", "#c:is_snowy", "#c:is_icy", "#c:is_aquatic_icy")
		}
	}
})

ServerEvents.tags("worldgen/structure", event => {
	// For advancement.
	event.add("bubble_cobble:ships",
		"supplementaries:galleon",
		"mvs:small_ship",
	)

	// More integration. The usual.
	event.add("amendments:add_potion_cauldron", "#nova_structures:witch_villa", "snowyspirit:gingerbread_house") // TODO: Report this.

	event.add("cobblemon:spawns/is_civilization", "#biomeswevegone:prairie_houses", "ribbits:ribbit_village")
	event.add("cobblemon:spawns/is_desert_monument", "mss:desert_pyramid", "undergroundworlds:desert_pyramid")
	event.add("cobblemon:spawns/is_graveyard", "mns:grave_yard")
	event.add("cobblemon:spawns/is_igloo", "mvs:small_igloo", "mvs:medium_igloo_1", "mvs:medium_igloo_2")
	event.add("cobblemon:spawns/is_illager_outpost", "#repurposed_structures:collections/outposts", "mvs:small_pillager_tower")
	event.add("cobblemon:spawns/is_illager_structure", "#repurposed_structures:collections/mansions")
	event.add("cobblemon:spawns/is_jungle_monument", "undergroundworlds:jungle_temple")
	event.add("cobblemon:spawns/is_nether_structure", /^mns/)
	event.add("cobblemon:spawns/is_ocean_ruins", "idas:ruins_of_the_deep") // Double-check what this even is.
	event.add("cobblemon:spawns/is_piglin_structure", "repurposed_structures:bastion_underground") // Double-check what this even is.
	event.add("cobblemon:spawns/is_shipwreck", "#repurposed_structures:collection/shipwrecks")
	event.add("cobblemon:spawns/is_witch_structure", "snowyspirit:gingerbread_house")

	event.add("supplementaries:road_sign_destinations",
		"#biomeswevegone:prairie_houses", "#biomeswevegone:village",
		"ribbits:ribbit_village",
		"mss:white_house", "mss:calcite_house", "mss:diorite_house", "mss:spruce_huts",
		"mvs:cartographer_tower", "mvs:house", "mvs:tall_house", "mvs:azelea_house", "mvs:warped_house", "mvs:deepslate_house", "mvs:prismarine_house_1",
	)

	if (Platform.isLoaded("idas")) {
		event.add("cobblemon:spawns/is_desert_monument", "idas:desert_pyramid")
		event.add("cobblemon:spawns/is_graveyard", "idas:frozen_crypt")
		event.add("cobblemon:spawns/is_illager_outpost", "idas:pillager_camp")
		event.add("cobblemon:spawns/is_illager_structure", "idas:pillager_fortress")
	}
})
