// requires: arts_and_crafts
// requires: chalk

ServerEvents.recipes(event => {
	let $ChalkItem = Java.loadClass("io.github.mortuusars.chalk.world.item.ChalkItem")

	// Make dyed Chalk from Arts 'n' Crafts's Chalk blocks.
	// The Chalk config's dye colors aren't loaded yet at this stage, so unfortunately on the first load those colors are completely wrong.
	// Forcing the config to load is not easy so, fine, copypasting it is.
	let dye_to_color = {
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
		bleached: "#F2C891"
	}
	for (let key in dye_to_color) {
		let dye = dye_to_color[key]
		let chalk_item = $ChalkItem.create(Color.wrap(dye).getRgb(), 0)
		event.stonecutting(chalk_item, [Ingredient.of(`arts_and_crafts:${key}_chalk`)]).id(`bubble_cobble:${key}_chalk`)
		// Conversion recipe for the other chalk sticks for compatibility.
		event.shapeless(chalk_item, [`arts_and_crafts:${key}_chalk_stick`])
	}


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

// if (Platform.isLoaded("fieldguide")) {
// // Unlock character marks depending depending on how many
// FieldGuideEvents.entryUnlocked(event => {
// 	event.unlockedCount
// })
// }

// TODO: Split Chalk into Arts 'n' Crafts' Chalk sticks.
// ServerEvents.modifyRecipeResult("", event => {
// 	event.
// })
