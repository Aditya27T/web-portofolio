<script lang="ts">
	import { marked } from 'marked';

	interface Props {
		readme: string | null;
	}

	let { readme }: Props = $props();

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
</script>

<section id="about" class="relative mx-auto max-w-6xl px-6 py-24">
	<!-- Section header -->
	<div class="mb-16 text-center">
		<span class="mb-4 inline-block font-mono text-sm font-medium text-emerald-400">
			// about_me.md
		</span>
		<h2 class="text-4xl font-extrabold text-slate-50 md:text-5xl">
			About
			<span class="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
				Me
			</span>
		</h2>
	</div>

	<!-- README Content -->
	{#if parsedHtml}
		<div class="profile-readme">
			{@html parsedHtml}
		</div>
	{:else}
		<div class="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 text-center text-slate-400">
			<p>Memuat profil dari GitHub...</p>
		</div>
	{/if}
</section>