<script lang="ts">
	import type { PageData } from './$types';
	import GitHubReadme from '$lib/components/GitHubReadme.svelte';

	let { data }: { data: PageData } = $props();

	const ITEMS_PER_PAGE = 6;
	let currentPage = $state(1);
	let selectedReadme = $state<{ readme: string; repoName: string; repoUrl: string } | null>(null);

	let totalPages = $derived(Math.ceil((data.repos?.length || 0) / ITEMS_PER_PAGE));
	let paginatedRepos = $derived(
		data.repos?.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE) || []
	);

	function openReadme(readme: string | null, repoName: string, repoUrl: string) {
		if (readme) {
			selectedReadme = { readme, repoName, repoUrl };
		}
	}

	function closeReadme() {
		selectedReadme = null;
	}

	function goToPage(page: number) {
		currentPage = Math.max(1, Math.min(page, totalPages));
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
</script>

<svelte:head>
	<title>GitHub Repositories — Aditya Rahmadani</title>
	<meta
		name="description"
		content="Repositori GitHub Aditya Rahmadani — Software & IoT Developer."
	/>
</svelte:head>

<main class="min-h-screen bg-slate-950 pt-24 text-slate-50">
	<section class="mx-auto max-w-6xl px-6 py-16">
		<!-- Section header -->
		<div class="mb-10 flex items-center gap-4">
			<div>
				<span class="mb-1 block font-mono text-sm font-medium text-emerald-400">
					// github_api.fetch()
				</span>
				<h1 class="text-4xl font-extrabold text-slate-100">
					GitHub
					<span class="bg-gradient-to-r from-slate-300 to-slate-500 bg-clip-text text-transparent">
						Repositories
					</span>
				</h1>
				{#if data.repos?.length}
					<p class="mt-2 font-mono text-sm text-slate-500">
						{data.repos.length} repositories found
					</p>
				{/if}
			</div>
			<div class="ml-auto flex-shrink-0">
				<a
					href="https://github.com/aditya27t"
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-400 transition-colors hover:border-slate-500 hover:text-slate-200"
				>
					View All
					<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
						/>
					</svg>
				</a>
			</div>
		</div>

		<div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
			{#if paginatedRepos.length > 0}
				{#each paginatedRepos as repo}
					<div
						class="group flex flex-col rounded-xl border border-slate-800 bg-slate-900/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-emerald-500/40 hover:bg-slate-800/60 hover:shadow-lg hover:shadow-emerald-500/5"
					>
						<!-- Repo icon + name -->
						<div class="mb-3 flex items-start gap-3">
							<div
								class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md border border-slate-700 bg-slate-800"
							>
								<svg class="h-4 w-4 text-slate-400" fill="currentColor" viewBox="0 0 24 24">
									<path
										d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
									/>
								</svg>
							</div>
							<h3
								class="flex-1 font-mono text-sm font-semibold text-blue-400 transition-colors group-hover:text-blue-300"
							>
								{repo.name}
							</h3>
						</div>

						<!-- Description -->
						<p class="mb-4 flex-1 text-xs leading-relaxed text-slate-500">
							{repo.description || 'No description provided.'}
						</p>

						<!-- Meta info -->
						<div class="mb-3 flex items-center gap-4 font-mono text-xs text-slate-600">
							{#if repo.language}
								<span class="flex items-center gap-1.5">
									<span class="h-2 w-2 rounded-full bg-emerald-400"></span>
									{repo.language}
								</span>
							{/if}
							<span class="flex items-center gap-1">
								<svg class="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
									<path
										d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
									/>
								</svg>
								{repo.stargazers_count}
							</span>
							<span class="flex items-center gap-1">
								<svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M8 7h.01M12 7h.01M16 7h.01M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01"
									/>
								</svg>
								{repo.forks_count}
							</span>
						</div>

						<!-- Actions -->
						<div class="flex items-center gap-2 border-t border-slate-800 pt-3">
							<a
								href={repo.html_url}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:border-slate-500 hover:text-slate-200"
							>
								<svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
									/>
								</svg>
								Repo
							</a>
							{#if repo.readme}
								<button
									onclick={() => openReadme(repo.readme, repo.name, repo.html_url)}
									class="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 transition-colors hover:border-emerald-500/60 hover:bg-emerald-500/20"
								>
									<svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
										/>
									</svg>
									README
								</button>
							{/if}
						</div>
					</div>
				{/each}
			{:else}
				<div
					class="col-span-1 rounded-xl border border-slate-800 bg-slate-900/50 p-8 text-center text-slate-400 md:col-span-2 lg:col-span-3"
				>
					<p>Gagal memuat repositori GitHub saat ini.</p>
					<a
						href="https://github.com/aditya27t"
						target="_blank"
						rel="noopener noreferrer"
						class="mt-4 inline-block text-emerald-400 hover:text-emerald-300"
					>
						Kunjungi profil GitHub saya secara langsung &rarr;
					</a>
				</div>
			{/if}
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

		<!-- README Modal -->
		{#if selectedReadme}
			<GitHubReadme
				readme={selectedReadme.readme}
				repoName={selectedReadme.repoName}
				repoUrl={selectedReadme.repoUrl}
				onclose={closeReadme}
			/>
		{/if}
	</section>
</main>