// requires: resource_world
let $Long = Java.loadClass("java.lang.Long")
let $DamageType = Java.loadClass("net.minecraft.world.damagesource.DamageType")
let $ItemEntity = Java.loadClass("net.minecraft.world.entity.item.ItemEntity")

let $CanContinueSleepingEvent = Java.loadClass("net.neoforged.neoforge.event.entity.player.CanContinueSleepingEvent")
let $PlayerSetSpawnEvent = Java.loadClass("net.neoforged.neoforge.event.entity.player.PlayerSetSpawnEvent")
let $CanPlayerSleepEvent = Java.loadClass("net.neoforged.neoforge.event.entity.player.CanPlayerSleepEvent");
let $EntityTravelToDimensionEvent = Java.loadClass("net.neoforged.neoforge.event.entity.EntityTravelToDimensionEvent")

import global from "../startup_scripts/dream_dimension"
// const CompoundTagWrapperBuilder = global.CompoundTagWrapperBuilder

const DreamDimension = {
	PATH: "dream_dimension",
	NAMESPACE: "resource_world",
	ID: "resource_world:dream_dimension",
	SLEEP_WAIT_TIME: 2 * SEC,
	EXPIRATION_WARNING_OFFSET: 10 * MIN,
	IDEAL_TO_PREPARE_AVERAGE_TICK_TIME_NANOS: 5000000,
	A_MIMIR_URL: "https://tenor.com/view/a-mimir-gif-26093646",
	A_MIMIR_MP4_URL: "https://media.tenor.com/8UWUBWR-ww0AAAPo/a-mimir-meme.mp4",
	DREAM_JOURNAL: Item.of("minecraft:written_book", {
		"minecraft:written_book_content": {
			title: `Dream Journal`,
			author: "Micky",
			pages: [
				// Trying to keep this in one page. but it's not exactly sustainable.
				`["If you're finding yourself here, you're either in bliss or completely wasted.\n\n",{"italic":true,"text":"","extra":[{"color":"dark_gray","text":"TL:DR: Find a "},{"color":"dark_red","text":"Bed"},{"color":"dark_gray","text":" or "},{"color":"dark_red","text":"Raid Den Crystal"},{"color":"dark_gray","text":" to get out safely."}]},"\n",{"italic":true,"text":"","extra":[{"color":"#aa1a1a","text":"L"},{"color":"#a71c1c","text":"e"},{"color":"#a41d1d","text":"t "},{"color":"#9d2020","text":"t"},{"color":"#9a2222","text":"h"},{"color":"#972323","text":"e "},{"color":"#912626","text":"t"},{"color":"#8d2828","text":"i"},{"color":"#8a2929","text":"m"},{"color":"#872b2b","text":"e "},{"color":"#812e2e","text":"r"},{"color":"#7e2f2f","text":"u"},{"color":"#7b3131","text":"n "},{"color":"#743333","text":"o"},{"color":"#713535","text":"u"},{"color":"#6e3636","text":"t "},{"color":"#683939","text":"i"},{"color":"#643b3b","text":"f "},{"color":"#5e3e3e","text":"y"},{"color":"#5b3f3f","text":"o"},{"color":"#584141","text":"u "},{"color":"#514444","text":"d"},{"color":"#4e4545","text":"a"},{"color":"#4b4747","text":"r"},{"color":"#484848","text":"e"},{"color":"dark_gray","text":"."}]},"\n",{"italic":true,"text":"","extra":[{"color":"dark_gray","text":"If you die, you're "},{"color":"dark_red","text":"awakened"},{"color":"dark_gray","text":" in one piece."}]},"\n",{"color":"dark_gray","italic":true,"text":"All items are yours to keep."}]`
			]
		}
	}),
	/** @param {$ItemStack} item */
	is_dream_journal(item) {
		const written_book_content = item.get("minecraft:written_book_content")
		return Boolean(written_book_content) && written_book_content.author() == "Micky"
	},

	attempting_reset: false,

	/** @param {$MinecraftServer} server */
	initialize(server) {
		global.persistent.server = server
		// this.test_variable = CompoundTagWrapperBuilder(server.getPersistentData(), "test_variable", 200)
		// global.persistent.test_variable = test_variable
		// console.log(this.test_variable.get())
		// this.test_variable.set(250)
		// console.log(this.test_variable.get())
	},

	deinitialize() {
		global.persistent.server = null
		// global.persistent.test_variable = null
	},

	/** @param {$Player} player */
	let_in(player) {
		const level = this.get_or_create()
		if (!level) {
			player.setStatusMessage(`Cannot get into ${this.ID} for some reason`)
			return
		}
		const spawn_point = level.getSharedSpawnPos()
		const spawn_angle = level.getSharedSpawnAngle()
		// const spawn_height = global.persistent.server.worldData.isFlatWorld() ? spawn_point.y : level.getMaxBuildHeight()

		player.level.spawnParticles("minecraft:dust_color_transition{from_color:[1.0, 0.2, 0.5], to_color:[0.2, 0.9, 1.0], scale: 3.0}", false,
			player.x, player.y, player.z,
			player.getBbWidth() * 2, player.getBbHeight(), player.getBbWidth() * 2, 50, 1.0
		)
		player.addEffect(MobEffectUtil.of("minecraft:slow_falling", 30 * SEC))
		player.addEffect(MobEffectUtil.of("minecraft:speed", 30 * SEC, 3))
		player.teleportTo(this.ID, spawn_point.x, spawn_point.y, spawn_point.z, spawn_angle, 0)
		player.tell(Text.of(`A mimir 🛏💤`).clickOpenUrl(this.A_MIMIR_URL).blue().underlined())
		player.giveInHand(DreamDimension.DREAM_JOURNAL)
		player.removeEffect("brewinandchewin:tipsy")

		// Should not be necessary, but just in case.
		if (!this.is_expiring()) {
			this.refresh_expiration_time()
		}

		// DreamDimension.show_clock_to_players()
	},

	/** @param {$Player} player */
	can_let_in(player) {
		return player.level.isOverworld()
		&& !player.isFakePlayer()
		&& player.getSleepTimer() >= this.SLEEP_WAIT_TIME
		&&
		(
			(player.isCreative() && player.isHolding("minecraft:stick"))
			|| (player.hasEffect("brewinandchewin:tipsy") && !player.hasEffect("via_romana:travellers_fatigue"))
		)
		&& !this.attempting_reset
	},

	/** @param {$Player} player */
	let_out(player) {
		if (Platform.isLoaded("carryon")) {
			// I do not want people to be able to carry across.
			// FIXME: This does not work.
			// player.server.runCommand(`carryon place ${player.uuid}`)
			// player.getCarryOnData().clear()
		}

		if (!player) {
			console.warn(`Can no longer get a reference to the player as it travels between dimensions. I don't know why. Waiting one tick.`)
		}
		// Teleport surrounding item entities out, as well. Just to be sure.
		const nearby_entites = player.level.getEntitiesWithin(AABB.CUBE.move(player.x, player.y, player.z).inflate(10))
		const nearby_item_entities = Utils.newList()
		nearby_entites.forEach(e => {
			if (e instanceof $ItemEntity) {
				nearby_item_entities.add(e)
			}
		})

		global.begone_effect(player)

		player.getInventory().clear(DreamDimension.is_dream_journal)
		player.server.scheduleInTicks(1, () => {
			nearby_item_entities.forEach(e => {
				e.teleportTo(player.level.dimension, player.x, player.y, player.z, e.yaw, e.pitch)
			})
		})
	},

	get() {
		return global.persistent.server.getLevel(this.ID)
	},

	get_or_create() {
		let level = this.get()
		if (!level) {
			console.log(`Creating new dream dimension`)
			global.persistent.server.runCommand(`resourceworld create ${this.PATH} type minecraft:overworld`)
			level = this.get()
			if (!level) {
				console.error(`${this.ID} is not ready yet, cannot proceed with setup. This shouldn't happen, and I should wait for it, but I can't be bothered right now.`)
				return null
			}

			this.setup(level)
		}

		return level
	},

	reset() {
		if (this.attempting_reset) {
			return
		}
		this.attempting_reset = true

		const level = this.get()
		if (!level) {
			console.error(`Cannot delete ${this.ID}, as it doesn't exist!`)
			return
		}

		// There should never be any players while this is happening, but just in case.
		level.players.forEach(player => {
			this.let_out(player)
		})

		// Bit of a buffer just to be sure.
		global.persistent.server.scheduleInTicks(5 * SEC, () => {
			console.log(`Deleting ${this.ID}`)
			this.setup(level) // HACK: Nasty way to reset persistent values, as it's not always guaranteed setup is called.
			global.persistent.server.runCommand(`resourceworld delete ${this.PATH}`)
			global.persistent.server.runCommand(`resourceworld delete ${this.PATH}`) // It's needed for confirmation.
			if (Platform.isLoaded("chunky")) {
				global.persistent.server.runCommandSilent(`chunky cancel ${this.ID}`)
				global.persistent.server.runCommandSilent(`chunky confirm`)
			}
			this.attempting_reset = false
		})
		// Let's also already create another dream dimension for later.
		global.persistent.server.scheduleInTicks(10 * SEC, () => {
			this.get_or_create()
		})
	},

	setup(level) {
		level.runCommandSilent(`resourceworld enable ${this.PATH}`)
		level.runCommandSilent(`resourceworld settings ${this.PATH} cooldown 2`)
		level.runCommandSilent(`resourceworld settings ${this.PATH} allowHomeCommand false`)
		level.runCommandSilent(`gamerule spawnChunkRadius 0`)
		level.runCommandSilent(`gamerule playersSleepingPercentage 0`)
		level.getPersistentData().putLong("expiration_time", $Long.MAX_VALUE)
		level.getPersistentData().putInt("chunky_size", 32)
	},

	refresh_expiration_time() {
		const level = this.get()
		if (!level) {
			console.error(`Tried to refresh expiration time but there's no dream dimension yet`).
			return
		}
		const new_expiration_time = global.persistent.server.getOverworld().time + global.persistent.server.getGameRules().getInt(global.GAME_RULES.DREAM_DURATION)
		level.getPersistentData().putLong("expiration_time", new_expiration_time)
		console.log(`Refreshed expiration time of ${this.ID} to ${new_expiration_time}`)
	},

	get_expiration_time() {
		const level = this.get()
		return (level && level.getPersistentData().getLong("expiration_time")) || $Long.MAX_VALUE
	},

	is_expiring() {
		return this.get_expiration_time() != $Long.MAX_VALUE
	},

	// Mostly for testing.
	/** @param {number} amount */
	increase_expiration_time(amount) {
		const level = this.get()
		if (!level) {
			console.error(`Tried to change expiration time but there's no dream dimension yet`).
			return
		}
		level.getPersistentData().putLong("expiration_time", level.getPersistentData().getLong("expiration_time") + amount)
	},

	get_time_left() {
		return this.get_expiration_time() - global.persistent.server.getOverworld().time
	},

	show_clock_to_players() {
		const time_left = this.get_time_left()
		const formatted_time = this.format_time(time_left)
		this.get().getPlayers().forEach(p => p.setStatusMessage(formatted_time))
	},

	/** @param {number} time_left */
	format_time(time_left) {
		const seconds = Math.floor(time_left / SEC) % 60
		if (time_left < 0) {
			return Text.of(`OVERTIME`).darkRed().bold()
		}
		if (time_left < 59 * SEC) {
			return Text.of(`${seconds.toFixed()}.${(time_left % SEC / 0.2).toFixed().padEnd(2, "0")}`).red()
		}

		const minutes = Math.floor(time_left / MIN) % 60
		const formatted_seconds = seconds.toFixed().padStart(2, "0")
		const formatted_minutes = minutes.toFixed().padStart(2, "0")

		if (time_left < 59 * MIN) {
			let formatted_time = Text.of(`${formatted_minutes}:${formatted_seconds}`)
			if (time_left < this.EXPIRATION_WARNING_OFFSET) {
				return formatted_time.color(seconds % 2 == 0 ? "#F6FF71" : "#F7ED67")
			}

			return formatted_time.gray()
		}
		if (time_left < 24 * 60 * MIN) {
			const hours = Math.floor(time_left / (60 * MIN))
			const formatted_hours = hours.toFixed().padStart(2, "0")
			return Text.of(`${formatted_hours}:${formatted_minutes}:${formatted_seconds}`)
		}

		return Text.of(`You feel like this dream will last for quite a while`)
	},

	get_clock_frequency() {
		const time_left = this.get_time_left()
		if (time_left < 0) {
			return 4 * SEC
		}
		if (time_left < 59 * SEC) {
			return 2
		}
		if (time_left < DreamDimension.EXPIRATION_WARNING_OFFSET) {
			return SEC
		}
		if (time_left < 59 * MIN) {
			return 50 * SEC
		}

		return 5 * MIN
	},

	last_hint_time: 0,
	show_hint() {
		const current_time = global.persistent.server.getOverworld().time
		if ((current_time - this.last_hint_time > 5 * MIN) && !this.attempting_reset && Math.random() < 0.01) {
			this.last_hint_time = current_time
			const hint_string = (Math.random() < 0.2
				? "You feel the sudden thrill to let the dream run its course..."
				: "It chases people and Pokémon from its territory...")
			this.get().tell(Text.gray(hint_string).italic())
		}
	},

	every_second() {
		const time_left = this.get_time_left()
		if (time_left < DreamDimension.EXPIRATION_WARNING_OFFSET && time_left > DreamDimension.TIME_WITHER_BEGINS) {
			let seconds_are_even = Math.floor(time_left / SEC) % 2 == 0
			let ticking_sound = seconds_are_even ? "supplementaries:block.clock.tick_1" : "supplementaries:block.clock.tick_2"

			this.get().getPlayers().forEach(p => p.playNotifySound(ticking_sound, "master", 0.05, 1.0))
		}
	},

	TIME_WITHER_BEGINS: 21 * SEC,
	TIME_WITHER_TRULY_BEGINS: 0 * SEC,
	wither_players_try_starting() {
		if (DreamDimension.wither_players_scheduled) {
			return
		}
		console.log(`Trying to wither players out of ${this.ID}`)

		const level = this.get()

		let is_other_beat = false
		DreamDimension.wither_players_scheduled = global.persistent.server.scheduleRepeatingInTicks(36, () => {
			if (level.getPlayers().isEmpty()) {
				DreamDimension.wither_players_stop()
				return
			}

			const time_left_sec = DreamDimension.get_time_left() / SEC
			const damage_amount = Math.abs(time_left_sec * 0.01)
			const effect_strength = Math.abs(time_left_sec * 0.05)
			const effect_duration = 5 * SEC

			level.getPlayers().forEach(/** @param {$ServerPlayer} player */ player => {
				player.attack(new DamageSource("bubble_cobble:dream_wither"), damage_amount)
				player.addEffect(MobEffectUtil.of("minecraft:haste", effect_duration, effect_strength, true, true, true))
				player.addEffect(MobEffectUtil.of("minecraft:speed", effect_duration, effect_strength, true, true, true))
				player.addEffect(MobEffectUtil.of("minecraft:luck", effect_duration, effect_strength, true, true, true))
				player.addEffect(MobEffectUtil.of("brewinandchewin:raging", effect_duration, effect_strength, true, true, true))
				player.addEffect(MobEffectUtil.of("brewinandchewin:intoxication", effect_duration, 0, true, true, true))
				if (Platform.isLoaded("xaerominimap") && Platform.isLoaded("xaeroworldmap")) {
					player.addEffect(MobEffectUtil.of("xaerominimap:no_minimap_harmful", effect_duration, 0, true, true, true))
					player.addEffect(MobEffectUtil.of("xaeroworldmap:no_world_map_harmful", effect_duration, 0, true, true, true))
				}

				if (player.onGround()) {
					let block_state_on = player.getBlockStateOn()
					if (block_state_on.hasTag("minecraft:moss_replaceable")) {
						player.block.getDown().set("biomesoplenty:anomaly", {type: "stable"})
					}
				}
				// let a = player.getBoundingBox().inflate(8, 4, 8)
				// level.runCommand(`fillbiome ${a.minX} ${a.minY} ${a.minZ} ${a.maxX} ${a.maxY} ${a.maxZ} biomeswevegone:pale_bog`)
				const biome_to_fill = is_other_beat ? "biomeswevegone:pale_bog" : "minecraft:end_barrens"
				global.persistent.server.runCommandSilent(`execute at ${player.uuid} in ${this.ID} run fillbiome ~-8 ~-4 ~-8 ~8 ~4 ~8 ${biome_to_fill}`)
			})
			is_other_beat = !is_other_beat
		})
	},
	wither_players_scheduled: /** @type {$ScheduledEvents$ScheduledEvent?} */ (null),
	wither_players_stop() {
		this.wither_players_scheduled.clear()
		delete this.wither_players_scheduled
	},
	explode_around_try_starting() {
		if (DreamDimension.explode_around_scheduled) {
			return
		}
		console.log(`Trying to cause explosions around in ${this.ID}`)

		const level = this.get()
		const min_height = level.getMinBuildHeight() // TODO: Check if this property actually exists.
		const max_height = level.getMaxBuildHeight()
		const range_inner = 16
		const range_outer = 96
		let pokemon_spawned = false

		level.tell(Text.gray("...experience deep, nightmarish slumbers.").italic())

		// The music should be in beat. Using specific numbers for pitch and frequency here.
		play_sound_globally(level, new Vec3d(0, 1000, 0), "minecraft:music_disc.precipice", "music", level.worldBorder.getAbsoluteMaxSize(), 0.9866)
		DreamDimension.explode_around_scheduled = global.persistent.server.scheduleRepeatingInTicks(18, callback => {
			if (level.getPlayers().isEmpty() || DreamDimension.explode_around_scheduled != callback) {
				this.explode_around_stop()
				return
			}

			const time_left = DreamDimension.get_time_left()
			if (time_left <= DreamDimension.TIME_WITHER_TRULY_BEGINS) {
				DreamDimension.explode_around_scheduled.timer = 9
			}

			const explosion_strength = Math.min(Math.abs(time_left / SEC * 0.2), 12)

			level.getPlayers().forEach(/** @param {$ServerPlayer} player */ player => {
				let level_block = player.level.getBlock(
					player.getBlockX() + player.getRandom().nextInt(-range_outer, range_outer),
					JavaMath.clamp(player.getBlockY() + player.getRandom().nextInt(-1, 5), min_height, max_height),
					player.getBlockZ() + player.getRandom().nextInt(-range_outer, range_outer),
				)

				// Burrow the explosion down.
				let i = 0
				while (i < 8 && level_block.getUp().getBlockState().isAir()) {
					level_block = level_block.getDown()
					i += 1
				}

				const block_pos = level_block.getPos()
				const block_center = block_pos.getCenter()
				if (player.position().distanceTo(block_center) >= range_inner) {
					level_block.explode({
						mode: "block",
						damageSource: new DamageSource("minecraft:explosion"),
						strength: explosion_strength,
					})

					let nearby_entites = level.getEntitiesWithin(AABB.CUBE.move(block_center.x(), block_center.y(), block_center.z()).inflate(explosion_strength))
					nearby_entites.forEach(e => {
						if (e instanceof $ItemEntity) {
							e.kill()
						}
					})
					global.persistent.server.runCommandSilent(`execute positioned ${block_pos.getX()} ${block_pos.getY()} ${block_pos.getZ()} in ${this.ID} run fillbiome ~-8 ~-4 ~-8 ~8 ~4 ~8 biomeswevegone:pale_bog`)
				} else {
					// Don't hurt too close.
					level_block.explode({
						mode: "block",
						strength: explosion_strength * 0.25,
					})
				}

				BlockPos.randomInCube(level.getRandom(), explosion_strength * 2, level_block, explosion_strength).forEach(pos => {
					let block = level.getBlock(pos)
					let corrupted_block = level.getBlock(block.getBlockState().isAir() ? level.getHeightmapPos("motion_blocking", pos).below() : block)
					if (corrupted_block.getBlockState().getFluidState().isEmpty()) {
						corrupted_block.set("biomesoplenty:anomaly", {type: "stable"})
					} else {
						corrupted_block.set("biomesoplenty:liquid_null")
					}

					let r = 0.4 + 0.6 * Math.random()
					let g = 0.2 + 0.2 * Math.random()
					let b = 0.4 + 0.6 * Math.random()
					if (Math.random() > 0.5) {
						r *= 0.01
						g *= 0.01
						b *= 0.01
					}
					let x_speed = 4 - 8 * Math.random()
					let z_speed = 4 - 8 * Math.random()
					const cube_particle = `create:cube{r:${r},g:${g},b:${b},scale:1,avg_age:40,hot:false}`
					level.spawnParticles(cube_particle, true,
						corrupted_block.getCenterX(), corrupted_block.getCenterY(), corrupted_block.getCenterZ(),
						x_speed, 10, z_speed, 0, 0.02 + 0.05 * Math.random()
					)
				})

				play_sound_globally(level, block_center, "create:packager", "blocks", 128, 1.75 + 0.25 * Math.random())
				play_sound_globally(level, block_center, "create:crushing_1", "blocks", 96, 0.65 + 0.1 * Math.random())

				player.addEffect(MobEffectUtil.of("minecraft:slowness", 2, 0, false, false, false))

				if (!pokemon_spawned && time_left <= DreamDimension.TIME_WITHER_TRULY_BEGINS && block_center.distanceTo(player.position()) <= 40) {
					pokemon_spawned = true

					let darkrai = this.spawn_darkrai(level, block_center.add(0, 2, 0))
					let look_time_left = 40
					global.persistent.server.scheduleRepeating(1, callback => {
						look_time_left -= 1
						if (!(player) || !(darkrai) || look_time_left < 0) {
							callback.clear()
							return
						}
						player.addEffect(MobEffectUtil.of("minecraft:slowness", 0.5 * SEC, 5, false, false, false))
						player.lookAt("eyes", darkrai, "eyes")
						darkrai.lookAt(player, 20, 20)
					})
				}
			})
		})
	},
	explode_around_scheduled: /** @type {$ScheduledEvents$ScheduledEvent?} */ (null),
	explode_around_stop() {
		this.explode_around_scheduled.clear()
		delete this.explode_around_scheduled
	},

	/** @param {$ServerLevel} level @param {$Vec3} position  */
	spawn_darkrai(level, position) {
		let $PokemonEntity = Java.loadClass("com.cobblemon.mod.common.entity.pokemon.PokemonEntity")
		let $PokemonSpecies = Java.loadClass("com.cobblemon.mod.common.api.pokemon.PokemonSpecies")
		let $Moves = Java.loadClass("com.cobblemon.mod.common.api.moves.Moves")
		let $Stats = Java.loadClass("com.cobblemon.mod.common.api.pokemon.stats.Stats")

		let p = /** @type {$PokemonEntity} */ (null)
		level.spawnEntity("cobblemon:pokemon", entity => {
			const pokemon_entity = /** @type {$PokemonEntity} */ (entity)
			const pokemon = pokemon_entity.getPokemon()
			pokemon.setSpecies($PokemonSpecies.getByName("darkrai"))
			pokemon.setLevel(100)
			pokemon.setScaleModifier(2)
			pokemon.setAlpha(true)
			pokemon.setEV($Stats.HP, 4)
			pokemon.setEV($Stats.SPECIAL_ATTACK, 252)
			pokemon.setEV($Stats.SPEED, 252)
			const moveset = pokemon.getMoveSet()
			moveset.setMove(0, $Moves.getByName("hypnosis").create())
			moveset.setMove(1, $Moves.getByName("nightmare").create())
			moveset.setMove(2, $Moves.getByName("nastyplot").create())
			moveset.setMove(3, $Moves.getByName("thunder").create())

			pokemon_entity.cry() // Not that its cry exists, but sure.
			pokemon_entity.addEffect(MobEffectUtil.of("minecraft:glowing", 2 * MIN))
			pokemon_entity.setPos(position)
			pokemon_entity.setInvulnerable(true)
			pokemon_entity.setPersistenceRequired()
			pokemon_entity.setGlowing(true)
			p = pokemon_entity
		})
		console.log("Spawning Pokemon in Dream Dimension")
		play_sound_globally(level, position, "cobblemon:impact.ghost", "hostile", 10000, 0.5)
		play_sound_globally(level, position, "cobblemon:impact.dark", "hostile", 10000, 0.5)
		return p
	},

	// The callback may be useful later.
	/**  @param {$ScheduledEvents$ScheduledEvent?} _callback */
	try_preparing(_callback) {
		// console.log(`Checking if it's reasonable to prepare ${this.ID}`)
		const level = this.get_or_create()
		if (!level) {
			return
		}
		if (this.get_time_left() <= 5 * MIN || this.attempting_reset) {
			return
		}

		if (
			((global.persistent.server.isDedicated() && global.persistent.server.getPlayerCount() == 0)
			|| global.persistent.server.averageTickTimeNanos < this.IDEAL_TO_PREPARE_AVERAGE_TICK_TIME_NANOS)
		) {
			this.prepare_chunks()
		}
	},
	prepare_chunks() {
		if (!Platform.isLoaded("chunky")) {
			return
		}

		const level = this.get_or_create()
		if (!level) {
			return
		}
		const data = level.getPersistentData()

		let chunky_size = data.getInt("chunky_size")
		if (chunky_size >= 1024) {
			return
		}
		chunky_size = JavaMath.clamp(chunky_size + 64, 64, 1024)
		data.putInt("chunky_size", chunky_size)
		global.persistent.server.runCommandSilent(`chunky cancel ${this.ID}`)
		global.persistent.server.runCommandSilent(`chunky confirm`)
		global.persistent.server.runCommandSilent(`chunky start ${this.ID} square 0 0 ${chunky_size} ${chunky_size}`)
		global.persistent.server.runCommandSilent(`chunky confirm`)
		console.log(`Preparing ${chunky_size}x${chunky_size} area in ${this.ID}`)
	},
}

