<script lang="ts">
	import { onDestroy } from 'svelte';
	import { reveal } from '$lib/motion/reveal';

	const email = 'aditya.eka.2305336@students.um.ac.id';

	const contacts = [
		{
			label: 'LinkedIn',
			value: 'linkedin.com/in/aditya-eka-rahmadani',
			href: 'https://linkedin.com/in/aditya-eka-rahmadani'
		},
		{
			label: 'GitHub',
			value: 'github.com/aditya27t',
			href: 'https://github.com/aditya27t'
		},
		{
			label: 'Instagram',
			value: 'instagram.com/rahmadan_2912',
			href: 'https://instagram.com/rahmadan_2912'
		}
	];

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	onDestroy(() => clearTimeout(timer));

	function fallbackCopy() {
		const field = document.createElement('textarea');
		field.value = email;
		field.setAttribute('readonly', '');
		field.style.position = 'fixed';
		field.style.opacity = '0';
		document.body.appendChild(field);
		field.select();
		try {
			document.execCommand('copy');
		} catch {
			// Clipboard tidak tersedia; pengguna tetap bisa menyalin manual.
		}
		document.body.removeChild(field);
	}

	async function copyEmail() {
		try {
			if (!navigator.clipboard?.writeText) throw new Error('Clipboard API tidak tersedia');
			await navigator.clipboard.writeText(email);
		} catch {
			fallbackCopy();
		}
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 2200);
	}
</script>

<section id="contact" class="wrap border-t border-line py-16 md:py-24">
	<div class="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
		<div use:reveal>
			<p class="kicker">Kontak</p>
			<h1 class="h2 mt-4 max-w-[14ch]">Kirim email.</h1>
			<p class="measure mt-5 text-[16px] leading-relaxed text-sub">
				Terbuka untuk kolaborasi riset AI, pengembangan produk IoT, dan pekerjaan backend. Kirim
				detail singkat proyek atau posisinya ke alamat di bawah.
			</p>

			<div class="mt-10 border-t border-line pt-6">
				<p class="text-[13px] text-sub">Email</p>
				<a
					href="mailto:{email}"
					class="link mt-1 inline-flex min-h-11 items-center font-serif text-[clamp(1.35rem,2.6vw,2rem)] leading-tight break-all"
				>
					{email}
				</a>
				<div class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
					<button
						type="button"
						class="copy-btn btn btn-ghost btn-sm"
						class:copied
						onclick={copyEmail}
					>
						{copied ? 'Tersalin' : 'Salin email'}
					</button>
					<span class="num" role="status" aria-live="polite">
						{#if copied}Email disalin ke clipboard{/if}
					</span>
				</div>
			</div>
		</div>

		<div use:reveal={{ delay: 80 }}>
			<p class="text-[13px] text-sub">Tautan lain</p>
			<ul class="mt-2 border-t border-line">
				{#each contacts as contact (contact.label)}
					<li>
						<a
							href={contact.href}
							target="_blank"
							rel="noopener noreferrer"
							class="contact-link flex items-baseline justify-between gap-4 border-b border-line py-4"
						>
							<span class="contact-label inline-flex items-center gap-1.5 text-[15px] font-medium">
								{contact.label}
								<span class="contact-arrow text-[12px]" aria-hidden="true">↗</span>
							</span>
							<span class="text-right text-[13px] break-all text-sub">{contact.value}</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.copy-btn {
		min-width: 126px;
	}

	.copy-btn.copied {
		border-color: var(--color-accent);
		color: var(--color-accent);
	}

	.contact-link,
	.contact-label,
	.contact-arrow {
		transition:
			color 0.2s var(--ease-soft),
			padding-left 0.25s var(--ease-soft),
			transform 0.25s var(--ease-soft);
	}

	.contact-link:hover .contact-label {
		color: var(--color-accent-2);
	}

	@media (prefers-reduced-motion: no-preference) {
		.contact-link:hover {
			padding-left: 6px;
		}

		.contact-link:hover .contact-arrow {
			transform: translate(2px, -2px);
		}
	}
</style>
