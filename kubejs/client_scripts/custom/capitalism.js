// priority: -1
// Loads last, keeps the price tooltip right below item name, above other tooltip additions.
/** @import {SellingManager} from "../../startup_scripts/custom/capitalism" */
this.SellingManager = global.SellingManager


NativeEvents.onEvent($ScreenEvent$Init$Post, event => {
	if (!(event.screen instanceof $KubeJSScreen) || event.screen.getTitle().getString() != "Shipping Bin") {
		return
	}

	let screen = event.screen
	if (Platform.isLoaded("emi")) {
		let emi_search_button = new $ImageButton(
			screen.x + 158, screen.y + 6, 12, 12, {enabled: "minecraft:icon/search", enabledFocused: "minecraft:icon/search"}, button => {
				let $EmiApi = Java.tryLoadClass("dev.emi.emi.api.EmiApi")
				if ($EmiApi) {
					$EmiApi.setSearchText("#bubble_cobble:sellable")
				}
			})
		emi_search_button.setTooltip($Tooltip.create(Text.translateWithFallback("", "View %s items in the recipe viewer.", Text.of(`sellable`).color(MASCOT_COLOR)).color(MASCOT_COLOR_DARK)))
		event.addListener(emi_search_button)
	}
})

ItemEvents.modifyTooltips(event => {
	event.modify("#bubble_cobble:sellable", text => text.dynamic("price"))
})

ItemEvents.dynamicTooltips("price", event => {
	if ((!(Client.screen instanceof $KubeJSScreen) || Client.screen.getTitle().getString() != "Shipping Bin") && !event.advanced) {
		return
	}

	let price = event.shift ? SellingManager.get_individual_price(event.item) : SellingManager.get_price(event.item)
	let label = event.shift ? "Worth %s\u00a4 each" : "Worth %s\u00a4"
	let price_as_string = Math.floor(price) == price ? price.toFixed(0) : price.toFixed(1)

	event.lines.add(1, Text.translateWithFallback("", label, Text.of(price_as_string).color(MASCOT_COLOR)).color(MASCOT_COLOR_DARK))
})
