export type Project = {
	id: number;
	title: string;
	category: string;
	field: 'AI & Vision' | 'IoT' | 'Mobile & Web' | 'Game';
	description: string;
	tags: string[];
	hardware?: string[];
	model?: string[];
};

export const projects: Project[] = [
	{
		id: 1,
		title: 'Smart Ndelik 5.0',
		category: 'AI & Mobile IoT',
		field: 'AI & Vision',
		description:
			'Deteksi biji kopi secara real-time dengan YOLOv5. Hasil deteksi dikirim lewat MQTT ke aplikasi pemantauan React Native.',
		tags: ['Real-time Detection', 'MQTT', 'React Native'],
		hardware: ['Raspberry Pi'],
		model: ['YOLOv5']
	},
	{
		id: 2,
		title: 'Smart Pingpong',
		category: 'Edge Computing & CV',
		field: 'AI & Vision',
		description:
			'Pemantauan lintasan bola dan skor otomatis di empat node Raspberry Pi. Aliran video diproses dengan YOLOv8.',
		tags: ['Multi-node', 'Video Stream', 'Auto Scoring'],
		hardware: ['4× Raspberry Pi'],
		model: ['YOLOv8']
	},
	{
		id: 3,
		title: 'Smart Lighting Telegram',
		category: 'IoT & Automation',
		field: 'IoT',
		description:
			'Lampu cerdas berbasis ESP32. Bisa dikontrol manual lewat bot Telegram, atau otomatis mengikuti cahaya sekitar dari sensor LDR dan resistor 1k ohm.',
		tags: ['ESP32', 'Telegram Bot', 'LDR Sensor'],
		hardware: ['ESP32', 'LDR + 1kΩ']
	},
	{
		id: 4,
		title: 'Mulyo Basuki',
		category: '2D Game Development',
		field: 'Game',
		description:
			'"Mulai Yok Berantas Korupsi", game tembak 2D bertema anti-korupsi yang dibuat dengan TurboWarp. Kontrol menembak memakai klik kiri mouse.',
		tags: ['TurboWarp', '2D Fighter', 'Educational']
	},
	{
		id: 5,
		title: 'Greenova Mobile',
		category: 'IoT Dashboard',
		field: 'IoT',
		description:
			'Aplikasi Android untuk memantau lingkungan budidaya maggot secara real-time. Data sensor dikirim ke Firebase Firestore.',
		tags: ['Android', 'Firebase Firestore', 'Real-time'],
		hardware: ['Hardware Sensors']
	},
	{
		id: 6,
		title: 'EazyPyz',
		category: 'Educational Web App',
		field: 'Mobile & Web',
		description:
			'Media pembelajaran Python berbasis web dengan blok kode yang disusun lewat drag-and-drop.',
		tags: ['Laravel', 'Inertia.js', 'React', 'Python']
	}
];
