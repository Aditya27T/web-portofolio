<script lang="ts">
	import { base } from '$app/paths';
	import { projects } from '$lib/data/projects';

	const categoryBadgeMap: Record<string, string> = {
		emerald: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
		blue: 'border-blue-500/40 bg-blue-500/10 text-blue-400',
		teal: 'border-teal-500/40 bg-teal-500/10 text-teal-400',
		purple: 'border-purple-500/40 bg-purple-500/10 text-purple-400',
		green: 'border-green-500/40 bg-green-500/10 text-green-400',
		orange: 'border-orange-500/40 bg-orange-500/10 text-orange-400'
	};

	const accentGlowMap: Record<string, string> = {
		emerald: 'hover:border-emerald-500/50 hover:shadow-emerald-500/10',
		blue: 'hover:border-blue-500/50 hover:shadow-blue-500/10',
		teal: 'hover:border-teal-500/50 hover:shadow-teal-500/10',
		purple: 'hover:border-purple-500/50 hover:shadow-purple-500/10',
		green: 'hover:border-green-500/50 hover:shadow-green-500/10',
		orange: 'hover:border-orange-500/50 hover:shadow-orange-500/10'
	};

	const iconBgMap: Record<string, string> = {
		emerald: 'bg-emerald-500/10 border-emerald-500/20',
		blue: 'bg-blue-500/10 border-blue-500/20',
		teal: 'bg-teal-500/10 border-teal-500/20',
		purple: 'bg-purple-500/10 border-purple-500/20',
		green: 'bg-green-500/10 border-green-500/20',
		orange: 'bg-orange-500/10 border-orange-500/20'
	};
</script>

<section id="projects" class="relative mx-auto max-w-6xl px-6 py-24">
	<!-- Section header -->
	<div class="mb-16 text-center">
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
			Proyek-proyek unggulan yang menggabungkan perangkat keras, kecerdasan buatan, dan pengembangan
			software.
		</p>
	</div>

	<!-- Projects grid -->
	<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
		{#each projects as project (project.id)}
			<article
				class="group flex cursor-default flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl {accentGlowMap[
					project.accent
				]}"
			>
				<!-- Image Placeholder Area -->
				<div class="relative h-48 w-full overflow-hidden bg-slate-800/50">
					{#if project.imageUrl}
						<img
							src="{base}{project.imageUrl}"
							alt={project.title}
							class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
							loading="lazy"
						/>
					{:else}
						<!-- Fallback placeholder jika belum ada gambar -->
						<div class="absolute inset-0 flex items-center justify-center">
							<img
								src={project.icon}
								alt="{project.title} icon fallback"
								class="h-24 w-24 opacity-20 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-30"
							/>
						</div>
					{/if}
					<!-- Gradient overlay agar menyatu dengan bagian bawah -->
					<div class="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
				</div>

				<!-- Card header with icon -->
				<div class="relative flex items-start gap-4 border-b border-slate-800/60 p-6 pt-0">
					<div
						class="relative z-10 -mt-6 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border text-2xl shadow-lg backdrop-blur-md {iconBgMap[
							project.accent
						]}"
					>
						<img src={project.icon} alt="{project.title} icon" class="h-6 w-6 object-contain" />
					</div>
					<div class="min-w-0 flex-1 pt-4">
						<h3
							class="truncate text-lg font-bold text-slate-100 transition-colors duration-200 group-hover:text-white"
						>
							{project.title}
						</h3>
						<!-- Category badge -->
						<span
							class="mt-1 inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium {categoryBadgeMap[
								project.categoryColor
							]}"
						>
							{project.category}
						</span>
					</div>
				</div>

				<!-- Card body -->
				<div class="flex flex-1 flex-col gap-4 p-6">
					<!-- Description -->
					<p class="flex-1 text-sm leading-relaxed text-slate-400">
						{project.description}
					</p>

					<!-- Hardware / Model chips -->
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

					<!-- Tags -->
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
</section>
