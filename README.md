<div align="center">
  <img src="assets/logo/lokara-symbol-color.svg" alt="Lokara Logo" width="72" height="72" />
  <h1>Lokara</h1>
  <p><strong>Tur Lokal Terverifikasi, Peta Aktivitas Sekitar, Komunitas, dan Check-In Perjalanan</strong></p>
  <p>
    Ekosistem web <em>multi-role travel marketplace</em> yang menghubungkan wisatawan dengan <strong>Tour Guide Lokal</strong> maupun <strong>Tour &amp; Travel Resmi</strong>—dilengkapi transparansi harga, akuntabilitas itinerary harian lewat fitur <strong>Check-In</strong>, peta aktivitas komunitas, dan ruang pesan terintegrasi.
  </p>
  <p>
    <strong><a href="https://lokara-travel.vercel.app/">Live Demo — lokara-travel.vercel.app</a></strong>
  </p>
  <p>
    <code>HTML5</code> · <code>CSS3</code> · <code>Vanilla JavaScript</code> · <code>Bilingual (ID / EN)</code> · <code>Mobile-First + Desktop</code> · <code>Zero-Build Static App</code>
  </p>
</div>

---

## Apa itu Lokara?

**Lokara** adalah aplikasi web perjalanan *all-in-one* yang dirancang untuk menjawab masalah klasik wisata di Indonesia dan Asia: kekhawatiran terhadap *scam* atau biaya tersembunyi agen travel, kurangnya transparansi kuota & itinerary, serta sulitnya menemukan pengalaman lokal yang autentik.

Berbeda dari OTA konvensional yang hanya berfokus pada transaksi tiket, Lokara menghadirkan **ekosistem 4 peran (4-sided platform)** dalam satu aplikasi interaktif:
1. **Wisatawan (*Traveler*)** — Menjelajahi paket wisata terkurasi, membandingkan opsi **Tour Guide Lokal** vs **Tour & Travel Resmi**, ikut aktivitas bareng di peta **Sekitar**, hingga melakukan **Check-In** di setiap titik itinerary.
2. **Tour Guide Lokal** — Mengambil jadwal tur yang tersedia, mengelola rute & peserta, serta memverifikasi kehadiran di lapangan.
3. **Tour Provider (Biro Travel)** — Membuat dan mengelola paket wisata, memantau status verifikasi, serta membaca analitik tren pemesanan & pendapatan.
4. **Admin** — Konsol kurasi untuk meninjau/menyetujui pendaftaran pemandu & paket tur baru, serta memantau pertumbuhan platform secara menyeluruh.

---

## Fitur Utama

### 1. Mode Wisatawan (*Traveler*)
- **Jelajah Paket & Dual-Provider Toggle:** 14 rute kurasi Nusantara & Asia (termasuk *hidden gems*) dengan filter wilayah, kategori, pencarian, pengurutan, wishlist, serta perbandingan langsung antara **Tour Guide Lokal** (pengalaman desa/budaya autentik) dan **Tour & Travel Resmi** (fasilitas terstruktur).
- **Peta Aktivitas Sekitar (*Nearby*):** Peta kartografi SVG interaktif (cakupan Jabodetabek & Nusantara) untuk menemukan atau membuat kegiatan bareng—mulai dari wisata bareng, lari & olahraga, naik gunung, hingga kulineran.
- **Check-In Itinerary Harian & Pelaporan:** Wisatawan dapat melakukan *check-in* per titik destinasi sebagai bentuk akuntabilitas jadwal (dengan konsep perlindungan *escrow*) serta melaporkan jika ada destinasi yang terlewat.
- **Forum Komunitas:** Ruang berbagi cerita perjalanan, foto destinasi, *like*, komentar, dan publikasi postingan baru sebagai *social proof* antar-traveler.
- **Pesan & Grup Chat Perjalanan:** Chat 1-on-1 sebelum memesan (menjaga privasi tanpa memajang nomor pribadi di luar aplikasi) dan grup chat rombongan, dilengkapi fitur bantuan terjemahan untuk tamu internasional.
- **Profil, Paspor Jelajah & Rewards:** Sistem poin jelajah, stempel paspor digital, lencana (*badges*), penukaran hadiah, ulasan pasca-tur, serta pendaftaran langsung menjadi Tour Guide.

### 2. Mode Tour Guide Lokal
- Portal khusus pemandu untuk melihat daftar **Tur Tersedia** lengkap dengan rentang tanggal dan kuota.
- Manajemen jadwal aktif, detail itinerary harian, konfirmasi *check-in* peserta, dan komunikasi langsung lewat grup perjalanan.

### 3. Mode Tour Provider (Biro Travel)
- **Dashboard Analitik Interaktif:** Grafik tren pemesanan dan pendapatan dengan pemilihan metrik serta rentang waktu.
- **Package Builder:** Tambah & kelola paket tur lengkap dengan status peninjauan Admin (*Tayang*, *Ditinjau Admin*, *Perlu Revisi*).

