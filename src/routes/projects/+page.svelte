<script lang="ts">
	import { projects, type Project } from '$lib/data/projects';
	import ProjectList from '$lib/components/ProjectList.svelte';
	import Pagination from '$lib/components/Pagination.svelte';
	import ScrollSheet from '$lib/components/ScrollSheet.svelte';
	import { reveal } from '$lib/motion/reveal';

	const ITEMS_PER_PAGE = 4;
	const filters: Array<'Semua' | Project['field']> = [
		'Semua',
		'AI & Vision',
		'IoT',
		'Mobile & Web',
		'Game'
	];

	let activeFilter = $state<(typeof filters)[number]>('Semua');
	let currentPage = $state(1);

	let filteredProjects = $derived(
		activeFilter === 'Semua' ? projects : projects.filter((p) => p.field === activeFilter)
	);
	let totalPages = $derived(Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));
	let paginatedProjects = $derived(
		filteredProjects.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)
	);
	let startIndex = $derived((currentPage - 1) * ITEMS_PER_PAGE + 1);

	function countFor(filter: (typeof filters)[number]) {
		return filter === 'Semua' ? projects.length : projects.filter((p) => p.field === filter).length;
	}

	function setFilter(filter: (typeof filters)[number]) {
		activeFilter = filter;
		currentPage = 1;
	}

	function goToPage(page: number) {
		currentPage = Math.max(1, Math.min(page, totalPages));
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
	}
</script>

<svelte:head>
	<title>Projects | Aditya Rahmadani</title>
	<meta
		name="description"
		content="Proyek Aditya Rahmadani di bidang AI, IoT, mobile, dan web development."
	/>
</svelte:head>

<main>
	<ScrollSheet>
		<section class="wrap border-t border-line py-14 md:py-20">
			<div class="grid gap-5 md:grid-cols-[minmax(0,1fr)_320px] md:items-end md:gap-10" use:reveal>
				<div>
					<p class="kicker">Proyek</p>
					<h1 class="h2 mt-4 max-w-[18ch]">Proyek yang sudah saya kerjakan.</h1>
				</div>
				<p class="text-[15px] leading-relaxed text-sub md:justify-self-end">
					Enam proyek dari bidang AI, IoT, mobile, dan web. Saring daftar lewat tombol di bawah,
					atau baca semuanya berurutan.
				</p>
			</div>

			<div
				class="mt-10 flex flex-wrap items-center gap-2 border-t border-line pt-6"
				role="group"
				aria-label="Saring proyek berdasarkan bidang"
				use:reveal={{ delay: 60 }}
			>
				{#each filters as filter (filter)}
					<button
						type="button"
						class="filter"
						aria-pressed={activeFilter === filter}
						onclick={() => setFilter(filter)}
					>
						{filter}
						<span class="count">{countFor(filter)}</span>
					</button>
				{/each}
				<p class="num ml-auto" aria-live="polite">{filteredProjects.length} proyek</p>
			</div>

			<div class="mt-2">
				{#key activeFilter}
					<ProjectList items={paginatedProjects} {startIndex} />
				{/key}
			</div>

			<Pagination page={currentPage} {totalPages} onchange={goToPage} />
		</section>
	</ScrollSheet>
</main>

<style>
	.filter {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-height: 38px;
		padding: 0 0.85rem;
		border: 1px solid var(--color-line);
		border-radius: 2px;
		background: var(--color-surface);
		color: var(--color-sub);
		font-size: 0.84rem;
		font-weight: 500;
		transition:
			background-color 0.2s var(--ease-soft),
			border-color 0.2s var(--ease-soft),
			color 0.2s var(--ease-soft);
	}

	.filter:hover {
		border-color: var(--color-ink);
		color: var(--color-ink);
	}

	.filter[aria-pressed='true'] {
		border-color: var(--color-ink);
		background: var(--color-ink);
		color: #fff;
	}

	.count {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		opacity: 0.65;
	}

	@media (pointer: coarse) {
		.filter {
			min-height: 44px;
		}
	}
</style>
