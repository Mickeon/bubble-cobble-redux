
let $CobblemonEvents = Java.loadClass("com.cobblemon.mod.common.api.events.CobblemonEvents")

ItemEvents.modification(event => {
	event.modify(["minecraft:potion", "minecraft:splash_potion", "minecraft:lingering_potion"], modified => {
		modified.maxStackSize = 12
	})

	// Lower how much time it takes to eat food in general.
	event.modify(i => Boolean(i.getFoodProperties(null)), modified => {
		const item = modified.item()
		const food_properties = item.getFoodProperties(Item.of(item), null)
		if (food_properties.eatSeconds() <= 0.0) {
			return
		}

		// Food with many effects should take longer to eat.
		const eat_time = food_properties.eatSeconds()
			* Math.min(0.6 + food_properties.effects().size() * 0.1, 1.0)

		if (eat_time == food_properties.eatSeconds()) {
			return // Same resulting value, no need to change anything.
		}

		const nutrition = food_properties.nutrition()
		const saturation = food_properties.saturation()

		// FoodBuilder does not use the saturation value as is when building. Weird.
		// The final value results from `nutrition * provided_saturation * 2.0`. This is the reverse formula, plus a check to avoid NaN.
		const reversed_saturation = (saturation != 0.0 ? (saturation / nutrition / 2.0) : 0.0)

		const food_builder = (new $FoodBuilder())
			.nutrition(nutrition)
			.saturation(reversed_saturation)
			.eatSeconds(eat_time)
			.alwaysEdible(food_properties.canAlwaysEat())

		if (food_properties.usingConvertsTo().present) {
			food_builder.usingConvertsTo(food_properties.usingConvertsTo().get())
		}

		food_properties.effects().forEach(e => {
			food_builder.effect(
				e.effect().getEffect().getKey(),
				e.effect().duration,
				e.effect().amplifier,
				e.probability()
			)
		})

		const result = food_builder.build()
		modified.food = result

		if (saturation.toFixed(1) != result.saturation().toFixed(1)) {
			console.warn(`Food "${item.id}" original saturation ${food_properties.saturation().toFixed(1)} was changed to ${result.saturation().toFixed(1)}.`)
		}
	})

	/** @param {$ItemPredicate_} item  @param {number} max_damage */
	function set_max_damage(item, max_damage) {
		event.modify(item, modified => {
			modified.maxDamage = max_damage
			modified.damage = 0
		})
	}

	// Make Sandpaper last double as much.
	set_max_damage(["create:sand_paper", "create:red_sand_paper"], 16)

	// TODO: Embed Fortune/Looting II into Golden tools (This is derived from Quark).
	// Enchantments are not registered at this stage, so it's not possible like this.
	// event.modify(["minecraft:golden_pickaxe", "minecraft:golden_axe", "minecraft:golden_shovel", "minecraft:golden_hoe", "minecraft:golden_sword", "farmersdelight:golden_knife"], /** @param {$ItemModifications} modified */ modified => {
	// 	modified.resetComponents().set("minecraft:enchantments", {fortune:2,looting:2})
	// })

	// Fire resistance to some items as Quality of Life, plus some arbitrary choices.
	event.modify([
		"artifacts:obsidian_skull",
		"cobblemon:ability_patch",
		"cobblemon:auspicious_armor", // Recyclable into Netherite.
		"cobblemon:black_augurite",
		"cobblemon:fire_stone_block",
		"cobblemon:fire_stone",
		"cobblemon:flame_orb",
		"cobblemon:heavy_duty_boots",
		"cobblemon:loaded_dice",
		"cobblemon:malicious_armor", // Recyclable into Netherite.
		"cobblemon:nether_fire_stone_ore",
		"cobblemonraiddens:wishing_piece",
		"create_deepfried:lava_chicken",
		"create:wand_of_symmetry",
		"mega_showdown:brendan_mega_cuff",
		"mega_showdown:burn_drive",
		"mega_showdown:chill_drive",
		"mega_showdown:dna_splicer",
		"mega_showdown:douse_drive",
		"mega_showdown:dynamax_band",
		"mega_showdown:mega_meteorid_fire_ore",
		"mega_showdown:omni_ring",
		"mega_showdown:power_spot",
		"mega_showdown:shock_drive",
		"mega_showdown:wishing_star",
		"mega_showdown:zygarde_cube",
		"minecraft:beacon",
		"minecraft:blaze_rod",
		"minecraft:crying_obsidian",
		"minecraft:deepslate_diamond_ore",
		"minecraft:diamond_ore",
		"minecraft:diamond_pickaxe", // Butter fingers.
		"minecraft:diamond",
		"minecraft:dragon_egg",
		"minecraft:enchanting_table",
		"minecraft:end_rod",
		"minecraft:ender_chest",
		"minecraft:heavy_core",
		"minecraft:mace",
		"minecraft:magma_block",
		"minecraft:magma_cream",
		"minecraft:nether_star",
		"minecraft:obsidian",
		"minecraft:respawn_anchor",
		"minecraft:wither_rose",
		"minecraft:wither_skeleton_skull",
		"mynethersdelight:blazier", // Blaze Rod.
		"mynethersdelight:spicy_cotton", // Blaze Rod.
		"mynethersdelight:spicy_skewer", // Blaze Rod.
		"sophisticatedcore:ender_linker",
		"supplementaries:ash", // Burning things more carefreely.
		"zamega:darkranite",
		"zamega:heatranite",
		"zamega:magearnite",
		"zamega:zeraorite",
		"zamega:zygardite",
	], modified => {
		modified.setFireResistant()
	})
})

// Pokemon Egg hatching effect.
if (global.on_hatch_egg_pre) {
	global.on_hatch_egg_pre.unsubscribe()
}
global.on_hatch_egg_pre = $CobblemonEvents.HATCH_EGG_PRE.subscribe(event => {
	const player = event.player
	if (!player) {
		return
	}

	player.playNotifySound("minecraft:block.sniffer_egg.hatch", "neutral", 1.0, player.getRandom().triangle(1.0, 0.2))
	player.level.spawnParticles(`minecraft:item{item:{id: "cobbreeding:pokemon_egg"}}`, false, player.x, player.eyeY, player.z, 0.1, 0.1, 0.1, 20, 0.2)

	const pokemon = event.egg
	if (pokemon && pokemon.getShiny()) {
		player.playNotifySound("minecraft:entity.firework_rocket.twinkle", "neutral", 1.0, player.getRandom().triangle(1.5, 0.2))
		player.level.spawnParticles("biomeswevegone:borealis_glint", false, player.x, player.eyeY, player.z, 0.1, 0.1, 0.1, 60, 1)
	}
})

// Pokemon funny sound when Leftovers are dropped.
if (global.on_leftovers_created) {
	global.on_leftovers_created.unsubscribe()
}
global.on_leftovers_created = $CobblemonEvents.LEFTOVERS_CREATED.subscribe(event => {
	const player = event.playerEntity
	if (!player) {
		return
	}

	player.playNotifySound("minecraft:block.sniffer_egg.hatch", "voice", 0.5, 1.0)
	player.playNotifySound("bubble_cobble:voice.sniper_apple", "neutral", 1.0, player.getRandom().triangle(1.0, 0.2))
})

