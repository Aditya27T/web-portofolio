<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import FeaturedProjects from '$lib/components/FeaturedProjects.svelte';
	import AboutMe from '$lib/components/AboutMe.svelte';
	import ScrollSheet from '$lib/components/ScrollSheet.svelte';
</script>

<svelte:head>
	<title>Aditya Rahmadani | Software & IoT Developer</title>
	<meta
		name="description"
		content="Portofolio Aditya Rahmadani, software & IoT developer dari Universitas Negeri Malang. Backend, perangkat IoT, dan computer vision."
	/>
</svelte:head>

<main>
	<Hero />
	<ScrollSheet><FeaturedProjects /></ScrollSheet>
	<ScrollSheet><AboutMe /></ScrollSheet>
</main>
