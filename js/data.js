/**
 * KONFIGURASI DATA LAPORAN PKL
 * ---------------------------------------------------------------------------
 * Ubah data di bawah ini sesuai dengan identitas, perusahaan, galeri, tools,
 * tugas/proyek, dan dokumentasi PKL Anda.
 * Letakkan foto/gambar asli di folder `assets/images/` lalu sesuaikan path-nya.
 */
window.PKL_REPORT = {
  student: {
    name: "I Made Denis Sastra Wiguna",
    idLabel: "NIS", // Bisa diganti "NIM" untuk mahasiswa
    idValue: "7428",
    classLabel: "Kelas",
    classValue: "XI RPL 1",
    majorLabel: "Jurusan",
    majorValue: "Rekayasa Perangkat Lunak",
    schoolName: "SMK TI BALI GLOBAL DENPASAR",
    schoolLogo: "assets/images/school-logo.png",
  },

  company: {
    name: "CV Karya Pratama Perkasa",
    leader: "Cierly",
    address: "Jl. Raya Sesetan No.35/37, Dauh Puri Klod, Kec. Denpasar Bar., Kota Denpasar, Bali 80113",
    websiteLabel: "tokojpt.com",
    websiteUrl: "https://tokojpt.com",
    logo: "assets/images/company-logo.jpg",
    heroImage: "assets/images/office-hero.jpg",
    summary:
      "CV Karya Pratama Perkasa adalah pusat penjualan ritel dan grosir alat teknik, perkakas, perlengkapan konstruksi, serta kebutuhan industri yang berpusat di Denpasar, Bali, dan telah beroperasi sejak tahun 2001.",
  },

  officeAtmosphere: {
    heading: "Dalam CV Karya Pratama Perkasa",
    subheading: "Kondisi Lingkungan Kerja",
    paragraphs: [
      "Lingkungan kerja di perusahaan sangat rapi, bersih, dan nyaman sehingga membuat kegiatan PKL terasa lebih menyenangkan.",
      "Para karyawan dan senior juga sangat ramah serta selalu membantu dan memberikan arahan ketika saya mengalami kesulitan.",
      "Setiap pagi dan sore, seluruh tim melakukan briefing untuk membahas kegiatan dan pekerjaan agar berjalan dengan baik.",
    ],
    gallery: [
      {
        src: "assets/images/office-1.jpg",
        caption: "Suasana area dalam toko dan rak perlengkapan teknik",
      },
      {
        src: "assets/images/office-2.jpg",
        caption: "Koordinasi dan pengecekan produk bersama tim JPT",
      },
      {
        src: "assets/images/office-3.jpg",
        caption: "Area stok dan display produk pompa serta peralatan industri",
      },
      {
        src: "assets/images/office-4.jpg",
        caption: "Area display perkakas listrik dan peralatan konstruksi",
      },
    ],
  },

  tools: [
    {
      name: "Antigravity",
      tintColor: "#343EC7",
      bgImage: "assets/images/guide-1.svg",
      logoKey: "antigravity",
      description:
        "Antigravity adalah AI coding assistant dan environment pengembangan yang membantu merancang, menulis, mengedit, serta memverifikasi kode proyek secara cepat dan terstruktur.",
    },
    {
      name: "ChatGPT",
      tintColor: "#0F766E",
      bgImage: "assets/images/project-3a.svg",
      logoKey: "chatgpt",
      description:
        "ChatGPT digunakan sebagai asisten riset untuk mencari referensi solusi teknis, memahami dokumentasi, menganalisis error, serta menyusun ide pengembangan fitur.",
    },
    {
      name: "Google",
      tintColor: "#1D4ED8",
      bgImage: "assets/images/project-1b.svg",
      logoKey: "google",
      description:
        "Google digunakan untuk menelusuri dokumentasi resmi, artikel pemrograman, referensi desain, serta solusi atas kendala teknis yang ditemui selama PKL.",
    },
    {
      name: "Visual Studio Code",
      tintColor: "#2A329F",
      bgImage: "assets/images/guide-1.svg",
      logoKey: "vscode",
      description:
        "VS Code adalah code editor utama yang ringan dan fleksibel untuk menulis, memformat, dan mengelola kode program dengan dukungan berbagai extension.",
    },
    {
      name: "Git dan GitHub",
      tintColor: "#1E293B",
      bgImage: "assets/images/guide-2.svg",
      logoKey: "gitgithub",
      description:
        "Git dan GitHub digunakan untuk version control, mencatat riwayat perubahan kode, mengelola branch, serta menyimpan repository proyek secara aman di cloud.",
    },
    {
      name: "Vercel",
      tintColor: "#0A2540",
      bgImage: "assets/images/project-1a.svg",
      logoKey: "vercel",
      description:
        "Vercel digunakan sebagai platform hosting untuk melakukan deployment website secara cepat dan otomatis sehingga hasil proyek dapat langsung diakses secara online.",
    },
  ],

  tasks: [
    {
      title: "1. Membantu Customer dalam Memahami Cara Penggunaan Website Belanja Perusahaan",
      description:
        "Tugas pertama selama PKL adalah memberikan panduan kepada customer mengenai cara menggunakan website belanja perusahaan serta membantu proses pendaftaran member baru.",
      images: [
        { src: "assets/images/task-1a.jpg", caption: "Halaman Daftar Akun & Verifikasi OTP WhatsApp di tokojpt.com" },
        { src: "assets/images/task-1b.jpg", caption: "Pencarian & Pemilihan Produk di Website tokojpt.com" },
        { src: "assets/images/task-1c.jpg", caption: "Keranjang Belanja & Ringkasan Pesanan di tokojpt.com" },
      ],
    },
    {
      title: "2. Website Portfolio Pribadi",
      description:
        "Tugas kedua adalah membuat website portfolio profil pribadi yang berisi informasi tentang diri saya, kemampuan (skills), proyek yang pernah dikerjakan, serta kontak yang dapat dihubungi.",
      images: [
        { src: "assets/images/task-2a.jpg", caption: "Halaman Utama (Home) Website Portfolio Pribadi" },
        { src: "assets/images/task-2b.png", caption: "Halaman Tentang Saya (About)" },
        { src: "assets/images/task-2c.jpg", caption: "Halaman Kemampuan & Tools (Skills)" },
        { src: "assets/images/task-2d.png", caption: "Halaman Proyek & Karya Website (Projects)" },
        { src: "assets/images/task-2e.png", caption: "Halaman Kontak (Contact)" },
      ],
    },
  ],

  technicalGuide: {
    title: "Tahapan Pembuatan Website Portfolio Pribadi",
    subtitle: "Dokumentasi Proses Pengerjaan dari Perencanaan hingga Deployment",
    steps: [
      {
        text: "1. Menggunakan ChatGPT untuk mencari inspirasi serta memahami komposisi dan kriteria website portofolio PKL, guna mengetahui informasi apa saja yang perlu dicari dan dibuat.",
        image: "assets/images/step-1.png",
      },
      {
        text: "2. Menggunakan Google untuk mencari referensi desain dan inspirasi bentuk website profesional.",
        image: "assets/images/step-2.jpg",
      },
      {
        text: "3. Menyusun perencanaan dan kerangka website menggunakan prompt bantuan ChatGPT.",
        image: "assets/images/step-3.png",
      },
      {
        text: "4. Memberikan prompt kepada Antigravity untuk menyusun perencanaan website profil pribadi.",
        image: "assets/images/step-4.jpg",
      },
      {
        text: "5. Menganalisis hasil pembuatan HTML, CSS, dan JavaScript dari Antigravity.",
        image: "assets/images/step-5.jpg",
      },
      {
        text: "6. Mengubah tampilan website menjadi lebih minimalis dan menambahkan data-data diri.",
        image: "assets/images/step-6.jpg",
      },
      {
        text: "7. Push tugas website ke repository GitHub di Terminal VS Code.",
        image: "assets/images/step-7.jpg",
      },
      {
        text: "8. Cek hasil push dari terminal VS Code di GitHub.",
        image: "assets/images/step-8.jpg",
      },
      {
        text: "9. Deployment website ke Vercel.",
        image: "assets/images/step-9.jpg",
      },
    ],
  },

  closing: {
    photos: [
      {
        src: "assets/images/closing-1.jpg",
        caption: "Sertifikat Praktik Kerja Lapangan (PKL) — CV Karya Pratama Perkasa",
      },
      {
        src: "assets/images/closing-2.jpg",
        caption: "Foto Bersama Tim & Pembimbing di CV Karya Pratama Perkasa",
      },
      {
        src: "assets/images/closing-3.jpg",
        caption: "Dokumentasi Penyerahan Sertifikat PKL",
      },
    ],
    message: "Terima Kasih Atas Perhatiannya",
    subMessage:
      "Terima kasih kepada pihak sekolah, pembimbing industri, dan seluruh rekan tim yang telah membimbing selama kegiatan Praktik Kerja Lapangan.",
  },
};