// This feels super-nasty, but a right-click interaction with every bed would be nasty, too.
NativeEvents.onEvent($CanPlayerSleepEvent, event => {
	const entity = /** @type {$Player} */ (event.getEntity())
	if (entity.level.dimension == DreamDimension.ID) {
		// For some reason, the scheduling is required here. Otherwise,
		// the dimension changes correctly, but the player's coordinates remain the same.
		event.setProblem("not_possible_here")
		entity.server.scheduleInTicks(1, () => {
			// May have moved already. Not sure how often "canPlayerSleep" is checked.
			if (entity.level.dimension == DreamDimension.ID) {
				console.log(`Trying to let ${entity} out`)
				DreamDimension.let_out(entity)
			}
		})
	}
})

NativeEvents.onEvent($CanContinueSleepingEvent, event => {
	const entity = event.getEntity()
	if (!entity.isPlayer()) {
		return
	}

	// FIXME: This event isn't ever triggered. Is it Sleep Tight's fault?
	// if (entity.getSleepTimer() > SEC && entity.level.dimension == DreamDimension.ID) {
	// 	DreamDimension.let_out(entity)
	// }

	if (event.mayContinueSleeping() && DreamDimension.can_let_in(entity)) {
		DreamDimension.let_in(entity)
	}
})

