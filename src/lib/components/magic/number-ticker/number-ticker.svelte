<script lang="ts">
	import { untrack } from "svelte";
	import { useInView } from "motion-sv";

	interface NumberTickerProps {
		value: number;
		prefix?: string;
	}

	let { value, prefix = "" }: NumberTickerProps = $props();

	const duration = 900;

	let spanRef: HTMLSpanElement | null = $state(null);
	let displayed = $state(0);
	let started = false;
	let lastChange = -Infinity;

	const formatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

	const view = useInView(
		() => spanRef!,
		() => ({})
	);

	// Once started, the count must finish even if the ticker scrolls out of view, or it freezes mid-count.
	$effect(() => {
		if (!started && !view.current) return;

		const target = value;
		const from = untrack(() => displayed);
		// A value that changes again less than 100ms after the last change, as in a slider drag, shows at once. A count
		// restarted every frame never reaches its first step.
		const now = performance.now();
		const rapid = started && now - lastChange < 100;
		lastChange = now;
		started = true;

		if (from === target || rapid || matchMedia("(prefers-reduced-motion: reduce)").matches) {
			displayed = target;
			return;
		}

		let frame = 0;
		const timer = setTimeout(() => {
			const startTime = performance.now();
			const step = (now: number) => {
				const progress = Math.min(1, (now - startTime) / duration);
				displayed = from + (target - from) * (1 - Math.pow(1 - progress, 3));
				if (progress < 1) frame = requestAnimationFrame(step);
			};
			frame = requestAnimationFrame(step);
		}, 0);

		return () => {
			clearTimeout(timer);
			cancelAnimationFrame(frame);
		};
	});
</script>

<span bind:this={spanRef} class="inline-block tabular-nums">{prefix}{formatter.format(Number(displayed.toFixed(0)))}</span>
