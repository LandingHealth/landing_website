<script lang="ts">
	import { NumberTicker } from "$lib/components/magic/number-ticker";
	import { formatDollars, revenueInputs, revenueStreams, rtmCodeGroups, typicalRtmMonth, type InputKey } from "@/lib/revenue";
	import { button, buttonSize, focusRing, type } from "@/lib/site";
	import RangeField from "./RangeField.svelte";
	import { equation, operator, rowNumber, smallLabel, totalNumber } from "./styles";

	let inputs = $state<Record<InputKey, number>>({
		recoveryPatients: revenueInputs.recoveryPatients.default,
		monitoringPerPatient: revenueInputs.monitoringPerPatient.default,
		programPatients: revenueInputs.programPatients.default,
		programFee: revenueInputs.programFee.default,
		homePatients: revenueInputs.homePatients.default,
		rtmPerPatient: revenueInputs.rtmPerPatient.default,
	});

	const result = $derived(revenueStreams(inputs));

	const streams = [
		{ id: "recovery", name: "In recovery", line: "Bill the PT’s review of home exercise.", a: "recoveryPatients", b: "monitoringPerPatient", result: "recovery" },
		{ id: "after-discharge", name: "After discharge", line: "Keep patients on a paid monthly program.", a: "programPatients", b: "programFee", result: "afterDischarge" },
		{ id: "home-monitoring", name: "Home monitoring", line: "", a: "homePatients", b: "rtmPerPatient", result: "homeMonitoring" },
	] as const;
</script>

<div class="flex flex-wrap items-end gap-x-12 gap-y-6">
	<p>
		<span class="{totalNumber} block"><NumberTicker value={result.perYear} prefix="$" /></span>
		<span class="{smallLabel} mt-3 block">added revenue a year</span>
	</p>
	<p>
		<span class="{rowNumber} block"><NumberTicker value={result.total} prefix="$" /></span>
		<span class="{smallLabel} mt-1.5 block">a month</span>
	</p>
</div>
<p class="sr-only" aria-live="polite">{formatDollars(result.total)} a month, {formatDollars(result.perYear)} a year</p>

<div class="mt-8 divide-y divide-hair border-y border-hair">
	{#each streams as stream (stream.id)}
		<section aria-labelledby="stream-{stream.id}" class="grid gap-y-4 py-6 xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-x-10">
			<div>
				<h2 id="stream-{stream.id}" class="{type.small} font-semibold leading-snug">{stream.name}</h2>
				{#if stream.line}<p class={smallLabel}>{stream.line}</p>{/if}
			</div>
			<div class={equation}>
				<RangeField name={stream.a} bind:value={inputs[stream.a]} />
				<span class={operator} aria-hidden="true">×</span>
				<RangeField name={stream.b} bind:value={inputs[stream.b]} />
				<div class="col-span-3 mt-5 flex items-start gap-3 sm:contents">
					<span class={operator} aria-hidden="true">=</span>
					<p class="min-w-0 sm:row-span-2 sm:grid sm:grid-rows-subgrid">
						<span class="{rowNumber} block border-b border-transparent pb-1.5"><NumberTicker value={result[stream.result]} prefix="$" /></span>
						<span class="{smallLabel} mt-1.5 block">a month</span>
					</p>
				</div>
			</div>
		</section>
	{/each}
</div>

<p class="{type.caption} mt-6 max-w-3xl leading-normal text-mute">
	Before any costs. An estimate, not a forecast. The calculator uses only the numbers you enter and no data from Landing or other clinics.
	Every input is your clinic’s own estimate, and the monitoring figure is yours, not a Landing rate. Reimbursement depends on the payer
	and the patient’s eligibility, and RTM billing applies where the patient qualifies. You set the program fee. It is your program, not
	Landing’s pricing.
</p>

<details class="mt-6">
	<summary class="{type.small} {focusRing} w-fit cursor-pointer font-medium text-navy underline underline-offset-4">What RTM pays per patient</summary>
	<p class="{smallLabel} mt-4">Musculoskeletal codes, 2026 Medicare national average. Your payer and locality set the exact rate.</p>
	<div class="mt-6 grid gap-8 sm:grid-cols-3">
		{#each rtmCodeGroups as group (group.name)}
			<div class="min-w-0">
				<h3 class="{type.small} font-semibold leading-snug">{group.name}</h3>
				<p class={smallLabel}>{group.note}</p>
				<dl class="{type.small} mt-3 grid grid-cols-[auto_1fr_auto] gap-x-3 gap-y-2 border-t border-hair pt-3 leading-snug">
					{#each group.codes as { code, use, rate } (code)}
						<dt class="font-semibold tabular-nums">{code}</dt>
						<dd class="text-slate">{use}</dd>
						<dd class="text-right font-semibold tabular-nums">~{formatDollars(rate)}</dd>
					{/each}
				</dl>
			</div>
		{/each}
	</div>
	<div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
		<button
			type="button"
			class="{button.secondary} {buttonSize.sm} disabled:opacity-50"
			disabled={inputs.rtmPerPatient === typicalRtmMonth}
			onclick={() => (inputs.rtmPerPatient = typicalRtmMonth)}
		>
			Use a typical month, {formatDollars(typicalRtmMonth)}
		</button>
		<p class="{smallLabel} max-w-2xl">
			A typical month has 16 or more days of data and 20 minutes of PT review, so it bills 98977 and 98980. The first month also bills
			98975.
		</p>
	</div>
</details>
