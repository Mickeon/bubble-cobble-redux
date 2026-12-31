// requires: arts_and_crafts
// requires: chalk

const DYE_TO_CHALK_COLOR = {
	white: "#FFFFFF",
	light_gray: "#BDBFBE",
	gray: "#818285",
	black: "#2C2D2E",
	brown: "#BF7B43",
	red: "#F55A49",
	orange: "#FF9A3D",
	yellow: "#FFDB4A",
	lime: "#AAF048",
	green: "#78C73C",
	cyan: "#37DCD2",
	light_blue: "#95E3FD",
	blue: "#5583F8",
	purple: "#C061FF",
	magenta: "#F85EC4",
	pink: "#FF87A9",
	bleached: "#E2D4B5", // "#F2C891"
}

ServerEvents.recipes(event => {
	let $ChalkItem = Java.loadClass("io.github.mortuusars.chalk.world.item.ChalkItem")

	// Make dyed Chalk from Arts 'n' Crafts's Chalk blocks.
	// The Chalk config's dye colors aren't loaded yet at this stage, so unfortunately on the first load those colors are completely wrong.
	// Forcing the config to load is not easy so, fine, copypasting it is.
	for (let key in DYE_TO_CHALK_COLOR) {
		let dye = DYE_TO_CHALK_COLOR[key]
		let chalk_item = $ChalkItem.create(Color.wrap(dye).getRgb(), 0)
		event.stonecutting(chalk_item, [Ingredient.of(`arts_and_crafts:${key}_chalk`)]).id(`bubble_cobble:${key}_chalk`)
	}
	 // Chalk to the other chalk. The dye color is chosen in modifyRecipeResult.
	event.shaped(`arts_and_crafts:white_chalk_stick`, ["P"], {P:"chalk:chalk"}).id("bubble_cobble:small_chalk_stick").modifyResult("chalk_to_small_chalk")

	// Chalk from Calcite doesn't make sense given Arts 'n' Crafts.
	event.remove({id: "chalk:chalk"})

	// Make it only available through the alternative recipe (which requires Create's Cardboard).
	event.remove({id: "chalk:chalk_box"})
})

ServerEvents.tags("item", event => {
	event.add("chalk:glowings", "#cobblemon:pokedex_screen")
})

ServerEvents.generateData("after_mods", event => {
	function mark(name, advancement) {
		event.json(`chalk:chalk/mark_symbol/${name}`, {
			texture: `chalk:block/mark/${name}`,
			required_advancement: advancement,
			orientation_behavior: "up_down_cardinal"
		})
	}

	if (Platform.isLoaded("chalk_chars")) {
		// "Disable" lowercase letters from the mod. It's a bit cluttery.
		// I cannot just blank out the file, as that causes a parsing error, I'm afraid.
		for (let char of "abcdefghijklmnopqrstuvwxyz") {
			event.json(`chalk_chars:chalk/mark_symbol/${char}_lowercase.json`, {
				texture: `chalk_chars:block/mark/${char}_lowercase`,
				group: "letters_lowercase",
				group_priority: 2,
				required_advancement: "bubble_cobble:impossible",
				orientation_behavior: "up_down_cardinal"
			})
		}
	}
	// Allow some marks which are normally locked behind Supporter Only. Unlock them via arbitrary advancements.
	mark("cake", "farmersdelight:main/use_cutting_board")
	mark("cat", "cobblemon:catching/first_catch")
	mark("dog", "cobblemon:catching/first_evolution")
	mark("dino", "cobblemon:geological/obtain_fossil")
	mark("gem", "cobblemon:geological/obtain_tumblestone")
	mark("lambda", "cobblemon:geological/resurrect_pokemon")
	mark("smirk", "cobblemonraiddens:tier_one")
	mark("flame", "farmersdelight:main/use_skillet")
	mark("coin", "numismatics:is_this_legal")

})

