<script lang="ts">
	// Hero Section - no reactive state needed for static data
</script>

<section
	id="hero"
	class="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center overflow-hidden px-6 py-24 md:flex-row md:gap-16"
>
	<!-- Animated background blobs -->
	<div
		class="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
		aria-hidden="true"
	>
		<div
			class="animate-blob absolute -left-32 top-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl filter"
		></div>
		<div
			class="animate-blob animation-delay-2000 absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl filter"
		></div>
		<div
			class="animate-blob animation-delay-4000 absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-500/10 blur-3xl filter"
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
		<h1 class="text-5xl font-extrabold leading-tight tracking-tight text-slate-50 md:text-6xl lg:text-7xl">
			Software &amp;
			<span
				class="bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-400 bg-clip-text text-transparent"
			>
				IoT Developer
			</span>
		</h1>

		<!-- Sub-headline -->
		<p class="max-w-xl text-lg text-slate-400 md:text-xl">
			Fokus pada pengembangan sistem terintegrasi, mulai dari arsitektur backend, otomasi
			perangkat keras, hingga implementasi model
			<span class="font-semibold text-slate-300">Computer Vision</span>.
		</p>

		<!-- About text -->
		<p class="max-w-xl text-sm leading-relaxed text-slate-500">
			Mahasiswa <span class="text-slate-400">Pendidikan Teknik Informatika</span> di
			<span class="text-emerald-400">Universitas Negeri Malang</span>. Memiliki latar belakang kuat
			sebagai Backend Developer dengan pengalaman merancang sistem dari tingkat
			mikrokontroler hingga antarmuka lintas platform (Cross-platform Mobile &amp; Web).
		</p>

		<!-- CTA Buttons -->
		<div class="mt-2 flex flex-wrap justify-center gap-4 md:justify-start">
			<a
				href="#projects"
				class="group inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-900 transition-all duration-300 hover:bg-emerald-400 hover:shadow-lg hover:shadow-emerald-500/25"
			>
				Lihat Proyek
				<svg
					class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M17 8l4 4m0 0l-4 4m4-4H3"
					/>
				</svg>
			</a>
			<a
				href="#contact"
				class="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-6 py-3 font-semibold text-slate-300 transition-all duration-300 hover:border-slate-500 hover:text-slate-100"
			>
				Hubungi Saya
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
			class="absolute h-72 w-72 animate-spin-slow rounded-full border border-dashed border-emerald-500/30"
		></div>
		<div
			class="absolute h-56 w-56 animate-spin-slow-reverse rounded-full border border-dotted border-blue-500/20"
		></div>

		<!-- Avatar container -->
		<div
			class="relative h-52 w-52 overflow-hidden rounded-full border-2 border-emerald-500/50 bg-gradient-to-br from-slate-800 to-slate-900 shadow-2xl shadow-emerald-500/20"
		>
			<!-- SVG Illustration placeholder -->
			<svg
				viewBox="0 0 200 200"
				xmlns="http://www.w3.org/2000/svg"
				class="h-full w-full"
			>
				<!-- Background gradient -->
				<defs>
					<linearGradient id="avatarBg" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" style="stop-color:#0f172a;stop-opacity:1" />
						<stop offset="100%" style="stop-color:#1e293b;stop-opacity:1" />
					</linearGradient>
					<linearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset="0%" style="stop-color:#34d399;stop-opacity:1" />
						<stop offset="100%" style="stop-color:#10b981;stop-opacity:1" />
					</linearGradient>
				</defs>
				<rect width="200" height="200" fill="url(#avatarBg)" />
				<!-- Circuit pattern decoration -->
				<circle cx="100" cy="75" r="35" fill="url(#emeraldGrad)" opacity="0.15" />
				<!-- Head silhouette -->
				<circle cx="100" cy="72" r="32" fill="#334155" />
				<!-- Body silhouette -->
				<ellipse cx="100" cy="155" rx="45" ry="35" fill="#334155" />
				<!-- Face features -->
				<circle cx="100" cy="72" r="28" fill="#475569" />
				<!-- Eyes -->
				<circle cx="90" cy="68" r="4" fill="#34d399" />
				<circle cx="110" cy="68" r="4" fill="#34d399" />
				<!-- Smile -->
				<path
					d="M 88 80 Q 100 90 112 80"
					stroke="#34d399"
					stroke-width="2.5"
					fill="none"
					stroke-linecap="round"
				/>
				<!-- Code bracket decorations -->
				<text
					x="16"
					y="108"
					font-family="monospace"
					font-size="22"
					fill="#34d399"
					opacity="0.5"
				>&lt;/&gt;</text>
				<!-- IoT dots -->
				<circle cx="22" cy="40" r="3" fill="#60a5fa" opacity="0.7" />
				<circle cx="178" cy="40" r="3" fill="#60a5fa" opacity="0.7" />
				<circle cx="22" cy="160" r="3" fill="#34d399" opacity="0.7" />
				<circle cx="178" cy="160" r="3" fill="#34d399" opacity="0.7" />
			</svg>
		</div>

		<!-- Floating tech badges -->
		<div
			class="absolute -right-4 top-4 rounded-lg border border-slate-700 bg-slate-800/90 px-3 py-1.5 shadow-lg backdrop-blur-sm"
		>
			<span class="font-mono text-xs text-blue-400">ESP32</span>
		</div>
		<div
			class="absolute -left-4 bottom-8 rounded-lg border border-slate-700 bg-slate-800/90 px-3 py-1.5 shadow-lg backdrop-blur-sm"
		>
			<span class="font-mono text-xs text-emerald-400">YOLOv8</span>
		</div>
		<div
			class="absolute -left-2 top-10 rounded-lg border border-slate-700 bg-slate-800/90 px-3 py-1.5 shadow-lg backdrop-blur-sm"
		>
			<span class="font-mono text-xs text-teal-400">Flutter</span>
		</div>
	</div>

	<!-- Scroll indicator -->
	<div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
		<svg
			class="h-6 w-6 text-slate-600"
			fill="none"
			stroke="currentColor"
			viewBox="0 0 24 24"
		>
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M19 9l-7 7-7-7"
			/>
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
