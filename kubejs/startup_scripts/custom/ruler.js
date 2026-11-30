
StartupEvents.registry("item", event => {
	/**
	 * @param {$Attribute_} attribute
	 * @param {string} id
	 * @param {number} amount
	 * @param {$AttributeModifier$Operation_} operation
	 * @param {$EquipmentSlotGroup_} slot
	 * @returns {$ItemAttributeModifiers$Entry_}
	 */
	function modifier(attribute, amount, operation, id, slot) {
		return {attribute: attribute, slot: slot, modifier: {amount: amount, id: id, operation: operation}}
	}

	event.create("bubble_cobble:ruler")
			.unstackable()
			.tooltip(Text.of(`Right-click on a block to begin measuring`).gray())
			.component("minecraft:attribute_modifiers", new $ItemAttributeModifiers([
				modifier("minecraft:player.block_interaction_range", 2, "add_value", "bubble_cobble:ruler", "hand"),
			], true))
			.burnTime(50)
			.parentModel("minecraft:item/handheld")
			.tag("c:tools")
})

StartupEvents.modifyCreativeTab("minecraft:tools_and_utilities", event => {
	event.add("bubble_cobble:ruler")
})
