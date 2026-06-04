<script lang="ts">
	// Hero Section - no reactive state needed for static data
</script>

<section
	id="hero"
	class="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center overflow-hidden px-6 py-24 md:flex-row md:gap-16"
>
	<!-- Animated background blobs -->
	<div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
		<div
			class="animate-blob absolute top-0 -left-32 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl filter"
		></div>
		<div
			class="animate-blob animation-delay-2000 absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl filter"
		></div>
		<div
			class="animate-blob animation-delay-4000 absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500/10 blur-3xl filter"
		></div>
	</div>

	<!-- Text Content -->
	<div class="flex flex-1 flex-col gap-6 text-center md:text-left">
		<!-- Status badge -->
		<div class="flex justify-center md:justify-start">
			<span
				class="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs font-medium text-emerald-400"
			>
				<span class="relative flex h-2 w-2">
					<span
						class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"
					></span>
					<span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
				</span>
				Available for collaboration
			</span>
		</div>

		<!-- Main headline -->
		<div class="space-y-2">
			<h2 class="text-xl font-medium text-emerald-400 md:text-2xl">
				Halo, saya Aditya Eka Rahmadani 👋
			</h2>
			<h1
				class="text-5xl leading-tight font-extrabold tracking-tight text-slate-50 md:text-6xl lg:text-7xl"
			>
				Award-Winning
				<br />
				<span
					class="bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-400 bg-clip-text text-transparent"
				>
					Software &amp; IoT Dev
				</span>
			</h1>
		</div>

		<!-- Sub-headline / About text -->
		<p class="max-w-xl text-lg leading-relaxed text-slate-400 md:text-xl">
			Mahasiswa Informatika berprestasi (IPK 3.7) dengan pengalaman sebagai <span
				class="font-semibold text-slate-200">Backend Developer di Telkom</span
			>
			dan <span class="font-semibold text-slate-200">Peneliti AI/IoT di IPESG</span>.
		</p>

		<p class="max-w-xl text-sm leading-relaxed text-slate-500">
			Fokus pada pengembangan sistem terintegrasi, arsitektur backend scalable, hingga implementasi
			model <strong>Computer Vision</strong> dan otomasi perangkat keras cerdas.
		</p>

		<!-- CTA Buttons -->
		<div class="mt-4 flex flex-wrap justify-center gap-4 md:justify-start">
			<a
				href="/cv-aditya.pdf"
				target="_blank"
				rel="noopener noreferrer"
				class="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-emerald-500 px-8 py-3.5 font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:scale-105 hover:bg-emerald-400"
			>
				<span class="relative z-10 flex items-center gap-2">
					Lihat CV Saya
					<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
						/>
					</svg>
				</span>
				<!-- Shine effect -->
				<div
					class="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
				></div>
			</a>
			<a
				href="#projects"
				class="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-6 py-3.5 font-semibold text-slate-300 transition-all duration-300 hover:border-slate-400 hover:bg-slate-800/50 hover:text-white"
			>
				Eksplor Proyek
			</a>
		</div>

		<!-- Quick stats -->
		<div class="mt-4 flex flex-wrap justify-center gap-8 md:justify-start">
			<div class="flex flex-col items-center md:items-start">
				<span class="text-2xl font-bold text-emerald-400">6+</span>
				<span class="text-xs text-slate-500">Featured Projects</span>
			</div>
			<div class="flex flex-col items-center md:items-start">
				<span class="text-2xl font-bold text-blue-400">IoT</span>
				<span class="text-xs text-slate-500">Edge Computing</span>
			</div>
			<div class="flex flex-col items-center md:items-start">
				<span class="text-2xl font-bold text-teal-400">AI/CV</span>
				<span class="text-xs text-slate-500">Computer Vision</span>
			</div>
		</div>
	</div>

	<!-- Avatar / Illustration -->
	<div class="relative mt-12 flex flex-shrink-0 items-center justify-center md:mt-0">
		<!-- Outer glow ring -->
		<div
			class="animate-spin-slow absolute h-72 w-72 rounded-full border border-dashed border-emerald-500/30"
		></div>
		<div
			class="animate-spin-slow-reverse absolute h-56 w-56 rounded-full border border-dotted border-blue-500/20"
		></div>

		<!-- Avatar container -->
		<div
			class="relative h-64 w-64 overflow-hidden rounded-full border-4 border-emerald-500/50 bg-slate-800 shadow-2xl shadow-emerald-500/20"
		>
			<!-- TODO: Masukkan foto asli Anda ke folder static/images/profile.webp -->
			<!-- Sementara menampilkan placeholder, jika file tidak ditemukan fallback ke inisial -->
			<img
				src="/images/profile.webp"
				alt="Aditya Eka Rahmadani"
				class="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
				onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
			/>

			<!-- Fallback jika gambar belum ditambahkan -->
			<div
				class="absolute inset-0 hidden items-center justify-center bg-gradient-to-br from-slate-700 to-slate-900"
				style="display: none;"
			>
				<span class="text-6xl font-bold text-slate-500">AR</span>
			</div>
		</div>

		<!-- Floating tech badges -->
		<div
			class="absolute top-4 -right-4 rounded-lg border border-slate-700 bg-slate-800/90 px-3 py-1.5 shadow-lg backdrop-blur-sm"
		>
			<span class="font-mono text-xs text-blue-400">ESP32</span>
		</div>
		<div
			class="absolute bottom-8 -left-4 rounded-lg border border-slate-700 bg-slate-800/90 px-3 py-1.5 shadow-lg backdrop-blur-sm"
		>
			<span class="font-mono text-xs text-emerald-400">YOLOv8</span>
		</div>
		<div
			class="absolute top-10 -left-2 rounded-lg border border-slate-700 bg-slate-800/90 px-3 py-1.5 shadow-lg backdrop-blur-sm"
		>
			<span class="font-mono text-xs text-teal-400">Flutter</span>
		</div>
	</div>

	<!-- Scroll indicator -->
	<div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
		<svg class="h-6 w-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
		</svg>
	</div>
</section>

<style>
	@keyframes blob {
		0%,
		100% {
			transform: translate(0px, 0px) scale(1);
		}
		33% {
			transform: translate(30px, -50px) scale(1.1);
		}
		66% {
			transform: translate(-20px, 20px) scale(0.9);
		}
	}

	@keyframes spin-slow {
		from {
			transform: rotate(0deg);
		}
		to {
			transform: rotate(360deg);
		}
	}

	@keyframes spin-slow-reverse {
		from {
			transform: rotate(360deg);
		}
		to {
			transform: rotate(0deg);
		}
	}

	:global(.animate-blob) {
		animation: blob 7s infinite;
	}

	:global(.animation-delay-2000) {
		animation-delay: 2s;
	}

	:global(.animation-delay-4000) {
		animation-delay: 4s;
	}

	:global(.animate-spin-slow) {
		animation: spin-slow 20s linear infinite;
	}

	:global(.animate-spin-slow-reverse) {
		animation: spin-slow-reverse 15s linear infinite;
	}
</style>
