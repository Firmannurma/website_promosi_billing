# INDEZ — Internetna Urang Pakenjeng

Website promosi resmi (landing page statis 1 halaman) untuk layanan internet WiFi rumah **INDEZ** di Kecamatan Pakenjeng, Kabupaten Garut. Dibangun menggunakan HTML5, Tailwind CSS (CDN), dan Vanilla JavaScript tanpa proses *build* sehingga ringan, responsif di HP, dan siap langsung di-deploy ke **Netlify**.

- **Website Utama:** [https://indezio.online](https://indezio.online)
- **Portal Billing / Login Pengelola:** [https://billing.indezio.online](https://billing.indezio.online)
- **Layanan Pelanggan & Pemasangan (WhatsApp):** `085224315551` (`https://wa.me/6285224315551`)
- **Cakupan Layanan:** Seluruh wilayah Kecamatan Pakenjeng, Garut

---

## Pilihan Paket Internet

Semua paket bersifat **True Unlimited** dan **Bebas FUP** (tanpa batas kuota dan tanpa penurunan kecepatan):

| Nama Paket | Kecepatan | Kuota | Harga | Rekomendasi Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| **Paket Rumahan** | 5 Mbps | Unlimited | Rp 100.000 /bln | WhatsApp, browsing, dan media sosial ringan |
| **Paket Keluarga** *(Favorit)* | 10 Mbps | Unlimited | Rp 150.000 /bln | YouTube HD, video call, Zoom, dan tugas sekolah |
| **Paket Lancar** | 20 Mbps | Unlimited | Rp 200.000 /bln | Ekstra cepat untuk streaming 4K dan gaming online |

---

## Struktur Folder

```text
website_promosi/
├── assets/
│   ├── brosur.jpeg       # Poster/brosur resmi daftar paket WiFi INDEZ
│   ├── favicon.svg       # Ikon tab browser (rasio 1:1)
│   ├── hero-banner.jpeg  # Gambar banner utama di bagian Hero
│   └── logo.svg          # Logo vektor INDEZ untuk navbar & footer
├── .gitignore            # Daftar file sementara/sistem yang diabaikan Git
├── config.js             # File konfigurasi pusat (brand, WA, paket, FAQ, sosmed)
├── index.html            # Halaman landing page lengkap (1 halaman)
├── netlify.toml          # Konfigurasi deploy statis Netlify (publish = ".")
└── README.md             # Dokumentasi proyek
```

---

## Cara Edit Konten Melalui `config.js`

Seluruh data dinamis diatur dari satu file [`config.js`](config.js) sehingga Anda tidak perlu mengedit HTML di `index.html`:

1. **Mengubah Nomor WhatsApp & Pesan Otomatis:**
   Edit bagian `whatsapp`:
   ```js
   whatsapp: {
     number: "6285224315551", // Format internasional (awalan 62, tanpa + atau spasi)
     display: "085224315551", // Format tampilan pada teks halaman
     navbarMessage: "...",
     heroMessage: "...",
     promoMessage: "...",
     footerMessage: "...",
     floatingMessage: "...",
   }
   ```
2. **Mengubah Nama, Keunggulan, atau Harga Paket:**
   Edit array `paket` pada objek `window.INDEZ_CONFIG`. Setel `featured: true` dan `badge: "FAVORIT"` pada paket unggulan. Setiap perubahan otomatis memperbarui tampilan kartu paket dan isi pesan WhatsApp pada tombol **Pilih Paket Ini**.
3. **Mengubah Poin Hero, Keunggulan, Langkah Pasang, atau FAQ:**
   Edit array `heroHighlights`, `keunggulan`, `steps`, atau `faq` sesuai kebutuhan.
4. **Mengaktifkan Link Media Sosial:**
   Isi URL lengkap pada objek `socialMedia` (`instagram`, `facebook`, `tiktok`, `youtube`). Selama nilainya masih string kosong `""`, ikon media sosial otomatis disembunyikan agar tidak ada tautan mati di footer.
5. **Mengganti Gambar Banner atau Brosur:**
   Timpa file gambar di dalam folder `assets/` dengan nama dan ekstensi yang sama:
   - `assets/hero-banner.jpeg` (disarankan lanskap rasio ~2.5:1)
   - `assets/brosur.jpeg` (disarankan potret 3:4)

---

## Cara Preview Lokal

Jalankan server statis lokal dari folder proyek sebelum melakukan deploy:

- **Menggunakan Python:**
  ```bash
  python -m http.server 8080
  ```
- **Menggunakan Node.js:**
  ```bash
  npx serve .
  ```
- **Menggunakan VS Code:** Klik kanan `index.html` lalu pilih **Open with Live Server**.

Setelah server berjalan, buka `http://localhost:8080` (atau port yang ditampilkan) di browser, dan cek tampilan desktop maupun mode responsif HP (`360px`).

---

## Cara Deploy ke Netlify

### 1. Melalui GitHub (Direkomendasikan — Auto Deploy)
1. Push repository ini ke GitHub (`Firmannurma/website_promosi_billing`).
2. Masuk ke [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**.
3. Pilih **GitHub** dan pilih repository `website_promosi_billing`.
4. Netlify akan otomatis membaca [`netlify.toml`](netlify.toml) (`publish = "."` tanpa *build command*).
5. Klik **Deploy site**, lalu atur domain kustom `indezio.online` di menu **Domain management**.

### 2. Upload Manual (Drag & Drop)
1. Masuk ke [app.netlify.com](https://app.netlify.com) → **Add new site** → **Deploy manually**.
2. Seret seluruh folder proyek ke area unggah.
