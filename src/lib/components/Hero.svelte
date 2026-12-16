<script lang="ts">
	import { base } from '$app/paths';

	let hero: HTMLElement;
	let portrait: HTMLDivElement;

	function trackPointer(event: PointerEvent) {
		if (event.pointerType !== 'mouse') return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const rect = hero.getBoundingClientRect();
		hero.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
		hero.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);

		if (portrait) {
			const box = portrait.getBoundingClientRect();
			const nx = Math.max(
				-1,
				Math.min(1, (event.clientX - (box.left + box.width / 2)) / (box.width / 2))
			);
			const ny = Math.max(
				-1,
				Math.min(1, (event.clientY - (box.top + box.height / 2)) / (box.height / 2))
			);
			portrait.style.setProperty('--tilt-x', `${(-ny * 4).toFixed(2)}deg`);
			portrait.style.setProperty('--tilt-y', `${(nx * 4).toFixed(2)}deg`);
		}
	}
</script>

<svelte:window onpointermove={trackPointer} />

<section class="hero relative" bind:this={hero}>
	<div
		class="wrap grid gap-12 pt-12 pb-16 md:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] md:items-end md:gap-10 md:pt-16 md:pb-16 lg:gap-16 lg:pt-20 lg:pb-20"
	>
		<div>
			<p class="kicker enter">Software &amp; IoT developer di Malang</p>

			<h1 class="display enter enter-2 mt-5 text-[clamp(2.9rem,6.6vw,5rem)]">
				Aditya Eka<br />Rahmadani
			</h1>

			<p class="enter enter-3 mt-6 max-w-[52ch] text-lg leading-relaxed text-ink/85">
				Mahasiswa Pendidikan Teknik Informatika di Universitas Negeri Malang. Saya mengerjakan
				backend, perangkat IoT, dan model computer vision.
			</p>

			<div class="enter enter-4 mt-8 flex flex-wrap items-center gap-3">
				<a
					href="{base}/cv-aditya.pdf"
					target="_blank"
					rel="noopener noreferrer"
					class="btn btn-primary"
				>
					Unduh CV (PDF)
				</a>
				<a href="{base}/projects" class="btn btn-ghost">Lihat proyek</a>
			</div>

			<dl class="enter enter-5 mt-12 grid gap-x-8 gap-y-4 border-t border-line pt-6 sm:grid-cols-3">
				<div>
					<dt class="text-[13px] text-sub">Fokus</dt>
					<dd class="mt-1 text-[15px] font-medium">Backend, IoT, CV</dd>
				</div>
				<div>
					<dt class="text-[13px] text-sub">Basis</dt>
					<dd class="mt-1 text-[15px] font-medium">Malang, Indonesia</dd>
				</div>
				<div>
					<dt class="text-[13px] text-sub">Status</dt>
					<dd class="mt-1 text-[15px] font-medium">Terbuka untuk kolaborasi</dd>
				</div>
			</dl>
		</div>

		<figure class="portrait enter enter-3 relative mx-auto w-full max-w-[380px] md:max-w-none">
			<div class="portrait-shape" bind:this={portrait}>
				<img
					src="{base}/images/aditya-1600.webp"
					srcset="{base}/images/aditya-800.webp 800w, {base}/images/aditya-1600.webp 1600w"
					sizes="(min-width: 1024px) 440px, calc(100vw - 2.5rem)"
					width="1600"
					height="1073"
					alt="Aditya Eka Rahmadani"
					fetchpriority="high"
					decoding="async"
					class="h-full w-full object-cover"
				/>
			</div>
			<figcaption class="mt-4 flex items-baseline justify-between gap-4 px-1">
				<span class="text-[13px] text-sub">Aditya Eka Rahmadani, 2026</span>
				<span class="num hidden lg:inline">7.9666°S 112.6326°E</span>
			</figcaption>
		</figure>
	</div>
</section>

<style>
	.hero {
		isolation: isolate;
	}

	.hero::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		pointer-events: none;
		background: radial-gradient(
			300px circle at var(--pointer-x, 50%) var(--pointer-y, 30%),
			color-mix(in srgb, var(--color-accent) 13%, transparent),
			transparent 72%
		);
		opacity: 0;
		transition: opacity 0.32s var(--ease-soft);
	}

	@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
		.hero:hover::before {
			opacity: 1;
		}
	}

	.portrait {
		perspective: 1100px;
	}

	.portrait-shape {
		aspect-ratio: 4 / 5;
		overflow: hidden;
		border-radius: 50% 50% 3px 3px / 34% 34% 3px 3px;
		background: var(--color-wash);
		transform: rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg));
		transform-style: preserve-3d;
		will-change: transform;
	}

	.portrait-shape img {
		object-position: 50% 50%;
		filter: grayscale(1) contrast(1.04);
		transform: scale(1.02);
	}

	@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
		.portrait-shape {
			transition: transform 0.3s ease-out;
		}

		.portrait-shape img {
			transition:
				filter 0.45s var(--ease-soft),
				transform 0.6s var(--ease-soft);
		}

		.portrait:hover .portrait-shape img {
			filter: grayscale(0) contrast(1);
			transform: scale(1.06);
		}
	}

	@media (hover: none) {
		.portrait-shape img {
			filter: none;
			transform: none;
		}
	}
</style>
