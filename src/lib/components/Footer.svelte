<script lang="ts">
	import { base } from '$app/paths';
	import { reveal } from '$lib/motion/reveal';

	const pages = [
		{ href: '/', label: 'Home' },
		{ href: '/skills', label: 'Skills' },
		{ href: '/projects', label: 'Projects' },
		{ href: '/github', label: 'GitHub' },
		{ href: '/contact', label: 'Contact' }
	];

	const socials = [
		{ href: 'https://linkedin.com/in/aditya-eka-rahmadani', label: 'LinkedIn' },
		{ href: 'https://github.com/aditya27t', label: 'GitHub' },
		{ href: 'mailto:aditya.eka.2305336@students.um.ac.id', label: 'Email' }
	];

	function backToTop() {
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
	}
</script>

<footer class="bg-ink text-paper">
	<div class="wrap py-16 md:py-20">
		<div class="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] md:gap-16">
			<div use:reveal>
				<p class="display max-w-[14ch] text-[clamp(2.1rem,4.4vw,3.4rem)]">
					Aditya Eka Rahmadani<span class="text-accent-light">.</span>
				</p>
				<p class="mt-5 max-w-[42ch] text-[15px] leading-relaxed text-paper/75">
					Backend, IoT, dan computer vision. Berbasis di Malang, Indonesia.
				</p>
				<a
					href="mailto:aditya.eka.2305336@students.um.ac.id"
					class="footer-link footer-email mt-8 inline-block text-[15px]"
				>
					aditya.eka.2305336@students.um.ac.id
				</a>
			</div>

			<div class="grid content-start gap-8 sm:grid-cols-2" use:reveal={{ delay: 90 }}>
				<nav aria-label="Navigasi footer">
					<p class="text-[13px] text-paper/60">Halaman</p>
					<ul class="footer-list mt-3 text-[15px]">
						{#each pages as link}
							<li>
								<a href="{base}{link.href}" class="footer-link text-paper/85">{link.label}</a>
							</li>
						{/each}
					</ul>
				</nav>
				<div>
					<p class="text-[13px] text-paper/60">Tautan</p>
					<ul class="footer-list mt-3 text-[15px]">
						<li>
							<a
								href="{base}/cv-aditya.pdf"
								target="_blank"
								rel="noopener noreferrer"
								class="footer-link text-paper/85">CV (PDF)</a
							>
						</li>
						{#each socials as item}
							<li>
								<a
									href={item.href}
									target={item.href.startsWith('http') ? '_blank' : undefined}
									rel="noopener noreferrer"
									class="footer-link text-paper/85">{item.label}</a
								>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>

		<div
			class="mt-14 flex flex-col gap-3 border-t border-paper/15 pt-6 text-[13px] text-paper/65 sm:flex-row sm:items-center sm:justify-between"
			use:reveal={{ delay: 150 }}
		>
			<p>&copy; 2026 Aditya Eka Rahmadani</p>
			<div class="flex flex-wrap items-center gap-x-5 gap-y-2">
				<p>Malang, Indonesia &middot; Dibangun dengan SvelteKit</p>
				<button type="button" class="footer-top" onclick={backToTop}>
					Kembali ke atas <span aria-hidden="true">↑</span>
				</button>
			</div>
		</div>
	</div>
</footer>

<style>
	.footer-link {
		background-image: linear-gradient(currentColor, currentColor);
		background-position: 0 100%;
		background-repeat: no-repeat;
		background-size: 0% 1px;
		transition:
			background-size 0.25s var(--ease-soft),
			color 0.2s var(--ease-soft);
	}

	.footer-link:hover {
		color: var(--color-paper);
		background-size: 100% 1px;
	}

	.footer-list {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.footer-email:hover {
		color: var(--color-accent-light);
	}

	@media (pointer: coarse) {
		.footer-list {
			gap: 0;
		}

		.footer-link {
			display: inline-flex;
			align-items: center;
			min-width: 44px;
			min-height: 44px;
			background-position: 0 calc(50% + 0.73em);
		}
	}

	.footer-top {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		min-height: 44px;
		font-size: 13px;
		color: var(--color-paper);
		transition: color 0.2s var(--ease-soft);
	}

	.footer-top span {
		display: inline-block;
		transition: transform 0.25s var(--ease-soft);
	}

	.footer-top:hover {
		color: var(--color-accent-light);
	}

	@media (prefers-reduced-motion: no-preference) {
		.footer-top:hover span {
			transform: translateY(-3px);
		}
	}
</style>
