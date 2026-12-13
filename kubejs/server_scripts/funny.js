// requires: cobblemon
// requires: create

/**
 * @import {$PokemonEntity} from "@package/com/cobblemon/mod/common/entity/pokemon"
 */

const $FoodBuilder = Java.loadClass("dev.latvian.mods.kubejs.item.FoodBuilder")
const $LivingEquipmentChangeEvent = Java.loadClass("net.neoforged.neoforge.event.entity.living.LivingEquipmentChangeEvent")


ServerEvents.recipes(event => {
	console.log("Changing recipes in funny_server.js")
	event.recipes.create.mechanical_crafting(
		Item.of("bubble_cobble:blue_mascot_cat", {"minecraft:custom_data": {crafted: true}}), [
			" AAA ",
			"APCPA",
			"AISIA",
			"APWPA",
			" AAA "
		], {
			A: "minecraft:ice",
			P: "minecraft:blue_ice",
			I: "cobblemon:ice_stone",
			C: "brewinandchewin:flaxen_cheese_wedge",
			W: "minecraft:blue_wool",
			S: Item.exists("quark:diamond_heart") ? "quark:diamond_heart" : "minecraft:diamond",
		},
	)
	event.recipes.create.milling([
			CreateItem.of(Item.of("minecraft:light_blue_dye", 2)),
			CreateItem.of(Item.of("minecraft:light_blue_dye", 2), 0.5)
		],
		"bubble_cobble:blue_mascot_cat"
	)

	event.shapeless("bubble_cobble:banana_mayo_sandwich", ["#cobblemon:berries/colour/yellow", "create_bic_bit:mayonnaise_bottle", "minecraft:bread"])
	event.shapeless(Item.of("bubble_cobble:doublemint_gum", 2), ["#cobblemon:mints", "#c:slime_balls", "#cobblemon:mints", "minecraft:paper"]).id("bubble_cobble:doublemint_gum")

	const cooked_lucky_egg = Item.of("farmersdelight:fried_egg", {"minecraft:custom_data": {was_lucky_egg: true}, "minecraft:rarity": "uncommon"})
	event.smelting(cooked_lucky_egg, "cobblemon:lucky_egg", 5)
	event.smoking(cooked_lucky_egg, "cobblemon:lucky_egg", 2.5)
	event.campfireCooking(cooked_lucky_egg, "cobblemon:lucky_egg", 5)
	const cooked_pokemon_egg = Item.of("farmersdelight:fried_egg", {"minecraft:custom_data": {was_pokemon_egg: true}, "minecraft:rarity": "uncommon"})
	event.smelting(cooked_pokemon_egg, "cobbreeding:pokemon_egg", 5)
	event.smoking(cooked_pokemon_egg, "cobbreeding:pokemon_egg", 2.5)
	event.campfireCooking(cooked_pokemon_egg, "cobbreeding:pokemon_egg", 5)

	event.shaped("bubble_cobble:super_ghostbusters", [" T ", "TMT", " T "], {T: "mega_showdown:ghost_tera_shard", M: "cobblemon:moon_stone"})
	event.shaped(Item.of("biomeswevegone:rose", 16), ["RR", "RR"], {R: "minecraft:rose_bush"})
})

ItemEvents.foodEaten("cobblemon:ice_stone", event => {
	if (event.level.isClientSide()) {
		return
	}
	event.entity.setTicksFrozen(300)
})

ItemEvents.foodEaten("bubble_cobble:banana_mayo_sandwich", event => {
	const entity = event.entity
	if (is_eligible_for_easter_egg(entity, "SueTheMimiga")) {
		entity.potionEffects.add("brewinandchewin:sweet_heart", 600, 1)
	} else {
		entity.potionEffects.add("minecraft:nausea", 200, 1)
	}
})
ItemEvents.foodEaten(["biomesoplenty:cattail", "biomeswevegone:cattail_sprout", "biomeswevegone:fluorescent_cattail_sprout"], event => {
	const entity = event.entity
	const particle_point = entity.eyePosition.add(entity.forward.scale(0.5))
	entity.level.spawnParticles("minecraft:dust_color_transition{from_color:[1.0, 1.0, 1.0], to_color:[1.0, 0.9, 0.5], scale: 4.0}", false,
		particle_point.x, particle_point.y, particle_point.z,
		0.75, 0.5, 0.75, 50, 0.25
	)
	entity.attack(new DamageSource("biomeswevegone:cattail_explosion", particle_point), 1.0)
	play_sound_at_entity(entity, "minecraft:entity.llama.spit", "players")

	const player = event.player
	if (player && event.item.id == "biomeswevegone:fluorescent_cattail_sprout") {
		player.addEffect(MobEffectUtil.of("minecraft:glowing", 3 * SEC))
		player.drop("minecraft:glowstone_dust", false)
	}
})
ItemEvents.foodEaten("bubble_cobble:super_ghostbusters", event => {
	event.level.runCommandSilent(`enhancedcelestials setLunarEvent bubble_cobble:ghostbusters`)
	event.player.playNotifySound("supplementaries:block.jar.break", "players", 1, 0.5)
})

