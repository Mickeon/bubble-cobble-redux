// requires: lootjs

const GENERAL_FURNITURE = Ingredient.of("@handcrafted").except(/trim/)
		.or("#farmersdelight:cabinets")
		.or("@shutterup")
		.or(/urban_decor:.*(box|calendar|piano|grandfather_clock)/)
		.or(/create:.*window/)

ServerEvents.tags("item", event => {
	for (const wood_type of ["oak", "birch", "spruce", "jungle", "dark_oak", "bamboo", "acacia", "cherry", "mangrove", "warped", "crimson"]) {
		event.add(
			`bubble_cobble:${wood_type}_furniture`,
			GENERAL_FURNITURE.and(RegExp(`:${wood_type}`)).itemIds
		)
	}
})

LootJS.lootTables(event => {
	// Make Sniffers more accessible in a multiplayer setting.
	for (let table_id of ["minecraft:chests/underwater_ruin_small", "minecraft:chests/underwater_ruin_big"]) {
		event.getLootTable(table_id).firstPool()
			.addEntry("minecraft:sniffer_egg")
	}

	event.modifyLootTables(/.*chest.*/)
		.removeItem("minecraft:wheat_seeds")
		.removeItem("minecraft:beetroot_seeds")
		.replaceItem("supplementaries:flax_seeds", "farmersdelight:straw")
		.replaceItem("farmersdelight:rope", "supplementaries:rope")

	// Furniture time.
	if (Platform.isLoaded("handcrafted")) {
		let furniture_loot_table = event.create("kubejs:furniture", "chest")
		let furniture_pool = furniture_loot_table.createPool()

		furniture_pool.addEntry(
			LootEntry.tag("bubble_cobble:spruce_furniture", true).withWeight(10)
			.matchBiome("#minecraft:is_taiga"))

		furniture_pool.addEntry(
			LootEntry.tag("bubble_cobble:bamboo_furniture", true).withWeight(10)
			.matchBiome("#minecraft:is_jungle"))

		furniture_pool.addEntry(
			LootEntry.tag("bubble_cobble:jungle_furniture", true).withWeight(10)
			.matchBiome("#minecraft:is_jungle"))

		furniture_pool.addEntry(
			LootEntry.tag("bubble_cobble:dark_oak_furniture", true).withWeight(10)
			.matchBiome("#c:is_dark_forest"))

		furniture_pool.addEntry(
			LootEntry.tag("bubble_cobble:acacia_furniture", true).withWeight(10)
			.matchAnyOf(
				LootCondition.matchBiome("#minecraft:is_savanna"),
				LootCondition.matchBiome("#minecraft:is_badlands")
			)
		)

		furniture_pool.addEntry(
			LootEntry.tag("bubble_cobble:cherry_furniture", true).withWeight(10)
			.matchAnyOf(
				LootCondition.matchBiome("#c:is_floral"),
				LootCondition.matchBiome("#cobblemon:is_cherry_blossom")
			)
		)

		furniture_pool.addEntry(
			LootEntry.tag("bubble_cobble:mangrove_furniture", true).withWeight(10)
			.matchBiome("#c:is_swamp"))

		furniture_pool.addEntry(
			LootEntry.tag("bubble_cobble:oak_furniture", true).withWeight(2)
			.matchBiome("#c:is_plains"))

		furniture_pool.addEntry(
			LootEntry.tag("bubble_cobble:birch_furniture", true).withWeight(2)
			.matchBiome("#c:is_plains"))

		furniture_pool.addEntry(
			LootEntry.tag("bubble_cobble:warped_furniture", true).withWeight(5)
			.matchBiome("#c:in_nether"))

		furniture_pool.addEntry(
			LootEntry.tag("bubble_cobble:crimson_furniture", true).withWeight(5)
			.matchBiome("#c:in_nether"))

		furniture_pool.addEntry(
			LootEntry.tag("handcrafted:crockery", true).withWeight(10)
			.matchDimension("minecraft:overworld")
			.matchStructure("#minecraft:village")
		)

		furniture_pool.addEntry(
			LootEntry.tag("handcrafted:cushions", true).withWeight(5)
			.matchDimension("minecraft:overworld")
			.matchStructure("#minecraft:village")
		)

		furniture_pool.addEntry(
			LootEntry.tag("urban_decor:has_toolbox_variants", true).withWeight(10)
			.matchDimension("minecraft:overworld")
		)
		furniture_pool.addEntry(
			LootEntry.tag("urban_decor:has_wrapped_variants", true).withWeight(5)
			.matchDimension("minecraft:overworld")
		)
		furniture_pool.addEntry(
			LootEntry.tag("bits_n_bobs:chairs", true).withWeight(5)
			.matchDimension("minecraft:overworld")
		)
		furniture_pool.addEntry(
			LootEntry.tag("handcrafted:pots", true).withWeight(2)
			.matchDimension("minecraft:overworld")
		)

		furniture_pool.addEntry(
			LootEntry.tag("handcrafted:trophies", true).withWeight(1)
			.matchDimension("minecraft:overworld")
		)
		furniture_pool.addEntry(
			LootEntry.ofIngredient(/tatami/)
			.matchDimension("minecraft:overworld")
		)

		if (Platform.isLoaded("immersive_furniture")) {
			furniture_pool.addEntry(LootEntry.of("immersive_furniture:crafting_material").setCount([10, 20]).withWeight(400))
		} else {
			furniture_pool.addEntry(LootEntry.empty().withWeight(200))
		}

		event.forEachTable(/.*(chest|mvs).*/, table => {
			// event.forEachTable(/supplementaries:loot\/galleon\/chest/, table => {
			// console.log(`${table.lootType} |\t\t ${table.location}`)
			if (table.lootType == "BLOCK") {
				return // Otherwise, Chests would drop furniture at random when destroyed.
			}
			table.createPool().rolls(1).bonusRolls(2).addEntry(
				LootEntry.reference("kubejs:furniture")
					.matchLocation({position: {y: Range.atLeast(50)}})
					.randomChance(0.2)
			)
		})
	}

	// Doohickey time. Arbitary mod check, I just want something to fold.
	if (Platform.isLoaded("supplementaries")) {
		/** @param {RegistryTypes.ItemTag} tag  */
		let loot_table_from_tag = function(tag) {
			const name = "kubejs:doohickey/" + tag.replace(":", "/")
			event.create(name, "chest").createPool().addEntry(LootEntry.tag(tag, true))
			return LootEntry.reference(name)
		}

		let doohickey_table = event.create("kubejs:doohickey", "chest")
		let doohickey_pool = doohickey_table.createPool()

		doohickey_pool.addEntry(
			LootEntry.group([
				LootEntry.of("bits_n_bobs:lightbulb").withWeight(8).setCount([1, 3]),
				LootEntry.of("supplementaries:redstone_illuminator").withWeight(6).setCount([1, 2]),
				loot_table_from_tag("supplementaries:candle_holders").withWeight(6).setCount([1, 3]),
				LootEntry.of(Platform.isLoaded("subterrous") ? "subterrous:glass_bulb" : "supplementaries:ropes").withWeight(6).setCount([2, 4]),
				LootEntry.of("bits_n_bobs:headlamp").withWeight(4).setCount([1, 8]),
				LootEntry.of("create:nixie_tube").withWeight(3).setCount([2, 4]),
				LootEntry.of("bits_n_bobs:nixie_board").withWeight(3).setCount([2, 4]).limitCount(2, 4),
				LootEntry.of("bits_n_bobs:large_nixie_tube").withWeight(3).setCount([2, 4]),
				LootEntry.of("supplementaries:crystal_display").withWeight(3).setCount([1, 3]),
				loot_table_from_tag("snowyspirit:glow_lights").withWeight(3).setCount([2, 4]),
				LootEntry.of("create:rose_quartz_lamp").withWeight(2).setCount([1, 3]),
				loot_table_from_tag("bubble_cobble:lanterns").withWeight(2).setCount([1, 4]),
				loot_table_from_tag(Platform.isLoaded("quark") ? "quark:crystal_lamp" : "supplementaries:ropes").withWeight(2),
				LootEntry.of("bits_n_bobs:brass_lamp").withWeight(1),
			])
		)
		let flute_names = [
			"Amongus Drip", "Cara Mia Addio", "Carol", "Cat", "Despacito", "Fallen Kingdom",
			"Graze The Roof", "Green Days", "Lava Chicken", "Megalovania",
			"Shooting Stars", "Sweden", "Revenge", "Revenge Full", "Wet Hands",
		]

		event.create("kubejs:doohickey/flutes", "chest").createPool().addEntry(
			LootEntry.group(flute_names.map(
				name => LootEntry.ofItem("supplementaries:flute").setName(name)
			))
		)

		doohickey_pool.addEntry(
			LootEntry.group([
				loot_table_from_tag("supplementaries:awnings").withWeight(20).setCount([1, 3]),
				loot_table_from_tag("supplementaries:buntings").withWeight(20).setCount([2, 4]),
				LootEntry.reference("kubejs:doohickey/flutes").withWeight(15),
				LootEntry.of("brewinandchewin:coaster").withWeight(12).setCount([1, 3]),
				LootEntry.of("supplementaries:soap").withWeight(10).setCount([1, 3]),
				LootEntry.of("supplementaries:bamboo_spikes").withWeight(10).setCount([2, 4]),
				LootEntry.of("supplementaries:turn_table").withWeight(10).setCount([1, 2]),
				LootEntry.of("supplementaries:crank").withWeight(10).setCount([1, 2]),
				LootEntry.of("supplementaries:cog_block").withWeight(10).setCount([1, 3]),
				LootEntry.of("supplementaries:bubble_blower").withWeight(8),
				loot_table_from_tag("arts_and_crafts:chalk_sticks").withWeight(8).setCount([1, 2]),
				loot_table_from_tag("arts_and_crafts:paintbrushes").withWeight(8),
				LootEntry.of("supplementaries:jar").withWeight(6),
				LootEntry.of("supplementaries:spring_launcher").withWeight(6).setCount([1, 2]),
				LootEntry.of("supplementaries:bellows").withWeight(6).setCount([1, 3]),
				LootEntry.of("supplementaries:timber_frame").withWeight(6).setCount([1, 4]),
				LootEntry.of("supplementaries:relayer").withWeight(4).setCount([2, 6]),
				LootEntry.of("supplementaries:faucet").withWeight(4).setCount([1, 2]),
				LootEntry.of("supplementaries:doormat").withWeight(4).setCount([1, 2]),
				LootEntry.of("supplementaries:hourglass").withWeight(4),
				LootEntry.of("supplementaries:clock_block").withWeight(4),
				LootEntry.of("supplementaries:pulley_block").withWeight(4),
				LootEntry.of("supplementaries:goblet").withWeight(4),
				LootEntry.of("supplementaries:altimeter").withWeight(4),
				loot_table_from_tag("supplementaries:presents").withWeight(4).setCount([1, 2]),
				loot_table_from_tag("arts_and_crafts:decorated_pots").withWeight(4),
				LootEntry.of("supplementaries:slingshot").withWeight(2),
				LootEntry.of("immersive_paintings:graffiti").withWeight(1).setCount([1, 2]),
				LootEntry.of("immersive_paintings:glow_graffiti").withWeight(1).setCount([1, 2]),
				LootEntry.of("supplementaries:cannon").withWeight(1),
			])
		)

		doohickey_pool.addEntry(
			LootEntry.group([
				loot_table_from_tag("create:dyed_table_cloths").withWeight(10).setCount([2, 4]),
				LootEntry.of("create:desk_bell").withWeight(8),
				LootEntry.of("create:hand_crank").withWeight(6).setCount([1, 2]),
				LootEntry.of("create:placard").withWeight(6),
				loot_table_from_tag("create:valve_handles").withWeight(6),
				loot_table_from_tag("create:postboxes").withWeight(4).setCount([1, 2]),
				loot_table_from_tag("create:toolboxes").withWeight(2),
				LootEntry.of("copycats:copycat_light_weighted_pressure_plate").withWeight(2),
				LootEntry.of("copycats:copycat_heavy_weighted_pressure_plate").withWeight(2),
				LootEntry.of("create:peculiar_bell").withWeight(1),
			])
		)

		if (Platform.isLoaded("quark") && Platform.isLoaded("subterrous")) {
			doohickey_pool.addEntry(
				LootEntry.group([
					LootEntry.of("subterrous:amethyst_torch").withWeight(10).setCount([2, 4]),
					LootEntry.of("subterrous:citrine_torch").withWeight(10).setCount([2, 4]),
					LootEntry.of("subterrous:emerald_torch").withWeight(6).setCount([2, 4]),
					LootEntry.of("subterrous:lapis_torch").withWeight(6).setCount([2, 4]),
					LootEntry.of("subterrous:diamond_torch").withWeight(6).setCount([2, 4]),
					LootEntry.of("subterrous:redstone_node").withWeight(6).setCount([2, 8]),
					LootEntry.of("subterrous:note_channel").withWeight(6).setCount([2, 6]),
					LootEntry.of("quark:magnet").withWeight(6).setCount([1, 2]),
					LootEntry.of("quark:redstone_randomizer").withWeight(4).setCount([1, 3]),
					LootEntry.of("subterrous:stochastor").withWeight(2).setCount([1, 3]),
					loot_table_from_tag("subterrous:inventory_nodes").withWeight(2).setCount([2, 4]),
					loot_table_from_tag("subterrous:ledgers").withWeight(2).setCount([2, 4]),
				])
			)
		}

		event.forEachTable(/.*chest.*/, table => {
			if (table.lootType == "BLOCK") {
				return
			}

			table.firstPool().addEntry(LootEntry.reference("kubejs:doohickey").withWeight(10).randomChance(0.1))
			table.createPool().rolls([2, 5]).bonusRolls(3)
					.addEntry(LootEntry.reference("kubejs:doohickey").withWeight(1))
					.addEntry(LootEntry.empty().withWeight(10))
		})

		event.getLootTable("minecraft:gameplay/fishing/junk").firstPool().addEntry(
			LootEntry.reference("kubejs:doohickey")
				.applyEnchantmentBonus([1, 2])
				.randomChance(0.1)
		)
	}

	// TODO: Re-implemented Critters n' Crawlers' Headhunter enchantment.

	// Make these flowers accessible in existing worlds (although right now this is merely a workaround).
	// if (Platform.isLoaded("urban_decor")) {
	// 	event.getLootTable("minecraft:gameplay/sniffer_digging").firstPool().addEntry(LootEntry.tag("urban_decor:polyanthous", true))
	// }

	// let log = (table) => {
	// 	if (table.lootType == LootType.CHEST) {
	// 		console.log(table.location)
	// 	}
	// }
	// console.log("What")
	// event.forEachTable(/.*[\w]+:chests\/[\w_\/]*(nether|infern|hell|chasm|lava|magma|m[eo]lt|fire|flame|blaze|ember|pyre)[\w_\/].*/, log)
	// event.forEachTable("minecraft:chests/ruined_portal", log)

	// console.log(Ingredient.of("#bits_n_bobs:chairs").getItemIds().toArray())
})

