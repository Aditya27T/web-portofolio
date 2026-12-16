<script lang="ts">
	import TechStack from '$lib/components/TechStack.svelte';
	import ScrollSheet from '$lib/components/ScrollSheet.svelte';
</script>

<svelte:head>
	<title>Skills | Aditya Rahmadani</title>
	<meta
		name="description"
		content="Tech stack dan keahlian Aditya Rahmadani di bidang backend, mobile, AI/CV, IoT, dan DevOps."
	/>
</svelte:head>

<main>
	<ScrollSheet>
		<TechStack />
	</ScrollSheet>
</main>