// FIXME: It no longer seems possible to even try setting your spawn point in a resource world.
// That is to say, this event isn't triggered.
NativeEvents.onEvent($PlayerSetSpawnEvent, event => {
	if (event.getSpawnLevel().getNamespace() != DreamDimension.NAMESPACE) {
		return
	}
	console.log("Attempted to set spawn point in a resource world")
	event.setCanceled(true)
	const entity = event.getEntity()
	console.log(entity)
	entity.server.scheduleInTicks(1, () => {
		// For some reason, the scheduling is required here. Otherwise,
		// the dimension changes correctly, but the player's coordinates remain the same.
		console.log(`Trying to let ${entity} out`)
		DreamDimension.let_out(entity)
	})
})

NativeEvents.onEvent($EntityTravelToDimensionEvent, event => {
	if (event.entity.level.dimension == DreamDimension.ID) {
		if (event.dimension == "minecraft:overworld") {
			if (event.entity.isPlayer()) {
				event.entity.getInventory().clear(DreamDimension.is_dream_journal)
			}
			return
		}
		event.entity.setStatusMessage("Nuh-uh.")
		event.setCanceled(true)
	}
})

EntityEvents.death("minecraft:player", event => {
	const player = event.player
	if (player.level.dimension.getNamespace() != DreamDimension.NAMESPACE) {
		return
	}

	if (player.isCreative()) {
		player.setHealth(player.getMaxHealth())
	} else {
		player.setHealth(1)
		player.setFoodLevel(6)
		player.experienceLevel *= 0.75

		/** @param {import("@package/net/minecraft/world/effect").$MobEffectInstance} effect_instance */
		let incurable = function(effect_instance) {
			effect_instance.getCures().clear()
			return effect_instance
		}
		player.addEffect(incurable(MobEffectUtil.of("via_romana:travellers_fatigue", 3 * MIN)))
		player.addEffect(incurable(MobEffectUtil.of("brewinandchewin:intoxication", 1 * MIN)))
		player.addEffect(incurable(MobEffectUtil.of("brewinandchewin:tipsy", 30 * SEC, 4)))
		player.addEffect(incurable(MobEffectUtil.of("xaerominimap:no_minimap_harmful", 30 * SEC)))
		player.addEffect(incurable(MobEffectUtil.of("xaeroworldmap:no_world_map_harmful", 30 * SEC)))
	}
	player.level.tell(Text.of(["In a bad dream, ", event.getSource().getLocalizedDeathMessage(player)]).gray())
	DreamDimension.let_out(player)
	event.cancel()
})

