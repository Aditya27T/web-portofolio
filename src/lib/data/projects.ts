export type Project = {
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
	imageUrl?: string; // Tempat menaruh link gambar, misal: '/images/smart-ndelik.webp'
};

export const projects: Project[] = [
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
		icon: 'https://cdn.simpleicons.org/react',
		accent: 'emerald',
		imageUrl: '' // TODO: Isi dengan path gambar Anda
	},
	{
		id: 2,
		title: 'Smart Pingpong',
		category: 'Edge Computing & CV',
		categoryColor: 'blue',
		description:
			'Sistem pemantauan lintasan bola dan skor otomatis. Terdiri dari 4 unit Raspberry Pi yang terhubung secara multi-node, memproses aliran video menggunakan YOLOv8.',
		tags: ['Multi-node', 'Video Stream', 'Auto Scoring'],
		hardware: ['4× Raspberry Pi'],
		model: ['YOLOv8'],
		icon: 'https://cdn.simpleicons.org/raspberrypi',
		accent: 'blue',
		imageUrl: ''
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
		icon: 'https://cdn.simpleicons.org/telegram',
		accent: 'teal',
		imageUrl: ''
	},
	{
		id: 4,
		title: 'Mulyo Basuki',
		category: '2D Game Development',
		categoryColor: 'purple',
		description:
			'"Mulai Yok Berantas Korupsi" — game pertarungan 2D yang dibangun menggunakan TurboWarp. Menampilkan mekanik tembak (left-click) dan desain karakter unik bertema anti-korupsi.',
		tags: ['TurboWarp', '2D Fighter', 'Educational'],
		icon: 'https://cdn.simpleicons.org/scratch',
		accent: 'purple',
		imageUrl: ''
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
		icon: 'https://cdn.simpleicons.org/android',
		accent: 'green',
		imageUrl: ''
	},
	{
		id: 6,
		title: 'EazyPyz',
		category: 'Educational Web App',
		categoryColor: 'orange',
		description:
			'Sebuah media pembelajaran Python berbasis website dengan mengandalkan interaksi drag drop block code.',
		tags: ['Laravel', 'Inertia.js', 'React', 'Python'],
		icon: 'https://cdn.simpleicons.org/python',
		accent: 'orange',
		imageUrl: ''
	}
];