// Funny Sopping Wet Thing thing.
ItemEvents.entityInteracted("create:wrench",  event => {
	const target = event.target
	const player = event.entity
	if (target.type != "minecraft:player" || !player.shiftKeyDown || !is_eligible_for_easter_egg(target, "Mickeon")) {
		return
	}
	player.addItemCooldown(event.item.getItem(), 120 * SEC)
	player.give("bubble_cobble:blue_mascot_cat")
	const spawn_position = player.server.getOverworld().sharedSpawnPos
	player.teleportTo("minecraft:overworld", spawn_position.x, spawn_position.y, spawn_position.y, player.yaw, player.pitch)
})

ItemEvents.firstRightClicked(["minecraft:raw_copper"], event => {
	const player = event.player
	if (is_eligible_for_easter_egg(player, "CantieLabs") && !player.crouching) {
		const item_stack = event.item
		item_stack.food = new $FoodBuilder().nutrition(3).alwaysEdible().build()
		item_stack.lore = Text.of(`Yummy!`)
	}
})

// #region Bearded Dragon Logic.
if (Item.exists("bubble_cobble:bearded_dragon_bowl")) {
	/** @readonly */ let BeardedDragon = {
		Quotes: {
			USE: [
				"you can do it!",
				"am ok! ❤",
				"yippie!",
				"oh!",
				"hehe",
				"wow...",
				"yip!",
				"am soup",
				"love you!",
			],
			GREETING: [
				"helo!",
				"good morning!",
			],
			GOODBYE: [
				"goo bye",
				"weee!",
			],
		},
		speak: function(to_player, display_name, quote) {
			const name = display_name.getString().replace("[", "").replace("]", "")
			to_player.tell([Text.yellow(name + " : "), quote])
		}
	}
	ItemEvents.rightClicked("bubble_cobble:bearded_dragon_bowl", event => {
		const player = event.player
		const level = event.level
		const item_stack = event.item
		if (!event.player || event.level.isClientSide()) {
			return
		}

		const chosen_quote = pick_random(BeardedDragon.Quotes.USE)
		BeardedDragon.speak(player, item_stack.displayName, chosen_quote)

		play_sound_at_entity(player, "bubble_cobble:item.bearded_dragon_chirp", "players", 1.0, 1.25 + 0.25 * Math.random())
		player.addItemCooldown(item_stack.item, 10)
		player.potionEffects.add("brewinandchewin:sweet_heart", 20, 1)
	})

	ItemEvents.pickedUp("bubble_cobble:bearded_dragon_bowl", event => {
		if (!event.entity.isPlayer()) {
			return
		}
		BeardedDragon.speak(event.entity, event.item.displayName, pick_random(BeardedDragon.Quotes.GREETING))
	})

	ItemEvents.dropped("bubble_cobble:bearded_dragon_bowl", event => {
		if (!event.entity.isPlayer()) {
			return
		}
		BeardedDragon.speak(event.entity, event.item.displayName, pick_random(BeardedDragon.Quotes.GOODBYE))

		const item_entity = event.itemEntity
		event.entity.server.scheduleRepeatingInTicks(40, callback => {
			if (item_entity.isRemoved()) {
				callback.clear()
				return
			}
			item_entity.playSound("bubble_cobble:item.bearded_dragon_chirp", 0.5, 1.25 + 0.25 * Math.random())
			callback.timer = 40 + 40 * Math.random()
		})
	})
}
// #endregion

// Pipi easter egg.
ItemEvents.entityInteracted("minecraft:name_tag", event => {
	const target = event.target
	if (target.type == "minecraft:cat" && event.item.displayName.getString().toLowerCase().includes("pipi")) {
		target.setVariant("bubble_cobble:pipi")
	}
})

ServerEvents.tags("block", event => {
	event.add("bubble_cobble:quicksand", "biomeswevegone:quicksand", "undergroundworlds:quicksand", "biomeswevegone:red_quicksand")
})

