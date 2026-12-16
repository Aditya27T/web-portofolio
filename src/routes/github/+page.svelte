<script lang="ts">
	import type { PageData } from './$types';
	import GitHubReadme from '$lib/components/GitHubReadme.svelte';
	import Pagination from '$lib/components/Pagination.svelte';
	import ScrollSheet from '$lib/components/ScrollSheet.svelte';
	import { reveal } from '$lib/motion/reveal';

	let { data }: { data: PageData } = $props();

	const ITEMS_PER_PAGE = 6;
	let currentPage = $state(1);
	let selectedReadme = $state<{ readme: string; repoName: string; repoUrl: string } | null>(null);

	let totalPages = $derived(Math.ceil((data.repos?.length || 0) / ITEMS_PER_PAGE));
	let paginatedRepos = $derived(
		data.repos?.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE) || []
	);

	const languageColors: Record<string, string> = {
		JavaScript: '#d9b400',
		TypeScript: '#3178c6',
		PHP: '#4f5d95',
		Python: '#3572a5',
		Dart: '#00b4ab',
		Svelte: '#ff3e00',
		Vue: '#41b883',
		HTML: '#e34c26',
		CSS: '#563d7c',
		'C++': '#f34b7d',
		Java: '#b07219',
		Go: '#00add8',
		Kotlin: '#a97bff',
		Swift: '#f05138',
		Shell: '#89e051',
		'Jupyter Notebook': '#da5b0b'
	};

	function languageColor(language: string): string {
		return languageColors[language] ?? 'var(--color-line-2)';
	}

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
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
	}
</script>

<svelte:head>
	<title>GitHub Repositories | Aditya Rahmadani</title>
	<meta
		name="description"
		content="Repositori GitHub Aditya Rahmadani, Software & IoT Developer."
	/>
</svelte:head>

<main>
	<ScrollSheet>
		<section class="wrap border-t border-line py-14 md:py-20">
			<div class="flex flex-wrap items-end justify-between gap-6" use:reveal>
				<div>
					<p class="kicker">Repositori</p>
					<h1 class="h2 mt-4">GitHub</h1>
					<p class="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-sub">
						Repositori publik @aditya27t dari GitHub API. README tiap repo bisa dibuka di halaman
						ini.
					</p>
				</div>
				<a
					href="https://github.com/aditya27t"
					target="_blank"
					rel="noopener noreferrer"
					class="link inline-flex min-h-11 items-center text-[15px] font-medium"
				>
					Lihat profil GitHub
				</a>
			</div>

			{#if paginatedRepos.length > 0}
				<p class="num mt-8">{data.repos.length} repositori</p>
				<ul class="mt-3 border-t border-line">
					{#each paginatedRepos as repo, i (repo.name)}
						<li
							class="grid gap-4 border-b border-line py-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-10"
							use:reveal={{ delay: i * 60 }}
						>
							<div class="min-w-0">
								<h2 class="font-mono text-[15px] font-semibold break-all">{repo.name}</h2>
								<p class="mt-2 max-w-[70ch] text-[14.5px] leading-relaxed text-sub">
									{repo.description || 'Tanpa deskripsi.'}
								</p>
								<dl class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px] text-sub">
									{#if repo.language}
										<div class="flex items-center gap-1.5">
											<dt class="sr-only">Bahasa</dt>
											<span
												class="inline-block h-2 w-2 rounded-full"
												style="background-color: {languageColor(repo.language)}"
												aria-hidden="true"
											></span>
											<dd>{repo.language}</dd>
										</div>
									{/if}
									<div class="flex items-center gap-1.5">
										<dt class="sr-only">Bintang</dt>
										<svg
											class="h-3.5 w-3.5"
											fill="currentColor"
											viewBox="0 0 24 24"
											aria-hidden="true"
										>
											<path
												d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
											/>
										</svg>
										<dd>{repo.stargazers_count}</dd>
									</div>
									<div class="flex items-center gap-1.5">
										<dt class="sr-only">Fork</dt>
										<svg
											class="h-3.5 w-3.5"
											fill="none"
											stroke="currentColor"
											viewBox="0 0 24 24"
											aria-hidden="true"
										>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												stroke-width="1.8"
												d="M6 3v6a3 3 0 003 3h6a3 3 0 013 3v3M6 21v-6M18 21v-6M6 3a2 2 0 100 4 2 2 0 000-4zm12 14a2 2 0 100 4 2 2 0 000-4zM6 15a2 2 0 100 4 2 2 0 000-4z"
											/>
										</svg>
										<dd>{repo.forks_count}</dd>
									</div>
								</dl>
							</div>

							<div class="flex items-center gap-3 md:justify-end">
								<a
									href={repo.html_url}
									target="_blank"
									rel="noopener noreferrer"
									class="btn btn-ghost btn-sm"
								>
									Repo
								</a>
								{#if repo.readme}
									<button
										type="button"
										class="link inline-flex min-h-11 items-center text-[14px] font-medium"
										onclick={() => openReadme(repo.readme, repo.name, repo.html_url)}
									>
										Baca README
									</button>
								{/if}
							</div>
						</li>
					{/each}
				</ul>

				<Pagination page={currentPage} {totalPages} onchange={goToPage} />
			{:else}
				<div class="mt-10 border-t border-line pt-8" use:reveal>
					<p class="max-w-[56ch] text-[15px] leading-relaxed text-sub">
						Repositori GitHub tidak bisa dimuat saat ini. Coba muat ulang halaman, atau buka profil
						langsung untuk melihat daftar terbaru.
					</p>
					<a
						href="https://github.com/aditya27t"
						target="_blank"
						rel="noopener noreferrer"
						class="link mt-4 inline-flex min-h-11 items-center text-[15px] font-medium"
					>
						Buka profil GitHub
					</a>
				</div>
			{/if}
		</section>
	</ScrollSheet>
</main>

{#if selectedReadme}
	<GitHubReadme
		readme={selectedReadme.readme}
		repoName={selectedReadme.repoName}
		repoUrl={selectedReadme.repoUrl}
		onclose={closeReadme}
	/>
{/if}
