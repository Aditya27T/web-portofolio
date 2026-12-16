<script lang="ts">
	import { base } from '$app/paths';
	import { page } from '$app/state';

	let scrolled = $state(false);
	let progress = $state(0);
	let menuOpen = $state(false);
	let menuButton: HTMLButtonElement;

	function onScroll() {
		scrolled = window.scrollY > 8;
		const max = document.documentElement.scrollHeight - window.innerHeight;
		progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
	}

	const links = [
		{ href: '/', label: 'Home' },
		{ href: '/skills', label: 'Skills' },
		{ href: '/projects', label: 'Projects' },
		{ href: '/github', label: 'GitHub' },
		{ href: '/contact', label: 'Contact' }
	];

	function onKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && menuOpen) {
			menuOpen = false;
			menuButton?.focus();
		}
	}

	function isActive(href: string): boolean {
		const currentPath = page.url.pathname.replace(/\/$/, '') || '/';
		const basePath = base.replace(/\/$/, '') || '';
		const normalized = currentPath.replace(basePath, '') || '/';
		return normalized === href;
	}
</script>

<svelte:window onscroll={onScroll} onresize={onScroll} onkeydown={onKeydown} />

<header
	class="sticky top-0 z-50 border-b bg-paper transition-colors duration-300 {scrolled
		? 'border-line'
		: 'border-transparent'}"
>
	<div class="wrap flex h-[68px] items-center justify-between gap-6 md:h-[72px]">
		<a
			href="{base}/"
			onclick={() => (menuOpen = false)}
			class="inline-flex min-h-11 items-center font-serif text-[1.35rem] leading-none font-medium tracking-tight"
		>
			Aditya Rahmadani<span class="text-accent">.</span>
		</a>

		<nav class="hidden items-center gap-7 md:flex" aria-label="Navigasi utama">
			{#each links as link}
				<a
					href="{base}{link.href}"
					class="nav-link {isActive(link.href) ? 'is-active' : ''}"
					aria-current={isActive(link.href) ? 'page' : undefined}
				>
					{link.label}
				</a>
			{/each}
			<a
				href="{base}/cv-aditya.pdf"
				target="_blank"
				rel="noopener noreferrer"
				class="btn btn-ghost btn-sm ml-1"
			>
				CV
			</a>
		</nav>

		<button
			type="button"
			bind:this={menuButton}
			class="menu-button inline-flex items-center justify-center md:hidden"
			aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
			aria-expanded={menuOpen}
			aria-controls="menu-mobile"
			onclick={() => (menuOpen = !menuOpen)}
		>
			<span class="menu-icon" class:open={menuOpen} aria-hidden="true"><i></i><i></i></span>
		</button>
	</div>

	<span class="progress-line" style="transform: scaleX({progress})" aria-hidden="true"></span>

	<div
		id="menu-mobile"
		class="menu absolute inset-x-0 top-full border-b border-line bg-paper md:hidden {menuOpen
			? 'menu-open'
			: ''}"
		inert={!menuOpen}
	>
		<div class="overflow-hidden">
			<nav class="wrap flex flex-col py-2" aria-label="Navigasi seluler">
				{#each links as link}
					<a
						href="{base}{link.href}"
						onclick={() => (menuOpen = false)}
						class="flex items-center justify-between border-b border-line py-3.5 text-[15px] {isActive(
							link.href
						)
							? 'text-ink'
							: 'text-sub'}"
						aria-current={isActive(link.href) ? 'page' : undefined}
					>
						{link.label}
						{#if isActive(link.href)}
							<span class="h-1 w-1 rounded-full bg-accent" aria-hidden="true"></span>
						{/if}
					</a>
				{/each}
				<a
					href="{base}/cv-aditya.pdf"
					target="_blank"
					rel="noopener noreferrer"
					onclick={() => (menuOpen = false)}
					class="btn btn-primary mt-4 w-full"
				>
					Unduh CV (PDF)
				</a>
			</nav>
		</div>
	</div>
</header>

<style>
	.progress-line {
		display: block;
		position: absolute;
		right: 0;
		bottom: -1px;
		left: 0;
		height: 1px;
		background: var(--color-accent);
		transform-origin: left center;
		pointer-events: none;
	}

	.nav-link {
		position: relative;
		font-size: 0.875rem;
		font-weight: 500;
		color: var(--color-sub);
		transition: color 0.2s var(--ease-soft);
	}

	.nav-link:hover,
	.nav-link.is-active {
		color: var(--color-ink);
	}

	.nav-link::after {
		content: '';
		position: absolute;
		right: 0;
		bottom: -6px;
		left: 0;
		height: 1px;
		background: var(--color-accent);
		transform-origin: left center;
		transform: scaleX(0);
	}

	.nav-link:hover::after,
	.nav-link.is-active::after {
		transform: scaleX(1);
	}

	@media (prefers-reduced-motion: no-preference) {
		.nav-link::after {
			transition: transform 0.25s var(--ease-soft);
		}
	}

	.menu {
		display: grid;
		grid-template-rows: 0fr;
	}

	.menu-open {
		grid-template-rows: 1fr;
	}

	@media (prefers-reduced-motion: no-preference) {
		.menu {
			transition: grid-template-rows 0.32s var(--ease-soft);
		}
	}

	.menu-button {
		width: 44px;
		height: 44px;
		margin-right: -10px;
		border-radius: 2px;
	}

	.menu-icon {
		position: relative;
		display: block;
		width: 20px;
		height: 12px;
	}

	.menu-icon i {
		position: absolute;
		left: 0;
		width: 100%;
		height: 1.5px;
		background: var(--color-ink);
		transition:
			transform 0.25s var(--ease-soft),
			top 0.25s var(--ease-soft);
	}

	.menu-icon i:first-child {
		top: 1px;
	}

	.menu-icon i:last-child {
		top: 10px;
	}

	.menu-icon.open i:first-child {
		top: 5.5px;
		transform: rotate(45deg);
	}

	.menu-icon.open i:last-child {
		top: 5.5px;
		transform: rotate(-45deg);
	}
</style>