// Pokemon greeting easter egg.
// Also help whoever is in quicksand with thumbs up.
PlayerEvents.decorateChat(event => {
	const speaker = event.player
	const message = event.message
	if (message.toLowerCase() == "hi") {
		// const nearby_pokemon = speaker.level.getEntitiesWithin(AABB.CUBE.inflate(4).move(speaker.x, speaker.y, speaker.z)).filterSelector("@n[type=cobblemon:pokemon, nbt={Pokemon:{PokemonOriginalTrainerType:NONE}}]").first
		let traced = speaker.rayTrace()
		let attacker = /** @type {$PokemonEntity} */ (traced.entity)
		if (attacker?.type == "cobblemon:pokemon" && attacker?.nbt.getCompound("Pokemon").get("PokemonOriginalTrainerType") == "NONE") {
			attacker.cry()
			attacker.lookAt("eyes", speaker.eyePosition)
			speaker.attack(new DamageSource("bubble_cobble:pokemon_greeting", attacker, null), 15)
		}
	}
	else if (message.includes("👍")) {
		let server = event.server
		server.getPlayers().forEach(/** @param {$ServerPlayer} victim */ victim => {
			if ((victim != speaker || server.isSingleplayer()) && victim.inBlockState.hasTag("bubble_cobble:quicksand") && victim.isAdvancementDone("bubble_cobble:custom/quicksand/step_in")) {
				speaker.unlockAdvancement("bubble_cobble:custom/quicksand/help")
				victim.motionY = 5
				victim.hurtMarked = true
				victim.addEffect(MobEffectUtil.of("minecraft:levitation", 2 * SEC))
				victim.addEffect(MobEffectUtil.of("minecraft:slow_falling", 30 * SEC))
				server.scheduleInTicks(3 * MIN, callback => {
					victim.revokeAdvancement("bubble_cobble:custom/quicksand/step_in")
				})
			}
		})
	}
})

ServerEvents.basicPublicCommand("suebegone", event => {
	const invoker = event.entity
	const invoker_pos = invoker.position()
	const bounds = AABB.CUBE.move(invoker_pos.x(), invoker_pos.y(), invoker_pos.z()).inflate(5)
	const nearby_entities = event.level.getEntitiesWithin(bounds).filter(e => is_eligible_for_easter_egg(e, "SueTheMimiga"))
	nearby_entities.forEach(player => {
		const push_center = invoker.position()
		if (invoker == player) {
			player.statusMessage = Text.of(`"Hmm... Today I will banish myself." 😏`)
			player.server.schedule(4 * SECOND, callback => {
				player.statusMessage = Text.of(["↓ ", Text.of(`Clueless`).gray(), " ↓"]).italic().bold().darkGray()
			})
			for (let i = 0; i < 32; i++) {
				player.server.schedule(8 * SECOND + i * 0.1 * SECOND, callback => {
					player.level.spawnEntity("minecraft:lightning_bolt", entity => {
						entity.setCause(player)
						entity.setPosition(player.block)
						entity.setDamage(0.1)
					})
				})
			}
			return
		}
		const propel_angle = push_center.vectorTo(player.position()).normalize()
		player.addMotion(
			propel_angle.x * 2,
			propel_angle.y * 0.5 + 0.5,
			propel_angle.z * 2
		)
		player.hurtMarked = true
		player.statusMessage = "What"
	})
})

// #region Dashing power.
PlayerEvents.loggedIn(event => {
	const player = /** @type {$ServerPlayer} */ (event.player)
	if (has_bonus_dash(player)) {
		player.setAttributeBaseValue("bubble_cobble:dash_jump_count", 1)
	}
	// I know the consequences of this. If the server restarts, you will lose the leniency.
	// But I can't be bothered storing dash data on disk.
	player.removeAttribute("minecraft:generic.safe_fall_distance", "bubble_cobble:dash_leniency")
	player.removeAttribute("minecraft:generic.safe_fall_distance", "bubble_cobble:powder_snow_leniency")
	player.removeAttribute("minecraft:generic.gravity", "bubble_cobble:powder_snow_pause")

	player.revokeAdvancement("bubble_cobble:custom/quicksand/step_in")
})

// https://discord.com/channels/303440391124942858/303440391124942858/1450918369342521548
/** @typedef {ReturnType<typeof DashDataBuilder>} DashData */
function DashDataBuilder() {
	return {
		last_tick_used: 0,
		air_time_ticks: 0,
		jump_count: 0,
		strength_multiplier: 1.0,
		restoration: DASH_BASE_RESTORATION,
		check_landed: /** @type {$ScheduledEvents$ScheduledEvent?} */ (null),
		lower_tiredness: /** @type {$ScheduledEvents$ScheduledEvent?} */ (null)
	}
}

