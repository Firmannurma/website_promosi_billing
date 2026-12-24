/**
 * ============================================================================
 * KONFIGURASI PUSAT WEBSITE PROMOSI INDEZ
 * ============================================================================
 * Ubah data di bawah ini (nomor WhatsApp, harga paket, media sosial,
 * keunggulan, atau FAQ) tanpa perlu menyentuh kode HTML di index.html.
 */
window.INDEZ_CONFIG = {
  brand: {
    name: "INDEZ",
    tagline: "Internetna Urang Pakenjeng",
    area: "Kecamatan Pakenjeng, Garut",
    coverageHeadline: "Melayani Seluruh Wilayah Kecamatan Pakenjeng",
    copyrightYear: "2026",
    adminLabel: "Login Pengelola",
    adminUrl: "https://billing.indezio.online",
  },

  /**
   * Pengaturan WhatsApp
   * - number: format internasional diawali 62 (tanpa tanda + atau spasi)
   * - display: nomor yang tampil di teks halaman
   */
  whatsapp: {
    number: "6285224315551",
    display: "085224315551",
    navbarMessage:
      "Halo Admin INDEZ, saya ingin daftar pasang WiFi INDEZ di wilayah Pakenjeng.",
    heroMessage:
      "Halo Admin INDEZ, saya ingin pasang WiFi INDEZ sekarang. Mohon info ketersediaan jaringan dan jadwal pemasangannya.",
    promoMessage:
      "Halo Admin INDEZ, saya sudah lihat brosur resmi INDEZ. Boleh info promo pemasangan terbaru untuk wilayah Pakenjeng?",
    footerMessage:
      "Halo Admin INDEZ, saya tertarik berlangganan WiFi INDEZ. Bisa bantu cek jangkauan ke rumah saya?",
    floatingMessage:
      "Halo Admin INDEZ, saya mau tanya tentang layanan WiFi INDEZ di Pakenjeng.",
  },

  /**
   * Link Media Sosial
   * Biarkan string kosong "" jika akun belum tersedia.
   * Ikon hanya akan ditampilkan otomatis apabila URL-nya diisi.
   */
  socialMedia: {
    instagram: "",
    facebook: "",
    tiktok: "",
    youtube: "",
  },

  /**
   * Poin Ringkas Hero (4 chip unggulan)
   */
  heroHighlights: [
    { label: "Cepat & Stabil", icon: "speed" },
    { label: "Tanpa Batas Kuota", icon: "infinity" },
    { label: "Hemat Keluarga", icon: "wallet" },
    { label: "Khusus Pakenjeng", icon: "pin" },
  ],

  /**
   * Seksi Keunggulan (3 kartu utama)
   */
  keunggulan: [
    {
      title: "True Unlimited & Bebas FUP",
      description:
        "Pakai internet sepuasnya tanpa khawatir kuota habis atau kecepatan dipangkas.",
      icon: "infinity",
    },
    {
      title: "Teknisi Asli Pakenjeng, Respon Cepat",
      description:
        "Butuh bantuan atau cek jaringan, tim lokal siap sigap membantu.",
      icon: "wrench",
    },
    {
      title: "Koneksi Stabil untuk Keluarga",
      description:
        "Nyaman untuk WhatsApp, belajar online, streaming, hingga usaha rumah tangga.",
      icon: "home",
    },
  ],

  /**
   * Daftar Paket WiFi (#paket)
   * - featured: true akan memberi label FAVORIT dan border emas mencolok
   */
  paket: [
    {
      id: "rumahan",
      name: "Paket Rumahan",
      speed: "5 Mbps",
      quotaLabel: "Unlimited",
      price: "Rp 100.000",
      period: "/bln",
      description: "Cocok untuk WhatsApp, browsing & sosmed ringan",
      badge: "",
      featured: false,
      features: [
        "True Unlimited & Bebas FUP",
        "Cocok untuk WhatsApp & browsing harian",
        "Lancar untuk media sosial ringan",
      ],
    },
    {
      id: "keluarga",
      name: "Paket Keluarga",
      speed: "10 Mbps",
      quotaLabel: "Unlimited",
      price: "Rp 150.000",
      period: "/bln",
      description: "Lancar untuk YouTube HD, Zoom & tugas sekolah",
      badge: "FAVORIT",
      featured: true,
      features: [
        "True Unlimited & Bebas FUP",
        "Lancar untuk YouTube HD & video call",
        "Nyaman untuk Zoom & tugas sekolah anak",
      ],
    },
    {
      id: "lancar",
      name: "Paket Lancar",
      speed: "20 Mbps",
      quotaLabel: "Unlimited",
      price: "Rp 200.000",
      period: "/bln",
      description: "Ekstra cepat untuk streaming 4K & gaming online",
      badge: "",
      featured: false,
      features: [
        "True Unlimited & Bebas FUP",
        "Ekstra cepat untuk streaming resolusi 4K",
        "Lebih responsif untuk gaming online",
      ],
    },
  ],

  /**
   * Langkah Pemasangan (#cakupan)
   */
  steps: [
    {
      number: "1",
      title: "Pilih Paket & Chat WA",
      description:
        "Pilih paket sesuai kebutuhan keluarga, lalu kirim pesan ke admin WhatsApp kami.",
    },
    {
      number: "2",
      title: "Tim Cek Lokasi",
      description:
        "Kirim nama kampung/desa atau share location agar tim lokal Pakenjeng cek jalur jaringan.",
    },
    {
      number: "3",
      title: "Pemasangan & Langsung Aktif",
      description:
        "Teknisi datang melakukan instalasi rapi dan WiFi rumah langsung siap digunakan.",
    },
  ],

  /**
   * Daftar Pertanyaan Umum / FAQ (#faq)
   */
  faq: [
    {
      question: "Apakah kuota benar-benar unlimited tanpa FUP?",
      answer:
        "Ya, seluruh paket WiFi INDEZ bersifat True Unlimited tanpa FUP. Anda bisa memakai internet sepuasnya setiap hari bersama keluarga tanpa khawatir kuota habis atau kecepatan dipangkas.",
    },
    {
      question: "Bagaimana cara cek apakah rumah saya masuk area jangkauan?",
      answer:
        "Kami melayani seluruh wilayah Kecamatan Pakenjeng. Caranya sangat mudah: cukup kirim nama kampung/desa atau bagikan titik lokasi (share location) rumah Anda ke WhatsApp 085224315551 agar tim kami langsung memeriksa ketersediaan jaringan.",
    },
    {
      question: "Berapa biaya pemasangan dan bagaimana cara pembayarannya?",
      answer:
        "Untuk informasi promo biaya pasang terbaru serta pilihan cara pembayaran bulanan yang paling nyaman untuk Anda, silakan langsung hubungi admin kami via WhatsApp 085224315551.",
    },
    {
      question: "Bagaimana jika terjadi gangguan jaringan?",
      answer:
        "Jangan khawatir! Anda bisa langsung menghubungi tim teknisi lokal asli Pakenjeng melalui WhatsApp 085224315551. Karena teknisi kami berada di area sekitar, laporan Anda akan segera dicek dan ditangani dengan cepat.",
    },
  ],
};
