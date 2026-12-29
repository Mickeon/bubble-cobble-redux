
let $DatapackLoadFailureScreen = Java.loadClass("net.minecraft.client.gui.screens.DatapackLoadFailureScreen");

//#region Check for defunct files.
function file_link(link, text) {
	return Text.of(text || link).blue().underlined().clickOpenFile(link).hover("Click to open")
}

const DEFUNCT_PATHS = [
	 // Currently empty but it works.
	// "kubejs/data/bubble_cobble/advancement/cooking/drink_all_wine.json"
]
const DEFUNCT_PATH_MESSAGE = Text.join(
	"Found files which should ", Text.red("no longer exist"), " after updating.\n",
	"This may cause ", Text.gold("visual oddities"), ", and unintended behavior in singleplayer. I heavily suggest to:\n",
	"  • Go to this modpack's ", file_link("", "root folder"), "\n",
	"  • ", Text.gold("Delete"), " these folders: ", file_link("kubejs"), " ", file_link("global_packs"), " ", "\n", // Tecnically file_link("config/remi"), too, but hold off
	"  • ", Text.gold("Update"), " the modpack again\n",
	"For security reasons, I cannot delete these myself. ", Text.white("🧊"),
).yellow()

function handle_defunct_files() {
	let found_files = DEFUNCT_PATHS.filter(json_file_exists)
	if (found_files.length == 0) {
		return
	}
	Client.chatListener.handleSystemMessage(DEFUNCT_PATH_MESSAGE, false)
}

function json_file_exists(path) {
	try {
		JSON.parse(JsonIO.readString(path))
		return true
	} catch (error) {
		return false
	}
}

ClientEvents.loggedIn(event => {
	Client.scheduleInTicks(10 * SEC, handle_defunct_files)
})
// KeyBindEvents.pressed("bubble_cobble.mouse_wheel_up", event => {
// 	handle_defunct_files()
// })
//#endregion

NativeEvents.onEvent($ScreenEvent$Init$Post, event => {
	if (!(event.screen instanceof $DatapackLoadFailureScreen)) {
		return
	}
	let $SystemToast$SystemToastId = Java.loadClass("net.minecraft.client.gui.components.toasts.SystemToast$SystemToastId")
	let $SystemToast = Java.loadClass("net.minecraft.client.gui.components.toasts.SystemToast");

	// It's something to do with Subterrous by the way, but I can't prove it.
	$SystemToast.add(Client.toast, $SystemToast$SystemToastId.WORLD_ACCESS_FAILURE,
			Text.join(Text.gold("Back"), " off, then try joining in again, twice."),
			Text.gray("I don't know why it does this sometimes. 🧊")
	)
})
