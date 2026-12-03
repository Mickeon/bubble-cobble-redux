// requires: fieldguide

ServerEvents.recipes(event => {
	event.shaped("bubble_cobble:magazine_station", ["PLP", "LPL", "PLP"], {L: "#minecraft:logs", P: "#c:paper"})
})

ServerEvents.loaded(event => {
	event.server.scheduleRepeatingInTicks(24000, () => global.magazine_shuffle(event.server))
})