const DASH_FORCE = 1.0
const DASH_COOLDOWN_TICKS = 10
const DASH_BASE_RESTORATION = 0.0125
DashDataBuilder.players_dash_data = /** @type {Record<string, DashData>} */ ({})
DashDataBuilder.get_or_create = /** @param {string} uuid */ function(uuid) {
	if (!this.players_dash_data[uuid]) {
		this.players_dash_data[uuid] = DashDataBuilder()
	}
	return this.players_dash_data[uuid]
}

NetworkEvents.dataReceived("bubble_cobble:dash", event => {
	const player = event.player
	const dash = DashDataBuilder.get_or_create(player.uuid)

	if (player.isSwimming()
	|| player.onGround()
	|| !player.canSprint()
	|| dash.jump_count >= player.getAttributeTotalValue("bubble_cobble:dash_jump_count")
	|| dash.last_tick_used + DASH_COOLDOWN_TICKS > event.server.tickCount
	) {
		return
	}

	const look_angle_compound = event.data.getCompound("angle")
	const look_angle = new Vec3d(
		look_angle_compound.getDouble("x"),
		look_angle_compound.getDouble("y"),
		look_angle_compound.getDouble("z")
	).normalize()

	let forward_back = Math.sign(event.data.getFloat("forward_back"))
	if (forward_back == 0) {
		forward_back = 1
	}

	const dash_strength = DASH_FORCE * dash.strength_multiplier
	player.addDeltaMovement(look_angle.scale(dash_strength * forward_back))
	player.hurtMarked = true
	player.addExhaustion(1.5)
	play_sound_at_entity(player, "bubble_cobble:dash", "players",
		remap(dash_strength, 1.0, 0.0, 0.75, 0.1),
		remap(dash_strength, 1.0, 0.0, 1.0, 0.5)
	)
	player.level.spawnParticles("minecraft:white_smoke", false,
		player.x, player.y, player.z,
		0.1, 0.1, 0.1, 10, 0.05
	)
	player.modifyAttribute("minecraft:generic.safe_fall_distance", "bubble_cobble:dash_leniency", 3, "add_value")

	dash.last_tick_used = event.server.tickCount
	dash.jump_count += 1

	if (!dash.check_landed) {
		dash.check_landed = event.server.scheduleRepeatingInTicks(1, () => {
			if (dash.air_time_ticks < 10) {
				player.level.spawnParticles("minecraft:dust_color_transition{from_color:[1.0, 1.0, 1.0], to_color:[1.0, 0.0, 1.0], scale: 2.0}", false,
					player.x, player.y, player.z,
					0.1, 0.1, 0.1, 2, 0.5
				)
				player.resetFallDistance()
			}
			dash.air_time_ticks += 1

			// When fall distance is 0.0, that's the tick after fall damage is processed.
			if (player.fallDistance <= 0.0 && (player.onGround() || player.isSwimming())) {
				dash.jump_count = 0
				dash.air_time_ticks = 0
				player.removeAttribute("minecraft:generic.safe_fall_distance", "bubble_cobble:dash_leniency")

				dash.check_landed.clear()
				delete dash.check_landed
				return
			}
		})
	}

	dash.restoration = DASH_BASE_RESTORATION
	dash.strength_multiplier = player.isCreative() ? 1.0 : Math.max(dash.strength_multiplier - 0.1, 0.25)

	if (!dash.lower_tiredness) {
		dash.lower_tiredness = event.server.scheduleRepeatingInTicks(5, () => {
			if (dash.strength_multiplier >= 1.0) {
				if (!player.isCreative()) {
					player.playNotifySound("bubble_cobble:ui.recharged", "players", 0.25, 1.0)
				}
				// dash.bonus_restoration = 0.0

				dash.lower_tiredness.clear()
				delete dash.lower_tiredness
				return
			}

			if (dash.jump_count <= 0) {
				dash.restoration += 0.0025
				dash.strength_multiplier = Math.min(
					dash.strength_multiplier += dash.restoration,
					1.0
				)
			}
		})
	}
})
// #endregion

ItemEvents.entityInteracted("minecraft:glass_bottle", event => {
	if (event.player && event.target.entityType.hasTag("farmersdelight:horse_feed_users")) {
		if (!event.player.isCreative()) {
			event.item.shrink(1)
		}
		event.player.give("bubble_cobble:horse_urine_bottle")
	}
})