LootJS.modifiers(event => {
	// console.log(event.getGlobalModifiers())

	// event.addTableModifier(/.*chest.*/).addAction((context, bucket) => {
		// if (!context.isType("chest")) {
		// 	return
		// }
		// const block_entity = context.getLevel().getBlockEntity(context.getPosition())
		// if (block_entity instanceof lootRblockEn)
	// })
	// event.addTableModifier("minecraft:chests/igloo_chest")
	// 	// This condition appears dysfunctional.
	// 	// .addCondition(LootCondition.matchCustomCondition({
	// 	// 	condition: "lootr:loot_count",
	// 	// 	operations: [{
	// 	// 		type: "equals", # equals, not_equals, less_than, greater_than, less_than_equals, greater_than_equals
	// 	// 		value: 1
	// 	// 	}]
	// 	// }))
		// .addLoot(LootEntry.of("bubble_cobble:blue_mascot_cat")
		// 	.addCondition(LootCondition.matchCustomCondition({
		// 		condition: "lootr:loot_count",
		// 		operations: [{
		// 			type: "less_than",
		// 			value: 2
		// 		}]})
		// 	)
		// )
})

// Debugging where Relics generate. Regexes taken from their respective yaml files.
// This is actually quite the rough approximation.
// const RELIC_LOOT_ENTRIES = {
// 	"relics:amphibian_boot": {
// 		biomes: [
// 			/[\w]+:.*(ocean|sea|marine|pelagic|beach|shore|coast|strand|sandbank|river|stream|creek|brook|water|tributary)[\w_\/]*/
// 		]
// 	},
// 	"relics:aqua_walker": {
// 		biomes: [
// 			/[\w]+:.*(ocean|sea|marine|pelagic|beach|shore|coast|strand|sandbank|river|stream|creek|brook|water|tributary)[\w_\/]*/
// 		]
// 	},
// 	"relics:bastion_ring": {
// 		tables: [
// 			/[\w]+:chests\/[\w_\/]*(bastion|piglin)[\w_\/]*/
// 		]
// 	},
// 	"relics:blazing_flask": {
// 		tables: [
// 			/[\w]+:chests\/[\w_\/]*(nether|infern|hell|chasm|lava|magma|m[eo]lt|fire|flame|blaze|ember|pyre)[\w_\/]*/,
// 			"minecraft:chests/ruined_portal"
// 		]
// 	},
// 	"relics:chorus_inhibitor": {
// 		tables: [
// 			/[\w]+:chests\/[\w_\/]*(end|stronghold)[\w_\/]*/
// 		]
// 	},
// 	"relics:drowned_belt": {
// 		biomes: [
// 			/[\w]+:.*(ocean|sea|marine|pelagic|beach|shore|coast|strand|sandbank|river|stream|creek|brook|water|tributary)[\w_\/]*/
// 		]
// 	},
// 	"relics:enders_hand": {
// 		tables: [
// 			/[\w]+:chests\/[\w_\/]*(end|stronghold)[\w_\/]*/
// 		]
// 	},
// 	"relics:holy_locket": {
// 		biomes: [
// 			/[\w]+:.*(desert|badlands|outback)[\w_\/]*/
// 		]
// 	},
// 	// "relics:hunter_belt": { // Pretty much found in any chest in the Overworld.
// 	// 	tables: [
// 	// 		/[\w]+:chests\/[\w_\/]*[\w]+[\w_\/]*/
// 	// 	]
// 	// },
// 	"relics:ice_breaker": {
// 		biomes: [
// 			/[\w]+:.*(taiga|pine)[\w_\/]*/,
// 			/[\w]+:.*(fro[sz]|ic[ey]|glac|cold|snow)[\w_\/]*/,
// 			/[\w]+:.*(mountain|peak|summit|ridge|alp|highland|hill|cliff|height)[\w_\/]*/,
// 		]
// 	},
// 	"relics:ice_skates": {
// 		biomes: [
// 			/[\w]+:.*(fro[sz]|ic[ey]|glac|cold|snow)[\w_\/]/
// 		]
// 	},
// 	"relics:jellyfish_necklace": {
// 		biomes: [
// 			/'[\w]+:.*(ocean|sea|marine|pelagic|beach|shore|coast|strand|sandbank|river|stream|creek|brook|water|tributary)[\w_\/]*/
// 		]
// 	},
// 	// "relics:leather_belt": { // Pretty much found in any chest in the Overworld.
// 	// 	tables: [
// 	// 		/[\w]+:chests\/[\w_\/]*[\w]+[\w_\/]*/
// 	// 	]
// 	// },
// 	"relics:magma_walker": {
// 		tables: [
// 			/[\w]+:chests\/[\w_\/]*(nether|infern|hell|chasm|lava|magma|m[eo]lt|fire|flame|blaze|ember|pyre)[\w_\/]*/,
// 			"minecraft:chests/ruined_portal"
// 		]
// 	},
// 	"relics:midnight_robe": {
// 		table: [
// 			/[\w]+:chests\/[\w_\/]*(end|stronghold)[\w_\/]*/
// 		]
// 	},
// 	"relics:rage_glove": {
// 		tables: [
// 			/[\w]+:chests\/[\w_\/]*(nether|infern|hell|chasm|lava|magma|m[eo]lt|fire|flame|blaze|ember|pyre)[\w_\/]*/,
// 			"minecraft:chests/ruined_portal"
// 		]
// 	},
// 	"relics:reflection_necklace": {
// 		tables: [
// 			/[\w]+:chests\/[\w_\/]*(nether|infern|hell|chasm|lava|magma|m[eo]lt|fire|flame|blaze|ember|pyre)[\w_\/]*/,
// 			"minecraft:chests/ruined_portal"
// 		]
// 	},
// 	"relics:shadow_glaive": {
// 		tables: [
// 			/[\w]+:chests\/[\w_\/]*(end|stronghold)[\w_\/]*/
// 		]
// 	},
// 	"relics:space_dissector": {
// 		tables: [
// 			/[\w]+:chests\/[\w_\/]*(nether|infern|hell|chasm|lava|magma|m[eo]lt|fire|flame|blaze|ember|pyre)[\w_\/]*/,
// 			"minecraft:chests/ruined_portal"
// 		]
// 	},
// 	"relics:spore_sack": {
// 		biomes: [
// 			/[\w]+:.*(jungle|rainforest|tropic|wildwood|thicket|boscage|humid|bamboo)[\w_\/]*/
// 		]
// 	},
// 	"relics:springy_boot": {
// 		biomes: [
// 			/[\w]+:.*(mountain|peak|summit|ridge|alp|highland|hill|cliff|height)[\w_\/]*/
// 		]
// 	},
// 	"relics:wool_mitten": {
// 		biomes: [
// 			/[\w]+:.*(taiga|pine)[\w_\/]*/,
// 			/[\w]+:.*(fro[sz]|ic[ey]|glac|cold|snow)[\w_\/]*/,
// 			/[\w]+:.*(mountain|peak|summit|ridge|alp|highland|hill|cliff|height)[\w_\/]*/,
// 		]
// 	},
// }

