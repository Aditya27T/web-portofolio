<script lang="ts">
	import type { PageData } from './$types';
	import Hero from '$lib/components/Hero.svelte';
	import AboutMe from '$lib/components/AboutMe.svelte';
	import TechStack from '$lib/components/TechStack.svelte';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Aditya Rahmadani — Software & IoT Developer</title>
	<meta
		name="description"
		content="Portfolio Aditya Rahmadani — Software & IoT Developer, Backend Engineer, dan Computer Vision Engineer dari Universitas Negeri Malang."
	/>
</svelte:head>

<main class="min-h-screen overflow-x-hidden bg-slate-950 text-slate-50">
	<!-- Hero Section -->
	<Hero />

	<!-- Divider -->
	<div class="mx-auto max-w-6xl px-6">
		<div class="h-px w-full bg-gradient-to-r from-transparent via-slate-800 to-transparent"></div>
	</div>

	<!-- About Me (from GitHub Profile README) -->
	<AboutMe readme={data.profileReadme} />

	<!-- Divider -->
	<div class="mx-auto max-w-6xl px-6">
		<div class="h-px w-full bg-gradient-to-r from-transparent via-slate-800 to-transparent"></div>
	</div>

	<!-- Tech Stack & Skills Matrix -->
	<TechStack />
</main>