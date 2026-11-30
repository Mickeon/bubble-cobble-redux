let $PlayerInteractEvent$RightClickBlock = Java.loadClass("net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$RightClickBlock")

// Avoid accidentally placing lanterns when held in offhand.
NativeEvents.onEvent($PlayerInteractEvent$RightClickBlock, event => {
	if (event.hand == "OFF_HAND" && event.itemStack.hasTag("bubble_cobble:lanterns") && !event.entity.isShiftKeyDown()) {
		let player = event.entity
		if (player.isClientPlayer()) {
			player.playSound("bubble_cobble:ui.buzz", 0.5, 1.0)
		}
		event.setCanceled(true)
	}
})
