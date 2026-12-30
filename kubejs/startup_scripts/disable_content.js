let $BuildCreativeModeTabContentsEvent = Java.loadClass("net.neoforged.neoforge.event.BuildCreativeModeTabContentsEvent")

// Items in this list:
// - Cannot be crafted
// - Are removed from all tags
// - Are hidden from recipe viewers
// - Are hidden from Creative tabs
/** @type {Array<RegistryTypes.Item>} */
const DISABLED_ITEMS = [
	// In favour of Brewin' and Chewin's cheese.
	/^create_bic_bit:.*?cheese(?!_souffle)/,
	"create_bic_bit:curdled_milk_bucket", // Note: Fails on startup if used as an Ingredient.

	// Annoying extra step for coinstacks. Plus it gets confusing with Numismatics.
	/^createdeco:.*coin$/,

	// Overpowered.
	/^constructionstick:template/,

	// Cobbreeding adds a lot of unnecessary, coloured Pokemon eggs.
	/^cobbreeding/,
	// Keeping only 4 hammers from this mod.
	/^justhammers/,
	// Keeping only a few items from this mod, for now.
	/^gag/,

	"artifacts:eternal_steak",
	"artifacts:everlasting_beef",
	"artifacts:umbrella", // People love it but it is ridiculous how much it trivializes movement.
	// Disabling these here is not enough, remember to also disable them in their respective Relics configs!
	// These are worth revisiting later, as their effects were rebalanced across updates.
	"artifacts:aqua_dashers", // In favour of Relics's Cut Glass Boot.
	"artifacts:strider_shoes", // In favour of Relics's Cut Glass Boot.
	"artifacts:villager_hat", // I do not want to even encourage trading.
	// "artifacts:night_vision_goggles", // Free Night Vision is always a big no-no.
	"artifacts:scarf_of_invisibility", // In favour of Relics's Midnight Robe.
	// "artifacts:crystal_heart", // Needs balancing. Too many hearts at max.
	// "artifacts:helium_flamingo", // Needs balancing. Ridiculous air time at max. Also kind of broken due to crawling keybind?
]

/** @type {Array<RegistryTypes.Item>} */
const DISABLED_ITEM_EXCEPTIONS = [
	"cobbreeding:pokemon_egg",
	"justhammers:stone_hammer",
	"justhammers:stone_reinforced_hammer",
	"justhammers:iron_hammer",
	"justhammers:iron_reinforced_hammer",
	"gag:escape_rope",
	"gag:time_sand_pouch"
]

if (Platform.isLoaded("urban_decor")) {
	// Unused.
	DISABLED_ITEMS.push("urban_decor:sewing_needle")
}
// if (Item.exists("minecraft:copper_nugget")) { // Items do not exist yet at this stage.
if (Platform.isLoaded("vanillabackport")) {
	// In favour of Minecraft's own Copper Nugget.
	DISABLED_ITEMS.push("create:copper_nugget")
}
if (Platform.isLoaded("chalk")) {
	// Unused.
	DISABLED_ITEMS.push(/^chalk:.+_chalk/)
}
if (Platform.isLoaded("copperoverthrow")) {
	DISABLED_ITEMS.push(
		// In favour of Vanilla Backport's own Copper stuff (and Create's Copper Scaffolding).
		/^copperoverthrow:.*copper_(lantern|chain|nugget|scaffolding)/,
		// Genuinely useless due to Cutting Board.
		/^copperoverthrow:.*log_stripper/,
		"copperoverthrow:copper_handsaw",
		// Overpowered.
		"copperoverthrow:copper_double_pickaxes",
		// In  Hammers.
		"copperoverthrow:copper_hammer",
		// Useless.
		"copperoverthrow:copper_crowbar",
		"copperoverthrow:bee_catcher",
	)
}
if (Platform.isLoaded("quark")) {
	DISABLED_ITEMS.push(
		// Not today, we're not depending on them.
		/^quark:.*vertical_slab/,
		// In favour of Quark's own Thatch.
		"mowziesmobs:thatch_block",
		// In favour of our own Mud Pillar and Chiseled Mud Brick.
		"quark:carved_mud_bricks",
		"quark:mud_pillar",
	)
}
if (Platform.isLoaded("subterrous")) {
	DISABLED_ITEMS.push(
		// All of these are disabled items (with an inappropriate namespace) but still show up in EMI.
		/^(delicate_dyes|caverns_and_chasms|nomansland|bountifulfares)/
	)
}
if (Platform.isLoaded("furniture")) {
	DISABLED_ITEMS.push(
		// In favour of MmmMmmMmmMmm's Target Dummy.
		"furniture:pells",
	)
}

