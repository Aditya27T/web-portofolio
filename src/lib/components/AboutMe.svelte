<script lang="ts">
	import { reveal } from '$lib/motion/reveal';
	import SystemFlow from './SystemFlow.svelte';
</script>

<section id="about" class="wrap border-t border-line py-16 md:py-24">
	<div class="grid gap-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-16">
		<div class="md:sticky md:top-28 md:self-start" use:reveal>
			<p class="kicker">Profil</p>
		</div>

		<div>
			<h2 class="h2 max-w-[22ch] text-balance" use:reveal>Perangkat, backend, dan model vision.</h2>

			<div
				class="measure mt-6 space-y-4 text-[16px] leading-relaxed text-sub"
				use:reveal={{ delay: 70 }}
			>
				<p>
					Saya Aditya Eka Rahmadani, mahasiswa S1 Pendidikan Teknik Informatika di Universitas
					Negeri Malang. Fokus saya ada di backend, perangkat IoT, dan model computer vision yang
					berjalan di perangkat tepi.
				</p>
				<p>
					Sebagai Backend Developer magang di DBT Telkom, saya membangun REST API beserta alur data,
					autentikasi, dan otorisasi. Di IPESG saya mengerjakan riset AI dan IoT, termasuk Smart
					Ndelik dan Smart Pingpong yang memproses video real-time di beberapa node Raspberry Pi.
				</p>
			</div>

			<div class="mt-9" use:reveal={{ delay: 100 }}>
				<SystemFlow />
				<p class="mt-3 max-w-[60ch] text-[13px] leading-relaxed text-sub">
					Urutan yang sama saya pakai di beberapa proyek: data dari perangkat diolah di backend,
					lalu dipakai model atau antarmuka.
				</p>
			</div>

			<dl
				class="mt-12 grid gap-x-10 gap-y-8 border-t border-line pt-8 sm:grid-cols-2"
				use:reveal={{ delay: 120 }}
			>
				<div>
					<dt class="text-[13px] text-sub">Pendidikan</dt>
					<dd class="mt-2 space-y-2 text-[15px]">
						<p>
							<span class="font-medium">Universitas Negeri Malang</span><br />
							<span class="text-sub">S1 Pendidikan Teknik Informatika, 2023 sampai sekarang</span>
						</p>
						<p>
							<span class="font-medium">SMK Telkom Purwokerto</span><br />
							<span class="text-sub">Rekayasa Perangkat Lunak, lulus 2023</span>
						</p>
					</dd>
				</div>
				<div>
					<dt class="text-[13px] text-sub">Pengalaman</dt>
					<dd class="mt-2 space-y-2 text-[15px]">
						<p>
							<span class="font-medium">DBT Telkom</span><br />
							<span class="text-sub">Backend Developer, magang</span>
						</p>
						<p>
							<span class="font-medium">IPESG</span><br />
							<span class="text-sub">Riset AI dan IoT</span>
						</p>
					</dd>
				</div>
				<div class="sm:col-span-2">
					<dt class="text-[13px] text-sub">Sedang dipelajari</dt>
					<dd class="mt-2 text-[15px]">
						Arsitektur sistem untuk skala besar, Docker dan Kubernetes, serta NestJS.
					</dd>
				</div>
			</dl>

			<ul
				class="about-links mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]"
				use:reveal={{ delay: 160 }}
			>
				<li>
					<a
						href="https://github.com/Aditya27T"
						target="_blank"
						rel="noopener noreferrer"
						class="link"
					>
						Profil GitHub
					</a>
				</li>
				<li>
					<a
						href="https://linkedin.com/in/aditya-eka-rahmadani"
						target="_blank"
						rel="noopener noreferrer"
						class="link"
					>
						LinkedIn
					</a>
				</li>
				<li>
					<a href="mailto:aditya.eka.2305336@students.um.ac.id" class="link">Email</a>
				</li>
			</ul>
		</div>
	</div>
</section>

<style>
	@media (pointer: coarse) {
		.about-links {
			row-gap: 0;
		}

		.about-links a {
			display: inline-flex;
			align-items: center;
			min-width: 44px;
			min-height: 44px;
		}
	}
</style>
