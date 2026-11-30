// priority: 1000

let $KubeJSScreen = Java.loadClass("dev.latvian.mods.kubejs.gui.KubeJSScreen");
let $Button = Java.loadClass("net.minecraft.client.gui.components.Button")
let $Button$Builder = Java.loadClass("net.minecraft.client.gui.components.Button$Builder")
let $ScreenEvent$Init$Post = Java.loadClass("net.neoforged.neoforge.client.event.ScreenEvent$Init$Post")
let $AbstractContainerScreen = Java.loadClass("net.minecraft.client.gui.screens.inventory.AbstractContainerScreen")
let $PauseScreen = Java.loadClass("net.minecraft.client.gui.screens.PauseScreen")
let $Tooltip = Java.loadClass("net.minecraft.client.gui.components.Tooltip")

/**
 * @import {$GuiEventListener} from "@package/net/minecraft/client/gui/components/events"
 * @import {$Button} from "@package/net/minecraft/client/gui/components"
 * @import {$Item} from "@package/net/minecraft/world/item"
 * @import {$List} from "@package/java/util"
 * @import {$MutableComponent, $MutableComponent_} from "@package/net/minecraft/network/chat"
 * @import {$Slot} "@package/net/minecraft/world/inventory"
 * @import {$SoundInstance} "@package/net/minecraft/client/resources/sounds"
 */

/** @import {} from "../startup_scripts/_common" */
this.SEC = global.SEC
this.MIN = global.MIN
this.MASCOT_COLOR = global.MASCOT_COLOR
this.MASCOT_COLOR_DARK = global.MASCOT_COLOR_DARK
