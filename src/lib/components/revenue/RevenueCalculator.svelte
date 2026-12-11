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
		{ id: "recovery", name: "In recovery", line: "Your clinic gets paid for the PT’s review of home exercise.", fill: "bg-blue", rule: "border-blue", a: "recoveryPatients", b: "monitoringPerPatient", result: "recovery" },
		{ id: "after-discharge", name: "After discharge", line: "Patients stay on a paid monthly program.", fill: "bg-orange", rule: "border-orange", a: "programPatients", b: "programFee", result: "afterDischarge" },
		{ id: "home-monitoring", name: "Home monitoring", line: "RTM payments for patients your clinic monitors at home.", fill: "bg-navy", rule: "border-navy", a: "homePatients", b: "rtmPerPatient", result: "homeMonitoring" },
	] as const;

	// Each stream's share of the monthly total. The share is the width of the stream's span on the bar under the totals.
	const share = (amount: number) => (result.total > 0 ? amount / result.total : 0);

	// A slider drag or a held key changes the numbers every frame, and a transition restarted every frame never moves. While
	// inputs come less than 100ms apart the share bar drops its transition, so the bar follows the drag. A lone change, such
	// as a typed number, keeps the 300ms transition. The rows listen in the capture phase, so the flag is set before a range
	// input's own listener writes the new value.
	let live = $state(false);
	let lastInput = -Infinity;
	let quiet: ReturnType<typeof setTimeout> | undefined;

	function markInput() {
		const now = performance.now();
		live = now - lastInput < 100;
		lastInput = now;
		clearTimeout(quiet);
		quiet = setTimeout(() => (live = false), 100);
	}

	// A load with the #rtm-rates hash, or a hash change to it, opens the rate table. The island mounts after the page loads, so a
	// load with the hash also scrolls to it.
	const ratesId = "rtm-rates";
	let ratesOpen = $state(false);
	let rates: HTMLDetailsElement | undefined = $state();

	$effect(() => {
		const targeted = () => window.location.hash === `#${ratesId}`;
		if (targeted()) {
			ratesOpen = true;
			requestAnimationFrame(() => rates?.scrollIntoView({ block: "start" }));
		}
		const onHash = () => {
			if (targeted()) ratesOpen = true;
		};
		window.addEventListener("hashchange", onHash);
		return () => window.removeEventListener("hashchange", onHash);
	});
</script>

<div class="flex flex-wrap items-end gap-x-12 gap-y-6">
	<p>
		<span class="{totalNumber} block"><NumberTicker value={result.perYear} prefix="$" /></span>
		<span class="{smallLabel} mt-3 block">added revenue a year</span>
	</p>
	<p>
		<span class="{rowNumber} block"><NumberTicker value={result.total} prefix="$" /></span>
		<span class="{smallLabel} mt-1.5 block">a month in total</span>
	</p>
</div>
<p class="sr-only" aria-live="polite">{formatDollars(result.total)} a month, {formatDollars(result.perYear)} a year</p>

<!-- The span widths follow the numbers, so the bar moves when a slider moves. A span too narrow for its two labels hides them,
	and the rule under each row's result carries the same color. -->
<ol data-share-bar class="mt-10 flex">
	{#each streams as stream (stream.id)}
		{@const part = share(result[stream.result])}
		<li
			data-share={stream.id}
			class="@container min-w-0 basis-0 overflow-hidden {live ? '' : 'transition-[flex-grow] duration-300 ease-out'} motion-reduce:transition-none"
			style:flex-grow={part}
		>
			<span class="sr-only">{stream.name}, {Math.round(part * 100)}% of monthly revenue</span>
			<p aria-hidden="true" class="{type.small} invisible font-semibold leading-snug whitespace-nowrap max-sm:text-[13px] @min-[6.75rem]:visible">
				{stream.name}
			</p>
			<div aria-hidden="true" class="relative mt-2 h-3">
				<span class="absolute inset-y-0 left-0 w-0.5 bg-navy"></span>
				<span class="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 {stream.fill}"></span>
			</div>
			<p aria-hidden="true" class="{type.label} invisible mt-2 whitespace-nowrap text-slate @min-[6.75rem]:visible">
				{Math.round(part * 100)}% of revenue
			</p>
		</li>
	{/each}
</ol>

<div class="mt-8 divide-y divide-hair border-y border-hair" oninputcapture={markInput}>
	{#each streams as stream (stream.id)}
		<section aria-labelledby="stream-{stream.id}" class="grid gap-y-4 py-6 xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-x-10">
			<div>
				<h3 id="stream-{stream.id}" class="{type.small} font-semibold leading-snug">{stream.name}</h3>
				<p class={smallLabel}>{stream.line}</p>
			</div>
			<div class={equation}>
				<RangeField name={stream.a} bind:value={inputs[stream.a]} />
				<span class={operator} aria-hidden="true">×</span>
				<RangeField name={stream.b} bind:value={inputs[stream.b]} />
				<div class="col-span-3 mt-5 flex items-start gap-3 sm:contents">
					<span class={operator} aria-hidden="true">=</span>
					<p class="min-w-0 sm:row-span-2 sm:grid sm:grid-rows-subgrid">
						<span class="{rowNumber} block border-b-4 pb-[3px] {stream.rule}"><NumberTicker value={result[stream.result]} prefix="$" /></span>
						<span class="{smallLabel} mt-1.5 block">a month</span>
					</p>
				</div>
			</div>
		</section>
	{/each}
</div>

<p class="{type.caption} mt-6 max-w-3xl leading-normal text-mute">
	The figures are estimates before any costs, not forecasts. The calculator uses only the numbers entered here and no data from Landing
	or other clinics. Every input, including the monitoring figure, is your clinic’s own estimate, not a Landing rate. Reimbursement depends
	on the payer and on whether the patient qualifies for RTM. Your clinic sets the program fee, and the fee is not Landing’s pricing.
</p>

<details id={ratesId} bind:open={ratesOpen} bind:this={rates} class="mt-6 scroll-mt-24">
	<summary class="{type.small} {focusRing} w-fit cursor-pointer font-medium text-navy underline underline-offset-4">What RTM pays per patient</summary>
	<p class="{smallLabel} mt-4">Musculoskeletal codes, 2026 Medicare national average. Your payer and locality set the exact rate.</p>
	<div class="mt-6 grid gap-8 sm:grid-cols-3">
		{#each rtmCodeGroups as group (group.name)}
			<div class="min-w-0">
				<h4 class="{type.small} font-semibold leading-snug">{group.name}</h4>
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
