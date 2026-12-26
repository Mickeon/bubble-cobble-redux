// requires: handcrafted
// requires: urban_decor

ServerEvents.tags("item", event => {
	event.add("minecraft:piglin_loved", "handcrafted:golden_thin_pot", "handcrafted:golden_thick_pot", "handcrafted:golden_wide_pot", "handcrafted:golden_medium_pot") //Reported: https://github.com/terrarium-earth/Handcrafted/issues/152
	event.add("urban_decor:toolboxes", "handcrafted:hammer") // Allows changing Urban Decor's furniture with it.
})

ServerEvents.tags("block", event => {
	event.add("minecraft:enchantment_power_provider", "#handcrafted:shelves") // https://github.com/terrarium-earth/Handcrafted/issues/136
	event.add("minecraft:guarded_by_piglins", "handcrafted:golden_thin_pot", "handcrafted:golden_thick_pot", "handcrafted:golden_wide_pot", "handcrafted:golden_medium_pot") // Reported: https://github.com/terrarium-earth/Handcrafted/issues/152

	// Bugged. See also https://github.com/terrarium-earth/Handcrafted/issues/132.
	event.add("c:relocation_not_supported",	"#handcrafted:nightstands", "#handcrafted:desks", "#handcrafted:counters", "#handcrafted:tables", "#handcrafted:benches", "#handcrafted:couches", "immersive_furniture:furniture_proxy")

	// Custom sound when opening HandCrafted's containers.
	// TODO: Expand to include more generic containers?
	event.add("bubble_cobble:handcrafted_containers",
		"#handcrafted:cupboards",
		"#handcrafted:drawers",
		"#handcrafted:desks",
		"#handcrafted:side_tables",
		"#handcrafted:nightstands" ,
		"#handcrafted:counters",
		"#handcrafted:shelves",
	)

	// Allows sitting on them on Create contraptions.
	// Should be moved to another script later.
	event.add("create:seats",
		"#handcrafted:benches",
		"#handcrafted:chairs",
		"#handcrafted:couches",
		"#handcrafted:dining_benches",
		"urban_decor:plastic_chair",
		"urban_decor:stainless_steel_chair",
		"urban_decor:booth",
		"urban_decor:toilet",
		"urban_decor:dark_toilet",
		"urban_decor:bathtub",
		"urban_decor:dark_bathtub",
	)
})

ServerEvents.recipes(event => {
	if (Platform.isLoaded("brewinandchewin")) {
		// Just kinda makes sense.
		event.remove({id: "handcrafted:berry_jam_jar"})
		event.shapeless(Item.of("handcrafted:berry_jam_jar"), Ingredient.of("brewinandchewin:sweet_berry_jam"))
		event.shapeless(Item.of("brewinandchewin:sweet_berry_jam"), Ingredient.of("handcrafted:berry_jam_jar"))
	}
})

PlayerEvents.chestOpened("minecraft:generic_9x3", event => {
	if (event.block && event.block.hasTag("bubble_cobble:handcrafted_containers")) {
		// event.player.playNotifySound("relics:ability_locked", "players", 1, 1)
		event.player.playNotifySound("create:blaze_munch", "players", 0.25, 2.0)
	}
})

// Allow Handcrafted's Hammer to do the shape-changing job of other similar mods.
// Allow Handcrafted's Hammer to nudge furniture like Immersive Furniture's Mallet.
BlockEvents.rightClicked(event => {
	if (event.item.id != "handcrafted:hammer") {
		return
	}

	let {block, player, hand, item} = event
	// I need to put the item in the player's hands and then swiftly switch it out.
	if (block.mod == "immersive_furniture") {
		let simulated_item = Item.of("immersive_furniture:mallet")
		player.setItemInHand(hand, simulated_item)
		let use_context = new $UseOnContext(player, hand, event.hitResult)
		let result = simulated_item.useOn(use_context)
		player.setItemInHand(hand, item)

		if (result.consumesAction()) {
			player.swing(hand, true)
		}
	}
})
