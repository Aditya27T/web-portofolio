<script lang="ts">
	import type { Project } from '$lib/data/projects';
	import { reveal } from '$lib/motion/reveal';

	let { project, index, delay = 0 }: { project: Project; index: number; delay?: number } = $props();
</script>

<li
	class="project-row grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-b border-line py-8 md:grid-cols-[3.5rem_minmax(0,1fr)] md:gap-x-6 md:py-10"
	use:reveal={{ delay }}
>
	<span class="num pt-2">{String(index).padStart(2, '0')}</span>

	<div class="min-w-0">
		<div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
			<h3 class="h3">{project.title}</h3>
			<span class="text-[13px] text-sub">{project.category}</span>
		</div>

		<p class="mt-3 max-w-[68ch] text-[15px] leading-relaxed text-sub">
			{project.description}
		</p>

		{#if project.hardware?.length || project.model?.length}
			<ul class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
				{#each project.hardware ?? [] as hw}
					<li class="flex items-center gap-2">
						<span class="chip-key">HW</span>
						<span class="text-[13px]">{hw}</span>
					</li>
				{/each}
				{#each project.model ?? [] as model}
					<li class="flex items-center gap-2">
						<span class="chip-key">MODEL</span>
						<span class="text-[13px]">{model}</span>
					</li>
				{/each}
			</ul>
		{/if}

		<ul class="mt-4 flex flex-wrap gap-1.5">
			{#each project.tags as tag}
				<li class="chip">{tag}</li>
			{/each}
		</ul>
	</div>
</li>

<style>
	.project-row h3,
	.project-row .num {
		transition:
			transform 0.28s var(--ease-soft),
			color 0.28s var(--ease-soft);
	}

	@media (hover: hover) and (prefers-reduced-motion: no-preference) {
		.project-row:hover h3 {
			transform: translateX(6px);
		}
	}

	@media (hover: hover) {
		.project-row:hover .num {
			color: var(--color-accent);
		}
	}
</style>