/** @typedef {ReturnType<typeof PowderSnowDataBuilder>} PowderSnowData */
function PowderSnowDataBuilder() {
	return {
		combo: 0,
		snow_balls_stored: 0,
		last_tick_jumped: 0,
		check_landed: /** @type {$ScheduledEvents$ScheduledEvent?} */ (null),
		delayed_jump: /** @type {$ScheduledEvents$ScheduledEvent?} */ (null),
		reward_loop: /** @type {$ScheduledEvents$ScheduledEvent?} */ (null)
	}
}
PowderSnowDataBuilder.players_powder_snow_data = /** @type {Record<string, PowderSnowData>} */ ({})
PowderSnowDataBuilder.get_or_create = /** @param {string} uuid */ function(uuid) {
	if (!this.players_powder_snow_data[uuid]) {
		this.players_powder_snow_data[uuid] = PowderSnowDataBuilder()
	}
	return this.players_powder_snow_data[uuid]
}
PlayerEvents.tick(event => {
	const player = /** @type {$ServerPlayer} */ (event.player)
	// if (player.blockStateOn.block != Blocks.POWDER_SNOW) {
	if (!player.isInPowderSnow || player.crouching) {
		return
	}

	const powder_snow = PowderSnowDataBuilder.get_or_create(player.uuid)
	if (powder_snow.last_tick_jumped + 6 > event.server.tickCount) {
		return
	}

	const level = event.level
	const bounding_box_min = player.getBoundingBox().minPosition
	const bounding_box_max = player.getBoundingBox().maxPosition
	const block_pos_around_head = BlockPos.betweenClosed(bounding_box_min.with("y", player.eyeY), bounding_box_max.with("y", player.eyeY + 0.5)).iterator()
	while (block_pos_around_head.hasNext()) {
		let block_pos = block_pos_around_head.next()
		if (level.getBlockState(block_pos).block == Blocks.POWDER_SNOW) {
			return
		}
	}

	BlockPos.betweenClosed(bounding_box_min, bounding_box_max).forEach(block_pos => {
		const block = level.getBlockState(block_pos)
		if (block.block != Blocks.POWDER_SNOW) {
			return
		}

		level.setBlockAndUpdate(block_pos, Blocks.AIR)
		level.spawnEntity("minecraft:falling_block", /** @param {import("@package/net/minecraft/world/entity/item").$FallingBlockEntity} falling_block */ falling_block => {
			falling_block.setBlockState(block)
			falling_block.setPos(block_pos.center)
			falling_block.addMotion(0, 0.25, 0)
			falling_block.cancelDrop = true
			level.playLocalSound(block_pos, falling_block.getBlockState().soundType.fallSound, "blocks", 1.0, 1.0, false)
		})
		powder_snow.snow_balls_stored += 1
	})

	player.setIsInPowderSnow(false)
	player.modifyAttribute("minecraft:generic.gravity", "bubble_cobble:powder_snow_pause", -player.getAttributeValue("minecraft:generic.gravity"), "add_multiplied_base")
	player.setMotion(0.0, 0.25, 0.0)
	player.hurtMarked = true

	powder_snow.last_tick_jumped = event.server.tickCount
	powder_snow.combo += 1
	if (!powder_snow.delayed_jump) {
		powder_snow.delayed_jump = level.server.scheduleInTicks(2, () => {
			play_sound_at_entity(player, "bubble_cobble:crash.crate_jump", "players", 1.0, 0.75 + powder_snow.combo * 0.05)
			player.removeAttribute("minecraft:generic.gravity", "bubble_cobble:powder_snow_pause")
			player.modifyAttribute("minecraft:generic.safe_fall_distance", "bubble_cobble:powder_snow_leniency", 5, "add_value")
			player.setMotionY(1.0)
			player.hurtMarked = true
			delete powder_snow.delayed_jump

			if (!powder_snow.reward_loop) {
				powder_snow.reward_loop = level.server.scheduleRepeatingInTicks(3, () => {
					if (powder_snow.snow_balls_stored <= 0) {
						powder_snow.reward_loop.clear()
						delete powder_snow.reward_loop
						return
					}
					powder_snow.snow_balls_stored -= 1
					let snow_ball = Item.of("minecraft:snowball", 1, {max_stack_size: 99})
					let maxed_out_snow_balls_slot = player.inventory.find(item => {
						return item.count == 99 && item.areComponentsEqual(snow_ball)
					})

					if (maxed_out_snow_balls_slot != -1) {
						player.inventory.getStackInSlot(maxed_out_snow_balls_slot).shrink(99)
						player.give("minecraft:totem_of_undying")
						player.playNotifySound("bubble_cobble:crash.life_got", "players", 0.2, 1.0)
					} else {
						player.give(snow_ball)
						player.playNotifySound("bubble_cobble:crash.fruit_got", "blocks", 0.2, 1.0)
					}
				})
			}
		})
	}
	if (!powder_snow.check_landed) {
		// Extremely lazy check, it's not that serious.
		powder_snow.check_landed = level.server.scheduleRepeatingInTicks(40, () => {
			if (player.onGround() && player.blockStateOn.block != Blocks.POWDER_SNOW) {
				player.removeAttribute("minecraft:generic.safe_fall_distance", "bubble_cobble:powder_snow_leniency")
				powder_snow.combo = 0
				powder_snow.check_landed.clear()
				delete powder_snow.check_landed
				return
			}
		})
	}
})

