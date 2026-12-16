<script lang="ts">
	let {
		page,
		totalPages,
		onchange
	}: {
		page: number;
		totalPages: number;
		onchange: (page: number) => void;
	} = $props();
</script>

{#if totalPages > 1}
	<nav
		class="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6"
		aria-label="Paginasi"
	>
		<button
			type="button"
			class="btn btn-ghost btn-sm"
			disabled={page <= 1}
			onclick={() => onchange(page - 1)}
		>
			Sebelumnya
		</button>
		<p class="num" aria-live="polite">Halaman {page} dari {totalPages}</p>
		<button
			type="button"
			class="btn btn-ghost btn-sm"
			disabled={page >= totalPages}
			onclick={() => onchange(page + 1)}
		>
			Berikutnya
		</button>
	</nav>
{/if}
