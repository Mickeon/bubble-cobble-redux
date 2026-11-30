// requires: probejs
// requires: emi_loot

// By "simple blocks" we should include any block that:
// - Drops only one item.
// - Drops the exact item representation of itself.
// - Does not require any specific tool or enchantment.
global.datagen.functions.simple_block_loot_tables = function() {
	let $MutableLootTable = Java.loadClass("com.almostreliable.lootjs.loot.table.MutableLootTable")
	let $LootContextParamSets = Java.loadClass("net.minecraft.world.level.storage.loot.parameters.LootContextParamSets")
	let $ExplosionCondition = Java.loadClass("net.minecraft.world.level.storage.loot.predicates.ExplosionCondition")
	let $BuiltInRegistries = Java.loadClass("net.minecraft.core.registries.BuiltInRegistries");
	let $LootPoolEntries = Java.loadClass("net.minecraft.world.level.storage.loot.entries.LootPoolEntries");
	let $LootItem = Java.loadClass("net.minecraft.world.level.storage.loot.entries.LootItem");

	const RELOADABLE_REGISTRIES = Client.singleplayerServer.reloadableRegistries()
	const PATH = "kubejs/data/bubble_cobble/emi_loot_data/no_simple_block_tables.json"
	const SURVIVES_EXPLOSION_CONDITION_TYPE = $ExplosionCondition.survivesExplosion().build().getType()

	/** @param {import("@package/com/almostreliable/lootjs/loot").$LootConditionList} conditions  */
	function has_any_complex_condition(conditions) {
		for (let condition of conditions) {
			let condition_type = condition.getType()
			if (condition_type == SURVIVES_EXPLOSION_CONDITION_TYPE) {
				continue
			}
			// if (condition_type == "minecraft:match_tool") {
			// 	continue
			// }
			return true
		}
		return false
	}

	const result = {
		__comment: "Generated data. Do not edit manually.",
		exclusions: Utils.newList()
	}

	let loot_table_ids = RELOADABLE_REGISTRIES.getKeys("minecraft:loot_table")
	loot_table_ids.forEach(id => {
		// let table = new $MutableLootTable(RELOADABLE_REGISTRIES.getLootTable(id))
		let table = RELOADABLE_REGISTRIES.getLootTable(id)

		if (table.getParamSet() != $LootContextParamSets.BLOCK) {
			return
		}

		// if (!Platform.isLoaded("clutternomore")) {
		if (/_(slab|stairs|wall)$/.test(id.path)) {
			return
		}
		// }

		if (table.getPools().size() != 1) {
			return
		}
		const pool = table.getPools().getFirst()
		if (pool.getEntries().size() != 1) {
			return
		}
		if (pool.getConditions().size() > 0) {
			if (has_any_complex_condition(pool.getConditions())) {
				return
			}
		}

		const entry = pool.getEntries().getFirst()
		// if (entry.isComposite()) {
		// 	return
		// 	// let composite_entry = /** @type {import("@package/com/almostreliable/lootjs/core/entry").$CompositeLootEntry} */ (entry)
		// 	// composite_entry.getEntries()
		// }
		// if (entry.getConditions().size() > 0) {
		// 	return
		// }

		if (entry.type != $LootPoolEntries.ITEM) {
			return
		}
		const item_entry = /** @type {import("@package/net/minecraft/world/level/storage/loot/entries").$LootItem} */ (entry)
		const item_key = item_entry.getItem().getKey()
		// The Block's ID must be the same as the Item id that comes out.
		if (item_key.namespace != id.namespace || item_key.path != id.path.replace("blocks/", "") ) {
			return
		}
		// if (Platform.isLoaded("clutternomore")) {
		// 	if ($ShapeMap["isShape(net.minecraft.world.item.ItemStack)"](Item.getItem(item_key))) {
		// 		return
		// 	}
		// }

		// Just to be on the extra-safe side.
		if (item_entry.getFunctions().size() > 0) {
			return
		}

		result.exclusions.add(id.toString())
	})

	result.exclusions = result.exclusions.stream().sorted().toList() // Stupid inefficient but gets around Rhino ambiguity.

	JsonIO.write(PATH, result)
	// console.log(JSON.stringify(result, null, "\t"))

	console.log(`There are ${result.exclusions.size()} simple block loot tables`)
}
