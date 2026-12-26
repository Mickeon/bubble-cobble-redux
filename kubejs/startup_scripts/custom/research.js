/**
 * @import {$KubeJSMenu, $InventoryKJSSlot} from "@package/dev/latvian/mods/kubejs/gui"
 * @import {$KubeBlockEntity, $InventoryAttachment$Wrapped} from "@package/dev/latvian/mods/kubejs/block/entity"
 */

StartupEvents.registry("block", event => {
	event.create("bubble_cobble:research_station")
			.property(BlockProperties.HORIZONTAL_FACING)
			.property(BlockProperties.OPEN)
			.property(BlockProperties.LIT)
			.soundType(SoundType.NETHERITE_BLOCK)
			.hardness(5)
			.defaultState(callback => {
				callback.set(BlockProperties.OPEN, false)
				callback.set(BlockProperties.LIT, false)
			})
			.placementState(callback => {
				callback.set(BlockProperties.HORIZONTAL_FACING, callback.getHorizontalDirection().getOpposite())
			})
			.blockEntity(info => {
				info.inventory("inventory", ["up", "east", "north", "south", "west"], 1, 1, /** @param {$ItemStack} item */ (item) => item.hasTag("bubble_cobble:researchable"))
				// info.rightClickOpensInventory("inventory")
				info.ticking()
				info.serverTicking()
				info.tickFrequency(SEC)
			})
			.rightClick(callback => global.research_station_on_right_click(callback))
			.tagBlock([
				"minecraft:mineable/pickaxe",
			])
			.item(item => {
				item.unstackable()
				item.fireResistant()
				item.tag([
					"supplementaries:overencumbering"
				])
			})
})

StartupEvents.registry("sound_event", event => {
	event.create("bubble_cobble:block.research_station.open")
	event.create("bubble_cobble:block.research_station.close")
	event.create("bubble_cobble:ui.research_complete")
})

/** @param {import("@package/dev/latvian/mods/kubejs/block").$BlockRightClickedKubeEvent} */
global.research_station_on_right_click = function(event) {
	let player = event.player

	if (player.isShiftKeyDown()) {
		let result = event.item.useOn(new $UseOnContext(player, event.hand, event.hitResult))
		if (result.indicateItemUse()) {
			return
		}
		ResearchManager.open_research_shop(player)
		return
	}
	ResearchManager.Station.open(player, event.block.entity)
}

