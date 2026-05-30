<script lang="ts">
	type Project = {
		id: number;
		title: string;
		category: string;
		categoryColor: string;
		description: string;
		tags: string[];
		hardware?: string[];
		model?: string[];
		icon: string;
		accent: string;
	};

	const projects: Project[] = [
		{
			id: 1,
			title: 'Smart Ndelik 5.0',
			category: 'AI & Mobile IoT',
			categoryColor: 'emerald',
			description:
				'Sistem deteksi biji kopi secara real-time. Menggunakan YOLOv5 untuk klasifikasi, protokol MQTT untuk transmisi data cepat, dan React Native untuk antarmuka pemantauan seluler.',
			tags: ['Real-time Detection', 'MQTT', 'React Native'],
			hardware: ['Raspberry Pi'],
			model: ['YOLOv5'],
			icon: '☕',
			accent: 'emerald'
		},
		{
			id: 2,
			title: 'Smart Pingpong',
			category: 'Edge Computing & CV',
			categoryColor: 'blue',
			description:
				'Sistem pemantauan lintasan bola dan skor otomatis. Terdiri dari 4 unit Raspberry Pi 3 yang terhubung secara multi-node, memproses aliran video menggunakan YOLOv8.',
			tags: ['Multi-node', 'Video Stream', 'Auto Scoring'],
			hardware: ['4× Raspberry Pi 3'],
			model: ['YOLOv8'],
			icon: '🏓',
			accent: 'blue'
		},
		{
			id: 3,
			title: 'Smart Lighting Telegram',
			category: 'IoT & Automation',
			categoryColor: 'teal',
			description:
				'Sistem pencahayaan cerdas menggunakan ESP32. Mendukung kontrol manual via bot Telegram dan mode otomatis merespons cahaya sekitar menggunakan komponen LDR mentah dengan resistor 1k Ohm.',
			tags: ['ESP32', 'Telegram Bot', 'LDR Sensor'],
			hardware: ['ESP32', 'LDR + 1kΩ'],
			icon: '💡',
			accent: 'teal'
		},
		{
			id: 4,
			title: 'Mulyo Basuki',
			category: '2D Game Development',
			categoryColor: 'purple',
			description:
				'"Mulai Yok Berantas Korupsi" — game pertarungan 2D yang dibangun menggunakan TurboWarp. Menampilkan mekanik tembak (left-click) dan desain karakter unik bertema anti-korupsi.',
			tags: ['TurboWarp', '2D Fighter', 'Educational'],
			icon: '🎮',
			accent: 'purple'
		},
		{
			id: 5,
			title: 'Greenova Mobile',
			category: 'IoT Dashboard',
			categoryColor: 'green',
			description:
				'Aplikasi Android untuk memantau lingkungan budidaya maggot secara real-time menggunakan integrasi sensor perangkat keras dan basis data Firebase Firestore.',
			tags: ['Android', 'Firebase Firestore', 'Real-time'],
			hardware: ['Hardware Sensors'],
			icon: '🌿',
			accent: 'green'
		},
		{
			id: 6,
			title: '360 Virtual Tour School',
			category: 'Web & Multimedia',
			categoryColor: 'orange',
			description:
				'Platform tur virtual berbasis web interaktif menggunakan fotografi panorama 360 derajat. Memungkinkan navigasi imersif antar ruangan sekolah.',
			tags: ['360° Photography', 'Interactive Web', 'Panorama'],
			icon: '🌐',
			accent: 'orange'
		}
	];

	const categoryBadgeMap: Record<string, string> = {
		emerald: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
		blue: 'border-blue-500/40 bg-blue-500/10 text-blue-400',
		teal: 'border-teal-500/40 bg-teal-500/10 text-teal-400',
		purple: 'border-purple-500/40 bg-purple-500/10 text-purple-400',
		green: 'border-green-500/40 bg-green-500/10 text-green-400',
		orange: 'border-orange-500/40 bg-orange-500/10 text-orange-400'
	};

	const accentGlowMap: Record<string, string> = {
		emerald: 'hover:border-emerald-500/50 hover:shadow-emerald-500/10',
		blue: 'hover:border-blue-500/50 hover:shadow-blue-500/10',
		teal: 'hover:border-teal-500/50 hover:shadow-teal-500/10',
		purple: 'hover:border-purple-500/50 hover:shadow-purple-500/10',
		green: 'hover:border-green-500/50 hover:shadow-green-500/10',
		orange: 'hover:border-orange-500/50 hover:shadow-orange-500/10'
	};

	const iconBgMap: Record<string, string> = {
		emerald: 'bg-emerald-500/10 border-emerald-500/20',
		blue: 'bg-blue-500/10 border-blue-500/20',
		teal: 'bg-teal-500/10 border-teal-500/20',
		purple: 'bg-purple-500/10 border-purple-500/20',
		green: 'bg-green-500/10 border-green-500/20',
		orange: 'bg-orange-500/10 border-orange-500/20'
	};
