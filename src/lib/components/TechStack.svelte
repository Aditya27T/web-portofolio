<script lang="ts">
	type Skill = {
		name: string;
		level: number; // 1-5
		icon: string;
		color: string;
	};

	type Category = {
		title: string;
		icon: string;
		accent: string;
		skills: Skill[];
	};

	const categories: Category[] = [
		{
			title: 'Backend & Web',
			icon: 'https://cdn.simpleicons.org/nodedotjs',
			accent: 'emerald',
			skills: [
				{ name: 'Laravel', level: 5, icon: 'https://cdn.simpleicons.org/laravel', color: 'text-red-400' },
				{ name: 'Express.js', level: 4, icon: 'https://cdn.simpleicons.org/express', color: 'text-green-400' },
				{ name: 'Node.js', level: 4, icon: 'https://cdn.simpleicons.org/nodedotjs', color: 'text-green-500' }
			]
		},
		{
			title: 'Mobile Development',
			icon: 'https://cdn.simpleicons.org/android',
			accent: 'blue',
			skills: [
				{ name: 'Flutter', level: 4, icon: 'https://cdn.simpleicons.org/flutter', color: 'text-blue-400' },
				{ name: 'React Native', level: 3, icon: 'https://cdn.simpleicons.org/react', color: 'text-cyan-400' }
			]
		},
		{
			title: 'AI & Computer Vision',
			icon: 'https://cdn.simpleicons.org/opencv',
			accent: 'purple',
			skills: [
				{ name: 'YOLOv5', level: 4, icon: 'https://cdn.simpleicons.org/python', color: 'text-purple-400' },
				{ name: 'YOLOv8', level: 4, icon: 'https://cdn.simpleicons.org/python', color: 'text-violet-400' },
				{ name: 'Object Tracking', level: 3, icon: 'https://cdn.simpleicons.org/python', color: 'text-fuchsia-400' }
			]
		},
		{
			title: 'IoT & Hardware',
			icon: 'https://cdn.simpleicons.org/arduino',
			accent: 'teal',
			skills: [
				{ name: 'Raspberry Pi', level: 5, icon: 'https://cdn.simpleicons.org/raspberrypi', color: 'text-red-400' },
				{ name: 'ESP32', level: 3, icon: 'https://cdn.simpleicons.org/espressif', color: 'text-amber-400' },
				{ name: 'MQTT', level: 4, icon: 'https://cdn.simpleicons.org/mqtt', color: 'text-orange-400' },
				{ name: 'Sensors & Actuators', level: 4, icon: 'https://cdn.simpleicons.org/stmicroelectronics', color: 'text-yellow-400' }
			]
		},
		{
			title: 'OS & DevOps',
			icon: 'https://cdn.simpleicons.org/linux',
			accent: 'slate',
			skills: [
				{ name: 'Linux (Ubuntu)', level: 4, icon: 'https://cdn.simpleicons.org/ubuntu', color: 'text-orange-300' },
				{ name: 'Git', level: 5, icon: 'https://cdn.simpleicons.org/git', color: 'text-slate-300' },
				{ name: 'GitHub Actions', level: 3, icon: 'https://cdn.simpleicons.org/githubactions', color: 'text-slate-400' }
			]
		}
	];

	const accentMap: Record<string, string> = {
		emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
		blue: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
		purple: 'border-purple-500/30 bg-purple-500/10 text-purple-400',
		teal: 'border-teal-500/30 bg-teal-500/10 text-teal-400',
		slate: 'border-slate-500/30 bg-slate-500/10 text-slate-400'
	};

	const levelBarMap: Record<string, string> = {
		emerald: 'bg-emerald-400',
		blue: 'bg-blue-400',
		purple: 'bg-purple-400',
		teal: 'bg-teal-400',
		slate: 'bg-slate-400'
	};

	function getBarWidth(level: number): string {
		return `${(level / 5) * 100}%`;
	}
</script>

