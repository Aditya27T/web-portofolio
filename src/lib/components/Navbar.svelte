<script lang="ts">
	import { base } from '$app/paths';
	let scrolled = $state(false);
	let mobileMenuOpen = $state(false);

	function handleScroll() {
		scrolled = window.scrollY > 20;
	}

	function toggleMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	function closeMenu() {
		mobileMenuOpen = false;
	}
</script>

<svelte:window onscroll={handleScroll} />

<nav
	class="fixed top-0 left-0 z-50 w-full border-b transition-all duration-300 {scrolled
		? 'border-slate-800 bg-slate-950/80 py-3 shadow-lg backdrop-blur-md'
		: 'border-transparent bg-transparent py-5'}"
>
	<div class="mx-auto flex max-w-6xl items-center justify-between px-6">
		<a
			href="{base}/#hero"
			onclick={closeMenu}
			class="font-mono text-2xl font-black text-slate-100 transition-colors hover:text-emerald-400"
		>
			A<span class="text-emerald-500">R</span>.
		</a>

		<!-- Desktop Navigation -->
		<div class="hidden items-center gap-8 md:flex">
			<a
				href="{base}/#skills"
				class="text-sm font-medium text-slate-300 transition-colors hover:text-emerald-400"
				>Skills</a
			>
			<a
				href="{base}/#projects"
				class="text-sm font-medium text-slate-300 transition-colors hover:text-emerald-400"
				>Projects</a
			>
			<a
				href="{base}/#github"
				class="text-sm font-medium text-slate-300 transition-colors hover:text-emerald-400"
				>Repositories</a
			>
			<a
				href="{base}/#contact"
				class="text-sm font-medium text-slate-300 transition-colors hover:text-emerald-400"
				>Contact</a
			>

			<a
				href="{base}/cv-aditya.pdf"
				target="_blank"
				rel="noopener noreferrer"
				class="ml-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400 transition-all hover:bg-emerald-500 hover:text-slate-950 hover:shadow-lg hover:shadow-emerald-500/20"
			>
				Resume
			</a>
		</div>

		<!-- Mobile Menu Button -->
		<button
			class="flex items-center text-slate-300 transition-colors hover:text-emerald-400 md:hidden"
			onclick={toggleMenu}
			aria-label="Toggle menu"
		>
			<svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				{#if mobileMenuOpen}
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M6 18L18 6M6 6l12 12"
					/>
				{:else}
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M4 6h16M4 12h16M4 18h16"
					/>
				{/if}
			</svg>
		</button>
	</div>

	<!-- Mobile Navigation Menu -->
	{#if mobileMenuOpen}
		<div
			class="absolute top-full left-0 w-full border-b border-slate-800 bg-slate-900/95 shadow-xl backdrop-blur-md md:hidden"
		>
			<div class="flex flex-col space-y-4 px-6 py-6">
				<a
					href="{base}/#skills"
					onclick={closeMenu}
					class="text-base font-medium text-slate-300 hover:text-emerald-400">Skills</a
				>
				<a
					href="{base}/#projects"
					onclick={closeMenu}
					class="text-base font-medium text-slate-300 hover:text-emerald-400">Projects</a
				>
				<a
					href="{base}/#github"
					onclick={closeMenu}
					class="text-base font-medium text-slate-300 hover:text-emerald-400">Repositories</a
				>
				<a
					href="{base}/#contact"
					onclick={closeMenu}
					class="text-base font-medium text-slate-300 hover:text-emerald-400">Contact</a
				>
				<div class="h-px w-full bg-slate-800"></div>
				<a
					href="{base}/cv-aditya.pdf"
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex w-fit items-center rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950"
				>
					Lihat Resume (PDF)
				</a>
			</div>
		</div>
	{/if}
</nav>