if (Platform.isLoaded("fieldguide") && Platform.isLoaded("chalk_chars")) {
// Unlock character marks depending depending on how many Field Guide entries have been unlocked.
let total_characters = 0
ServerEvents.generateData("after_mods", event => {
	let order = 0
	function mark_char(name, group) {
		event.json(`chalk_chars:chalk/mark_symbol/${name}`, {
			texture: `chalk_chars:block/mark/${name}`,
			group: group,
			group_priority: order,
			required_advancement: `bubble_cobble:fieldguide/unlock_entries_` + order,
			orientation_behavior: "up_down_cardinal"
		})

		event.json(`bubble_cobble:advancement/fieldguide/unlock_entries_` + order, {
			parent: order > 0 ? `bubble_cobble:fieldguide/unlock_entries_` + (order - 1) : undefined,
			criteria: {
				impossible: {
					trigger: "minecraft:impossible"
				}
			}
		})
		order += 1
	}

	for (let char of "abcdefghijklmnopqrstuvwxyz") {
		mark_char(char + "_uppercase", "letters")
	}
	for (let char of ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"]) {
		mark_char(char, "numbers")
	}
	for (let char of [
		"period", "comma", "semicolon", "colon",
		"question", "exclamation", "hyphen", "underscore",
		"tilde", "at", "hash", "ampersand",
		"left_angle_braket", "right_angle_braket", "left_parenthesis", "right_parenthesis",
		"left_square_braket", "right_square_braket", "left_brace", "right_brace",
		"caret", "slash", "pipe", "backslash",
		"plus", "minus", "equals", "asterisk",
		"percent", "dollar", "apostrophe", "quotation",
	]) {
		mark_char(char, "punctuation")
	}
	total_characters = order
})

FieldGuideEvents.entryUnlocked(event => {
	let player = /** @type {$ServerPlayer} */ (event.player)
	let unlock_factor = KMath.clamp(Math.floor(event.unlockedCount / 2), 0, total_characters)
	// console.log(unlock_factor)
	for (let i = 0; i < unlock_factor; i++) {
		let advancement = "bubble_cobble:fieldguide/unlock_entries_" + i
		if (player.isAdvancementDone(advancement)) {
			continue
		}
		// Imitates what Chalk itself does when marks are unlocked.
		player.unlockAdvancement(advancement)
		if (!player.cooldowns.isOnCooldown("chalk:chalk")) {
			// Spam prevention.
			player.addItemCooldown("chalk:chalk", 10)
			player.statusMessage = Text.translatableWithFallback("", "You discovered how to draw a new mark with %s!", Text.of(`Chalk Sticks`).color(MASCOT_COLOR))
			player.playNotifySound("chalk:item.chalk.draw", "players", 0.5, 1.0)
		}
	}
})
}

// Split Chalk into Arts 'n' Crafts' Chalk sticks.
ServerEvents.modifyRecipeResult("chalk_to_small_chalk", event => {
	const big_chalk = event.grid.find({item: "chalk:chalk"})
	const color_component = big_chalk.get("minecraft:dyed_color")
	const color = color_component ? color_component.rgb() : Color.WHITE_DYE.getRgb()
	for (let key in DYE_TO_CHALK_COLOR) {
		if (color == Color.wrap(DYE_TO_CHALK_COLOR[key]).rgb) {
			event.item = Item.of(`arts_and_crafts:${key}_chalk_stick`)
			break
		}
	}
	event.success()
})


ItemEvents.foodEaten("chalk:chalk", event => {
	let $FastColor$ARGB32 = Java.loadClass("net.minecraft.util.FastColor$ARGB32")

	const entity = event.entity
	const color_component = event.item.get("minecraft:dyed_color")
	const color = color_component ? color_component.rgb() : Color.WHITE_DYE.getRgb()
	let red = ($FastColor$ARGB32.red(color) / 255).toPrecision(2)
	let green = ($FastColor$ARGB32.green(color) / 255).toPrecision(2)
	let blue = ($FastColor$ARGB32.blue(color) / 255).toPrecision(2)
	const particle_point = entity.eyePosition.add(entity.forward.scale(0.5))
	entity.level.spawnParticles(`minecraft:dust_color_transition{from_color:[${red}, ${green}, ${blue}], to_color:[${red}, ${green}, ${blue}], scale: 1.0}`, false,
		particle_point.x, particle_point.y, particle_point.z,
		0.75, 0.5, 0.75, 50, 0.25
	)
	entity.attack(new DamageSource("minecraft:spit", particle_point), 1.0)
	play_sound_at_entity(entity, "minecraft:entity.llama.spit", "players")

	const player = event.player
	if (entity.isPlayer()) {
		let dropped_chalk_stick = Item.of("arts_and_crafts:black_chalk_stick")
		for (let key in DYE_TO_CHALK_COLOR) {
			if (color == Color.wrap(DYE_TO_CHALK_COLOR[key]).rgb) {
				dropped_chalk_stick = Item.of(`arts_and_crafts:${key}_chalk_stick`)
				break
			}
		}
		dropped_chalk_stick.setDamageValue(event.item.getDamageValue())
		entity.drop(dropped_chalk_stick, false)
	}
})