PlayerEvents.cloned(event => {
	// FIXME: I believe this even is never called when moving in/out of Dream Dimension.
	if (event.level.dimension == DreamDimension.ID) {
		if (!DreamDimension.is_expiring()) {
			DreamDimension.refresh_expiration_time()
		}
	} else {
		event.player.getInventory().clear(DreamDimension.is_dream_journal)
	}
})

LevelEvents.tick(DreamDimension.ID, event => {
	const time_left = DreamDimension.get_time_left()
	if (event.level.getPlayers().size() > 0) {
		if (time_left % DreamDimension.get_clock_frequency() == 0) {
			DreamDimension.show_clock_to_players()
			DreamDimension.show_hint()
		}
		if (time_left % SEC == 0) {
			DreamDimension.every_second()
		}
	}
	if (DreamDimension.attempting_reset) {
		return
	}
	if (time_left <= DreamDimension.TIME_WITHER_TRULY_BEGINS) {
		DreamDimension.wither_players_try_starting()
		if (event.level.getPlayers().isEmpty()) {
			DreamDimension.reset()
			return
		}
	}
	if (time_left <= DreamDimension.TIME_WITHER_BEGINS) {
		DreamDimension.explode_around_try_starting()
	}

	// server.getPlayers().forEach(p => {
	// 	p.setStatusMessage(
	// 		`time left: ${DreamDimension.get_time_left()} | attempting reset: ${DreamDimension.attempting_reset}`
	// 	)
	// })
})

