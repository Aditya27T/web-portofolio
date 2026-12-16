<script lang="ts">
	import { reveal } from '$lib/motion/reveal';

	type Skill = {
		name: string;
		level: number;
		icon: string;
	};

	type Category = {
		title: string;
		skills: Skill[];
	};

	const categories: Category[] = [
		{
			title: 'Backend & Web',
			skills: [
				{ name: 'Laravel', level: 5, icon: 'https://cdn.simpleicons.org/laravel' },
				{ name: 'Express.js', level: 4, icon: 'https://cdn.simpleicons.org/express' },
				{ name: 'Node.js', level: 4, icon: 'https://cdn.simpleicons.org/nodedotjs' }
			]
		},
		{
			title: 'Mobile Development',
			skills: [
				{ name: 'Flutter', level: 4, icon: 'https://cdn.simpleicons.org/flutter' },
				{ name: 'React Native', level: 3, icon: 'https://cdn.simpleicons.org/react' }
			]
		},
		{
			title: 'AI & Computer Vision',
			skills: [
				{ name: 'YOLOv5', level: 4, icon: 'https://cdn.simpleicons.org/python' },
				{ name: 'YOLOv8', level: 4, icon: 'https://cdn.simpleicons.org/python' },
				{ name: 'Object Tracking', level: 3, icon: 'https://cdn.simpleicons.org/python' }
			]
		},
		{
			title: 'IoT & Hardware',
			skills: [
				{ name: 'Raspberry Pi', level: 5, icon: 'https://cdn.simpleicons.org/raspberrypi' },
				{ name: 'ESP32', level: 3, icon: 'https://cdn.simpleicons.org/espressif' },
				{ name: 'MQTT', level: 4, icon: 'https://cdn.simpleicons.org/mqtt' },
				{
					name: 'Sensors & Actuators',
					level: 4,
					icon: 'https://cdn.simpleicons.org/stmicroelectronics'
				}
			]
		},
		{
			title: 'OS & DevOps',
			skills: [
				{ name: 'Linux (Ubuntu)', level: 4, icon: 'https://cdn.simpleicons.org/ubuntu' },
				{ name: 'Git', level: 5, icon: 'https://cdn.simpleicons.org/git' },
				{
					name: 'GitHub Actions',
					level: 3,
					icon: 'https://cdn.simpleicons.org/githubactions'
				}
			]
		}
	];
</script>

<section class="wrap border-t border-line py-16 md:py-24">
	<div class="grid gap-5 md:grid-cols-[minmax(0,1fr)_320px] md:items-end md:gap-10" use:reveal>
		<div>
			<p class="kicker">Perangkat &amp; keahlian</p>
			<h1 class="h2 mt-4 max-w-[20ch]">Alat yang saya pakai di proyek.</h1>
		</div>
		<p class="text-[15px] leading-relaxed text-sub md:justify-self-end">
			Daftar ini berasal dari proyek yang saya kerjakan, dari mikrokontroler sampai backend dan
			model vision.
		</p>
	</div>

	<div class="mt-12 border-t border-line">
		{#each categories as category, i (category.title)}
			<section
				class="grid gap-5 border-b border-line py-8 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12"
			>
				<div use:reveal={{ delay: i * 40 }}>
					<h2 class="h3">{category.title}</h2>
					<p class="num mt-2">{category.skills.length} keahlian</p>
				</div>

				<ul class="grid gap-x-10 gap-y-5 lg:grid-cols-2">
					{#each category.skills as skill, j (skill.name)}
						<li class="skill-item" use:reveal={{ delay: j * 55 }}>
							<div class="flex items-center justify-between gap-4">
								<span class="flex items-center gap-2.5">
									<img
										class="logo-mark h-[18px] w-[18px] object-contain"
										src={skill.icon}
										alt=""
										width="18"
										height="18"
										loading="lazy"
									/>
									<span class="text-[15px] font-medium">{skill.name}</span>
								</span>
								<span class="num">{skill.level}/5</span>
							</div>
							<div class="meter mt-2.5" aria-hidden="true">
								<span style="width: {skill.level * 20}%"></span>
							</div>
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>

	<p class="mt-6 max-w-[60ch] text-[13px] leading-relaxed text-sub">
		Skala 1 sampai 5 adalah penilaian pribadi berdasarkan proyek yang sudah dikerjakan, bukan
		sertifikasi.
	</p>
</section>

<style>
	.logo-mark {
		filter: grayscale(1);
		opacity: 0.62;
	}

	li:hover .logo-mark {
		filter: none;
		opacity: 1;
	}

	@media (prefers-reduced-motion: no-preference) {
		.logo-mark {
			transition:
				filter 0.25s var(--ease-soft),
				opacity 0.25s var(--ease-soft);
		}

		.skill-item {
			transition: transform 0.25s var(--ease-soft);
		}

		@media (hover: hover) {
			.skill-item:hover {
				transform: translateX(5px);
			}
		}
	}
</style>
