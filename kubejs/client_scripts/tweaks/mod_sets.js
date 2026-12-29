// requires: mod_sets
// requires: moonlight

//let $TitleScreen = Java.loadClass("net.minecraft.client.gui.screens.TitleScreen")

const MODS_TEXT = Text.translate("fml.menu.mods").getString()
const SERVER_LINKS_TEXT = Text.translate("menu.server_links").getString()

// Add easily-accessible Mod Sets button.
NativeEvents.onEvent($ScreenEvent$Init$Post, event => {
	if (!(event.screen instanceof $PauseScreen/* || event.screen instanceof $TitleScreen*/)) {
		return
	}

	// Genuinely horrid way to find the Mods/Links Button.
	/** @type {$Button=} */
	let target_button
	/** @type {$List<$GuiEventListener} */
	(event.screen.children()).forEach(existing_button => {
		if (!target_button && existing_button instanceof $Button) {
			let message_string = existing_button.getMessage().getString()
			if (message_string == MODS_TEXT || message_string == SERVER_LINKS_TEXT) {
				target_button = existing_button
			}
		}
	})
	if (!target_button) {
		console.warn(`Expected Mods/Links button in ${event.screen}, but could not find it?`)
		return
	}

	const modsets_button = $Button.builder(Text.translatableWithFallback("", "Sets"), button => {
			// Nothing works. I can't find how to recreate their screen.
			// Client.forceSetScreen(new $ModSetsConfigScreen("advanced", {}))
			// Let's just use Moonlight Lib for this. Only works when in a server.
			Client.runCommandSilent("moonlight config mod_sets")
		})
		// .pos(screen.width * 0.5 + 104, screen.height * 0.5 - 24)
		.pos(target_button.right, target_button.getY())
		.width(32)
		.tooltip($Tooltip.create(Text.translatableWithFallback("", "Turn off the few\nmods you HATE")))
		.build()

	event.screen.addRenderableWidget(modsets_button)
})
