/** @import {get_disabled_ingredient, HIDDEN_MOB_EFFECTS} from "../startup_scripts/disable_content" */
this.get_disabled_ingredient = global.get_disabled_ingredient
this.HIDDEN_MOB_EFFECTS = global.HIDDEN_MOB_EFFECTS

// DO NOT USE the { output: } filter unless Brewin' and Chewin' recipes are filtered out, because on a dedicated server the script fails with this:
// UnknownKubeRecipe.java#64: Error in 'ServerEvents.recipes': java.lang.NullPointerException:
// Cannot invoke "umpaz.brewinandchewin.common.BnCConfiguration$Common.keg()"
// because the return value of "house.greenhouse.greenhouseconfig.api.GreenhouseConfigHolder.get()" is null
// `/reload` "fixes" it but I'd rather not have to reload Datapacks every server reboot.
// event.remove({ output: "create:gearbox" }) // Big no-no, indeed.
// replaceOutput() also seems to be causing problems?

ServerEvents.recipes(event => {
	let time_start = Utils.getSystemTime()

	// Gotta do this manually I guess.
	event.remove({id: "create_bic_bit:mixing/curdled_milk" })
	if (Item.exists("minecraft:copper_nugget")) {
		event.remove({id: "create:crafting/materials/copper_ingot"}) // Duplicate because of Minecraft's own recipe.
		event.remove({id: "create:crafting/materials/copper_nugget"}) // Duplicate because of Minecraft's own recipe.
		event.replaceInput({input: "create:copper_nugget"}, "create:copper_nugget", "minecraft:copper_nugget" )
		event.replaceOutput({id: "create:splashing/crushed_raw_copper"}, "create:copper_nugget", Item.of("minecraft:copper_nugget", 9)) // Odd to be needing this here but alas.
		event.replaceOutput({output: "create:copper_nugget", not: {type: "brewinandchewin:fermenting"}}, "create:copper_nugget", "minecraft:copper_nugget")
	}

	// This is too loose. For example, it removes all recipes using cheese because Curdled Cheese (tagged as c:cheese) is disabled.
	// event.remove({input: get_disabled_ingredient(), not: {type: "brewinandchewin:fermenting"}})
	const disabled_ingredient = get_disabled_ingredient() // Not caching the result stalls the removal like crazy for some reason.
	event.remove(cx => {
		return cx.recipe().hasInput(cx, {match: disabled_ingredient, exact: true})
			|| cx.recipe().hasOutput(cx, {match: disabled_ingredient})
			// return cx.recipe().hasOutput(cx, {match: disabled_ingredient})
	})
	// event.remove({output: get_disabled_ingredient().stackArray, not: {type: "brewinandchewin:fermenting"}})
	// event.remove({output: get_disabled_ingredient().stackArray})
	console.log(`Removed recipes that include disabled items in ${((Utils.getSystemTime() - time_start) / 1000).toFixed(3)} s`)
})


ServerEvents.tags("item", event => {
	let item_ids = get_disabled_ingredient().itemIds
	if (!is_dev()) {
		event.removeAllTagsFrom(item_ids)
		event.add("c:hidden_from_recipe_viewers", item_ids)
	}
	if (Platform.isLoaded("fieldguide")) {
		event.add("fieldguide:blacklisted", item_ids)
	}
	if (Platform.isLoaded("clutternomore")) {
		event.add("clutternomore:shape_map_blacklist", item_ids)
	}
})

if (!is_dev()) {
	ServerEvents.tags("mob_effect", event => {
		event.add("c:hidden_from_recipe_viewers", HIDDEN_MOB_EFFECTS)
	})
}

// Hide advancements.
ServerEvents.generateData("after_mods", event => {
	for (const advancement_id of [
		"constructionstick:advancement/template_angel",
		"constructionstick:advancement/template_battery",
		"constructionstick:advancement/template_destruction",
		"constructionstick:advancement/template_replacement",
		"constructionstick:advancement/template_unbreakable",
		"constructionstick:advancement/recipes/misc/template_angel",
		"constructionstick:advancement/recipes/misc/template_battery",
		"constructionstick:advancement/recipes/misc/template_destruction",
		"constructionstick:advancement/recipes/misc/template_replacement",
		"constructionstick:advancement/recipes/misc/template_unbreakable",
		"create_bic_bit:advancement/cheese",
		"mss:advancement/clout_nine",
		"mvs:advancement/cartographer_tower",
		"mvs:advancement/cathedral",
		"mvs:advancement/duck",
		"mvs:advancement/floating_islands",
		"mvs:advancement/landmarks",
		"mvs:advancement/ocean_tower",
		"mvs:advancement/root",
		"repurposed_structures:advancement/ancient_cities",
		"repurposed_structures:advancement/bastion_underground",
		"repurposed_structures:advancement/city_nether",
		"repurposed_structures:advancement/city_overworld",
		"repurposed_structures:advancement/igloos",
		"repurposed_structures:advancement/mansions",
		"repurposed_structures:advancement/mineshafts",
		"repurposed_structures:advancement/monuments",
		"repurposed_structures:advancement/outposts",
		"repurposed_structures:advancement/pyramids",
		"repurposed_structures:advancement/root",
		"repurposed_structures:advancement/ruined_portal_end",
		"repurposed_structures:advancement/ruins",
		"repurposed_structures:advancement/shipwrecks",
		"repurposed_structures:advancement/strongholds",
		"repurposed_structures:advancement/temples",
		"repurposed_structures:advancement/villages",
		"repurposed_structures:advancement/witch_huts",
	]) {
		event.json(advancement_id, {
			criteria: {
				impossible: {
					trigger: "minecraft:impossible"
				}
			}
		})
	}

	// I've been trying so hard to do it more automatically in LootJS, to no avail. Fine.
	console.log("Removing disabled artifacts from loot tables")
	for (const loot_table_id of [
		"artifacts:loot_table/items/eternal_steak",
		"artifacts:loot_table/items/everlasting_beef",
		"artifacts:loot_table/items/umbrella",
		"artifacts:loot_table/items/aqua_dashers",
		"artifacts:loot_table/items/strider_shoes",
		"artifacts:loot_table/items/villager_hat",
		"artifacts:loot_table/items/night_vision_goggles",
		"artifacts:loot_table/items/scarf_of_invisibility",
	]) {
		event.json(loot_table_id, {
			type: "minecraft:chest",
			pools: []
		})
	}
})

LootJS.lootTables(event => {
	console.log("Removing disabled items from loot tables")
	event.modifyLootTables(/.*chest.*/).removeItem(get_disabled_ingredient())

	// I swear I've tried this in many different ways. These Artifacts are RESILIENT.
	// event.modifyLootTables(/.*artifact.*/).forEach(table => {
	// 	console.log(table.location)
	// 	table.replaceItem("artifacts:villager_hat", "bubble_cobble:blue_mascot_cat")
	// })
})

// Even if currently impossible, just for fun.
ItemEvents.foodEaten(["artifacts:everlasting_beef", "artifacts:eternal_steak"], event => {
	const player = event.player
	if (!player) {
		return
	}
	player.addEffect(MobEffectUtil.of("minecraft:hunger", 5 * SEC, 255))
})