ServerEvents.loaded(event => {
	DreamDimension.initialize(event.server)
	event.server.scheduleRepeatingInTicks(10 * MIN, callback => DreamDimension.try_preparing(callback))
})

ServerEvents.unloaded(event => {
	DreamDimension.deinitialize()
})

// ServerEvents.tick(event => {
	// if (event.server.tickCount % 20 == 0) {
	// 	console.log(DreamDimension.server, global.persistent.server)
	// }
	// DreamDimension.try_initialize(event.server) // This really exists just to be safe while debugging and reloading scripts.
	// event.server.getPlayers().forEach(p => p.setStatusMessage(`${DreamDimension.is_expiring()} ${DreamDimension.get_expiration_time()}`))
// })

ServerEvents.registry("damage_type", /** @param {import("@package/dev/latvian/mods/kubejs/registry").$ServerRegistryKubeEvent} event */ event => {
	event.createCustom("bubble_cobble:dream_wither", () => new $DamageType("wither", "never", 0.5, "drowning", "default"))
})

ServerEvents.tags("damage_type", event => {
	event.add("minecraft:bypasses_armor", "bubble_cobble:dream_wither")
	event.add("minecraft:bypasses_cooldown", "bubble_cobble:dream_wither")
	event.add("minecraft:bypasses_resistance", "bubble_cobble:dream_wither")
	event.add("minecraft:panic_environmental_causes", "bubble_cobble:dream_wither")
	event.add("minecraft:no_impact", "bubble_cobble:dream_wither")
	event.add("minecraft:no_knockback", "bubble_cobble:dream_wither")
	event.add("neoforge:is_environment", "bubble_cobble:dream_wither")
	event.add("neoforge:no_flinch", "bubble_cobble:dream_wither")
})

