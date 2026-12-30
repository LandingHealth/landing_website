<script lang="ts">
	import { NumberTicker } from "$lib/components/magic/number-ticker";
	import { formatDollars, programRevenue, revenueInputs, type InputKey } from "@/lib/revenue";
	import { type } from "@/lib/site";
	import RangeField from "./RangeField.svelte";
	import { equation, operator, rowNumber, smallLabel, totalNumber } from "./styles";

	let inputs = $state<Record<InputKey, number>>({
		programPatients: revenueInputs.programPatients.default,
		programFee: revenueInputs.programFee.default,
	});

	const result = $derived(programRevenue(inputs));
</script>

<p>
	<span class="{totalNumber} block"><NumberTicker value={result.perYear} prefix="$" /></span>
	<span class="{smallLabel} mt-3 block">added revenue a year</span>
</p>
<p class="sr-only" aria-live="polite">{formatDollars(result.perMonth)} a month, {formatDollars(result.perYear)} a year</p>

<section
	aria-labelledby="stream-after-discharge"
	class="mt-10 grid gap-y-4 border-y border-hair py-6 xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-x-10"
>
	<div>
		<h3 id="stream-after-discharge" class="{type.small} font-semibold leading-snug">After discharge</h3>
		<p class={smallLabel}>Patients stay on a paid monthly program.</p>
	</div>
	<div class={equation}>
		<RangeField name="programPatients" bind:value={inputs.programPatients} />
		<span class={operator} aria-hidden="true">×</span>
		<RangeField name="programFee" bind:value={inputs.programFee} />
		<div class="col-span-3 mt-5 flex items-start gap-3 sm:contents">
			<span class={operator} aria-hidden="true">=</span>
			<p class="min-w-0 sm:row-span-2 sm:grid sm:grid-rows-subgrid">
				<span class="{rowNumber} block border-b-4 border-deep pb-[3px]"><NumberTicker value={result.perMonth} prefix="$" /></span>
				<span class="{smallLabel} mt-1.5 block">a month</span>
			</p>
		</div>
	</div>
</section>

<p class="{type.caption} mt-6 max-w-3xl leading-normal text-mute">
	The figures are estimates before any costs, not forecasts. The calculator uses only the numbers entered here and no data from Landing
	or other clinics. Every input is your clinic’s own estimate, not a Landing rate. Your clinic sets the program fee, and the fee is not
	Landing’s pricing.
</p>
