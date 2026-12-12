// requires: supplementaries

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
})

ServerEvents.tags("entity_type", event => {
	// event.add("supplementaries:ash_blacklist", "minecraft:allay", "") // TODO: Report this. No mob seems to drop ash for some reason?
	event.add("c:boats", "supplementaries:cannon_boat") // TODO: Report this.
	event.add("supplementaries:flute_pet", "minecraft:iron_golem", "minecraft:snow_golem", "minecraft:player", "minecraft:turtle")
	event.add("supplementaries:urn_spawn", "minecraft:tropical_fish", "minecraft:rabbit") // Funny.
})