// PlayerEvents.chat(event => {
// 	if (event.message == "cheese") {
// 		print_places_with_relics(event.server)
// 	}
// })

// /** @param {$MinecraftServer} server */
// function print_places_with_relics(server) {
// 	// server.reloadableRegistries().get().registries().forEach(a => console.log(a.key()))
// 	const all_loot_table_ids = server.reloadableRegistries().get().lookup("minecraft:loot_table").get().listElementIds().map(key => key.location().toString()).toList()
// 	const all_biome_ids = server.reloadableRegistries().get().lookup("minecraft:worldgen/biome").get().listElementIds().map(key => key.location().toString()).toList()

// 	/** @param {$List<String>} ids  @param {Array<RegExp | string>} regexes */
// 	function get_matching_from_list(ids, regexes) {
// 		let matching_ids = Utils.newList()
// 		if (!regexes) {
// 			return matching_ids
// 		}

// 		for (let regex of regexes) {
// 			if (typeof regex == "string") {
// 				matching_ids.add(regex)
// 			} else {
// 				matching_ids.addAll(ids.stream().filter(id => regex.test(id)).toList())
// 			}
// 		}
// 		return matching_ids
// 	}

// 	Object.keys(RELIC_LOOT_ENTRIES).forEach(relic_name => {
// 		let output = `\n==== "${relic_name}":`

// 		const relic_biomes = /** @type {Array<RegExp | string> | null} */ (RELIC_LOOT_ENTRIES[relic_name].biomes)
// 		let matching_biomes = get_matching_from_list(all_biome_ids, relic_biomes)
// 		if (matching_biomes.size() > 0) {
// 			output += `\nMay be in the following biomes:`
// 			matching_biomes.stream().sorted().distinct().forEach(id => {
// 				output += `\n\t"${id}"`
// 			})
// 		}

// 		const relic_tables = /** @type {Array<RegExp | string> | null} */ (RELIC_LOOT_ENTRIES[relic_name].tables)
// 		let matching_tables = get_matching_from_list(all_loot_table_ids, relic_tables)
// 		if (matching_tables.size() > 0) {
// 			output += `\nMay be in the following loot tables:`
// 			matching_tables.stream().sorted().distinct().forEach(id => {
// 				output += `\n\t"${id}"`
// 			})
// 		}

// 		console.log(output)
// 	})
// }