const ResearchManager = global.ResearchManager = exports.ResearchManager = {
	Station: {
		// There's no other way, I need to know which players are interacting with what station.
		/** @type {$Map<$Player, $KubeBlockEntity>} */
		player_to_station_table: Utils.newMap(),

		/** @param {$Player} @returns {$KubeBlockEntity?} */
		get_accessed_by: function(player) {
			let station = this.player_to_station_table.get(player)
			if (!station || station.isRemoved()) {
				console.warn(`Attempted to access non-existent Research Station at ${station?.blockPos} for ${player.username}`)
				return null
			}
			return station
		},

		/** @param {$Player} player @param {$KubeBlockEntity} station */
		open: function(player, station) {
			let inventory = /** @type {$InventoryAttachment$Wrapped} */ (station.attachments.get("inventory"))
			player.openInventoryGUI(inventory, station.block.block.name)
			let menu = /** @type {$KubeJSMenu} */ (player.containerMenu)

			if (!this.player_to_station_table.containsValue(station)) {
				// First player accessing the station.
				station.block.setBlockState(Block.withProperties(station.getBlockState(), {open: true}))
				play_sound_globally(station.level, station.blockPos.center, "bubble_cobble:block.research_station.open", "blocks", 0.5)
			}
			this.player_to_station_table.putIfAbsent(player, station)

			player.server.scheduleRepeatingInTicks(1, callback => {
				if (!player || !this.player_to_station_table.containsKey(player)) {
					callback.clear()
					return
				}

				if (player.isRemoved()
				|| station.isRemoved()
				|| player.containerMenu != menu
				|| player.distanceToBlock(station.blockPos) > player.blockInteractionRange() * 1.5
				) {
					this.close(player, station, menu)
					callback.clear()
					return
				}
			})
		},

		/** @param {$Player} player @param {$KubeBlockEntity} station @param {$KubeJSMenu} menu */
		close: function(player, station, menu) {
			this.player_to_station_table.remove(player)

			if (player.containerMenu == menu) {
				player.closeMenu()
			}

			if (!this.player_to_station_table.containsValue(station) && !station.isRemoved()) {
				// No one else is accessing the station.
				station.block.setBlockState(Block.withProperties(station.getBlockState(), {open: false}))
				play_sound_globally(station.level, station.blockPos.center, "bubble_cobble:block.research_station.close", "blocks", 0.5)
			}
		},
	},

	/** @param {$Player} player @param {$ItemStack} item_stack  */
	can_donate: function(player, item_stack) {
		if (item_stack.isEmpty()) {
			return false
		}

		let id = this.get_entry_id_for_item(item_stack)
		return this.get_remaining_amount(player, id) > 0
	},

	/** @param {$Player} player @param {$ItemStack} item_stack @param {number} limit */
	donate: function(player, item_stack, limit) {
		if (!this.can_donate(player, item_stack)) {
			return false
		}

		limit = limit || 99
		let data = player.getPersistentData()
		if (!data.contains("donations_left")) {
			data.put("donations_left", {})
		}
		let id = ResearchManager.get_entry_id_for_item(item_stack)
		let donating_amount_left = ResearchManager.get_remaining_amount(player, id)
		let donating_amount = Math.min(item_stack.getCount(), donating_amount_left, limit)
		data.getCompound("donations_left").putInt(id, donating_amount_left - donating_amount)

		item_stack.shrink(donating_amount)
		return true
	},

	/** @param {$Player} player @param {string} id @returns {number} */
	get_remaining_amount: function(player, id) {
		return player.getPersistentData().getCompound("donations_left").contains(id)
				? player.getPersistentData().getCompound("donations_left").getInt(id)
				: this.get_required_amount(id)
	},
	/** @param {string} id @returns {number=} */
	get_required_amount: function(id) {
		return this.research_entries[id]?.required || 0
	},


	item_to_research_table: Utils.lazy(() => {
		let table = /** @type {Record<string, string>} */ ({})
		for (let id in ResearchManager.research_entries) {
			let entry = ResearchManager.research_entries[id]
			for (let unlock of entry.unlocks) {
				let item_id = unlock.item?.id || unlock.item
				table[item_id] = id
			}
		}

		return table
	}),
	/** @param {$ItemStack} item_stack @returns {string} */
	get_entry_id_for_item: function(item_stack) {
		return this.item_to_research_table.get()[item_stack.id] || ""
	},
	get_researchable_item_ids: function() {
		return Object.keys(this.item_to_research_table.get())
	},

	/**
	 * @typedef Unlock
	 * @property {import("@package/net/minecraft/world/item").$ItemStack_ | {components: import("@package/net/minecraft/core/component").$DataComponentMap_}} item
	 * @property {number=} price In Numismatics's Spurs.
	 *
	 * @typedef ResearchEntry
	 * @property {Array<Unlock>} unlocks
	 * @property {number} required
	 * @property {string=} name As it appears in the Field Guide.
	 * @property {string=} description As it appears in the Field Guide.
	 * @property {number=} default_count If not further specified by an unlock's item.
	 * @property {number=} default_price If not further specified by an unlock.
	 */
	/** @type {Record<string, ResearchEntry>} */
	research_entries: {
		// "tuff": {
		// 	unlocks: [
		// 		{item: "minecraft:tuff", price: 64},
		// 		{item: "minecraft:tuff_bricks", price: 64},
		// 		{item: "minecraft:polished_tuff", price: 64},
		// 		{item: "minecraft:chiseled_tuff", price: 64},
		// 		{item: "minecraft:chiseled_tuff_bricks", price: 64},
		// 		{item: "create:cut_tuff"},
		// 		{item: "create:polished_cut_tuff"},
		// 		{item: "create:cut_tuff_bricks"},
		// 		{item: "create:small_tuff_bricks"},
		// 		{item: "create:layered_tuff"},
		// 		{item: "create:tuff_pillar"},
		// 		{item: "bits_n_bobs:tuff_tiles"}
		// 	],
		// 	default_count: 32,
		// 	default_price: 72,
		// 	required: 16,
		// 	description: "You gotta say it like you're chewing on a big, scrumptious apple.",
		// },
		"sulfur": {
			unlocks: [
				{item: "minecraft:sulfur", price: 64},
				{item: "minecraft:chiseled_sulfur"},
				{item: "minecraft:polished_sulfur"},
				{item: "minecraft:sulfur_bricks"},
				{item: {id: "minecraft:potent_sulfur", count: 4}},
			],
			default_count: 32,
			default_price: 72,
			required: 32,
		},
		"cinnabar": {
			unlocks: [
				{item: "minecraft:cinnabar", price: 64},
				{item: "minecraft:chiseled_cinnabar"},
				{item: "minecraft:polished_cinnabar"},
				{item: "minecraft:cinnabar_bricks"},
			],
			default_count: 32,
			default_price: 72,
			required: 32,
		},
		"resin_bricks": {
			unlocks: [
				{item: "minecraft:resin_bricks", price: 64},
				{item: "minecraft:chiseled_resin_bricks"},
			],
			default_count: 32,
			default_price: 72,
			required: 32,
		},
		"veridium": {
			unlocks: [
				{item: "create:veridium", price: 64},
				{item: "create:veridium_pillar"},
				{item: "create:cut_veridium"},
				{item: "create:cut_veridium_bricks"},
				{item: "create:small_veridium_bricks"},
				{item: "create:layered_veridium"},
				{item: "create:polished_cut_veridium"},
				{item: "bits_n_bobs:veridium_tiles"},
			],
			default_count: 32,
			default_price: 72,
			required: 32,
			description: "I've seen a random wiki page claiming that Veridium is \"likely named after the Spanish word \"verde\"\". No. Etymology, my baby. It's from the Latin word \"viridis\".",
		},
		"asurine": {
			unlocks: [
				{item: "create:asurine", price: 64},
				{item: "create:asurine_pillar"},
				{item: "create:cut_asurine"},
				{item: "create:cut_asurine_bricks"},
				{item: "create:small_asurine_bricks"},
				{item: "create:layered_asurine"},
				{item: "create:polished_cut_asurine"},
				{item: "bits_n_bobs:asurine_tiles"},
			],
			default_count: 32,
			default_price: 72,
			required: 32,
		},
		"ochrum": {
			unlocks: [
				{item: "create:ochrum", price: 64},
				{item: "create:ochrum_pillar"},
				{item: "create:cut_ochrum"},
				{item: "create:cut_ochrum_bricks"},
				{item: "create:small_ochrum_bricks"},
				{item: "create:layered_ochrum"},
				{item: "create:polished_cut_ochrum"},
				{item: "bits_n_bobs:ochrum_tiles"},
			],
			default_count: 32,
			default_price: 72,
			required: 32,
		},
		"crimsite": {
			unlocks: [
				{item: "create:crimsite", price: 64},
				{item: "create:crimsite_pillar"},
				{item: "create:cut_crimsite"},
				{item: "create:cut_crimsite_bricks"},
				{item: "create:small_crimsite_bricks"},
				{item: "create:layered_crimsite"},
				{item: "create:polished_cut_crimsite"},
				{item: "bits_n_bobs:crimsite_tiles"},
			],
			default_count: 32,
			default_price: 72,
			required: 32,
		},
		"limestone": {
			unlocks: [
				{item: "create:limestone", price: 64},
				{item: "create:limestone_pillar"},
				{item: "create:cut_limestone"},
				{item: "create:cut_limestone_bricks"},
				{item: "create:small_limestone_bricks"},
				{item: "create:layered_limestone"},
				{item: "create:polished_cut_limestone"},
				{item: "bits_n_bobs:limestone_tiles"},
			],
			default_count: 32,
			default_price: 72,
			required: 32,
			description: "\"Candle?\"\n\"hi\"\n\"Completely unrelated, I discovered that in the modpack there's like... 3 Limestones\"\n\"that sucks. get rid of them.\"\n\n\"😖💥🧊😖💥\""
		},
		"scoria": {
			unlocks: [
				{item: "create:scoria", price: 64},
				{item: "create:scoria_pillar"},
				{item: "create:cut_scoria"},
				{item: "create:cut_scoria_bricks"},
				{item: "create:small_scoria_bricks"},
				{item: "create:layered_scoria"},
				{item: "create:polished_cut_scoria"},
				{item: "bits_n_bobs:scoria_tiles"},
			],
			default_count: 32,
			default_price: 72,
			required: 32,
		},
		"scorchia": {
			unlocks: [
				{item: "create:scorchia", price: 64},
				{item: "create:scorchia_pillar"},
				{item: "create:cut_scorchia"},
				{item: "create:cut_scorchia_bricks"},
				{item: "create:small_scorchia_bricks"},
				{item: "create:layered_scorchia"},
				{item: "create:polished_cut_scorchia"},
				{item: "bits_n_bobs:scorchia_tiles"},
			],
			default_count: 32,
			default_price: 72,
			required: 32,
		},
		"clay_bricks": {
			unlocks: [
				{item: "minecraft:bricks"},
				{item: "createdeco:short_red_bricks"},
				{item: "createdeco:tiled_red_bricks"},
				{item: "createdeco:long_red_bricks"},
				{item: "createdeco:corner_red_bricks"},
				{item: "createdeco:cracked_red_bricks"},
				{item: "createdeco:mossy_red_bricks"},
			],
			default_count: 32,
			default_price: 64,
			required: 16,
			description: "I know it makes sense, but why does it take 4 Bricks for... 1 Bricks? You know what I am saying? This roof is gonna take so long, damn it!",
			name: "Clay Bricks",
		},
		"verdant_bricks": {
			unlocks: [
				{item: "createdeco:verdant_bricks"},
				{item: "createdeco:short_verdant_bricks"},
				{item: "createdeco:tiled_verdant_bricks"},
				{item: "createdeco:long_verdant_bricks"},
				{item: "createdeco:corner_verdant_bricks"},
				{item: "createdeco:cracked_verdant_bricks"},
				{item: "createdeco:mossy_verdant_bricks"},
			],
			default_count: 32,
			default_price: 80,
			required: 16,
			description: "I've seen a random wiki page claiming that Veridium is \"likely named after the Spanish word \"verde\"\". No. Etymology, my baby. It's from the Latin word \"viridis\"",
		},
		"scarlet_bricks": {
			unlocks: [
				{item: "createdeco:scarlet_bricks"},
				{item: "createdeco:short_scarlet_bricks"},
				{item: "createdeco:tiled_scarlet_bricks"},
				{item: "createdeco:long_scarlet_bricks"},
				{item: "createdeco:corner_scarlet_bricks"},
				{item: "createdeco:cracked_scarlet_bricks"},
				{item: "createdeco:mossy_scarlet_bricks"},
			],
			default_count: 32,
			default_price: 80,
			required: 16,
			description: "Make from Crimsite, but they're really not *that* \"Crimson\". A bit unusual, really. In fact, they resemble the saturated clay Bricks from all the way back in Classic.",
		},
		"blue_bricks": {
			unlocks: [
				{item: "createdeco:blue_bricks"},
				{item: "createdeco:short_blue_bricks"},
				{item: "createdeco:tiled_blue_bricks"},
				{item: "createdeco:long_blue_bricks"},
				{item: "createdeco:corner_blue_bricks"},
				{item: "createdeco:cracked_blue_bricks"},
				{item: "createdeco:mossy_blue_bricks"},
			],
			default_count: 32,
			default_price: 80,
			required: 16,
			description: "When the people in charge of BLU's side can't be bothered and decide to copy RED's homework.",
		},
		"pearl_bricks": {
			unlocks: [
				{item: "createdeco:pearl_bricks"},
				{item: "createdeco:short_pearl_bricks"},
				{item: "createdeco:tiled_pearl_bricks"},
				{item: "createdeco:long_pearl_bricks"},
				{item: "createdeco:corner_pearl_bricks"},
				{item: "createdeco:cracked_pearl_bricks"},
				{item: "createdeco:mossy_pearl_bricks"},
			],
			default_count: 32,
			default_price: 80,
			required: 16,
			description: "So many white bricks it's enough to withstand at least 2 spicy peppers.",
		},
		"prismarine": {
			unlocks: [
				{item: "minecraft:prismarine"},
				{item: "minecraft:prismarine_bricks"},
				{item: "minecraft:dark_prismarine"},
			],
			default_count: 32,
			default_price: 64,
			required: 32,
		},
		"sea_lantern": {
			unlocks: [{item: {id: "minecraft:sea_lantern", count: 8}, price: 24}],
			required: 8,
		},
		"blackstone": {
			unlocks: [
				{item: "minecraft:blackstone"},
				{item: "minecraft:chiseled_polished_blackstone"},
				{item: "minecraft:polished_blackstone"},
				{item: "minecraft:polished_blackstone_bricks"},
				{item: "minecraft:cracked_polished_blackstone_bricks"},
				{item: "supplementaries:blackstone_tile"},
			],
			default_count: 32,
			default_price: 64,
			required: 32,
		},
		"quartz": {
			unlocks: [
				{item: "minecraft:quartz_block"},
				{item: "minecraft:quartz_bricks"},
				{item: "minecraft:quartz_pillar"},
				{item: "minecraft:smooth_quartz"},
				{item: "minecraft:chiseled_quartz_block"},
			],
			default_count: 32,
			default_price: 64,
			required: 32,
		},
		"copper": {
			unlocks: [
				{item: "minecraft:cut_copper"},
				{item: "minecraft:copper_grate"},
			],
			default_count: 32,
			default_price: 64,
			required: 32,
		},
		"copper_bulb": {
			unlocks: [
				{item: "minecraft:copper_bulb"},
				{item: "minecraft:exposed_copper_bulb"},
				{item: "minecraft:weathered_copper_bulb"},
				{item: "minecraft:oxidized_copper_bulb"},
			],
			default_count: 8,
			default_price: 24,
			required: 16,
		},
		// "netherrack": {
		// 	unlocks: [
		// 		{item: "minecraft:netherrack", price: 8},
		// 		{item: "minecraft:nether_brick", price: 16},
		// 		{item: "minecraft:nether_bricks", price: 64},
		// 		{item: "minecraft:chiseled_nether_bricks", price: 64},
		// 		{item: "minecraft:cracked_nether_bricks", price: 64},
		// 		{item: "minecraft:red_nether_bricks", price: 64},
		// 	],
		// 	default_count: 32,
		// 	default_price: 64,
		// 	required: 128,
		// 	description: "I spent 5 minutes researching red bean rock from Hell and all I got is this lousy shirt.",
		// },
		"copycat": {
			unlocks: [
				{item: "create:copycat_panel"},
				{item: "create:copycat_step"},
				{item: "copycats:copycat_block"},
				{item: {id: "copycats:copycat_door", count: 4}, price: 16},
				{item: {id: "copycats:copycat_iron_door", count: 4}, price: 16},
				{item: {id: "copycats:copycat_sliding_door", count: 4}, price: 16},
				{item: {id: "copycats:copycat_folding_door", count: 4}, price: 16},
				{item: {id: "copycats:copycat_trapdoor", count: 4}, price: 16},
				{item: {id: "copycats:copycat_iron_trapdoor", count: 4}, price: 16},
			],
			default_count: 32,
			default_price: 128,
			required: 64,
		},
		"industrial_iron": {
			unlocks: [
				{item: "create:industrial_iron_block"},
				{item: "createdeco:industrial_iron_sheet_metal", price: 96}
			],
			default_count: 32,
			default_price: 64,
			required: 32,
			description:  "It's... Iron? The way it's meant to be. Unlike Minecraft's own idealized standards, this one is meant to look pretty and that's it.",
		},
		"towel_block": {
			unlocks: [
				// TODO: A way to parse a regex.
				{item: "urban_decor:white_towel_block"},
				{item: "urban_decor:light_gray_towel_block"},
				{item: "urban_decor:gray_towel_block"},
				{item: "urban_decor:black_towel_block"},
				{item: "urban_decor:brown_towel_block"},
				{item: "urban_decor:red_towel_block"},
				{item: "urban_decor:orange_towel_block"},
				{item: "urban_decor:yellow_towel_block"},
				{item: "urban_decor:lime_towel_block"},
				{item: "urban_decor:green_towel_block"},
				{item: "urban_decor:cyan_towel_block"},
				{item: "urban_decor:light_blue_towel_block"},
				{item: "urban_decor:blue_towel_block"},
				{item: "urban_decor:purple_towel_block"},
				{item: "urban_decor:magenta_towel_block"},
				{item: "urban_decor:pink_towel_block"},
			],
			default_count: 32,
			default_price: 64,
			required: 32,
			description: "I am not sure how exactly you're capable of compressing flimsy sheets into relatively sturdy matter with your bare hands. I commend you.",
		},
		"porcelain": {
			unlocks: [
				{item: "urban_decor:porcelain_block"},
				{item: "urban_decor:porcelain_bricks"},
				{item: "urban_decor:porcelain_tiles"},
			],
			default_count: 32,
			default_price: 64,
			required: 16,
			description: "Ceramic, clay, same thing... No, not really. Not to be confused with Clay, either. This one is fine china.",
		},
		"dark_porcelain": {
			unlocks: [
				{item: "urban_decor:dark_porcelain_block"},
				{item: "urban_decor:dark_porcelain_bricks"},
				{item: "urban_decor:dark_porcelain_tiles"},
				{item: "urban_decor:checkered_porcelain_tiles"}, // Ideally should unlock when having both porcelain and dark_porcelain.
			],
			default_count: 32,
			default_price: 64,
			required: 16,
			description: "Ceramic, clay, same thing... No, not really. Not to be confused with Clay, either. This one is fine china.",
		},
		"cherry_porcelain": {
			unlocks: [
				{item: "urban_decor:cherry_wrapped_porcelain_block"},
				{item: "urban_decor:cherry_wrapped_porcelain_bricks"},
				{item: "urban_decor:cherry_wrapped_porcelain_tiles"},
			],
			default_count: 32,
			default_price: 96,
			required: 16,
			description: "No cherries were harmed in the making of this research. Mostly because I couldn't find any. Trust me, I uprooted all the sakura trees I could find, just to make sure",
		},
		"daffodil_porcelain": {
			unlocks: [
				{item: "urban_decor:daffodil_wrapped_porcelain_block"},
				{item: "urban_decor:daffodil_wrapped_porcelain_bricks"},
				{item: "urban_decor:daffodil_wrapped_porcelain_tiles"},
			],
			default_count: 32,
			default_price: 96,
			required: 16,
		},
		"spring_porcelain": {
			unlocks: [
				{item: "urban_decor:spring_wrapped_porcelain_block"},
				{item: "urban_decor:spring_wrapped_porcelain_bricks"},
				{item: "urban_decor:spring_wrapped_porcelain_tiles"},
			],
			default_count: 32,
			default_price: 96,
			required: 16,
		},
		"mint_porcelain": {
			unlocks: [
				{item: "urban_decor:mint_wrapped_porcelain_block"},
				{item: "urban_decor:mint_wrapped_porcelain_bricks"},
				{item: "urban_decor:mint_wrapped_porcelain_tiles"},
			],
			default_count: 32,
			default_price: 96,
			required: 16,
		},
		"azure_porcelain": {
			unlocks: [
				{item: "urban_decor:azure_wrapped_porcelain_block"},
				{item: "urban_decor:azure_wrapped_porcelain_bricks"},
				{item: "urban_decor:azure_wrapped_porcelain_tiles"},
			],
			default_count: 32,
			default_price: 96,
			required: 16,
		},
		"ruby_porcelain": {
			unlocks: [
				{item: "urban_decor:ruby_wrapped_porcelain_block"},
				{item: "urban_decor:ruby_wrapped_porcelain_bricks"},
				{item: "urban_decor:ruby_wrapped_porcelain_tiles"},
			],
			default_count: 32,
			default_price: 96,
			required: 16,
		},
		"tatami": {
			unlocks: [
				{item: {id: "farmersdelight:tatami", count: 32}, price: 64},
				{item: {id: "farmersdelight:full_tatami_mat", count: 32}, price: 32},
				{item: {id: "farmersdelight:half_tatami_mat", count: 32}, price: 16},
			],
			required: 32,
			description: "Ah, they connect if you place them on the sides. That's neat.\nCan I get my straw back?",
			render: [
				"0,0,0|farmersdelight:tatami",
				"1,0,0|farmersdelight:half_tatami_mat",
				"0,0,-1|farmersdelight:full_tatami_mat|facing=east,part=foot",
				"1,0,-1|farmersdelight:full_tatami_mat|facing=east,part=head",
			]
		},
		"hearthy_tatami": {
			unlocks: [
				{item: {id: "cobblemon:tatami_block", count: 32}, price: 64},
				{item: {id: "cobblemon:tatami_mat", count: 32}, price: 22},
			],
			required: 32,
			description: "Sir, a second Tatami Mat has hit the modpack.\nThey loosely connect, too, if you spin them around.",
			render: [
				"0,0,0|cobblemon:tatami_block|facing=east",
				"1,0,0|cobblemon:tatami_block|facing=west",
				"0,0,-1|cobblemon:tatami_mat|facing=east",
				"1,0,-1|cobblemon:tatami_mat|facing=west",
			]
		},
		"terracotta_shingles": {
			unlocks: [
				// TODO: A way to parse a regex.
				{item: "arts_and_crafts:terracotta_shingles"},
				{item: "arts_and_crafts:white_terracotta_shingles"},
				{item: "arts_and_crafts:light_gray_terracotta_shingles"},
				{item: "arts_and_crafts:gray_terracotta_shingles"},
				{item: "arts_and_crafts:black_terracotta_shingles"},
				{item: "arts_and_crafts:brown_terracotta_shingles"},
				{item: "arts_and_crafts:red_terracotta_shingles"},
				{item: "arts_and_crafts:orange_terracotta_shingles"},
				{item: "arts_and_crafts:yellow_terracotta_shingles"},
				{item: "arts_and_crafts:lime_terracotta_shingles"},
				{item: "arts_and_crafts:green_terracotta_shingles"},
				{item: "arts_and_crafts:cyan_terracotta_shingles"},
				{item: "arts_and_crafts:light_blue_terracotta_shingles"},
				{item: "arts_and_crafts:blue_terracotta_shingles"},
				{item: "arts_and_crafts:purple_terracotta_shingles"},
				{item: "arts_and_crafts:magenta_terracotta_shingles"},
				{item: "arts_and_crafts:pink_terracotta_shingles"},
				{item: "quark:shingles"},
				{item: "quark:white_shingles"},
				{item: "quark:light_gray_shingles"},
				{item: "quark:gray_shingles"},
				{item: "quark:black_shingles"},
				{item: "quark:brown_shingles"},
				{item: "quark:red_shingles"},
				{item: "quark:orange_shingles"},
				{item: "quark:yellow_shingles"},
				{item: "quark:lime_shingles"},
				{item: "quark:green_shingles"},
				{item: "quark:cyan_shingles"},
				{item: "quark:light_blue_shingles"},
				{item: "quark:blue_shingles"},
				{item: "quark:purple_shingles"},
				{item: "quark:magenta_shingles"},
				{item: "quark:pink_shingles"},
			],
			default_count: 32,
			default_price: 64,
			required: 32,
		},

		// Create.
		"blaze_burner": {
			unlocks: [{item: {id: "create:blaze_burner", count: 1}, price: 24}],
			required: 4,
			description: "You can use Flint 'n' Steel to light these up. Put them on top of Soul Soil, too."
		},
		"mechanical_belt": {
			unlocks: [{item: {id: "create:belt_connector", count: 4}, price: 16}],
			required: 8,
		},
		"chain_conveyor": {
			unlocks: [{item: {id: "create:chain_conveyor", count: 8}, price: 32}],
			required: 16,
		},
		"clutch": {
			unlocks: [{item: {id: "create:clutch", count: 4}, price: 12}],
			required: 4,
		},
		"gearshift": {
			unlocks: [{item: {id: "create:gearshift", count: 4}, price: 12}],
			unlocks: [{item: {id: "create:adjustable_chain_gearshift", count: 4}, price: 24}],
			required: 4,
		},
		"gearshift": {
			unlocks: [{item: {id: "create:encased_chain_drive", count: 8}, price: 32}],
			required: 16,
		},
		"water_wheel": {
			unlocks: [
				{item: {id: "create:water_wheel", count: 8}, price: 16},
				{item: {id: "create:large_water_wheel", count: 8}, price: 32},
			],
			required: 32,
		},
		"encased_fan": {
			unlocks: [{item: {id: "create:encased_fan", count: 1}, price: 12}],
			required: 4,
		},
		"millstone": {
			unlocks: [{item: {id: "create:millstone", count: 1}, price: 12}],
			required: 2,
		},
		"crushing_wheel": {
			unlocks: [{item: {id: "create:crushing_wheel", count: 2}, price: 64}],
			required: 2,
		},
		"weighted_ejector": {
			unlocks: [{item: {id: "create:weighted_ejector", count: 2}, price: 16}],
			required: 4,
		},
		"precision_mechanism": {
			unlocks: [{item: {id: "create:precision_mechanism", count: 1}, price: 64}],
			required: 4,
		},
		"stressometer": {
			unlocks: [
				{item: {id: "create:stressometer", count: 1}, price: 16},
				{item: {id: "create:speedometer", count: 1}, price: 16},
			],
			required: 2,
		},
		"spout": {
			unlocks: [{item: {id: "create:spout", count: 1}, price: 12}],
			required: 2,
		},
		"mechanical_press": {
			unlocks: [{item: {id: "create:mechanical_press", count: 4}, price: 24}],
			required: 2,
		},
		"mechanical_mixer": {
			unlocks: [{item: {id: "create:mechanical_mixer", count: 4}, price: 12}],
			required: 2,
		},
		"mechanical_drill": {
			unlocks: [{item: {id: "create:mechanical_drill", count: 2}, price: 12}],
			required: 4,
		},
		"windmill_bearing": {
			unlocks: [{item: {id: "create:windmill_bearing", count: 4}, price: 12}],
			required: 4,
			description: "Our project was: Holland! There we were reading: \"My Friend Hands, from Holland.\". And we made... windmills! And stuck blue strips of paper onto white strips of paper. They were... \"canals\". And we kept talking about \"tulips\" and \"cheese\". In the end I thought they... grew cheese, and ate tulips."
		},
		"windmill_sail": {
			unlocks: [{item: {id: "create:white_sail", count: 4}, price: 12}],
			required: 8,
		},
		"andesite_funnel": {
			unlocks: [{item: {id: "create:andesite_funnel", count: 8}, price: 32}],
			required: 16,
		},
		"brass_funnel": {
			unlocks: [{item: {id: "create:brass_funnel", count: 8}, price: 128}],
			required: 16,
		},
		"andesite_tunnel": {
			unlocks: [{item: {id: "create:andesite_tunnel", count: 8}, price: 36}],
			required: 16,
		},
		"brass_tunnel": {
			unlocks: [{item: {id: "create:brass_tunnel", count: 8}, price: 144}],
			required: 16,
		},
		"mechanical_crafter": {
			unlocks: [{item: {id: "create:mechanical_crafter", count: 3}, price: 72}],
			required: 24,
		},
		"mechanical_saw": {
			unlocks: [{item: {id: "create:mechanical_saw", count: 2}, price: 12}],
			required: 4,
		},
		"deployer": {
			unlocks: [{item: {id: "create:deployer", count: 2}, price: 80}],
			required: 4,
		},
		"rotation_speed_controller": {
			unlocks: [{item: {id: "create:rotation_speed_controller", count: 1}, price: 160}],
			required: 4,
		},
		"mechanical_arm": {
			unlocks: [{item: {id: "create:mechanical_arm", count: 1}, price: 160}],
			required: 4,
		},
		"mechanical_harvester": {
			unlocks: [{item: {id: "create:mechanical_harvester", count: 2}, price: 16}],
			required: 8,
		},
		"packager": {
			unlocks: [{item: {id: "create:packager", count: 2}, price: 48}],
			required: 4,
		},
		"package_frogport": {
			unlocks: [{item: {id: "create:package_frogport", count: 2}, price: 48}],
			required: 4,
		},
		"item_vault": {
			unlocks: [{item: {id: "create:item_vault", count: 4}, price: 24}],
			required: 16,
		},
		"stock_link": {
			unlocks: [{item: {id: "create:stock_link", count: 2}, price: 36}],
			required: 4,
		},
		"slicer": {
			unlocks: [{item: {id: "sliceanddice:slicer", count: 1}, price: 12}],
			required: 8,
		},
		"mechanical_fryer": {
			unlocks: [{item: {id: "create_bic_bit:mechanical_fryer", count: 1}, price: 12}],
			required: 8,
		},
		"blaze_cake": {
			unlocks: [{item: "create:blaze_cake", price: 64}],
			required: 16,
		},
		"table_cloth": {
			unlocks: [
				// TODO: Absolutely a way to parse a whole tag. create:dyed_table_cloths.
				{item: "create:white_table_cloth"},
				{item: "create:light_gray_table_cloth"},
				{item: "create:gray_table_cloth"},
				{item: "create:black_table_cloth"},
				{item: "create:brown_table_cloth"},
				{item: "create:red_table_cloth"},
				{item: "create:orange_table_cloth"},
				{item: "create:yellow_table_cloth"},
				{item: "create:lime_table_cloth"},
				{item: "create:green_table_cloth"},
				{item: "create:cyan_table_cloth"},
				{item: "create:light_blue_table_cloth"},
				{item: "create:blue_table_cloth"},
				{item: "create:purple_table_cloth"},
				{item: "create:magenta_table_cloth"},
				{item: "create:pink_table_cloth"},
				{item: "create:andesite_table_cloth", price: 128},
				{item: "create:copper_table_cloth", price: 128},
				{item: "create:brass_table_cloth", price: 256},
			],
			default_count: 32,
			default_price: 64,
			required: 8,
			description: "Where does the Andesite go? Does it hold the whole thing in place?",
		},
		"flywheel": {
			unlocks: [{item: {id: "create:flywheel", count: 1}, price: 1024}],
			required: 1,
			description: "It's a giant, spinning wheel. Why did you research this? What else do you want to know?",
		},

		// Miscellaneous items.
		"white_dye": {
			unlocks: [{item: {id: "minecraft:white_dye", count: 32}, price: 32}],
			required: 32,
			description: "I cannot make up what it's saying here? Oh no, wait, it's on black ink. We're good.",
		},
		"light_gray_dye": {
			unlocks: [{item: {id: "minecraft:light_gray_dye", count: 32}, price: 32}],
			required: 32,
		},
		"gray_dye": {
			unlocks: [{item: {id: "minecraft:gray_dye", count: 32}, price: 32}],
			required: 32,
			description: "Ten times the dye wasn't strong enough.",
		},
		"black_dye": {
			unlocks: [{item: {id: "minecraft:black_dye", count: 32}, price: 32}],
			required: 32,
		},
		"red_dye": {
			unlocks: [{item: {id: "minecraft:red_dye", count: 32}, price: 32}],
			required: 32,
			description: "They should make a new color that's, like, not bad.",
		},
		"orange_dye": {
			unlocks: [{item: {id: "minecraft:orange_dye", count: 32}, price: 32}],
			required: 32,
			description: "The fruit came before.",
		},
		"yellow": {
			unlocks: [{item: {id: "minecraft:yellow_dye", count: 32}, price: 32}],
			required: 32,
		},
		"lime_dye": {
			unlocks: [{item: {id: "minecraft:lime_dye", count: 32}, price: 32}],
			required: 32,
		},
		"green_dye": {
			unlocks: [{item: {id: "minecraft:green_dye", count: 32}, price: 32}],
			required: 32,
			description: "Sniffer? The Rift? What are you talking about? Come back to your senses, give me all of your Cactus Green and go punch some Sheep.",
		},
		"cyan_dye": {
			unlocks: [{item: {id: "minecraft:cyan_dye", count: 32}, price: 32}],
			required: 32,
		},
		"light_blue_dye": {
			unlocks: [{item: {id: "minecraft:light_blue_dye", count: 32}, price: 32}],
			required: 32,
		},
		"blue_dye": {
			unlocks: [{item: {id: "minecraft:blue_dye", count: 32}, price: 32}],
			required: 32,
		},
		"purple_dye": {
			unlocks: [{item: {id: "minecraft:purple_dye", count: 32}, price: 32}],
			required: 32,
		},
		"magenta_dye": {
			unlocks: [{item: {id: "minecraft:magenta_dye", count: 32}, price: 32}],
			required: 32,
		},
		"pink_dye": {
			unlocks: [{item: {id: "minecraft:pink_dye", count: 32}, price: 32}],
			required: 32,
		},
		"bleachdew": {
			unlocks: [{item: {id: "arts_and_crafts:bleachdew", count: 32}, price: 40}],
			required: 64,
			description: "Highly sought-after dye, popped from plants the ancients kept cramming in their mouths. Pppprobably why they all went exinct!",
		},
		"apricorn_seed": {
			unlocks: [
				{item: "cobblemon:red_apricorn_seed"},
				{item: "cobblemon:yellow_apricorn_seed"},
				{item: "cobblemon:green_apricorn_seed"},
				{item: "cobblemon:blue_apricorn_seed"},
				{item: "cobblemon:pink_apricorn_seed"},
				{item: "cobblemon:white_apricorn_seed"},
				{item: "cobblemon:black_apricorn_seed"},
			],
			required: 32,
			default_count: 2,
			default_price: 64
		},
		"coin": {
			unlocks: [
				{item: "numismatics:spur", price: 1},
				{item: "numismatics:bevel", price: 8},
				{item: "numismatics:sprocket", price: 16},
				{item: "numismatics:cog", price: 64},
				{item: "numismatics:crown", price: 512},
				{item: "numismatics:sun", price: 4096},
			],
			required: 64,
			description: "Why...?\nDo you not know what these are? Have you never been in a capitalist society?",
		},
	},

	get_research_ids: function() {
		return Object.keys(this.research_entries)
	},

	stage_for: function(id) {
		return "researched." + id
	},

	field_for: function(id) {
		return "bubble_cobble:research/" + id
	},

	field_lang_for: function(id) {
		return "bubble_cobble.research/" + id
	},

	make_render_for_field_composites: function(entry) {
		if (entry.render) {
			return entry.render // In case it's personalized.
		}
		let block_ids = []
		for (let unlock of entry.unlocks) {
			let block = Item.of(unlock.item).block
			if (!block) {
				continue // Not a BlockItem, can't render this one as a block.
			}
			block_ids.push(block.id)
		}

		if (block_ids.length <= 1) {
			return // Render for a single block is way too zoomed in. With no blocks it's useless.
		}

		// Reference:
		// "render": [
		// 	"0,0,0|minecraft:tuff",
		// 	"0,1,0|minecraft:tuff_bricks",
		// 	"0,2,0|minecraft:polished_tuff",
		// 	"-1,0,0|minecraft:chiseled_tuff",
		// 	"-1,1,0|minecraft:chiseled_tuff_bricks",
		// 	"-1,2,0|create:cut_tuff",
		// 	"-2,0,0|create:polished_cut_tuff",
		// 	"-2,1,0|create:cut_tuff_bricks",
		// 	"-2,2,0|create:small_tuff_bricks",
		// 	"-3,0,0|create:layered_tuff",
		// 	"-3,1,0|create:tuff_pillar",
		// 	"-3,2,0|bits_n_bobs:tuff_tiles"
		// ]

		// Try forming a square, but "leak" horizontally.
		let height = block_ids.length > 4 ? Math.round(Math.sqrt(block_ids.length)) : 2
		let x = 0
		let y = 0
		let render = []
		for (let i in block_ids) {
			let id = block_ids[i]
			x = Math.ceil(i / -height)
			y = i % height

			render.push(`${x.toFixed()},${y.toFixed()},0|${id}`)
		}
		return render
	},

	/** @param {$Player} player */
	open_research_shop: function(player) {
		player.server.runCommandSilent(`execute as ${player.uuid} run openshop @s research_rewarder`)
		play_sound_globally(player.level, player.position(), "create:stock_ticker_request", "blocks", 0.25, 1.8)
	},

	/** @param {$Player} player */
	reset_donations: function(player) {
		player.getPersistentData().remove("donations_left")
		this.update_donation_progress(player)
	},

	/** @param {$Player} player @param {$ItemStack=} specific_item @param {import("@package/net/minecraft/core").$BlockPos=} station_block_pos  */
	update_donation_progress: function(player, specific_item, station_block_pos) {
		let what_to_update = specific_item ? [this.get_entry_id_for_item(specific_item)] : this.get_research_ids()
		for (let id of what_to_update) {
			let field_guide_id = this.field_for(id)
			let stage = this.stage_for(id)
			if (this.get_remaining_amount(player, id) <= 0) {
				if (station_block_pos) {
					player.level.spawnFireworks(station_block_pos.center.x(), station_block_pos.center.y(), station_block_pos.center.z(), {
						flightDuration: 2,
						explosions: [
							{shape: "small_ball", colors: [Color.AQUA.getFireworkRGB()]}
						]}, 2
					)
				}
				FieldGuide.unlock(player, field_guide_id)
				player.stages.add(stage)
				player.playNotifySound("bubble_cobble:ui.research_complete", "records", 1.0, 1.0)
			} else {
				FieldGuide.revoke(player, field_guide_id)
				player.stages.remove(stage)
			}
		}
		player.sendData("bubble_cobble:update_donation_progress", player.getPersistentData().getCompound("donations_left"))
	},
}

// ClientEvents.menuScreenRegistry()
