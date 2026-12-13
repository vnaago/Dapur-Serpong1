# Dapur Serpong

Dapur Serpong merupakan proyek aplikasi pemesanan makanan yang dirancang untuk memudahkan pelanggan dalam memilih layanan, menemukan restoran, melihat menu, dan melakukan pemesanan.

Aplikasi ini dikembangkan menggunakan React, TypeScript, dan Vite.

## 1. Instalasi dan Menjalankan Aplikasi

### Persyaratan
- Node.js
- npm
- Browser modern seperti Google Chrome, Mozilla Firefox, atau Microsoft Edge.

### Langkah-langkah
1. Download repository melalui GitHub dengan memilih Code → Download ZIP.
2. Ekstrak file ZIP.
3. Buka folder project melalui terminal atau VS Code.
4. Jalankan perintah berikut di terminal:
   
   ```bash
   npm install
   ```
untuk install dependencies.
   
5. Jalankan aplikasi dalam mode development:

   ```bash
   npm run dev
   ```

6. Buka alamat lokal yang ditampilkan di terminal, biasanya:

   ```text
   http://localhost:5173
   ```

## 2. Struktur Folder

```text
Dapur-Serpong/
├── public/
│   └── assets/
│       ├── *.svg
│       └── *.png
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```

Keterangan:

- `public/assets/` : Menyimpan gambar, ikon, dan aset visual aplikasi.
- `src/App.tsx` : Komponen utama aplikasi React.
- `src/main.tsx` : Entry point untuk menjalankan aplikasi React.
- `src/index.css` : Mengatur styling dan tampilan aplikasi.
- `index.html` : Halaman HTML utama.
- `package.json` : Menyimpan informasi proyek, dependencies, dan konfigurasi scripts.
- `README.md` : Dokumentasi proyek.

## 3. Menjalankan Test

Saat ini repository belum dilengkapi dengan framework atau test runner untuk pengujian otomatis.

Pemeriksaan dasar dapat dilakukan dengan menjalankan aplikasi dalam mode development:

```bash
npm run dev
```

Selanjutnya, buka aplikasi melalui browser dan periksa apakah halaman dapat ditampilkan serta komponen yang tersedia dapat berjalan.


## 4. Catatan Pengembangan dan Prototype

**Penting:** Source code yang tersedia pada repository ini masih dalam tahap pengembangan dan belum sepenuhnya sesuai dengan rancangan prototype final.

Untuk melihat rancangan prototype final yang telah disesuaikan dengan alur dan desain aplikasi yang direncanakan, silakan kunjungi tautan Figma berikut dan masuk ke mode preview.

 https://www.figma.com/proto/cRCapKy7g6CP2kMQ137VBV/dpr-serpong?node-id=0-1&p=f&t=QeKw3Qzpfr95Gg81-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2&show-proto-sidebar=1

Prototype Figma tersebut menjadi acuan tampilan dan alur aplikasi yang dituju.
