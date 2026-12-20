// requires: farmersdelight
// requires: minersdelight
// requires: mynethersdelight

// Farmers' Delight is a "fundamental" mod.
// So normally these interactions would be written in more generalized scripts (e.g. `tags.js`, `misc.js`)
// This script focuses on Farmers' Delight-sided interactions (cooking, cutting)
// and targeted fixes, in order to keep focus in check.

ServerEvents.tags("item", event => {
	event.add("brewinandchewin:raw_meats", "#c:foods/raw_meat")
	event.add("c:buckets/water", "minersdelight:water_cup") // TODO: Report this???
	event.add("c:cheese", "#brewinandchewin:foods/cheese_wedge") // Required because we disabled Bitterballen's cheese, but this tag is used in recipes.
	event.add("c:foods/food_poisoning", "minersdelight:copper_carrot", "minersdelight:bat_wing", "minersdelight:arthropod", "minersdelight:squid", "mynethersdelight:ghasta", "mynethersdelight:ghast_dough")
	event.add("c:foods/raw_fish", "minersdelight:squid", "minersdelight:glow_squid", "minersdelight:tentacles") // We only really use this ourselves (+ Bitterballen) for haunting Zinc. Perhaps these definitions should be removed.
	event.add("c:foods/soup", /^minersdelight:.*(soup|stew)_cup/, "farmersdelight:onion_soup", "mynethersdelight:spicy_hoglin_stew", "mynethersdelight:strider_stew") // TODO: Report this??
	event.add("c:foods/vegetable", "mynethersdelight:bullet_pepper") // TODO: Report this??
	event.add("farmersdelight:wild_crops", "minersdelight:wild_cave_carrots") // TODO: Report this? Mostly inconsequential.
	event.add("minecraft:fences", "farmersdelight:rope_fence") // Reported: https://github.com/vectorwing/FarmersDelight/issues/1412.
	event.add("minecraft:fence_gates", "farmersdelight:rope_fence_gate") // Reported: https://github.com/vectorwing/FarmersDelight/issues/1412.

	// Allow some swords to harvest Straw.
	// Currently can't do, as no durability is removed from non-knife tools.
	// event.add("farmersdelight:straw_harvesters", "minecraft:stone_sword", "minecraft:copper_sword", "mowziesmobs:naga_fang_dagger")
})

ServerEvents.tags("block", event => {
	event.add("bubble_cobble:diamond_tools", "farmersdelight:diamond_knife")
	event.add("create:brittle",
		"#brewinandchewin:cheese_wheels/unripe", "#brewinandchewin:cheese_wheels/ripe", "brewinandchewin:coaster", "brewinandchewin:pizza", "brewinandchewin:quiche", // Reported: https://discord.com/channels/1176287189752102973/1548344948003442828/1566769004784259193
	)
	event.add("farmersdelight:mineable/knife", "#c:ropes") // Also includes Supplementaries's rope. Reported: https://github.com/vectorwing/FarmersDelight/discussions/1413
	event.add("minecraft:mineable/shear", "farmersdelight:rope")
	event.add("supplementaries:water_holder", "minersdelight:sticky_basket") // TODO: Report this? Supplementaries can't account for everyone, can it?
})

ServerEvents.tags("entity_type", event => {
	event.add("farmersdelight:dog_food_users", "cobblemon:pokemon")
})

