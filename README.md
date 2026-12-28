# Artisan Slice kitchen

Website interaktif berisi game merakit pizza, dibuat dengan [Vite](https://vite.dev) dan JavaScript biasa (tanpa framework).

## Jalankan di komputer

Butuh [Node.js](https://nodejs.org) versi LTS terbaru.

1. Buka folder ini di VS Code (**File → Open Folder**).
2. Buka terminal (**Terminal → New Terminal**), lalu ketik:

```bash
npm install
npm run dev
```

3. Buka alamat yang muncul, biasanya `http://localhost:5173`. Halaman berubah sendiri setiap kali file disimpan.

> Di Windows, kalau muncul pesan "running scripts is disabled", klik panah di samping tombol **+** di panel terminal dan pilih **Command Prompt**.

> Jangan membuka `index.html` dengan klik dua kali. Situsnya harus dijalankan lewat `npm run dev`.

## Deploy ke Vercel

### Cara 1: langsung dari terminal VS Code

```bash
npm install -g vercel@latest
vercel login
vercel
```

Terima semua jawaban bawaan. Vercel mengenali Vite sendiri (build `npm run build`, hasil di `dist`). Deploy pertama langsung menjadi versi produksi. Setelah mengubah sesuatu, perbarui situsnya dengan:

```bash
vercel --prod
```

### Cara 2: lewat GitHub (deploy otomatis setiap push)

1. Di VS Code, buka **Source Control** lalu pilih **Publish to GitHub**.
2. Buka <https://vercel.com/new>, hubungkan GitHub, pilih repo ini, lalu klik **Deploy**.
3. Setelah itu, setiap push ke branch utama memperbarui situsnya.

## Yang diubah di mana

| Ingin mengubah | File |
|---|---|
| Menu, harga, bahan, pelanggan, teks prinsip desain | `src/data.js` |
| Judul dan teks beranda, footer | `index.html` |
| Warna, font, tata letak | `src/style.css` (warna ada di baris pertama) |
| Aturan penilaian | `src/rules.js` |
| Alur game, waktu, kecepatan oven | `src/game.js` |
| Kartu menu dan filter di beranda | `src/site.js` |
| Ilustrasi pizza, pelanggan, oven | `src/art.js` |
| Suara | `src/sound.js` |

Setelah menambah pesanan atau pizza di `src/data.js`, jalankan `npm test` untuk memastikan semua pesanan masih bisa diselesaikan.

## Catatan

- Skor terbaik disimpan di browser masing-masing pemain, tidak dibagikan antarpemain.
- Foto pizza ada di `public/photos` (`nama.webp` untuk pizza besar di beranda, `nama-small.webp` untuk kartu menu). Untuk mengganti foto, timpa kedua file dengan nama yang sama.
- Font dimuat dari Google Fonts, jadi butuh internet.
- Foto pizza dibuat dengan AI. Ilustrasi, teks, dan kode dibuat dengan bantuan Claude (keduanya disebut di footer).
