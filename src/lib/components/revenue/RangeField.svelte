<script lang="ts">
	import { tick } from "svelte";
	import { clampInput, parseInput, revenueInputs, type InputKey } from "@/lib/revenue";
	import { rowNumber, smallLabel } from "./styles";

	let { name, value = $bindable() }: { name: InputKey; value: number } = $props();

	const spec = $derived(revenueInputs[name]);
	const id = $props.id();

	let focused = $state(false);
	let text = $state("");

	function onfocus(event: FocusEvent & { currentTarget: HTMLInputElement }) {
		const field = event.currentTarget;
		text = String(value);
		focused = true;
		tick().then(() => field.select());
	}

	function oninput(event: Event & { currentTarget: HTMLInputElement }) {
		const field = event.currentTarget;
		text = field.value.replace(/\D/g, "");
		field.value = text;
		if (text !== "") value = parseInput(name, text);
	}

	function commit() {
		if (text !== "") value = clampInput(name, Number(text));
		focused = false;
	}
</script>

<!-- The number, label and slider take three rows of the row's grid, so the sliders line up when one label wraps. -->
<div class="row-span-3 grid min-w-0 grid-rows-subgrid">
	<input
		type="text"
		inputmode="numeric"
		autocomplete="off"
		class="calc-number {rowNumber}"
		{id}
		aria-label={spec.label}
		value={focused ? text : spec.format(value)}
		{onfocus}
		{oninput}
		onblur={commit}
		onkeydown={(event) => event.key === "Enter" && event.currentTarget.blur()}
	/>
	<label for={id} class="{smallLabel} mt-1.5 block">{spec.short}</label>
	<input
		type="range"
		class="calc-range mt-1"
		aria-label="{spec.label} slider"
		min={spec.min}
		max={spec.max}
		step={spec.step}
		aria-valuetext={spec.format(value)}
		bind:value
	/>
</div>
