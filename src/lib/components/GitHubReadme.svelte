<script lang="ts">
	import { marked } from 'marked';

	interface Props {
		readme: string | null;
		repoName: string;
		repoUrl: string;
		onclose: () => void;
	}

	let { readme, repoName, repoUrl, onclose }: Props = $props();

	let parsedHtml = $state('');

	async function parseReadme(text: string): Promise<string> {
		const result = await marked.parse(text);
		return typeof result === 'string' ? result : '';
	}

	$effect(() => {
		if (readme) {
			parseReadme(readme).then((html) => {
				parsedHtml = html;
			});
		}
	});

	function handleBackdrop(e: MouseEvent) {
		if (e.target === e.currentTarget) {
			onclose();
		}
	}
</script>

{#if readme}
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
		onclick={handleBackdrop}
		onkeydown={(e) => e.key === 'Escape' && onclose()}
	>
		<div
			class="relative mx-4 flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
		>
			<!-- Header -->
			<div
				class="flex items-center justify-between border-b border-slate-700/50 bg-slate-800/50 px-6 py-4"
			>
				<div class="flex items-center gap-3">
					<div
						class="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-800"
					>
						<svg class="h-4 w-4 text-slate-400" fill="currentColor" viewBox="0 0 24 24">
							<path
								d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
							/>
						</svg>
					</div>
					<div>
						<h3 class="font-mono text-sm font-bold text-slate-100">{repoName}</h3>
						<span class="text-xs text-slate-500">README.md</span>
					</div>
				</div>
				<div class="flex items-center gap-3">
					<a
						href={repoUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-1.5 rounded-lg border border-slate-600 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-slate-100"
					>
						Open on GitHub
						<svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
							/>
						</svg>
					</a>
					<button
						onclick={onclose}
						class="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 text-slate-400 transition-colors hover:border-slate-500 hover:text-slate-100"
						aria-label="Close"
					>
						<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M6 18L18 6M6 6l12 12"
							/>
						</svg>
					</button>
				</div>
			</div>

			<!-- Scrollable README content -->
			<div class="flex-1 overflow-y-auto px-6 py-6">
				{#if parsedHtml}
					<div class="readme-content">
						{@html parsedHtml}
					</div>
				{:else}
					<div class="flex items-center justify-center py-12">
						<div
							class="h-8 w-8 animate-spin rounded-full border-2 border-slate-600 border-t-emerald-400"
						></div>
					</div>
				{/if}
			</div>
		</div>
	</div>
{/if}