BlockEvents.rightClicked("cobblemonraiddens:raid_crystal_block", event => {
	if (event.level.dimension == DreamDimension.ID) {
		DreamDimension.let_out(event.player)
		event.cancel()
	}
})


// if (Platform.isLoaded("via_romana")) {
// 	let $MobEffectEvent$Remove = Java.loadClass("net.neoforged.neoforge.event.entity.living.MobEffectEvent$Remove")
// 	NativeEvents.onEvent($MobEffectEvent$Remove, event => {
// 		if (event.getCure().name() == "milk" && event.effect.is("via_romana:travellers_fatigue")) {
// 			event.setCanceled(true)
// 		}
// 	})
// }

// Debugging.
// ServerEvents.tick(event => {
// 	const server = event.server
// 	server.getPlayers().forEach(p => {
// // 		// const nearby_entites = p.level.getEntitiesWithin(AABB.CUBE.move(p.x, p.y, p.z).inflate(10))
// // 		// const nearby_item_entities = Utils.newList()
// // 		// nearby_entites.forEach(e => {
// // 		// 	if (e.type == "minecraft:item") {
// // 		// 		nearby_item_entities.add(e)
// // 		// 	}
// // 		// })
// 		p.setStatusMessage(
// // 			// `Game time: ${server.overworld().time} | tick count: ${server.getTickCount()}`
// // 			// `time left: ${DreamDimension.get_time_left()} | attempting reset: ${DreamDimension.attempting_reset}`
// // 			// `Nearby item entities: ${nearby_item_entities.size()}`
// 			// (server.getAverageTickTimeNanos() / 1000000).toFixed(3)
// 			// server.getAverageTickTimeNanos()
// 			event.server.scheduledEvents.events.size()
// 		)
// 	})
// })

// More debugging.
BlockEvents.rightClicked("minecraft:crying_obsidian", event => {
	const player = /** @type {$ServerPlayer} */ (event.player)
	if (player.isOp() && !player.swinging) {
		// DreamDimension.try_preparing(event.server, null)
		const item = event.item
		if (item.id == "minecraft:stick") {
			if (player.isCrouching()) {
				player.getInventory().clear(DreamDimension.is_dream_journal)
			} else {
				player.giveInHand(DreamDimension.DREAM_JOURNAL)
			}
			player.swing(event.getHand(), true)
		} else if (item.id == "minecraft:blaze_powder") {
			if (!DreamDimension.is_expiring()) {
				return
			}

			if (player.isCrouching()) {
				DreamDimension.increase_expiration_time(-1 * MIN)
			} else {
				DreamDimension.increase_expiration_time(1 * MIN)
			}
			player.setStatusMessage(DreamDimension.format_time(DreamDimension.get_time_left()))
			player.swing(event.getHand(), true)
		}
		// console.log(`DreamDimension.server is ${DreamDimension.server} | Global server reference is ${global.server}`)
		// console.log(`global.GAME_RULES.DREAM_DURATION is ${global.GAME_RULES.DREAM_DURATION}`)
	}
})