</script>

<section id="projects" class="relative mx-auto max-w-6xl px-6 py-24">
	<!-- Section header -->
	<div class="mb-16 text-center">
		<span class="mb-4 inline-block font-mono text-sm font-medium text-emerald-400">
			// featured_projects[]
		</span>
		<h2 class="text-4xl font-extrabold text-slate-50 md:text-5xl">
			Featured
			<span class="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
				Projects
			</span>
		</h2>
		<p class="mx-auto mt-4 max-w-xl text-slate-400">
			Proyek-proyek unggulan yang menggabungkan perangkat keras, kecerdasan buatan, dan
			pengembangan software.
		</p>
	</div>

	<!-- Projects grid -->
	<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
		{#each projects as project (project.id)}
			<article
				class="group flex cursor-default flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm transition-all duration-300 hover:shadow-xl {accentGlowMap[
					project.accent
				]}"
			>
				<!-- Card header with icon -->
				<div class="flex items-start gap-4 border-b border-slate-800/60 p-6">
					<div
						class="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border text-2xl {iconBgMap[
							project.accent
						]}"
					>
						{project.icon}
					</div>
					<div class="min-w-0 flex-1">
						<h3
							class="truncate text-lg font-bold text-slate-100 transition-colors duration-200 group-hover:text-white"
						>
							{project.title}
						</h3>
						<!-- Category badge -->
						<span
							class="mt-1 inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium {categoryBadgeMap[
								project.categoryColor
							]}"
						>
							{project.category}
						</span>
					</div>
				</div>

				<!-- Card body -->
				<div class="flex flex-1 flex-col gap-4 p-6">
					<!-- Description -->
					<p class="flex-1 text-sm leading-relaxed text-slate-400">
						{project.description}
					</p>

					<!-- Hardware / Model chips -->
					{#if project.hardware || project.model}
						<div class="flex flex-wrap gap-2">
							{#if project.hardware}
								{#each project.hardware as hw}
									<span
										class="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-xs text-amber-400"
									>
										<svg class="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
											<path
												d="M13 7H7v6h6V7z"
											/>
											<path
												fill-rule="evenodd"
												d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2z"
												clip-rule="evenodd"
											/>
										</svg>
										{hw}
									</span>
								{/each}
							{/if}
							{#if project.model}
								{#each project.model as m}
									<span
										class="inline-flex items-center gap-1 rounded-md border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 font-mono text-xs text-violet-400"
									>
										🧠 {m}
									</span>
								{/each}
							{/if}
						</div>
					{/if}

					<!-- Tags -->
					<div class="flex flex-wrap gap-1.5 border-t border-slate-800 pt-4">
						{#each project.tags as tag}
							<span class="rounded-md bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
								{tag}
							</span>
						{/each}
					</div>
				</div>
			</article>
		{/each}
	</div>
</section>
