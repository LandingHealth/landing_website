<script lang="ts">
	import { NumberTicker } from "$lib/components/magic/number-ticker";
	import { formatDollars, revenueInputs, revenueStreams, rtmCodeGroups, typicalRtmMonth } from "@/lib/revenue";
	import { calculatorCard, resultCard, resultNumber, resultTitle, resultFormula, totalCard, totalNumber } from "./styles";
	import { button, buttonSize } from "@/lib/site";
	import RangeField from "./RangeField.svelte";

	let recoveryPatients = $state<number>(revenueInputs.recoveryPatients.default);
	let monitoringPerPatient = $state<number>(revenueInputs.monitoringPerPatient.default);
	let programPatients = $state<number>(revenueInputs.programPatients.default);
	let programFee = $state<number>(revenueInputs.programFee.default);
	let homePatients = $state<number>(revenueInputs.homePatients.default);
	let rtmPerPatient = $state<number>(revenueInputs.rtmPerPatient.default);

	const result = $derived(
		revenueStreams({ recoveryPatients, monitoringPerPatient, programPatients, programFee, homePatients, rtmPerPatient }),
	);

	const column = "grid gap-4 lg:row-span-4 lg:grid-rows-subgrid";
	const cards = "grid gap-4 lg:row-span-3 lg:grid-rows-subgrid";
	const streamHeading = "text-xl font-semibold tracking-[-0.015em]";
</script>

<div class={totalCard}>
	<div class="grid gap-10 sm:grid-cols-2 sm:gap-8">
		<div class="min-w-0">
			<p class={totalNumber}><NumberTicker value={result.perYear} prefix="$" /></p>
			<h3 class={resultTitle}>Added revenue per year</h3>
			<p class={resultFormula} aria-live="polite">{result.perYearFormula}</p>
		</div>
		<div class="min-w-0">
			<p class={totalNumber}><NumberTicker value={result.total} prefix="$" /></p>
			<h3 class={resultTitle}>Added revenue each month</h3>
			<p class={resultFormula} aria-live="polite">{result.totalFormula}</p>
		</div>
	</div>
	<p class="{resultFormula} sm:mt-8">Before any costs. An estimate, not a forecast.</p>
</div>
<div class="grid gap-10 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-4">
	<section aria-labelledby="stream-recovery" class={column}>
		<h3 id="stream-recovery" class={streamHeading}>In recovery</h3>
		<ul class={cards}>
			<li class={calculatorCard}><RangeField name="recoveryPatients" bind:value={recoveryPatients} /></li>
			<li class={calculatorCard}><RangeField name="monitoringPerPatient" bind:value={monitoringPerPatient} /></li>
			<li class={resultCard}>
				<p class={resultNumber}><NumberTicker value={result.recovery} prefix="$" /></p>
				<h4 class={resultTitle}>Monitoring revenue</h4>
				<p class={resultFormula} aria-live="polite">{result.recoveryFormula}</p>
			</li>
		</ul>
	</section>
	<section aria-labelledby="stream-after-discharge" class={column}>
		<h3 id="stream-after-discharge" class={streamHeading}>After discharge</h3>
		<ul class={cards}>
			<li class={calculatorCard}><RangeField name="programPatients" bind:value={programPatients} /></li>
			<li class={calculatorCard}><RangeField name="programFee" bind:value={programFee} /></li>
			<li class={resultCard}>
				<p class={resultNumber}><NumberTicker value={result.afterDischarge} prefix="$" /></p>
				<h4 class={resultTitle}>Program revenue</h4>
				<p class={resultFormula} aria-live="polite">{result.afterDischargeFormula}</p>
			</li>
		</ul>
	</section>
	<section aria-labelledby="stream-home-monitoring" class={column}>
		<h3 id="stream-home-monitoring" class={streamHeading}>Home monitoring</h3>
		<ul class={cards}>
			<li class={calculatorCard}><RangeField name="homePatients" bind:value={homePatients} /></li>
			<li class={calculatorCard}><RangeField name="rtmPerPatient" bind:value={rtmPerPatient} /></li>
			<li class={resultCard}>
				<p class={resultNumber}><NumberTicker value={result.homeMonitoring} prefix="$" /></p>
				<h4 class={resultTitle}>RTM revenue</h4>
				<p class={resultFormula} aria-live="polite">{result.homeMonitoringFormula}</p>
			</li>
		</ul>
	</section>
</div>
<section aria-labelledby="rtm-codes" class="{calculatorCard} mt-4">
	<div class="flex flex-wrap items-end justify-between gap-4">
		<div>
			<h3 id="rtm-codes" class={streamHeading}>What RTM pays per patient</h3>
			<p class="mt-2 text-sm text-slate">Musculoskeletal codes, 2026 Medicare national average. Your payer and locality set the exact rate.</p>
		</div>
		<button
			type="button"
			class="{button.secondary} {buttonSize.sm} disabled:opacity-50"
			disabled={rtmPerPatient === typicalRtmMonth}
			onclick={() => (rtmPerPatient = typicalRtmMonth)}
		>
			Use a typical month, {formatDollars(typicalRtmMonth)}
		</button>
	</div>
	<div class="mt-6 grid gap-8 sm:grid-cols-3">
		{#each rtmCodeGroups as group (group.name)}
			<div class="min-w-0">
				<h4 class="text-sm font-semibold">{group.name}</h4>
				<p class="text-sm text-slate">{group.note}</p>
				<dl class="mt-3 grid grid-cols-[auto_1fr_auto] gap-x-3 gap-y-2 border-t border-hair pt-3 text-sm">
					{#each group.codes as { code, use, rate } (code)}
						<dt class="font-semibold tabular-nums">{code}</dt>
						<dd class="text-slate">{use}</dd>
						<dd class="text-right font-semibold tabular-nums">~{formatDollars(rate)}</dd>
					{/each}
				</dl>
			</div>
		{/each}
	</div>
	<p class="mt-6 text-sm text-slate">
		A typical month has 16 or more days of data and 20 minutes of PT review, so it bills 98977 and 98980. The first month also bills
		98975.
	</p>
</section>
