// priority: 10
// requires: cobblemonraiddens
// requires: create

const RAID_DIMENSION_EFFECTS = []
if (Platform.isLoaded("xaerominimap") && Platform.isLoaded("xaeroworldmap")) {
	RAID_DIMENSION_EFFECTS.push("xaerominimap:no_minimap", "xaeroworldmap:no_world_map", "xaerominimap:no_waypoints")
}

// Safer End, and Raid Dimension stuff.
EntityEvents.spawned("minecraft:player", event => {
	const { player, server } = event
	if (player.level.dimension == "minecraft:the_end") {
		server.scheduleRepeatingInTicks(10, callback => {
			if (player.isRemoved() || player.level.dimension != "minecraft:the_end") {
				callback.clear()
				return
			}
			if (player.y <= -32) {
				let overworld = server.getOverworld()
				player.teleportToLevel(overworld, player.getX(), overworld.getMaxBuildHeight() + 80, player.getZ(), player.getYaw(), player.getPitch())
			}
		})
	}

	else if (player.level.dimension == "cobblemonraiddens:raid_dimension") {
		// This is nasty but I prefer it over another "else" for now.
		let add_raid_effects = () => {
			for (const effect of RAID_DIMENSION_EFFECTS) {
				player.addEffect(MobEffectUtil.of(effect, 40, 0, true, false))
			}
		}
		add_raid_effects()

		server.scheduleRepeatingInTicks(10, callback => {
			if (player.isRemoved() || player.level.dimension != "cobblemonraiddens:raid_dimension") {
				callback.clear()
				return
			}
			add_raid_effects()
		})
	}
})

// PlayerEvents.chat(event => {
// 	let {player, message, server, component} = event
// 	server.tell([player.displayName, Text.darkGray(" » "), component])
// 	event.cancel()
// })

// Allow tuning down Noteblocks.
BlockEvents.rightClicked("minecraft:note_block", event => {
	const player = event.player
	if (!player.isShiftKeyDown() || event.item.block) {
		return // You're likely trying to place a block onto the Noteblock.
	}

	const level = event.level
	const level_block = event.block
	const block_pos = level_block.getPos()
	const block_state = level_block.getBlockState()
	const properties = level_block.getProperties()
	const block = /** @type {import("@package/net/minecraft/world/level/block").$NoteBlock} */ (level_block.getBlock())

	const current_note = Number.parseInt(properties.get("note"))
	const new_note = (current_note - 1.0 + 24) % 24
	properties.put("note",  new_note.toString())

	level_block.setBlockState(Block.withProperties(block_state, properties))
	level.blockEvent(block_pos, block, 0, 0)

	event.cancel()
})

// As food takes less time to eat on average, add a cooldown to prevent misclicks.
const MINECRAFT_EAT_TIME_TICKS = 32
ItemEvents.foodEaten(event => {
	if (!event.player) {
		return
	}

	const player = event.player
	const stack = event.item
	const food_properties = stack.getFoodProperties(player)
	if (!food_properties) {
		return // Forced to eat something inedible?
	}
	const eat_time_ticks = food_properties.eatDurationTicks()
	// player.statusMessage = eat_time_ticks

	player.addItemCooldown(stack, MINECRAFT_EAT_TIME_TICKS - eat_time_ticks)
})

// Turn links in chat into embedded ones, as far as the Discord Chat integration is concerned.
// https://email-files.fangamer.com/list_48/campaign_15/queen_shimmying-tOYeHM9diwN8AaSH.gif
if (Platform.isLoaded("discord_chat_mod")) {
	PlayerEvents.decorateChat(event => {
		const message = event.message

		// EXTREMELY rudimentary.
		if (message.includes("http") && !message.includes("(http")) {
			const regex = /https?:\/\/\S+/g

			event.component = String(message).replace(regex, "[Image]($&)")
			console.log("Okay")
		}
	})
}

ServerEvents.basicCommand("currentstructure", event => {
	const level = /** @type {$ServerLevel} */ (event.level)

	const block_pos = event.block.getPos()
	const structure_manager = level.structureManager()

	if (!structure_manager.hasAnyStructureAt(block_pos)) {
		event.respond("No structure at the current position").gray()
		return
	}

	const structure_registry = event.registries.registry("worldgen/structure").get()

	let response = Text.of(`At the current position, the following structures were found:`).gray()
	structure_manager.getAllStructuresAt(block_pos).forEach((structure, set) => {
		const string_id = structure_registry.getKey(structure).toString()
		response = response.append("\n- ")
		response = response.append(Text.of(string_id).green().hover("Click to copy").clickCopy(string_id))
	})
	event.respond(response)
})