<section id="skills" class="relative mx-auto max-w-6xl px-6 py-24">
	<!-- Section header -->
	<div class="mb-16 text-center">
		<span class="mb-4 inline-block font-mono text-sm font-medium text-emerald-400">
			// tech_stack.json
		</span>
		<h1 class="text-4xl font-extrabold text-slate-50 md:text-5xl">
			Tech Stack &amp;
			<span class="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">
				Skills Matrix
			</span>
		</h1>
		<p class="mx-auto mt-4 max-w-xl text-slate-400">
			Keahlian yang dibangun melalui proyek nyata — dari mikrokontroler hingga cloud.
		</p>
	</div>

	<!-- Skills grid -->
	<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
		{#each categories as category}
			<div
				class="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-slate-700 hover:bg-slate-800/60 hover:shadow-lg"
			>
				<!-- Category header -->
				<div class="mb-5 flex items-center gap-3">
					<span
						class="flex h-10 w-10 items-center justify-center rounded-xl border {accentMap[
							category.accent
						]} text-lg"
					>
						<img src={category.icon} alt="{category.title} icon" class="h-6 w-6 object-contain" />
					</span>
					<h3 class="font-semibold text-slate-200">{category.title}</h3>
				</div>

				<!-- Skills list -->
				<div class="flex flex-col gap-4">
					{#each category.skills as skill}
						<div>
							<div class="mb-1.5 flex items-center justify-between">
								<span class="flex items-center gap-2 font-mono text-sm {skill.color}">
									<img src={skill.icon} alt="{skill.name} icon" class="h-4 w-4 object-contain" />
									{skill.name}
								</span>
								<div class="flex gap-0.5">
									{#each Array(5) as _, i}
										<div
											class="h-1.5 w-1.5 rounded-full {i < skill.level
												? levelBarMap[category.accent]
												: 'bg-slate-700'}"
										></div>
									{/each}
								</div>
							</div>
							<!-- Progress bar -->
							<div class="h-1 w-full overflow-hidden rounded-full bg-slate-800">
								<div
									class="h-full rounded-full {levelBarMap[
										category.accent
									]} transition-all duration-700"
									style="width: {getBarWidth(skill.level)}"
								></div>
							</div>
						</div>
					{/each}
				</div>

				<!-- Decorative glow on hover -->
				<div
					class="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
					aria-hidden="true"
				>
					<div
						class="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/5 to-blue-500/5"
					></div>
				</div>
			</div>
		{/each}
	</div>

	<!-- Terminal-style summary bar -->
	<div
		class="mt-10 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/80 font-mono backdrop-blur-sm"
	>
		<div class="flex items-center gap-2 border-b border-slate-800 px-4 py-2.5">
			<div class="h-3 w-3 rounded-full bg-red-500/70"></div>
			<div class="h-3 w-3 rounded-full bg-yellow-500/70"></div>
			<div class="h-3 w-3 rounded-full bg-green-500/70"></div>
			<span class="ml-2 text-xs text-slate-600">terminal — aditya@portfolio:~</span>
		</div>
		<div class="p-4 text-sm">
			<p>
				<span class="text-emerald-400">aditya@portfolio</span><span class="text-slate-400">:</span
				><span class="text-blue-400">~</span><span class="text-slate-400">$</span>
				<span class="ml-1 text-slate-300">cat skills.json | grep "expertise"</span>
			</p>
			<p class="mt-2 text-slate-400">
				<span class="text-yellow-400">"expertise"</span>: [<span class="text-green-400"
					>"Backend Systems"</span
				>, <span class="text-green-400">"IoT Hardware"</span>,
				<span class="text-green-400">"Computer Vision"</span>,
				<span class="text-green-400">"Cross-platform Mobile"</span>]
			</p>
			<p class="mt-1 flex items-center gap-1 text-slate-500">
				<span class="inline-block h-3 w-0.5 animate-pulse bg-emerald-400"></span>
			</p>
		</div>
	</div>
</section>