let lazy_disabled_ingredient = Utils.expiringLazy(() => Ingredient.of(DISABLED_ITEMS).except(DISABLED_ITEM_EXCEPTIONS),	MINUTE)
const get_disabled_ingredient = global.get_disabled_ingredient = exports.get_disabled_ingredient = function () {
	return lazy_disabled_ingredient.get() // Bit of a cache.
}

/** @type {Array<RegistryTypes.Fluid>} */
global.DISABLED_FLUIDS = exports.DISABLED_FLUIDS = [
	"create_bic_bit:curdled_milk"
]

/** @type {Array<RegistryTypes.MobEffect> | RegExp} */
global.HIDDEN_MOB_EFFECTS = exports.HIDDEN_MOB_EFFECTS = [
	// Unused.
	/^runiclib/, // Many neat effects are a byproduct of this library.
	"gag:repelling",
]
if (Platform.isLoaded("xaerominimap") && Platform.isLoaded("xaeroworldmap")) {
	// Only keeping the "Harmful" version of these effects on display.
	global.HIDDEN_MOB_EFFECTS.push(
		"xaerominimap:no_cave_maps",
		"xaerominimap:no_entity_radar",
		"xaerominimap:no_minimap",
		"xaerominimap:no_waypoints",
		"xaeroworldmap:no_cave_maps",
		"xaeroworldmap:no_world_map"
	)
}

NativeEvents.onEvent("lowest", $BuildCreativeModeTabContentsEvent, event => {
	let evaluated_items = get_disabled_ingredient().stackArray
	// console.log("Hiding the following items: " + evaluated_items)
	for (const item of evaluated_items) {
		event.remove(item, "parent_and_search_tabs")
	}
})

if (Platform.isClientEnvironment() && !is_dev()) {
	// Keybinds are not available in a dedicated server.
	let DISABLED_KEY_IDS = new Set([
		"chunksfadein.keybinds.toggleMod",
		"gui.xaero_toggle_pac_chunk_claims",
		"placebo.toggleTrails", // Defaults to Keypad 9.
		"placebo.toggleWings", // Defaults to Keypad 8.
		"key.jade.config", // Defaults to Keypad 0
		"key.craftpresence.config_keycode.name",
		"keybind.invmove.toggleMove",
		"key.entityculling.toggle",
		"key.cpm.qa_5",
		"key.cpm.qa_6",
		"key.cpm.qa_7",
		"key.cpm.qa_8",
		"key.cpm.qa_9",
		"key.cpm.qa_10",
		"key.cpm.qa_11",
		"key.cpm.qa_12",
		"key.cpm.qa_13",
		"key.cpm.qa_14",
		"key.cpm.qa_15",
		"key.cpm.qa_16",
		"key.sophisticatedsorter.sort",
		"key.sophisticatedsorter.disable",
		"iris.keybind.wireframe",
		"key.modernfix.config",
		"key.kubejs.kubedex",
		"treechop.key.toggle_chopping",
		"treechop.key.cycle_sneak_behavior",
		// "treechop.key.open_settings_overlay", // Defaults to N.
		"lambdynlights.key.toggle_fps_dynamic_lighting",
		"key.dynamic_fps.toggle_forced",
		"key.dynamic_fps.toggle_disabled",
		"key.spice_of_life_berry.open_editor",
		"chunksfadein.keybinds.toggleMod",
		"key.dungeonconfig.open", // Defaults to CTRL + K.
		"quark.keybind.variant_selector", // Defaults to R.
		"quark.keybind.change_hotbar", // Defaults to Z.
		"quark.keybind.sort_player",
		"quark.keybind.sort_inventory",
		"quark.keybind.patreon_emote.dance",
		"quark.keybind.patreon_emote.tpose",
		"quark.keybind.patreon_emote.dab",
		"quark.keybind.patreon_emote.jet",
		"quark.keybind.patreon_emote.exorcist",
		"quark.keybind.patreon_emote.zombie",
	])

	StartupEvents.postInit(event => {
		let $InputConstants = Java.loadClass("com.mojang.blaze3d.platform.InputConstants")

		Client.options.keyMappings = Client.options.keyMappings.filter(key_mapping => {
			// `getName()` returns a String object, not primitive. JavaScript beware...
			if (DISABLED_KEY_IDS.has(String(key_mapping.getName()))) {
				// Also unbind the keys.
				key_mapping.setKey($InputConstants.UNKNOWN)
				return false
			}
			return true
		})
	})
}