ServerEvents.recipes(event => {
	// Make Straw (and Canvas) considerably more accessible.
	event.smoking("farmersdelight:straw", "supplementaries:flax")
	event.smoking("farmersdelight:straw_bale", "supplementaries:flax_block")
	event.shaped("farmersdelight:canvas", [" S ", "SWS", " S "], {S: "minecraft:string", W: "#minecraft:wool"})

	// Remove common Sack recipe with Flax, in favour of always needing Canvas. Also make that recipe slightly cheaper.
	event.remove({id: "supplementaries:sack"})
	event.shaped("supplementaries:sack", [" S ", "C C", "CCC"], {S: "minecraft:string", C: "farmersdelight:canvas"}).id("supplementaries:sack_3")

	// Use Canvas for more.
	event.replaceInput({id: "create:crafting/appliances/clipboard"}, "minecraft:paper", "farmersdelight:canvas")
	event.replaceInput({id: "supplementaries:lunch_basket"}, "minecraft:bamboo", "farmersdelight:canvas")
	event.replaceInput({id: /^create:crafting\/kinetics\/.*filter$/}, "minecraft:white_wool", "farmersdelight:canvas")
	event.replaceInput({id: /^mega_showdown:tera_pouch/}, "minecraft:leather", "farmersdelight:canvas")
	// event.replaceInput({id: "minecraft:item_frame"}, "minecraft:leather", "farmersdelight:canvas") // Conflicts with alternative Painting recipe.
	event.remove({id: "minecraft:painting"}) // In favour of Farmer's Delight's which requires Canvas.
	event.remove({id: "immersive_paintings:painting"})
	event.shaped(Item.of("immersive_paintings:painting", 2), ["SDS","DCD", "SDS"], {S: "minecraft:stick", D: "#c:dyes", C: "farmersdelight:canvas"})
	event.shaped("minecraft:bundle", ["SS", "CC"], {S: "minecraft:string", C: "farmersdelight:canvas"})

	// Allow any rope to be used for Safety Net.
	event.replaceInput({id: "farmersdelight:safety_net"}, "farmersdelight:rope", "#c:ropes")

	// Allow most eggs to be fried.
	const most_eggs = Ingredient.of("#c:eggs").except("mynethersdelight:strider_egg")
	event.replaceInput({id: "farmersdelight:fried_egg", input: "minecraft:egg"}, "minecraft:egg", most_eggs)
	event.replaceInput({id: "farmersdelight:fried_egg_from_smoker", input: "minecraft:egg"}, "minecraft:egg", most_eggs)
	event.replaceInput({id: "farmersdelight:fried_egg_from_campfire_cooking", input: "minecraft:egg"}, "minecraft:egg", most_eggs)

	// Sequenced assembly for Ability Patch.
	const incomplete_thing = "create:incomplete_precision_mechanism"
	event.recipes.create.sequenced_assembly([
			Item.of("cobblemon:ability_patch"),
		],
		Ingredient.of("farmersdelight:canvas"),
		[
			event.recipes.create.deploying(incomplete_thing, [incomplete_thing, "create:golden_sheet"]),
			event.recipes.create.deploying(incomplete_thing, [incomplete_thing, "minecraft:diamond_block"]),
			event.recipes.create.filling(incomplete_thing, [incomplete_thing, Fluid.sizedIngredientOf("#c:honey", 250)]),
			event.recipes.create.pressing(incomplete_thing, [incomplete_thing])
		]
	).transitionalItem(incomplete_thing).loops(1)

	// Add Cutting Board stripping recipes to modded logs.
	// for (const wood_log of Ingredient.of("#minecraft:logs").and(/^((?!minecraft|stripped).)*(log|wood)/).itemIds) {
	// 	let stripped_wood_log = wood_log.replace(":", ":stripped_")
	// 	// event.recipes.farmersdelight.cutting([stripped_wood_log, "farmersdelight:tree_bark"], wood_log, { type: "farmersdelight:tool_action", action: "axe_strip" })
	// 	// event.recipes.farmersdelight.cutting(wood_log, "#minecraft:axes", [stripped_wood_log, "farmersdelight:tree_bark"])
	// 	// The above no longer exists some reason. We do it manually.
	// 	if (!Item.exists(stripped_wood_log)) {
	// 		continue
	// 	}
	// 	event.custom({
	// 		type: "farmersdelight:cutting",
	// 		ingredients: [{ item: wood_log }],
	// 		result: [{ item: Item.of(stripped_wood_log)}, { item: Item.of( "farmersdelight:tree_bark")}],
	// 		sound: { sound_id: "minecraft:item.axe.strip" },
	// 		tool: { type: "farmersdelight:item_ability", action: "axe_strip" },
	// 	}).id(`kubejs:${stripped_wood_log.replace(":", "/")}_from_cutting`)
	// }

	// Cooking recipe schema test.
	// event.recipes.farmersdelight.cooking("bubble_cobble:blue_mascot_cat", ["cobblemon:red_apricorn", "cobblemon:blue_apricorn"], "minecraft:bowl")
})



