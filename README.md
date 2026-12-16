# Web Portfolio

Portofolio website pribadi yang dibangun menggunakan **SvelteKit**, **Tailwind CSS**, dan **Bun**.

## 🚀 Memulai (Getting Started)

### 1. Install Dependensi

Pastikan kamu telah menginstall [Bun](https://bun.sh). Jalankan perintah berikut untuk menginstall seluruh paket yang dibutuhkan:

```sh
bun install
```

### 2. Menjalankan Server Development

Untuk menjalankan server lokal dalam mode pengembangan:

```sh
bun dev

# atau langsung membuka otomatis di browser
bun dev -- --open
```

Buka [http://localhost:5173](http://localhost:5173) pada browsermu.

---

## 🛠️ Perintah Lainnya

| Perintah          | Deskripsi                                           |
| :---------------- | :-------------------------------------------------- |
| `bun dev`         | Menjalankan local development server                |
| `bun run build`   | Membuat static build produksi di folder `build/`    |
| `bun run preview` | Menjalankan preview lokal dari hasil build produksi |
| `bun run check`   | Menjalankan type checking dan diagnosa Svelte       |
| `bun run format`  | Memformat kode secara otomatis menggunakan Prettier |
| `bun run lint`    | Memeriksa format dan style kode                     |

---

## 📦 Deployment

Proyek ini telah dikonfigurasi dengan GitHub Actions ([`deploy.yml`](.github/workflows/deploy.yml)) untuk build dan deploy otomatis ke **GitHub Pages** setiap kali ada push ke branch `main`.
