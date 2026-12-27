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
    billingLabel: "Login Billing",
    billingUrl: "https://billing.indezio.online",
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
   * Tim & Struktur Layanan (#tim)
   * - Ubah status menjadi "active" dan isi path file pada `image` ketika foto sudah siap.
   * - Item berstatus "active" dengan `image` terisi otomatis tampil sebagai kartu foto 16:9 penuh.
   */
  team: [
    {
      id: "manajer",
      role: "Manajer",
      subtitle: "Manajer Operasional",
      badge: "Segera Hadir",
      status: "coming_soon",
      image: "",
      icon: "manager",
      description:
        "Manajemen operasional, pengembangan jaringan, serta peningkatan mutu layanan pelanggan di Kecamatan Pakenjeng.",
      highlights: [
        "Manajemen operasional & perluasan jaringan",
        "Pengawasan standar kualitas layanan pelanggan",
      ],
      ctaLabel: "Hubungi Admin via WA",
      waMessage:
        "Halo Admin INDEZ, saya ingin menyampaikan pertanyaan atau kerja sama terkait layanan WiFi INDEZ di Pakenjeng.",
    },
    {
      id: "noc",
      role: "NOC",
      subtitle: "Network Operations Center",
      badge: "Segera Hadir",
      status: "coming_soon",
      image: "",
      icon: "noc",
      description:
        "Pemantauan kestabilan server, pengelolaan bandwidth, dan penjagaan kualitas trafik jaringan selama 24/7.",
      highlights: [
        "Monitoring kestabilan server & trafik 24/7",
        "Pengelolaan bandwidth & rute jaringan pusat",
      ],
      ctaLabel: "Tanya Layanan via WA",
      waMessage:
        "Halo Admin INDEZ, saya ingin konsultasi mengenai kestabilan jaringan dan paket WiFi INDEZ.",
    },
    {
      id: "teknisi",
      role: "Teknisi Jaringan",
      subtitle: "Tim Lapangan INDEZ Pakenjeng",
      badge: "Teknisi Lapangan • Siaga Cepat",
      status: "active",
      image: "assets/TEKNISI_INDEZ_ONLINE_1280x720.jpg",
      icon: "technician",
      description:
        "Instalasi perangkat rumah tangga yang rapi, pengecekan jalur kabel/ODP, serta penanganan gangguan cepat oleh teknisi lokal Pakenjeng.",
      highlights: [
        "Instalasi perangkat & jalur kabel rumah rapi",
        "Monitoring jalur ODP & troubleshooting akurat",
        "Respon cepat langsung oleh teknisi lokal Pakenjeng",
      ],
      ctaLabel: "Hubungi Teknisi via WA",
      waMessage:
        "Halo Tim Teknisi INDEZ, saya butuh bantuan pengecekan jaringan atau jadwal pasang WiFi di Kecamatan Pakenjeng.",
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