// HACK: I have code below to mitigate this, but it's nasty, on server loaded. FluidInteractionRegistry persists
// when the server is closed. This is fine for dedicated servers, but you will eventually run out of memory in singleplayer.
// At the same time, interactions can't be added properly on startup as some registries are not ready yet(?)
// https://lexxie.dev/neoforge/1.21.1/net/neoforged/neoforge/fluids/FluidInteractionRegistry.FluidInteraction.html
let $FluidInteractionRegistry  = Java.loadClass("net.neoforged.neoforge.fluids.FluidInteractionRegistry")
let $InteractionInformation = Java.loadClass("net.neoforged.neoforge.fluids.FluidInteractionRegistry$InteractionInformation")
ServerEvents.loaded(event => {
	const LAVA = Fluid.lava().getFluidType()

	// The method to access this property has been added by Create. Prepare for the worst.
	// Nasty hack to not add fluid interactions every time.
	const interactions = $FluidInteractionRegistry.getInteractions()
	const interactions_with_lava = interactions.get(LAVA).size()
	if (interactions_with_lava > 13) {
		console.log(`Bubble Cobble fluid interactions already registered (Lava has ${interactions_with_lava} of them)`)
		return
	}
	// $FluidInteractionRegistry.getInteractions().clear() // For debugging purposes. Please do not let this in release.
	console.log("Adding Bubble Cobble fluid interactions")

	$FluidInteractionRegistry.addInteraction(LAVA, new $InteractionInformation(
		Fluid.getType("create_bic_bit:ketchup").getFluidType(),
		Block.getBlock("arts_and_crafts:red_soapstone").defaultBlockState()
	))

	$FluidInteractionRegistry.addInteraction(LAVA, new $InteractionInformation(
		Fluid.getType("create_bic_bit:mayonnaise").getFluidType(),
		Blocks.CALCITE.defaultBlockState()
	))

	$FluidInteractionRegistry.addInteraction(LAVA, new $InteractionInformation(
		Fluid.getType("sliceanddice:fertilizer").getFluidType(),
		Block.getBlock("create:veridium").defaultBlockState()
	))

	// Note that Curdled Milk is currently unavailable.
	$FluidInteractionRegistry.addInteraction(LAVA, new $InteractionInformation(
		Fluid.getType("create_bic_bit:curdled_milk").getFluidType(),
		Block.getBlock("arts_and_crafts:gypsum").defaultBlockState()
	))

	// Funny.
	$FluidInteractionRegistry.addInteraction(Fluid.getType("create_bic_bit:mayonnaise").getFluidType(), new $InteractionInformation(
		Fluid.getType("create:chocolate").getFluidType(),
		Block.getBlock("bubble_cobble:chiseled_mud_bricks").defaultBlockState()
	))

	// console.log(`There are ${interactions.size()} fluids with registered interactions:`)
	// interactions.forEach((fluid_type, list) => {
	// 	console.log(`${fluid_type} has ${list.size()} fluid interactions`)
	// })
})

// Put logs back together with Tree Bark.
BlockEvents.rightClicked(event => {
	if (event.item.id != "farmersdelight:tree_bark") {
		return
	}

	const item = event.item
	const level_block = event.block
	// Commenting this out makes the check way less sophisticated, but some mods did not add tags properly.
	// if (!level_block.hasTag("c:stripped_logs") && !level_block.hasTag("c:stripped_woods")) {
	// 	return
	// }
	const stripped_id = level_block.getId()
	if (!stripped_id.includes("stripped")) {
		return // Not a Stripped Log/Wood.
	}

	const unstripped_id = stripped_id.replace("_stripped", "").replace("stripped_", "")
	const unstripped_block = Block.getBlock(unstripped_id)
	if (!unstripped_block) {
		console.warn(`Trying to use bark to convert block into ${unstripped_id}, but it does not exist. Ignoring.`)
		return
	}

	level_block.set(unstripped_block, level_block.getProperties())
	const player = event.player
	if (!player.isCreative()) {
		item.shrink(1)
	}
	player.swing(event.hand, true)

	const position = level_block.getPos().getCenter()
	play_sound_globally(event.level, position, "minecraft:item.axe.strip", "blocks")
	event.level.sendParticles(player, `minecraft:block{block_state:{Name:"${unstripped_id}"}}`, false,
		position.x(), position.y(), position.z(),
		15, 0.5, 0.5, 0.5, 1.0
	)

	event.cancel()
})

// Repair Anvil with Iron Blocks.
BlockEvents.rightClicked(["minecraft:chipped_anvil", "minecraft:damaged_anvil"], event => {
	if (event.item.id != "minecraft:iron_block") {
		return
	}

	const item = event.item
	const player = event.player
	const level_block = event.block
	if (player.isShiftKeyDown()) {
		return
	}

	const is_fully_damaged = level_block.getId() == "minecraft:damaged_anvil"
	const repaired_anvil = is_fully_damaged ? Block.getBlock("minecraft:chipped_anvil") : Block.getBlock("minecraft:anvil")

	level_block.set(repaired_anvil, level_block.getProperties())
	if (!player.isCreative()) {
		item.shrink(1)
	}
	player.swing(event.hand, true)

	const position = level_block.getPos().getCenter()
	play_sound_globally(event.level, position, "minecraft:block.anvil.place", "blocks", 0.25, is_fully_damaged ? 0.9 : 1.0)
	event.level.sendParticles(player, `supplementaries:air_burst`, false,
		position.x(), position.y() + 0.4, position.z(),
		20, 0.15, 0.1, 0.15, 0.01
	)

	event.cancel()
})

if (Platform.isLoaded("fieldguide")) {
	FieldGuideEvents.entryUnlocked(event => {
		if (!event.player.cooldowns.isOnCooldown("fieldguide:page")) {
			event.player.addItemCooldown("fieldguide:page", 5) // Noise spam prevention.
			event.player.playNotifySound("bubble_cobble:ui.entry_get", "players", 0.1, 1.0)
		}
	})
}

if (Platform.isLoaded("mr_lasers_fakemonpack")) {
	let laserdex_items
	ServerEvents.recipes(event => {
		let time_start = Utils.getSystemTime()
		laserdex_items = event.recipeStream({mod: "laserdex"}).map(recipe => recipe.getOriginalRecipeResult()).toList()
		console.log(`Collected Laser's Fakemon Pack's recipe results in ${((Utils.getSystemTime() - time_start) / 1000).toFixed(3)} s`)
	})

	RecipeViewerEvents.addEntries("item", event => {
		event.add(laserdex_items)
		console.log("Added Laser's Fakemon Pack's items to the recipe viewer")
	})
}