// Debug.
// ServerEvents.tick(event => {
// 	event.server.mcPlayers.forEach(player => {
// 		// if (player.mainHandItem) {
// 		// 	player.statusMessage = player.mainHandItem.getUseDuration(player)
// 		// }
// 		// player.statusMessage = dash_data[player.uuid]?.strength_multiplier
// 		player.statusMessage = dash_data[player.uuid]?.jump_count
// 	})
// })

// Craftable Roses from Rose Bushes, but... owch.
ItemEvents.crafted("biomeswevegone:rose", event => {
	if (event.inventory.count("minecraft:rose_bush") > 0) {
		const player = event.player
		player.damage(1, new DamageSource("biomesoplenty:bramble", entity, entity, player.position().add(player.forward)))
		player.addMotion(0, 0.1, 0)
		player.hurtMarked = true
		player.statusMessage = "Ow my hand"
	}
})

// Finally found this illusion... (https://www.reddit.com/r/MinecraftMemes/comments/1x4f75u/crazy_illusion/)
const SKELETON_ITEM = "minecraft:bone"
ItemEvents.entityInteracted("minecraft:air", event => {
	if (!event.target.isLiving()
	|| event.target.type != "minecraft:skeleton"
	|| event.target.getArmorCoverPercentage() > 0.0
	|| !event.target.isAlive()
	|| (!event.player.isCreative() && event.player.cooldowns.isOnCooldown("minecraft:skeleton_skull"))
	) {
		return
	}
	// let nbt = event.target.getNbt()
	// nbt.putString("id", event.target.type)
	event.player.giveInHand(Item.of(SKELETON_ITEM, {
		"minecraft:custom_name": Text.translate("entity.minecraft.skeleton").italic(false),
		"minecraft:custom_model_data": 1,
		"minecraft:food": {canAlwaysEat: true, nutrition: 4, saturation: 4, eatSeconds: 1.6},
		// "minecraft:entity_data": nbt
	}))
	event.target.discard()

	if (!event.player.isCreative()) {
		// HACK: Apply to another item, instead, due to conflicts with the food eating cooldown (from another script).
		event.player.addItemCooldown("minecraft:skeleton_skull", 1 * MIN)
	}
})

// Teehee. Fatass.
if (Platform.isLoaded("urban_decor")){
BlockEvents.rightClicked("urban_decor:plastic_chair", event => {
	const { player, block, item, level, server } = event
	if (!is_eligible_for_easter_egg(player, ["AceNil_", "BlueBerryNice", "ButteryInkling", "CantieLabs", "Chailotl", "Fableworks", "Polyfluff", "SueTheMimiga"])
	|| player.isShiftKeyDown()
	|| !item.isEmpty()) {
		return
	}

	let $PlasticChairBlock = Java.loadClass("net.yirmiri.urban_decor.common.block.appliances.PlasticChairBlock")
	if (block.getBlockState().getValue($PlasticChairBlock.BROKEN)
	|| block.getBlockState().getValue($PlasticChairBlock.OCCUPIED)
	|| block.getBlockState().getValue(BlockProperties.ATTACH_FACE) != "floor") {
		return
	}

	server.scheduleInTicks(1, () => {
		let vehicle = player.getVehicle()
		// I don't know why block position equality doesn't work so look at what I have to do here.
		if (vehicle && vehicle.blockPosition().distToCenterSqr(block.pos.center) <= 1) {
			// Assume player has successfully sat down.
			block.setBlockState(Block.withProperties(block.getBlockState(), {broken: true}))
			play_sound_globally(level, block.pos.center, "minecraft:entity.zombie.break_wooden_door", "blocks", 0.8, 2.0)
			level.spawnParticles(`minecraft:block{block_state:"${block.id}"}`, false,
				block.centerX, block.centerY, block.centerZ,
				0.3, 0.2, 0.1,
				20, 0.1
			)
			vehicle.move("self", new Vec3d(0, -0.3, 0))
		}
	})
})
}

