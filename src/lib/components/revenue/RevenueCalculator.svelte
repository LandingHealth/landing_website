<script lang="ts">
	import { NumberTicker } from "$lib/components/magic/number-ticker";
	import { revenueInputs, revenueStreams, rtmCodes } from "@/lib/revenue";
	import { calculatorCard, resultCard, resultNumber, resultTitle, resultFormula, totalCard, totalNumber } from "./styles";
	import RangeField from "./RangeField.svelte";

	let recoveryPatients = $state<number>(revenueInputs.recoveryPatients.default);
	let monitoringPerPatient = $state<number>(revenueInputs.monitoringPerPatient.default);
	let programPatients = $state<number>(revenueInputs.programPatients.default);
	let programFee = $state<number>(revenueInputs.programFee.default);
	let homePatients = $state<number>(revenueInputs.homePatients.default);
	let rtmPerPatient = $state<number>(revenueInputs.rtmPerPatient.default);

	const result = $derived(revenueStreams({ recoveryPatients, monitoringPerPatient, programPatients, programFee, homePatients, rtmPerPatient }));
</script>

<div class="grid gap-10 lg:grid-cols-3 lg:gap-8">
	<section aria-labelledby="stream-recovery">
		<h3 id="stream-recovery" class="text-xl font-semibold tracking-[-0.015em]">In recovery</h3>
		<ul class="mt-4 grid gap-4">
			<li class={calculatorCard}><RangeField name="recoveryPatients" bind:value={recoveryPatients} /></li>
			<li class={calculatorCard}><RangeField name="monitoringPerPatient" bind:value={monitoringPerPatient} /></li>
			<li class={resultCard}>
				<p class={resultNumber}><NumberTicker value={result.recovery} prefix="$" /></p>
				<h4 class={resultTitle}>Monitoring revenue each month</h4>
				<p class={resultFormula} aria-live="polite">{result.recoveryFormula}</p>
			</li>
		</ul>
	</section>
	<section aria-labelledby="stream-after-discharge">
		<h3 id="stream-after-discharge" class="text-xl font-semibold tracking-[-0.015em]">After discharge</h3>
		<ul class="mt-4 grid gap-4">
			<li class={calculatorCard}><RangeField name="programPatients" bind:value={programPatients} /></li>
			<li class={calculatorCard}><RangeField name="programFee" bind:value={programFee} /></li>
			<li class={resultCard}>
				<p class={resultNumber}><NumberTicker value={result.afterDischarge} prefix="$" /></p>
				<h4 class={resultTitle}>Program revenue each month</h4>
				<p class={resultFormula} aria-live="polite">{result.afterDischargeFormula}</p>
			</li>
		</ul>
	</section>
	<section aria-labelledby="stream-home-monitoring">
		<h3 id="stream-home-monitoring" class="text-xl font-semibold tracking-[-0.015em]">Home monitoring</h3>
		<ul class="mt-4 grid gap-4">
			<li class={calculatorCard}><RangeField name="homePatients" bind:value={homePatients} /></li>
			<li class={calculatorCard}><RangeField name="rtmPerPatient" bind:value={rtmPerPatient} /></li>
			<li class={resultCard}>
				<p class={resultNumber}><NumberTicker value={result.homeMonitoring} prefix="$" /></p>
				<h4 class={resultTitle}>RTM revenue each month</h4>
				<p class={resultFormula} aria-live="polite">{result.homeMonitoringFormula}</p>
			</li>
			<li class={calculatorCard}>
				<h4 class="text-base font-semibold">Musculoskeletal RTM codes</h4>
				<dl class="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
					{#each rtmCodes as { code, use } (code)}
						<dt class="font-semibold tabular-nums">{code}</dt>
						<dd class="text-slate">{use}</dd>
					{/each}
				</dl>
				<p class="mt-4 text-sm text-slate">Bill 98985 or 98977 in a 30-day period, not both. Coverage and rates depend on the payer.</p>
			</li>
		</ul>
	</section>
</div>
<div class={totalCard}>
	<div class="grid gap-10 sm:grid-cols-2 sm:gap-8">
		<div class="min-w-0">
			<p class={totalNumber}><NumberTicker value={result.total} prefix="$" /></p>
			<h3 class={resultTitle}>Added revenue each month</h3>
			<p class={resultFormula} aria-live="polite">{result.totalFormula}</p>
		</div>
		<div class="min-w-0">
			<p class={totalNumber}><NumberTicker value={result.perYear} prefix="$" /></p>
			<h3 class={resultTitle}>Added revenue per year</h3>
			<p class={resultFormula} aria-live="polite">{result.perYearFormula}</p>
		</div>
	</div>
	<p class="{resultFormula} sm:mt-8">Before any costs. An estimate, not a forecast.</p>
</div>
