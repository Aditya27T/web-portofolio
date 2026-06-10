<script lang="ts">
	import { projects } from '$lib/data/projects';

	const ITEMS_PER_PAGE = 6;
	let currentPage = $state(1);

	let totalPages = $derived(Math.ceil(projects.length / ITEMS_PER_PAGE));
	let paginatedProjects = $derived(
		projects.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)
	);

	function goToPage(page: number) {
		currentPage = Math.max(1, Math.min(page, totalPages));
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
</script>

<svelte:head>
	<title>Projects — Aditya Rahmadani</title>
	<meta
		name="description"
		content="Proyek-proyek Aditya Rahmadani — AI, IoT, Mobile, dan Web Development."
	/>
</svelte:head>

<main class="min-h-screen bg-slate-950 pt-24 text-slate-50">
	<section class="relative mx-auto max-w-6xl px-6 py-16">
		<!-- Section header -->
		<div class="mb-10 text-center">
			<span class="mb-4 inline-block font-mono text-sm font-medium text-emerald-400">
				// featured_projects[]
			</span>
			<h1 class="text-4xl font-extrabold text-slate-50 md:text-5xl">
				Featured
				<span class="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
					Projects
				</span>
			</h1>
			<p class="mx-auto mt-4 max-w-xl text-slate-400">
				Proyek-proyek unggulan yang menggabungkan perangkat keras, kecerdasan buatan, dan
				pengembangan software.
			</p>
			<p class="mt-2 font-mono text-sm text-slate-500">
				{projects.length} projects
			</p>
		</div>

		<!-- Projects grid -->
		<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each paginatedProjects as project (project.id)}
				<article
					class="group flex cursor-default flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/10"
				>
					<!-- Image Placeholder Area -->
					<div class="relative h-48 w-full overflow-hidden bg-slate-800/50">
						{#if project.imageUrl}
							<img
								src={project.imageUrl}
								alt={project.title}
								class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
								loading="lazy"
							/>
						{:else}
							<div class="absolute inset-0 flex items-center justify-center">
								<img
									src={project.icon}
									alt="{project.title} icon fallback"
									class="h-24 w-24 opacity-20 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-30"
								/>
							</div>
						{/if}
						<div class="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
					</div>

					<!-- Card header with icon -->
					<div class="relative flex items-start gap-4 border-b border-slate-800/60 p-6 pt-0">
						<div
							class="relative z-10 -mt-6 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border bg-emerald-500/10 text-2xl shadow-lg backdrop-blur-md"
						>
							<img src={project.icon} alt="{project.title} icon" class="h-6 w-6 object-contain" />
						</div>
						<div class="min-w-0 flex-1 pt-4">
							<h3
								class="truncate text-lg font-bold text-slate-100 transition-colors duration-200 group-hover:text-white"
							>
								{project.title}
							</h3>
							<span
								class="mt-1 inline-block rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400"
							>
								{project.category}
							</span>
						</div>
					</div>

					<!-- Card body -->
					<div class="flex flex-1 flex-col gap-4 p-6">
						<p class="flex-1 text-sm leading-relaxed text-slate-400">
							{project.description}
						</p>

						{#if project.hardware || project.model}
							<div class="flex flex-wrap gap-2">
								{#if project.hardware}
									{#each project.hardware as hw}
										<span
											class="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-xs text-amber-400"
										>
											<svg class="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
												<path d="M13 7H7v6h6V7z" />
												<path
													fill-rule="evenodd"
													d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2z"
													clip-rule="evenodd"
												/>
											</svg>
											{hw}
										</span>
									{/each}
								{/if}
								{#if project.model}
									{#each project.model as m}
										<span
											class="inline-flex items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 font-mono text-xs text-violet-400"
										>
											🧠 {m}
										</span>
									{/each}
								{/if}
							</div>
						{/if}

						<div class="flex flex-wrap gap-1.5 border-t border-slate-800 pt-4">
							{#each project.tags as tag}
								<span class="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
									{tag}
								</span>
							{/each}
						</div>
					</div>
				</article>
			{/each}
		</div>

		<!-- Pagination -->
		{#if totalPages > 1}
			<div class="mt-12 flex items-center justify-center gap-2">
				<button
					onclick={() => goToPage(currentPage - 1)}
					disabled={currentPage === 1}
					class="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-400 transition-colors hover:border-slate-500 hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-700 disabled:hover:text-slate-400"
				>
					<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
					</svg>
					Prev
				</button>

				<div class="flex items-center gap-1">
					{#each Array(totalPages) as _, i}
						{@const page = i + 1}
						<button
							onclick={() => goToPage(page)}
							class="inline-flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-medium transition-colors {currentPage === page
								? 'border-emerald-500 bg-emerald-500/20 text-emerald-400'
								: 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'}"
						>
							{page}
						</button>
					{/each}
				</div>

				<button
					onclick={() => goToPage(currentPage + 1)}
					disabled={currentPage === totalPages}
					class="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-400 transition-colors hover:border-slate-500 hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-700 disabled:hover:text-slate-400"
				>
					Next
					<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
					</svg>
				</button>
			</div>

			<p class="mt-3 text-center font-mono text-xs text-slate-600">
				Page {currentPage} of {totalPages}
			</p>
		{/if}
	</section>
</main>