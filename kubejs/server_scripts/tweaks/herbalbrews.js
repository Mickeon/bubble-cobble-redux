// requires: herbalbrews
// requires: farmersdelight
// requires: lootjs

ServerEvents.tags("item", event => {
	// event.add("bubble_cobble:hibiscuses", "herbalbrews:hibiscus", "biomesoplenty:pink_hibiscus")
	event.add("c:drinks", "#c:drinks/tea") // Weird that it's not implicit by itself but okay.
	event.add("c:drinks/tea", "herbalbrews:green_tea", "herbalbrews:black_tea", "herbalbrews:hibiscus_tea", "herbalbrews:lavender_tea", "herbalbrews:rooibos_tea", "herbalbrews:oolong_tea", "herbalbrews:yerba_mate_tea") // TODO: Report this.
	event.add("herbalbrews:heat_items", "biomesoplenty:burning_blossom", "cobblemon:fire_gem", "mynethersdelight:pepper_powder")
	event.add("herbalbrews:is_milk", "#c:drinks/milk")
	event.add("herbalbrews:large_water_fill", "#c:buckets/water")
	event.add("herbalbrews:small_water_fill", "#c:drinks/water")
})

ServerEvents.tags("block", event => {
	event.add("herbalbrews:allows_cooking", "mynethersdelight:nether_stove")
})

ServerEvents.recipes(event => {
	// We only allow cutting for these, no Crafting Table.
	event.remove({id: "herbalbrews:coffee_beans_from_plant"})
	event.remove({id: "herbalbrews:rooibos_leaf_from_plant"})
	event.remove({id: "herbalbrews:yerba_mate_leaf_from_plant"})

	// Allow cutting plants to get tea ingredients out of them, in Cutting Board.
	let plant_to_leaves = {
		"herbalbrews:wild_coffee_plant": "herbalbrews:coffee_beans",
		"herbalbrews:wild_rooibos_plant": "herbalbrews:rooibos_leaf",
		"herbalbrews:wild_yerba_mate_plant": "herbalbrews:yerba_mate_leaf",
	}
	for (let plant in plant_to_leaves) {
		let leaves = plant_to_leaves[plant]

		event.custom({
			type: "farmersdelight:cutting",
			ingredients: [{item: plant}],
			result: [{item: Item.of(leaves)}],
			tool: [{type: "farmersdelight:item_ability", action: "knife_dig"}, {tag: "c:tools/knife"}],
		}).id(`bubble_cobble:${"cutting/", plant.replace(":", "/")}`)
	}

	// Account for the other Hibiscus.
	event.forEachRecipe({id: "herbalbrews:kettle_brewing/hibiscus_tea"}, recipe => {
		const json = JSON.parse(recipe.json)
		json.ingredients[0] = Ingredient.of("herbalbrews:hibiscus").or("biomesoplenty:pink_hibiscus")
		event.custom(json).id(recipe.getId())
	})
})

LootJS.lootTables(event => {
	console.log("Fuck")
	function knife_cut(id, result) {
		event.getBlockTable(id).firstPool(p => {
			p.entries.add(0, LootEntry.ofItem(result).matchTool({items: "#farmersdelight:straw_harvesters"}))
		})
	}
	let flower_ids = Block.getTaggedIds("minecraft:small_flowers")
	for (let id of flower_ids) {
		// console.log(id)
		knife_cut(id, "herbalbrews:tea_blossom")
	}
	// Account for the other Lavender.
	for (let id of ["biomesoplenty:lavender", "biomesoplenty:white_lavender", "biomesoplenty:tall_lavender", "biomesoplenty:tall_white_lavender"]) {
		knife_cut(id, "herbalbrews:lavender_blossom")
	}
})

RecipeViewerEvents.addInformation("item", event => {
	event.add("herbalbrews:tea_blossom", Text.of(`Obtained by cutting most small flowers with a Knife. Can be grown on Farmland.`))
	event.add("herbalbrews:lavender", Text.of(`Obtained by cutting Lavender with a Knife.`))
})