BlockEvents.rightClicked("create:desk_bell", event => {
	const { player, block, item, level, server } = event

	// This localized data appears to be Fabric stuff. Not guaranteed it'll be available in the future.
	let data = block.entity.getCustomData()
	if (server.getTickCount() - data.getLong("bell_rang_tick") <= 10) {
		data.putByte("times_rang", data.getByte("times_rang") + 1)
	}
	if (data.getByte("times_rang") > 16 && level.random.nextBoolean()) {
		data.putByte("times_rang", 0)
		level.spawnEntity("minecraft:wind_charge", entity => {
			entity.setOwner(player)
			entity.setMotionY(-0.5)
			entity.setPos(block.pos.center)
		})
		player.push(player.eyePosition.vectorTo(block.pos.center).normalize().scale(-0.5))
		player.hurtMarked = true
		play_sound_globally(level, block.pos.center, "bubble_cobble:voice.cut_that_out", "blocks", 0.5)
	}
	data.putLong("bell_rang_tick", server.tickCount)
})

// Gup.
ItemEvents.dropped("bubble_cobble:blue_mascot_cat", event => {
	const item_entity = event.itemEntity
	event.server.scheduleRepeatingInTicks(40, callback => {
		if (item_entity.isRemoved()) {
			callback.clear()
			return
		}
		if (item_entity.isInWaterOrBubble() && !item_entity.level.getBlockState(item_entity.blockPosition().above()).isAir()) {
			item_entity.playSound("bubble_cobble:voice.gup", 0.25, 1.0 + 0.1 * Math.random())
		}
		callback.timer = 40 + 40 * Math.random()
	})
})

// Only doing what it says on the tin.
NativeEvents.onEvent($LivingEquipmentChangeEvent, event => {
	// if (!event.entity.isPlayer() || event.slot.type != "hand") {
	if (event.slot.type != "hand") {
		return
	}
	if (event.to.id == "cobblemon:flame_orb") {
		if (!event.entity.isOnFire()) {
			event.entity.addEffect(MobEffectUtil.of("minecraft:fire_resistance", 2, 0, true, false, false))
			event.entity.setRemainingFireTicks(20)
		}
	} else
	if (event.to.id == "cobblemon:toxic_orb") {
		if (!event.entity.hasEffect("minecraft:poison")) {
			event.entity.addEffect(MobEffectUtil.of("minecraft:poison", 20, 0, true, false, false))
		}
	} else
	if (event.to.id == "cobblemon:sticky_barb") {
		event.entity.server.scheduleRepeatingInTicks(SEC * 3, callback => {
			if (event.entity.isRemoved() || event.entity.getEquipment(event.slot) != event.to) {
				callback.clear()
				return
			}
			event.entity.damage(1, "minecraft:thorns")
			if (event.entity.isPlayer() && !event.entity.isCreative()) {
				event.entity.addItemCooldown("cobblemon:sticky_barb", SEC) // Hint that it's the barb doing it.
			}
			callback.reschedule(SEC) // Leanway is over.
		})
	} else
	if (event.to.id == "cobblemon:choice_band") {
		let attacked = false
		event.entity.server.scheduleRepeatingInTicks(5, callback => {
			if (event.entity.isRemoved() || event.entity.getEquipment(event.slot) != event.to) {
				callback.clear()
				return
			}
			if (!attacked && event.entity.swinging) {
				attacked = true
				return
			}
			if (event.entity.swinging) {
				return
			}
			event.entity.swing("main_hand", true)
			if (event.entity.isServerPlayer()) {
				let player = event.entity
				let entity_in_front = player.rayTraceEntity(e => {
					return player.distanceToEntity(e) < player.entityInteractionRange() && e.isAttackable()
				})
				if (entity_in_front) {
					player.resetAttackStrengthTicker()
					player.attack(entity_in_front)
				}
			}
		})
	}else
	if (event.to.id == "cobblemon:destiny_knot") {
		if (!event.entity.isServerPlayer()) {
			return
		}
		let player = event.entity
		let hearts_around = function(entity) {
			let bb = entity.getBoundingBox()
			entity.level.spawnParticles("minecraft:heart", false,
				bb.center.x(), bb.center.y(), bb.center.z(),
				bb.getXsize() * 0.5, bb.getYsize() * 0.5, bb.getZsize() * 0.5,
				1, 0
			)
		}
		event.entity.server.scheduleRepeatingInTicks(SEC * 0.5, callback => {
			if (event.entity.isRemoved() || event.entity.getEquipment(event.slot) != event.to) {
				callback.clear()
				return
			}
			hearts_around(player)
			let target = player.rayTraceEntity(e => {
				if (e.isLiving()
				&& e.hasLineOfSight(player)
				&& e.canEntityBeSeen(player)) {
					let $PokemonEntity = Java.loadClass("com.cobblemon.mod.common.entity.pokemon.PokemonEntity")
					if (e instanceof $PokemonEntity) {
						return e.isOwnedBy(player)
					} else if (e.isPlayer()) {
						if (e.username == "Mickeon" || e.username == "mAIgehound") {
							return true
						}
						let couple = [player.username, e.username]
						return (couple.includes("CandleClockwork") && couple.includes("CantieLabs"))
						|| (couple.includes("Polyfluff") && couple.includes("Fableworks"))
						|| (couple.includes("Spintopple") && couple.includes("SniperZee"))
					}
				}
				return false
			})
			if (target) {
				hearts_around(target)
				player.addEffect(MobEffectUtil.of("brewinandchewin:sweet_heart", SEC * 3, 0, true, true))
				target.addEffect(MobEffectUtil.of("brewinandchewin:sweet_heart", SEC * 3, 0, true, true))
			}

		})
	}
})