### 4. Mode Admin
- **Antrean Verifikasi:** Menyetujui atau meminta revisi atas pendaftaran Tour Guide dan pengajuan paket wisata baru secara transparan.
- **Ringkasan Pertumbuhan Platform:** Pemantauan metrik booking, pertumbuhan wisatawan, dan performa mitra secara keseluruhan.

### Pengalaman & Keunggulan Teknis
- **Bilingual Penuh (ID / EN):** Ganti bahasa Indonesia dan Inggris secara instan dari halaman login, sidebar desktop, maupun topbar mobile.
- **Desain Responsif Mobile-First + Desktop:** Navigasi 5-tab berlabel di layar mobile (`< 900px`) dan *collapsible sidebar* di layar desktop (`>= 900px`).
- **Akses Demo Instan Tanpa Ribet:** Halaman masuk (*Auth Gate*) mendukung registrasi ringan (cukup email & kata sandi tanpa NIK) sekaligus tombol masuk cepat untuk mencoba keempat peran (*Wisatawan*, *Tour Guide*, *Tour Provider*, *Admin*).
- **Micro-Celebration Ringan:** Efek visual perayaan berbasis Canvas (`assets/pixelfx-lokara.js`) saat menyelesaikan aksi penting, dengan dukungan penuh terhadap `prefers-reduced-motion`.
- **100% Static & Offline-Compatible:** Tidak membutuhkan *build step*, framework berat, atau server backend—cukup buka langsung di browser atau jalankan lewat static server.

---

## Cara Menjalankan

### Live Demo
Akses langsung versi online tanpa perlu instalasi: **[https://lokara-travel.vercel.app/](https://lokara-travel.vercel.app/)**

### Menjalankan Secara Lokal
Karena Lokara dibangun sebagai aplikasi web statis (*zero-build*), kamu juga bisa menjalankannya di komputer sendiri dengan salah satu cara berikut:

### Opsi 1 — Buka Langsung di Browser
Clone repository ini lalu buka file `index.html` langsung di browser modern (Chrome, Edge, Safari, Firefox):

```bash
git clone https://github.com/KEVIN-GUN/lokara.git
cd lokara
```

### Opsi 2 — Jalankan dengan Local Static Server (Disarankan)
Menggunakan Node.js (`serve`):
```bash
npx serve .
```

Atau menggunakan Python 3:
```bash
python -m http.server 8080
```

Lalu buka `http://localhost:8080` (atau port yang ditampilkan terminal) di browser.

### Akun & Akses Demo
Di halaman awal (**Auth Gate**), kamu bisa:
- Langsung klik tombol **Masuk** menggunakan kredensial demo yang sudah terisi otomatis (`bagas.prakoso@lokara.example` / `lokara2026`), atau
- Pilih salah satu kartu **Mode Peran Demo** (*Wisatawan*, *Tour Guide*, *Tour Provider*, *Admin*) untuk langsung masuk ke workspace masing-masing.
- Setelah masuk, kamu juga bisa berpindah peran kapan saja lewat **Mode Peran** di sidebar desktop atau tombol peran di topbar mobile.

---

## Struktur Proyek

```text
lokara/
├── index.html                 # Entry point aplikasi (Auth Gate, App Shell, Modal, Toast)
├── styles.css                 # Sistem desain, layout responsif mobile & desktop, komponen UI
├── app.js                     # Logika aplikasi multi-role, routing state, peta SVG, chat, analitik
├── data.js                    # Dataset bilingual (ID/EN): 14 paket, guide, agency, forum, chat, nearby
├── assets/
│   ├── logo/                  # Logo SVG Lokara (ikon aplikasi, variasi warna, konsep eksplorasi)
│   ├── photos/                # Aset foto destinasi, paket wisata, dan pemandu lokal
│   └── pixelfx-lokara.js      # Engine efek micro-celebration berbasis canvas
├── .gitignore                 # Daftar file/folder yang diabaikan Git
└── README.md                  # Dokumentasi proyek
```

---

## Latar Belakang Pengembangan

Lokara merupakan hasil *redesign* menyeluruh dan *rebranding* dari konsep aplikasi bantuan pariwisata (*JalanSantai*), yang dikembangkan ulang berdasarkan hasil validasi 30 pengguna lintas peran (wisatawan, pemandu lokal, dan biro travel). Fokus pembenahan mencakup penyatuan sistem desain, keterbacaan tipografi, navigasi berlabel yang jelas, alur *Check-In* yang transparan, privasi komunikasi dalam aplikasi, serta kesiapan tampilan dwibahasa (*ID/EN*) untuk pasar domestik maupun mancanegara.
