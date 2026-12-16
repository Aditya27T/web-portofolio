<script lang="ts">
	import { base } from '$app/paths';
	import { projects } from '$lib/data/projects';
	import { reveal } from '$lib/motion/reveal';
	import ProjectList from './ProjectList.svelte';

	const featured = projects.slice(0, 3);
</script>

<section class="wrap border-t border-line py-16 md:py-24">
	<div class="grid gap-5 md:grid-cols-[minmax(0,1fr)_320px] md:items-end md:gap-10" use:reveal>
		<div>
			<p class="kicker">Proyek terpilih</p>
			<h2 class="h2 mt-4">Tiga proyek unggulan.</h2>
		</div>
		<p class="text-[15px] leading-relaxed text-sub md:justify-self-end">
			Deteksi biji kopi lewat kamera, pemantauan lintasan bola di empat node Raspberry Pi, dan lampu
			ESP32 yang dikendalikan lewat Telegram.
		</p>
	</div>

	<div class="mt-10">
		<ProjectList items={featured} />
	</div>

	<p class="mt-7">
		<a href="{base}/projects" class="link inline-flex min-h-11 items-center text-[15px] font-medium"
			>Lihat semua {projects.length} proyek</a
		>
	</p>
</section>
