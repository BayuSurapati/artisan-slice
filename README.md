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

## Menyambungkan prototipe Figma

Semua tautan prototipe ada di `src/links.js`.

1. Buka file Figma, pilih frame awal, lalu klik **Present**.
2. Klik **Share prototype**, pilih **Anyone** supaya orang tanpa akun Figma bisa membukanya, lalu **Copy link**.
3. Tempel tautannya ke `main` di `src/links.js`.
4. Opsional: ulangi untuk tiap alur (jelajah, half and half, tracker) dan tempel ke `url` masing-masing, supaya alurnya bisa diklik langsung.

Di laptop, prototipe tampil di dalam bingkai ponsel pada halaman. Di HP, tombolnya membuka Figma supaya layarnya penuh.

## Yang diubah di mana

| Ingin mengubah | File |
|---|---|
| Menu, harga, bahan, pelanggan, teks prinsip desain | `src/data.js` |
| Tautan prototipe Figma dan teks alurnya | `src/links.js` |
| Judul dan teks beranda, footer | `index.html` |
| Warna, font, tata letak | `src/style.css` (warna ada di baris pertama) |
| Aturan penilaian | `src/rules.js` |
| Alur game, gerakan seret, kecepatan oven (`SPEED`), kesabaran pelanggan (`PATIENCE`) | `src/game.js` |
| Pizza berputar di beranda | `src/hero.js` |
| Kartu menu dan filter di beranda | `src/site.js` |
| Ilustrasi pizza, pelanggan, oven | `src/art.js` |
| Suara | `src/sound.js` |

Setelah menambah pesanan atau pizza di `src/data.js`, jalankan `npm test` untuk memastikan semua pesanan masih bisa diselesaikan.

## Catatan

- Skor terbaik disimpan di browser masing-masing pemain, tidak dibagikan antarpemain.
- Foto pizza: `public/photos/nama-small.webp` untuk kartu menu dan `public/photos/cut/nama.webp` untuk pizza berputar di beranda. Foto di `cut` berlatar transparan, 1400 x 1400, dengan pizza tepat di tengah. Pinggiran rotinya harus sama di semua foto, karena menu baru masuk potong demi potong saat pizza diputar.
- Pizza di beranda: geser atau ketuk untuk ganti menu. Pengaturannya di `src/hero.js`: `COMMIT` (seberapa jauh harus digeser) dan angka `5 * dt` (kecepatan putar pelan).
- Font dimuat dari Google Fonts, jadi butuh internet.
- Foto pizza dibuat dengan AI. Ilustrasi, teks, dan kode dibuat dengan bantuan Claude (keduanya disebut di footer).
