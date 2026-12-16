<script lang="ts">
	import type { Project } from '$lib/data/projects';
	import ProjectRow from './ProjectRow.svelte';

	let {
		items,
		startIndex = 1,
		stagger = 70
	}: { items: Project[]; startIndex?: number; stagger?: number } = $props();
</script>

<ol class="border-t border-line">
	{#each items as project, i (project.id)}
		<ProjectRow {project} index={startIndex + i} delay={i * stagger} />
	{/each}
</ol>