// The crap we have to go through to show Farmer's Delight's loot modifiers.
// TODO: Can it even be an ounce of automatable? I currently have to do a lot of copy-pasting and manual work here.
// Perhaps if I play my cards right, that won't be necessary.
ServerEvents.generateData("last", event => {
	let time_start = Utils.getSystemTime()

	function straw_harvesting(block, properties, chance) {
		const conditions = [
			{
				condition: "minecraft:match_tool",
				predicate: {
					items: "#farmersdelight:straw_harvesters"
				}
			}
		]
		if (properties) {
			conditions.push({
				condition: "minecraft:block_state_property",
				block: block,
				properties: properties
			})
		}
		if (chance) {
			conditions.push({
				condition: "minecraft:random_chance",
				chance: chance
			})
		}

		event.json(`${ID.namespace(block)}:direct_drops/blocks/${ID.path(block)}`, {
			type: "minecraft:block",
			pools: [{
				rolls: 1,
				conditions: conditions,
				entries: [{
					type: "minecraft:item",
					name: "farmersdelight:straw"
				}],
			}]
		})
	}

	straw_harvesting("minecraft:short_grass", null, 0.2)
	straw_harvesting("minecraft:tall_grass", null, 0.2)
	straw_harvesting("farmersdelight:sandy_shrub", null, 0.3)
	straw_harvesting("farmersdelight:rice_panicles", {age: "3"})
	straw_harvesting("minecraft:wheat", {age: "7"})

	function pastry_slicing(block, item, count) {
		event.json(`${ID.namespace(block)}:direct_drops/blocks/${ID.path(block)}`, {
			type: "minecraft:block",
			pools: [{
				rolls: 1,
				conditions: [{
					condition: "minecraft:match_tool",
					predicate: {
						items: "#c:tools/knives"
					}
				}],
				entries: [{
					type: "minecraft:item",
					name: item,
					functions: [{
						function: "minecraft:set_count",
						count: count,
					}],
				}],
			}]
		})
	}

	// TODO: For each type of Candle Cake. See RegEx stuff in https://github.com/fzzyhmstrs/EMI_loot/wiki/Direct-Drops.
	pastry_slicing("minecraft:cake", "farmersdelight:cake_slice", 7)
	pastry_slicing("minecraft:candle_cake", "farmersdelight:cake_slice", 7)
	pastry_slicing("farmersdelight:chocolate_pie", "farmersdelight:chocolate_pie_slice", 4)
	pastry_slicing("farmersdelight:apple_pie", "farmersdelight:apple_pie_slice", 4)
	pastry_slicing("farmersdelight:sweet_berry_cheesecake", "farmersdelight:sweet_berry_cheesecake_slice", 4)

	function scavenging_meat(entity, item, chance_based) {
		const conditions = [{
			condition: "minecraft:match_tool",
			predicate: {
				items: "#c:tools/knives"
			}
		}]
		if (chance_based) {
			conditions = {
				condition: "minecraft:random_chance_with_enchanted_bonus",
				enchantment: "minecraft:looting",
				unenchanted_chance: 0.5,
				enchanted_chance: {
					type: "minecraft:linear",
					base: 0.6,
					per_level_above_first: 0.1
				}
			}
		}

		event.json(`${ID.namespace(entity)}:direct_drops/entities/${ID.path(entity)}`, {
			type: "minecraft:entity",
			pools: [{
				rolls: 1,
				conditions: conditions,
				entries: [{
					type: "minecraft:item",
					name: item,
					functions: [{
						conditions: [{
							condition: "minecraft:entity_properties",
							entity: "this",
							predicate: {
								flags: {
									is_on_fire: true
								}
							}
						}],
						function: "minecraft:furnace_smelt"
					}]
				}],
			}]
		})
	}

	// Rather rudimentary.
	scavenging_meat("minecraft:pig", "farmersdelight:ham", true)
	scavenging_meat("minecraft:hoglin", "farmersdelight:ham")
	scavenging_meat("minecraft:ghast", "mynethersdelight:ghasta") // Technically incorrect, knife is not needed.
	scavenging_meat("minecraft:strider", "mynethersdelight:strider_slice") // Technically incorrect, knife is not needed, the numbers are wrong.
	scavenging_meat("minecraft:strider", "mynethersdelight:strider_rock") // Technically incorrect, the numbers are wrong.
	scavenging_meat("minecraft:hoglin", "mynethersdelight:hoglin_hide") // Technically incorrect, the numbers are wrong.

	// Bonus: Document Bleachdew:
	event.json(`arts_and_crafts:direct_drops/blocks/lotus_flower`, {
		type: "minecraft:block",
		pools: [{
			rolls: 1.0,
			entries: [{
				type: "minecraft:item",
				name: "arts_and_crafts:bleachdew",
				functions: [{
					function: "minecraft:set_count",
					count: 2
				}]
			}],
		}]
	})
	console.log(`Generated extra EMI loot data in ${((Utils.getSystemTime() - time_start) / 1000).toFixed(3)} s`)
})


