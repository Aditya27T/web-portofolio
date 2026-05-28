<script lang="ts">
	import type { PageData } from './$types';

	export const { data } = $props<{
		data: PageData;
	}>();
</script>

<main class="min-h-screen bg-slate-900 p-8 text-slate-50">
	<header class="mx-auto mb-12 max-w-4xl">
		<h1 class="mb-4 text-4xl font-bold text-emerald-400">Software & IoT Developer</h1>
		<p class="text-lg text-slate-400">
			Membangun integrasi perangkat keras, model Computer Vision, dan sistem web/mobile yang
			berkinerja tinggi.
		</p>
	</header>

	<section class="mx-auto max-w-4xl">
		<h2 class="mb-6 border-b border-slate-700 pb-2 text-2xl font-bold">Latest GitHub Projects</h2>

		<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
			{#each data.repos as repo}
				<a
					href={repo.html_url}
					target="_blank"
					rel="noopener noreferrer"
					class="block rounded-lg border border-slate-700 bg-slate-800 p-6 transition-colors hover:border-emerald-400"
				>
					<h3 class="mb-2 text-xl font-semibold text-blue-400">{repo.name}</h3>
					<p class="mb-4 text-sm text-slate-400">{repo.description || 'Tidak ada deskripsi.'}</p>

					<div class="flex items-center gap-4 font-mono text-xs text-slate-300">
						{#if repo.language}
							<span><span class="text-emerald-400">●</span> {repo.language}</span>
						{/if}
						<span>⭐ {repo.stargazers_count}</span>
						<span>🍴 {repo.forks_count}</span>
					</div>
				</a>
			{/each}
		</div>
	</section>
</main>
