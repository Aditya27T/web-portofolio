<script lang="ts">
	import { onMount, type Snippet } from 'svelte';

	let { children, class: className = '' }: { children: Snippet; class?: string } = $props();

	let stage: HTMLDivElement;
	let sheet: HTMLDivElement;
	let frame = 0;
	let watching = false;
	let motion: MediaQueryList | undefined;
	let sizeObserver: ResizeObserver | undefined;
	let visibilityObserver: IntersectionObserver | undefined;

	function draw() {
		frame = 0;
		if (!stage || !sheet) return;
		const stageBottom = stage.getBoundingClientRect().bottom;
		const overlap = stage.offsetHeight - sheet.offsetHeight;
		if (overlap <= 0) return;
		const depth = Math.max(0, Math.min(1, (2 * overlap - stageBottom) / overlap));
		sheet.style.setProperty('--depth', depth.toFixed(3));
	}

	function queueDraw() {
		if (!frame) frame = requestAnimationFrame(draw);
	}

	function stopWatching() {
		window.removeEventListener('scroll', queueDraw);
		cancelAnimationFrame(frame);
		frame = 0;
		watching = false;
	}

	function configure() {
		stopWatching();
		visibilityObserver?.disconnect();
		if (motion?.matches) {
			sheet?.style.removeProperty('--depth');
			return;
		}
		if (stage) visibilityObserver?.observe(stage);
	}

	onMount(() => {
		motion = window.matchMedia('(prefers-reduced-motion: reduce)');
		sizeObserver = new ResizeObserver(() => {
			if (!sheet || !stage) return;
			stage.style.setProperty('--sheet-height', `${sheet.offsetHeight}px`);
			if (watching) queueDraw();
		});
		sizeObserver.observe(sheet);
		visibilityObserver = new IntersectionObserver(([entry]) => {
			stopWatching();
			if (entry.isIntersecting && !motion?.matches) {
				watching = true;
				window.addEventListener('scroll', queueDraw, { passive: true });
				queueDraw();
			}
		});
		motion.addEventListener('change', configure);
		configure();

		return () => {
			stopWatching();
			sizeObserver?.disconnect();
			visibilityObserver?.disconnect();
			motion?.removeEventListener('change', configure);
		};
	});
</script>

<div class="scroll-stage {className}" bind:this={stage}>
	<div class="scroll-sheet" bind:this={sheet}>
		<div class="sheet-inner">
			{@render children()}
		</div>
	</div>
</div>
