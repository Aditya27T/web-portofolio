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

	function showModal(node: HTMLDialogElement) {
		if (!node.open) node.showModal();
		node.querySelector<HTMLElement>('[data-autofocus]')?.focus();
	}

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
		if (e.target === e.currentTarget) onclose();
	}
</script>

{#if readme}
	<dialog
		class="readme-dialog"
		use:showModal
		{onclose}
		onclick={handleBackdrop}
		aria-labelledby="readme-title"
	>
		<header
			class="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 py-4 md:px-6"
		>
			<div class="min-w-0">
				<h2 id="readme-title" class="font-mono text-[14px] font-semibold break-all">
					{repoName}
				</h2>
				<p class="num mt-1">README.md</p>
			</div>
			<div class="flex shrink-0 items-center gap-2">
				<a
					href={repoUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="btn btn-ghost btn-sm hidden sm:inline-flex"
				>
					Buka di GitHub
				</a>
				<button
					type="button"
					data-autofocus
					onclick={onclose}
					aria-label="Tutup README"
					class="close-btn"
				>
					<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="1.8"
							d="M6 18L18 6M6 6l12 12"
						/>
					</svg>
				</button>
			</div>
		</header>

		<div class="min-h-0 flex-1 overflow-y-auto px-5 py-6 md:px-7">
			{#if parsedHtml}
				<div class="readme-content">{@html parsedHtml}</div>
			{:else}
				<p class="text-sm text-sub">Memuat README…</p>
			{/if}
		</div>
	</dialog>
{/if}

<style>
	.readme-dialog {
		width: min(100% - 2rem, 780px);
		max-height: min(86svh, 920px);
		margin: auto;
		padding: 0;
		border: 1px solid var(--color-line-2);
		border-radius: 4px;
		background: var(--color-surface);
		color: var(--color-ink);
		overflow: hidden;
		box-shadow: 0 24px 64px -28px rgba(10, 10, 10, 0.4);
	}

	.readme-dialog[open] {
		display: flex;
		flex-direction: column;
	}

	.readme-dialog::backdrop {
		background: rgba(10, 10, 10, 0.7);
	}

	.close-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 38px;
		height: 38px;
		border: 1px solid var(--color-line-2);
		border-radius: 3px;
		transition:
			background-color 0.2s var(--ease-soft),
			border-color 0.2s var(--ease-soft);
	}

	.close-btn:hover {
		background: var(--color-paper);
		border-color: var(--color-ink);
	}

	@media (pointer: coarse) {
		.close-btn {
			width: 44px;
			height: 44px;
		}
	}

	@keyframes dialog-in {
		from {
			opacity: 0;
			transform: translateY(10px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	@keyframes backdrop-in {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.readme-dialog[open] {
			animation: dialog-in 0.32s var(--ease-soft) both;
		}

		.readme-dialog[open]::backdrop {
			animation: backdrop-in 0.25s ease-out both;
		}
	}
</style>
