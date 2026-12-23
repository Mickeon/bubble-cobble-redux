// requires: herbalbrews
// requires: farmersdelight
// requires: lootjs

ServerEvents.tags("item", event => {
	event.add("c:drinks", "#c:drinks/tea", "herbalbrews:coffee", "herbalbrews:milk_coffee") // Weird that it's not implicit by itself but okay.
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
		"herbalbrews:lavender": "herbalbrews:lavender_blossom",
		"biomesoplenty:lavender": "herbalbrews:lavender_blossom",
		"biomesoplenty:tall_lavender": "herbalbrews:lavender_blossom",
		"biomesoplenty:white_lavender": "herbalbrews:lavender_blossom",
		"biomesoplenty:tall_white_lavender": "herbalbrews:lavender_blossom",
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
	function knife_cut(id, result) {
		event.getBlockTable(id).firstPool(p => {
			p.entries.add(0, LootEntry.ofItem(result).matchTool({items: "#farmersdelight:straw_harvesters"}))
		})
	}
	// let flower_ids = Block.getTaggedIds("minecraft:small_flowers") // Doesn't work. You know what to do.
	let flower_ids = [
		"biomesoplenty:burning_blossom",
		"biomesoplenty:endbloom",
		"biomesoplenty:glowflower",
		"biomesoplenty:lavender",
		"biomesoplenty:orange_cosmos",
		"biomesoplenty:pink_daffodil",
		"biomesoplenty:pink_hibiscus",
		"biomesoplenty:rose",
		"biomesoplenty:violet",
		"biomesoplenty:waterlily",
		"biomesoplenty:white_lavender",
		"biomesoplenty:wilted_lily",
		"biomeswevegone:alpine_bellflower",
		"biomeswevegone:amaranth",
		"biomeswevegone:angelica",
		"biomeswevegone:begonia",
		"biomeswevegone:bistort",
		"biomeswevegone:black_rose",
		"biomeswevegone:blue_sage",
		"biomeswevegone:california_poppy",
		"biomeswevegone:crocus",
		"biomeswevegone:cyan_amaranth",
		"biomeswevegone:cyan_rose",
		"biomeswevegone:cyan_tulip",
		"biomeswevegone:daffodil",
		"biomeswevegone:fairy_slipper",
		"biomeswevegone:green_tulip",
		"biomeswevegone:guzmania",
		"biomeswevegone:incan_lily",
		"biomeswevegone:iris",
		"biomeswevegone:kovan_flower",
		"biomeswevegone:lazarus_bellflower",
		"biomeswevegone:lollipop_flower",
		"biomeswevegone:magenta_amaranth",
		"biomeswevegone:magenta_tulip",
		"biomeswevegone:orange_amaranth",
		"biomeswevegone:orange_daisy",
		"biomeswevegone:osiria_rose",
		"biomeswevegone:peach_leather_flower",
		"biomeswevegone:pink_allium",
		"biomeswevegone:pink_anemone",
		"biomeswevegone:pink_daffodil",
		"biomeswevegone:protea_flower",
		"biomeswevegone:purple_amaranth",
		"biomeswevegone:purple_sage",
		"biomeswevegone:purple_tulip",
		"biomeswevegone:richea",
		"biomeswevegone:rose",
		"biomeswevegone:silver_vase_flower",
		"biomeswevegone:snowdrops",
		"biomeswevegone:violet_leather_flower",
		"biomeswevegone:white_allium",
		"biomeswevegone:white_anemone",
		"biomeswevegone:white_sage",
		"biomeswevegone:winter_cyclamen",
		"biomeswevegone:winter_rose",
		"biomeswevegone:winter_scilla",
		"biomeswevegone:yellow_daffodil",
		"biomeswevegone:yellow_tulip",
		"cobblemon:pep_up_flower",
		"cobblemon:pomohana",
		// "farmersdelight:wild_beetroots",
		// "farmersdelight:wild_cabbages",
		// "farmersdelight:wild_carrots",
		// "farmersdelight:wild_onions",
		// "farmersdelight:wild_potatoes",
		// "farmersdelight:wild_tomatoes",
		"herbalbrews:hibiscus",
		"herbalbrews:lavender",
		"minecraft:allium",
		"minecraft:azure_bluet",
		"minecraft:blue_orchid",
		"minecraft:closed_eyeblossom",
		"minecraft:cornflower",
		"minecraft:dandelion",
		"minecraft:lily_of_the_valley",
		"minecraft:open_eyeblossom",
		"minecraft:orange_tulip",
		"minecraft:oxeye_daisy",
		"minecraft:pink_tulip",
		"minecraft:poppy",
		"minecraft:red_tulip",
		"minecraft:torchflower",
		"minecraft:white_tulip",
		"minecraft:wither_rose",
		// "minersdelight:wild_cave_carrots",
		// "mynethersdelight:bullet_pepper",
		"ribbits:swamp_daisy",
		// "supplementaries:wild_flax",
	]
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
	event.add("herbalbrews:lavender_blossom", Text.of(`Obtained by cutting Lavender with a Knife.`))
})