/** @type {Record<RegistryTypes.Item, (player: $ServerPlayer, item: $ItemStack, event: import("@package/dev/latvian/mods/kubejs/entity").$AfterLivingEntityHurtKubeEvent)>} */
let HELD_ITEM_ON_HIT_REACTIONS = {
	"cobblemon:air_balloon": function(player, item, event) {
		player.push(new Vec3d(0, -2, 0))
		play_sound_at_entity(player, "supplementaries:item.confetti_popper", "players", 0.5, 0.75)

		item.consume(1, player)
		player.drop(item.copyAndClear(), false).setPickUpDelay(SEC)
	},
	"cobblemon:eject_button": function(player, item, event) {
		let source_position = event.source.sourcePosition
		player.setOnGround(false) // So it flies at a consistent speed.
		player.push(source_position.vectorTo(player.position()).normalize().scale(3).with("y", 2))
		player.addEffect(MobEffectUtil.of("minecraft:slow_falling", SEC * 3, 0, true, false, false))
		play_sound_at_entity(player, "minecraft:entity.wind_charge.wind_burst", "players")

		item.consume(1, player)
	},
	"cobblemon:sticky_barb": function(player, item, event) {
		if (event.source.actual && event.source.actual.isLiving() && event.source.isDirect()) {
			let attacker = event.source.actual
			let target_slot = ""
			if (attacker.getEquipment("mainhand").isEmpty()) {
				target_slot = "mainhand"
			} else if (attacker.getEquipment("offhand").isEmpty()) {
				target_slot = "offhand"
			}
			if (target_slot) {
				attacker.setEquipment(target_slot, item.copyAndClear())
				let $Mob = Java.loadClass("net.minecraft.world.entity.Mob")
				if (attacker instanceof $Mob) {
					attacker.setDropChance(target_slot, $Mob.PRESERVE_ITEM_DROP_CHANCE)
				}
			}
		}
	},
	"cobblemon:leftovers": function(player, item, event) {
		player.addEffect(MobEffectUtil.of("minecraft:regeneration", SEC * 6, 0, true, false, false))
	},
	"cobblemon:black_sludge": function(player, item, event) {
		player.addEffect(MobEffectUtil.of("minecraft:poison", SEC * 6, 0, true, false, false))
	},
	"cobblemon:cell_battery": function(player, item, event) {
		if (event.source["is(net.minecraft.tags.TagKey)"]("minecraft:is_lightning")) {
			player.addEffect(MobEffectUtil.of("minecraft:strength", MIN * 2, 10))
			play_sound_at_entity(player, "minecraft:item.mace.smash_ground_heavy", "players", 1.0, 0.5)
			item.consume(1, player)
		}
	}
}

// Again, only doing what it says on the tin.
EntityEvents.afterHurt("minecraft:player", event => {
	if (event.source.actual == event.player) {
		return
	}
	// let player = /** @type {$ServerPlayer} */ (event.player)
	let player = event.player
	for (let item of [player.offhandItem, player.mainHandItem]) {
		if (HELD_ITEM_ON_HIT_REACTIONS[item?.id]) {
			HELD_ITEM_ON_HIT_REACTIONS[item.id](player, item, event)
		}
	}
})
