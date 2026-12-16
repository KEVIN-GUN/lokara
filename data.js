/* Lokara — Overhauled Bilingual (ID / EN) Travel Marketplace, Guide, Check-In, Forum, Chat & Multi-Role Dataset */
(function (global) {
  "use strict";

  const bi = (id, en) => ({ id, en });

  const PACKAGES = [
    {
      id: "raja-ampat-wayag",
      title: bi("Laguna Karst Wayag & Kayak Raja Ampat", "Wayag Karst Lagoons & Raja Ampat Kayaking"),
      region: "Papua & Maluku",
      province: bi("Papua Barat Daya", "Southwest Papua"),
      location: bi("Kepulauan Wayag, Raja Ampat", "Wayag Islands, Raja Ampat"),
      category: "Pantai & Pulau",
      duration: "4H 3M",
      days: 4,
      nights: 3,
      rating: 4.97,
      reviewsCount: 128,
      priceGuide: 4650000,
      priceAgency: 5250000,
      minPax: 2,
      maxPax: 8,
      bookedPax: 5,
      featured: true,
      hiddenGem: false,
      photo: "assets/photos/pkg-raja-ampat.jpg",
      gallery: [
        "assets/photos/pkg-raja-ampat.jpg",
        "assets/photos/pkg-banda-neira.jpg",
        "assets/photos/pkg-belitung.jpg"
      ],
      summary: bi(
        "Mendayung kayak melintasi gugusan pulau karst Wayag, snorkeling di terumbu karang sehat Friwen, dan bermalam di homestay kayu tepi laguna bersama warga lokal Papua.",
        "Paddle a sea kayak across Wayag's limestone karst islets, snorkel pristine Friwen coral gardens, and stay in a waterfront wooden homestay hosted by local Papuan families."
      ),
      localAdvantage: bi(
        "Dipandu langsung anak daerah Waisai, menginap di homestay panggung atas air, sajian papeda & ikan kuah kuning rumahan, serta waktu kayak saat air paling tenang.",
        "Guided by native Waisai boatmen, staying in overwater family bungalows with home-cooked yellow-broth fish and early-morning kayak sessions on glassy water."
      ),
      agencyAdvantage: bi(
        "Speedboat twin-engine dari Sorong PP, resort tepi pantai ber-AC, peralatan snorkeling & kayak kualitas ekspedisi, serta izin konservasi KKP Raja Ampat lengkap.",
        "Round-trip twin-engine speedboat from Sorong, AC beachfront resort, expedition-grade kayak & snorkel gear, and all Raja Ampat marine park entry permits included."
      ),
      cancelPolicy: bi("Pembatalan gratis hingga H-5 sebelum keberangkatan", "Free cancellation up to 5 days before departure"),
      dates: [
        { id: "d1", range: "14 – 17 Mei 2026", slotsLeft: 3, status: "Tersedia" },
        { id: "d2", range: "28 – 31 Mei 2026", slotsLeft: 2, status: "Hampir penuh" },
        { id: "d3", range: "11 – 14 Jun 2026", slotsLeft: 6, status: "Tersedia" }
      ],
      itinerary: [
        {
          day: 1,
          time: "08:00 – 17:30",
          title: bi("Sorong → Waisai & Dinding Karang Friwen", "Sorong → Waisai & Friwen Coral Wall"),
          desc: bi("Penyeberangan cepat menuju Waisai, check-in tepi laguna, dan sesi snorkeling sore menyusuri taman karang lunak Friwen.", "Fast ferry to Waisai, lagoon-side check-in, and afternoon drift snorkeling along the colorful Friwen soft coral wall."),
          photo: "assets/photos/pkg-raja-ampat.jpg"
        },
        {
          day: 2,
          time: "06:30 – 17:00",
          title: bi("Mendaki Puncak Karst Wayag & Kayak Teluk", "Wayag Karst Summit & Sea Kayaking"),
          desc: bi("Berlayar menuju gugusan Wayag, mendaki punggungan karst untuk panorama 360°, lalu mendayung kayak mengelilingi teluk dangkal.", "Cruise north to Wayag, climb the limestone viewpoint for sweeping lagoon panoramas, then kayak quietly through sheltered turquoise coves."),
          photo: "assets/photos/pkg-raja-ampat.jpg"
        },
        {
          day: 3,
          time: "07:30 – 16:30",
          title: bi("Pasir Timbul Mansuar & Desa Wisata Arborek", "Mansuar Sandbar & Arborek Village"),
          desc: bi("Berjalan di hamparan pasir putih saat surut, berinteraksi dengan penganyam topi pandan Arborek, dan melihat ikan pari manta.", "Walk a shimmering tidal sandbar, meet pandanus weavers in Arborek Village, and snorkel the local manta cleaning station."),
          photo: "assets/photos/pkg-belitung.jpg"
        },
        {
          day: 4,
          time: "08:00 – 14:30",
          title: bi("Fajar Laguna & Kembali ke Sorong", "Lagoon Sunrise & Return to Sorong"),
          desc: bi("Sarapan hangat tepi dermaga, berenang santai terakhir, lalu kapal cepat kembali ke Pelabuhan Sorong.", "Warm breakfast on the wooden jetty, final morning swim, and return crossing to Sorong Harbor."),
          photo: "assets/photos/pkg-banda-neira.jpg"
        }
      ],
      facilitiesGuide: [
        { icon: "home", label: bi("Homestay kayu tepi laguna milik warga (3 malam)", "Community overwater wooden homestay (3 nights)") },
        { icon: "compass", label: bi("Pemandu laut lokal Waisai & perahu jelajah", "Native Waisai marine guide & local boat") },
        { icon: "utensils", label: bi("Makan 3x sehari menu laut segar & kopi Papua", "3 daily fresh seafood meals & Papuan coffee") },
        { icon: "ticket", label: bi("Kartu izin masuk kawasan laut Raja Ampat", "Raja Ampat marine conservation entry tag") }
      ],
      facilitiesAgency: [
        { icon: "building", label: bi("Resort pantai ber-AC di Waigeo (3 malam)", "AC beachfront eco-resort in Waigeo (3 nights)") },
        { icon: "car", label: bi("Speedboat PP Sorong–Waisai & antar-jemput bandara", "Round-trip Sorong–Waisai speedboat & airport transfer") },
        { icon: "camera", label: bi("Kayak laut, alat snorkeling & dokumentasi drone", "Sea kayaks, snorkel set & aerial drone footage") },
        { icon: "shield", label: bi("Asuransi laut & kru penyelam berlisensi", "Marine travel insurance & certified dive crew") }
      ],
      guideIds: ["joseline", "randi"],
      agencyIds: ["travelsmart", "travelik"],
      reviews: [
        {
          author: "Kezia Pramesti",
          date: "Apr 2026",
          rating: 5,
          provider: bi("Nadia Kusuma (Tour Guide Lokal)", "Nadia Kusuma (Local Tour Guide)"),
          text: bi(
            "Air di Wayag jernih luar biasa. Karena pakai guide lokal, jadwal kayak disesuaikan dengan arus surut sehingga tenang dan cocok buat pemula.",
            "The water around Wayag is unreal. Going with a local guide meant our kayaking was timed perfectly with slack tide—calm and beginner-friendly."
          )
        }
      ]
    },
    {
      id: "ijen-bluefire-coffee",
      title: bi("Api Biru Kawah Ijen & Kebun Kopi Osing", "Kawah Ijen Blue Fire & Osing Coffee Estate"),
      region: "Jawa",
      province: bi("Jawa Timur", "East Java"),
      location: bi("Banyuwangi, Jawa Timur", "Banyuwangi, East Java"),
      category: "Gunung & Alam",
      duration: "2H 1M",
      days: 2,
      nights: 1,
      rating: 4.92,
      reviewsCount: 194,
      priceGuide: 1180000,
      priceAgency: 1390000,
      minPax: 2,
      maxPax: 10,
      bookedPax: 6,
      featured: true,
      hiddenGem: false,
      photo: "assets/photos/pkg-kawah-ijen.jpg",
      gallery: [
        "assets/photos/pkg-kawah-ijen.jpg",
        "assets/photos/pkg-gayo-coffee.jpg",
        "assets/photos/pkg-gunung-tujuh.jpg"
      ],
      summary: bi(
        "Menyaksikan fenomena api biru di bibir kaldera Kawah Ijen sebelum fajar, menikmati danau belerang toska saat matahari terbit, dan menyeduh kopi sangrai di Desa Kemiren.",
        "Witness the electric blue sulfur flames inside Kawah Ijen before dawn, watch sunrise reveal the turquoise crater lake, and taste wood-roasted coffee in Kemiren Village."
      ),
      localAdvantage: bi(
        "Pemandu lapangan Banyuwangi dengan masker gas respirator standar, jeda ritme santai, dan sarapan pecel pitik hangat di rumah warga suku Osing.",
        "Banyuwangi mountain guide equipped with certified gas respirators, relaxed ascent pacing, and warm Osing village breakfast after descent."
      ),
      agencyAdvantage: bi(
        "Penjemputan Stasiun/Bandara Banyuwangi, jip 4x4 ke Paltuding, hotel lereng Ijen berkolam hangat, dan dokumentasi foto profesional.",
        "Pickup from Banyuwangi Station or Airport, 4x4 transfer to Paltuding, highland hotel with heated pool, and pro sunrise photography."
      ),
      cancelPolicy: bi("Pembatalan gratis hingga H-3 sebelum keberangkatan", "Free cancellation up to 3 days before departure"),
      dates: [
        { id: "d1", range: "16 – 17 Mei 2026", slotsLeft: 4, status: "Tersedia" },
        { id: "d2", range: "23 – 24 Mei 2026", slotsLeft: 2, status: "Hampir penuh" }
      ],
      itinerary: [
        {
          day: 1,
          time: "11:00 – 20:00",
          title: bi("Desa Adat Kemiren & Perkebunan Kopi Licin", "Kemiren Osing Village & Licin Coffee Estate"),
          desc: bi("Menyusuri kebun kopi rakyat di kaki Ijen, mencicipi sangrai tradisional tungku tanah liat, dan istirahat lebih awal sebelum pendakian dini hari.", "Walk family-run coffee groves on the Ijen foothills, try clay-pot roasting, and rest early ahead of the pre-dawn climb."),
          photo: "assets/photos/pkg-gayo-coffee.jpg"
        },
        {
          day: 2,
          time: "01:00 – 13:00",
          title: bi("Pendakian Paltuding, Api Biru & Fajar Kawah", "Paltuding Ascent, Blue Fire & Crater Sunrise"),
          desc: bi("Trekking 3 km menuju bibir kaldera melihat fenomena api biru, menikmati cahaya pagi di atas danau toska, lalu sarapan hangat di lereng desa.", "Steady 3 km hike to the rim for blue flame viewing, sunrise glow over the turquoise crater lake, and a hearty post-hike breakfast."),
          photo: "assets/photos/pkg-kawah-ijen.jpg"
        }
      ],
      facilitiesGuide: [
        { icon: "compass", label: bi("Pemandu gunung lokal + respirator gas & headlamp", "Local mountain guide + gas respirator & headlamp") },
        { icon: "home", label: bi("Homestay sejuk Desa Licin (1 malam)", "Cool hillside homestay in Licin (1 night)") },
        { icon: "utensils", label: bi("Sesi kopi Osing & makan 3x masakan tradisional", "Osing coffee tasting & 3 home-cooked meals") },
        { icon: "ticket", label: bi("Tiket resmi TWA Kawah Ijen & surat sehat", "Kawah Ijen park permit & health clearance") }
      ],
      facilitiesAgency: [
        { icon: "car", label: bi("Mobil 4x4 PP Banyuwangi – Paltuding", "Round-trip 4x4 Banyuwangi – Paltuding") },
        { icon: "building", label: bi("Hotel butik lereng Ijen (1 malam)", "Boutique highland hotel (1 night)") },
        { icon: "shield", label: bi("Respirator 3M, jaket thermal & asuransi", "3M respirators, thermal jacket & insurance") }
      ],
      guideIds: ["randi", "richita"],
      agencyIds: ["javaexpress", "travelik"],
      reviews: [
        {
          author: "Bagas Prakoso",
          date: "Mar 2026",
          rating: 5,
          provider: bi("Dimas Wibowo (Tour Guide Lokal)", "Dimas Wibowo (Local Tour Guide)"),
          text: bi(
            "Masker respirator bersih, ritme naik tidak terburu-buru, dan setelah turun langsung diajak ngopi hangat di Kemiren. Fitur check-in pos bikin keluarga tenang.",
            "Clean respirators, zero rushing up the trail, and warm village coffee right after descending. Live stop check-in kept my family reassured."
          )
        }
      ]
    },
    {
      id: "toraja-rambu-solo",
      title: bi("Tongkonan Kete Kesu & Kabut Negeri Toraja", "Kete Kesu Tongkonan & Misty Toraja Highlands"),
      region: "Kalimantan & Sulawesi",
      province: bi("Sulawesi Selatan", "South Sulawesi"),
      location: bi("Rantepao, Tana Toraja", "Rantepao, Tana Toraja"),
      category: "Budaya & Sejarah",
      duration: "3H 2M",
      days: 3,
      nights: 2,
      rating: 4.94,
      reviewsCount: 112,
      priceGuide: 1650000,
      priceAgency: 1890000,
      minPax: 2,
      maxPax: 8,
      bookedPax: 4,
      featured: true,
      hiddenGem: false,
      photo: "assets/photos/pkg-toraja.jpg",
      gallery: [
        "assets/photos/pkg-toraja.jpg",
        "assets/photos/pkg-gayo-coffee.jpg",
        "assets/photos/pkg-sidemen-bali.jpg"
      ],
      summary: bi(
        "Menelusuri jejak arsitektur ukir rumah adat Tongkonan di Kete Kesu, menyapa lautan awan Lolai di pagi hari, dan mendengar langsung kisah leluhur dari pemandu asli Toraja.",
        "Explore centuries-old carved Tongkonan clan houses in Kete Kesu, wake above the clouds at Lolai Ridge, and learn ancestral philosophy from native Torajan storytellers."
      ),
      localAdvantage: bi(
        "Pemandu asli Rantepao yang menjelaskan etika adat secara mendalam, kunjungan pengukir kayu tradisional, dan makan malam pa'piong bambu buatan keluarga lokal.",
        "Native Rantepao cultural guide explaining local etiquette respectfully, woodcarving studio visits, and home-prepared bamboo pa'piong dinner."
      ),
      agencyAdvantage: bi(
        "Antar-jemput Bandara Toraja / sleeper bus VIP Makassar, penginapan bernuansa kayu Toraja, mobil privat AC, dan seluruh tiket situs budaya.",
        "Toraja Airport pickup or VIP Makassar sleeper transfer, heritage timber lodge stay, private AC vehicle, and all heritage site admissions."
      ),
      cancelPolicy: bi("Pembatalan gratis hingga H-4 sebelum keberangkatan", "Free cancellation up to 4 days before departure"),
      dates: [
        { id: "d1", range: "22 – 24 Mei 2026", slotsLeft: 4, status: "Tersedia" },
        { id: "d2", range: "05 – 07 Jun 2026", slotsLeft: 6, status: "Tersedia" }
      ],
      itinerary: [
        {
          day: 1,
          time: "09:00 – 17:00",
          title: bi("Desa Kete Kesu & Tebing Batu Londa", "Kete Kesu Village & Londa Cliff Caves"),
          desc: bi("Mengamati deretan lumbung padi Alang, lokakarya ukiran Pa'ssura bersama perajin, dan tur sejarah singkat di gua tebing Londa.", "Admire ornate rice granaries, join a Pa'ssura woodcarving demonstration, and take a guided heritage walk through Londa cliff vaults."),
          photo: "assets/photos/pkg-toraja.jpg"
        },
        {
          day: 2,
          time: "05:00 – 16:30",
          title: bi("Negeri di Atas Awan Lolai & Sawah Batutumonga", "Lolai Cloud Deck & Batutumonga Terraces"),
          desc: bi("Menikmati fajar di atas selimut awan Lolai, jalan santai melewati batu megalitik Bori, dan minum kopi Toraja di lereng Batutumonga.", "Catch sunrise over thick valley clouds at Lolai, stroll past Bori megaliths, and sip fresh Toraja coffee overlooking Batutumonga rice terraces."),
          photo: "assets/photos/pkg-sidemen-bali.jpg"
        },
        {
          day: 3,
          time: "08:00 – 14:00",
          title: bi("Pasar Tradisional Bolu & Oleh-Oleh Tenun", "Bolu Traditional Market & Loom Weavers"),
          desc: bi("Melihat suasana pasar pagi khas pegunungan, mengunjungi penenun kain adat Sa'dan, lalu perjalanan kembali.", "Experience the lively highland morning market, visit traditional handloom weavers in Sa'dan, and transfer back."),
          photo: "assets/photos/pkg-toraja.jpg"
        }
      ],
      facilitiesGuide: [
        { icon: "home", label: bi("Penginapan keluarga Tongkonan modern (2 malam)", "Family-run Tongkonan guesthouse (2 nights)") },
        { icon: "compass", label: bi("Pemandu budaya asli Rantepao", "Native Rantepao cultural guide") },
        { icon: "utensils", label: bi("Makan 5x termasuk pa'piong bambu & kopi Toraja", "5 meals including bamboo pa'piong & Toraja coffee") }
      ],
      facilitiesAgency: [
        { icon: "car", label: bi("Mobil privat AC selama 3 hari + sopir lokal", "Private AC car for 3 days + local driver") },
        { icon: "building", label: bi("Boutique heritage resort Rantepao (2 malam)", "Rantepao boutique heritage resort (2 nights)") },
        { icon: "ticket", label: bi("Seluruh tiket situs budaya & donasi desa", "All cultural site tickets & village donations") }
      ],
      guideIds: ["richita", "randi"],
      agencyIds: ["travelik", "travelsmart"],
      reviews: [
        {
          author: "Tania Permata",
          date: "Apr 2026",
          rating: 5,
          provider: bi("Raisa Larasati (Tour Guide Lokal)", "Raisa Larasati (Local Tour Guide)"),
          text: bi(
            "Penjelasan makna setiap ukiran Tongkonan bikin perjalanan terasa bermakna, bukan cuma foto-foto. Pagi di Lolai kabutnya luar biasa.",
            "Learning the symbolism behind every Tongkonan carving made the trip deeply meaningful rather than just a photo stop. Lolai sunrise mist was unforgettable."
          )
        }
      ]
    },
    {
      id: "tanjung-puting-klotok",
      title: bi("Susur Sungai Sekonyer & Klotok Tanjung Puting", "Sekonyer River Cruise & Tanjung Puting Wildlife"),
      region: "Kalimantan & Sulawesi",
      province: bi("Kalimantan Tengah", "Central Kalimantan"),
      location: bi("Pangkalan Bun, Kalimantan Tengah", "Pangkalan Bun, Central Kalimantan"),
      category: "Satwa & Petualangan",
      duration: "3H 2M",
      days: 3,
      nights: 2,
      rating: 4.95,
      reviewsCount: 89,
      priceGuide: 2350000,
      priceAgency: 2790000,
      minPax: 2,
      maxPax: 6,
      bookedPax: 3,
      featured: false,
      hiddenGem: true,
      photo: "assets/photos/pkg-tanjung-puting.jpg",
      gallery: [
        "assets/photos/pkg-tanjung-puting.jpg",
        "assets/photos/pkg-gunung-tujuh.jpg"
      ],
      summary: bi(
        "Berlayar tenang dengan kapal kayu Klotok membelah hutan hujan Kalimantan, mengamati orangutan liar di Camp Leakey, dan menikmati malam bertabur kunang-kunang di dek kapal.",
        "Drift silently aboard a traditional wooden Klotok riverboat deep into Borneo's rainforest, observe wild orangutans at Camp Leakey, and sleep under fireflies on the open deck."
      ),
      localAdvantage: bi(
        "Kapal Klotok privat yang dirawat keluarga Kumai, juru masak lokal di atas kapal dengan masakan segar, serta trekking malam ringan melihat satwa nokturnal.",
        "Family-operated private Klotok boat from Kumai with an onboard local cook preparing fresh meals and a gentle guided night walk for nocturnal forest life."
      ),
      agencyAdvantage: bi(
        "Antar-jemput Bandara Iskandar Pangkalan Bun, Klotok kelas atas dengan kamar mandi privat, pemandu konservasi resmi, dan izin penuh Taman Nasional.",
        "Pangkalan Bun airport transfer, upgraded Klotok with private bath, licensed conservation guide, and full National Park permits."
      ),
      cancelPolicy: bi("Pembatalan gratis hingga H-5 sebelum keberangkatan", "Free cancellation up to 5 days before departure"),
      dates: [
        { id: "d1", range: "29 – 31 Mei 2026", slotsLeft: 3, status: "Tersedia" },
        { id: "d2", range: "12 – 14 Jun 2026", slotsLeft: 5, status: "Tersedia" }
      ],
      itinerary: [
        {
          day: 1,
          time: "10:00 – 20:00",
          title: bi("Dermaga Kumai → Tanjung Harapan & Kunang-Kunang", "Kumai Pier → Tanjung Harapan & Fireflies"),
          desc: bi("Naik Klotok menyusuri sungai berair gelap kecokelatan, melihat bekantan di tajuk pohon nipah, lalu berhenti di tepian pohon kunang-kunang saat malam.", "Board the Klotok along the mirror-calm blackwater river, spot proboscis monkeys in the canopy, and moor beside glowing firefly trees at dusk."),
          photo: "assets/photos/pkg-tanjung-puting.jpg"
        },
        {
          day: 2,
          time: "07:00 – 18:00",
          title: bi("Pondok Tanggui & Ekspedisi Camp Leakey", "Pondok Tanggui & Camp Leakey Conservation"),
          desc: bi("Mengunjungi stasiun riset orangutan bersejarah di Camp Leakey, berjalan di jalur papan hutan hujan, dan bersantai di dek kapal sore hari.", "Visit the historic orangutan research center at Camp Leakey, hike shaded boardwalk trails, and unwind on the upper deck at sunset."),
          photo: "assets/photos/pkg-gunung-tujuh.jpg"
        },
        {
          day: 3,
          time: "06:30 – 11:30",
          title: bi("Kabut Pagi Sungai & Kembali ke Kumai", "Morning River Mist & Return to Kumai"),
          desc: bi("Sarapan di atas dek sambil mendengarkan suara burung enggang, lalu berlayar santai kembali ke Dermaga Kumai.", "Deck breakfast serenaded by hornbills in the morning mist before a peaceful cruise back to Kumai Pier."),
          photo: "assets/photos/pkg-tanjung-puting.jpg"
        }
      ],
      facilitiesGuide: [
        { icon: "compass", label: bi("Kapal kayu Klotok privat + kru & pemandu alam", "Private wooden Klotok + local crew & naturalist") },
        { icon: "utensils", label: bi("Masakan hangat 3x sehari dimasak langsung di kapal", "3 freshly cooked meals daily aboard the boat") },
        { icon: "ticket", label: bi("Tiket masuk Taman Nasional Tanjung Puting", "Tanjung Puting National Park permits") }
      ],
      facilitiesAgency: [
        { icon: "car", label: bi("Antar-jemput Bandara Iskandar Pangkalan Bun", "Iskandar Airport pickup & drop-off") },
        { icon: "home", label: bi("Klotok kabin privat dengan kelambu & kamar mandi", "Private cabin Klotok with mosquito nets & bath") },
        { icon: "shield", label: bi("Asuransi ekspedisi & teropong pengamatan satwa", "Expedition insurance & wildlife binoculars") }
      ],
      guideIds: ["randi", "joseline"],
      agencyIds: ["javaexpress", "travelsmart"],
      reviews: [
        {
          author: "Hendra Gunawan",
          date: "Mar 2026",
          rating: 5,
          provider: bi("Dimas Wibowo (Tour Guide Lokal)", "Dimas Wibowo (Local Tour Guide)"),
          text: bi(
            "Tidur di dek kapal di tengah hutan sambil dengar suara alam dan melihat kunang-kunang itu pengalaman sekali seumur hidup.",
            "Sleeping on the riverboat deck surrounded by rainforest sounds and twinkling fireflies is truly a once-in-a-lifetime experience."
          )
        }
      ]
    },
    {
      id: "gayo-coffee-takengon",
      title: bi("Panen Kopi Arabika Gayo & Danau Lut Tawar", "Gayo Arabica Harvest & Lake Lut Tawar"),
      region: "Sumatra",
      province: bi("Aceh", "Aceh"),
      location: bi("Takengon, Dataran Tinggi Gayo", "Takengon, Gayo Highlands"),
      category: "Kuliner & Kopi",
      duration: "3H 2M",
      days: 3,
      nights: 2,
      rating: 4.91,
      reviewsCount: 74,
      priceGuide: 1320000,
      priceAgency: 1580000,
      minPax: 2,
      maxPax: 8,
      bookedPax: 4,
      featured: false,
      hiddenGem: true,
      photo: "assets/photos/pkg-gayo-coffee.jpg",
      gallery: [
        "assets/photos/pkg-gayo-coffee.jpg",
        "assets/photos/pkg-gunung-tujuh.jpg",
        "assets/photos/pkg-solo-culinary.jpg"
      ],
      summary: bi(
        "Memetik ceri kopi merah langsung di kebun 1.400 mdpl, mengikuti sesi cupping bersama roaster lokal Takengon, dan menyantap ikan depik khas tepi Danau Lut Tawar.",
        "Hand-pick ripe red Arabica cherries at 1,400m elevation, join a guided cupping session with local Takengon roasters, and feast on crisp depik fish beside Lake Lut Tawar."
      ),
      localAdvantage: bi(
        "Masuk langsung ke kebun petani keluarga Gayo, membawa pulang 250g biji sangrai pilihan sendiri, dan tur kuliner malam pasar Takengon.",
        "Direct access to a family-owned Gayo coffee farm, 250g of your own roasted beans to take home, and a guided Takengon night-market tasting."
      ),
      agencyAdvantage: bi(
        "Mobil MPV AC dari Banda Aceh / Bandara Rembele, penginapan tepi danau berpanorama kabut, sesi cupping bersertifikat, dan makan lengkap.",
        "Private AC transport from Banda Aceh or Rembele Airport, misty lakeside lodge stay, certified Q-grader cupping session, and full board."
      ),
      cancelPolicy: bi("Pembatalan gratis hingga H-3 sebelum keberangkatan", "Free cancellation up to 3 days before departure"),
      dates: [
        { id: "d1", range: "21 – 23 Mei 2026", slotsLeft: 4, status: "Tersedia" },
        { id: "d2", range: "04 – 06 Jun 2026", slotsLeft: 6, status: "Tersedia" }
      ],
      itinerary: [
        {
          day: 1,
          time: "09:30 – 18:00",
          title: bi("Kebun Kopi Pegasing & Proses Pasca-Panen", "Pegasing Coffee Estate & Honey Processing"),
          desc: bi("Jalan santai di lereng kebun arabika, mencoba petik merah bersama petani, dan melihat proses pengeringan natural serta honey process.", "Stroll highland coffee ridges, hand-pick ripe cherries alongside farmers, and see natural and honey-process drying beds."),
          photo: "assets/photos/pkg-gayo-coffee.jpg"
        },
        {
          day: 2,
          time: "07:00 – 17:00",
          title: bi("Pantan Terong, Cupping Lab & Danau Lut Tawar", "Pantan Terong, Cupping Lab & Lake Lut Tawar"),
          desc: bi("Menikmati panorama lembah dari Pantan Terong, sesi cupping 6 profil sangrai, dan makan siang ikan depik segar di tepi danau.", "Take in valley views from Pantan Terong, cup six single-origin roast profiles, and enjoy crispy lakeside depik fish for lunch."),
          photo: "assets/photos/pkg-gunung-tujuh.jpg"
        },
        {
          day: 3,
          time: "08:00 – 13:30",
          title: bi("Pasar Rempah Pagi & Seduh Santai", "Morning Spice Market & Farewell Brew"),
          desc: bi("Belanja rempah pegunungan dan kopi saring khas Aceh sebelum kembali ke bandara.", "Browse highland spices and share a farewell traditional Aceh pour-over before heading to the airport."),
          photo: "assets/photos/pkg-gayo-coffee.jpg"
        }
      ],
      facilitiesGuide: [
        { icon: "compass", label: bi("Pemandu petani & roaster lokal Gayo", "Local Gayo farmer & roaster host") },
        { icon: "home", label: bi("Penginapan kebun kopi tepi danau (2 malam)", "Lakeside coffee-farm cottage (2 nights)") },
        { icon: "utensils", label: bi("Sesi cupping, oleh-oleh 250g kopi & makan 5x", "Cupping flight, 250g coffee bag & 5 meals") }
      ],
      facilitiesAgency: [
        { icon: "car", label: bi("Antar-jemput Bandara Rembele / Banda Aceh", "Rembele Airport / Banda Aceh transfer") },
        { icon: "building", label: bi("Hotel tepi Danau Lut Tawar (2 malam)", "Lake Lut Tawar waterfront hotel (2 nights)") },
        { icon: "camera", label: bi("Dokumentasi foto & sertifikat kelas seduh", "Trip photography & brewing workshop certificate") }
      ],
      guideIds: ["richita", "joseline"],
      agencyIds: ["travelik", "travelsmart"],
      reviews: [
        {
          author: "Fajar Nugraha",
          date: "Apr 2026",
          rating: 4.9,
          provider: bi("Raisa Larasati (Tour Guide Lokal)", "Raisa Larasati (Local Tour Guide)"),
          text: bi(
            "Buat pecinta kopi ini surga banget. Sesi cupping sambil lihat kabut Danau Lut Tawar nggak ada duanya.",
            "Pure paradise for coffee lovers. Cupping single-origin lots while watching mist drift across Lake Lut Tawar is unmatched."
          )
        }
      ]
    },
    {
      id: "ubud-sidemen-wellness",
      title: bi("Retret Sawah Sidemen & Jamu Herbal Bali", "Sidemen Valley Retreat & Balinese Herbal Craft"),
      region: "Bali & Nusa Tenggara",
      province: bi("Bali", "Bali"),
      location: bi("Sidemen, Karangasem, Bali", "Sidemen, East Bali"),
      category: "Desa & Wellness",
      duration: "3H 2M",
      days: 3,
      nights: 2,
      rating: 4.93,
      reviewsCount: 156,
      priceGuide: 1490000,
      priceAgency: 1790000,
      minPax: 1,
      maxPax: 8,
      bookedPax: 4,
      featured: true,
      hiddenGem: false,
      photo: "assets/photos/pkg-sidemen-bali.jpg",
      gallery: [
        "assets/photos/pkg-sidemen-bali.jpg",
        "assets/photos/pkg-komodo-padar.jpg",
        "assets/photos/pkg-solo-culinary.jpg"
      ],
      summary: bi(
        "Melambat di lembah sawah hijau Sidemen berlatar Gunung Agung: jalan pagi menyusuri subak, meracik jamu dan lulur herbal segar, serta yoga senja di pendopo bambu.",
        "Slow down in East Bali's tranquil Sidemen rice valley below Mount Agung: morning subak irrigation walks, fresh herbal jamu making, and sunset yoga in an open bamboo pavilion."
      ),
      localAdvantage: bi(
        "Dipandu peracik herbal dan keluarga penenun songket Sidemen, makan menu nabati segar dari kebun belakang, dan jauh dari kemacetan Bali Selatan.",
        "Hosted by Sidemen herbalists and songket-weaving families, serving garden-to-table plant-forward dishes far from South Bali traffic."
      ),
      agencyAdvantage: bi(
        "Antar-jemput Bandara Ngurah Rai privat, vila bambu butik 2 malam, sesi spa tradisional Bali 60 menit, dan instruktur yoga bersertifikat.",
        "Private Ngurah Rai airport transfer, 2-night boutique bamboo villa, 60-minute Balinese spa session, and certified yoga instructor."
      ),
      cancelPolicy: bi("Pembatalan gratis hingga H-3 sebelum keberangkatan", "Free cancellation up to 3 days before departure"),
      dates: [
        { id: "d1", range: "15 – 17 Mei 2026", slotsLeft: 4, status: "Tersedia" },
        { id: "d2", range: "29 – 31 Mei 2026", slotsLeft: 5, status: "Tersedia" }
      ],
      itinerary: [
        {
          day: 1,
          time: "11:00 – 19:00",
          title: bi("Check-In Lembah Bambu & Yoga Senja", "Bamboo Valley Arrival & Sunset Yoga"),
          desc: bi("Minuman selamat datang loloh cemcem segar, jalan santai di pematang sawah, dan sesi peregangan tenang menghadap Gunung Agung.", "Welcome glass of chilled loloh cemcem tonic, golden-hour paddy stroll, and gentle restorative flow facing Mount Agung."),
          photo: "assets/photos/pkg-sidemen-bali.jpg"
        },
        {
          day: 2,
          time: "06:30 – 17:00",
          title: bi("Jalan Subak Pagi, Kelas Jamu & Tenun Endek", "Morning Subak Walk, Herbal Jamu & Endek Weaving"),
          desc: bi("Memetik rempah kebun desa bersama ibu lokal, meracik jamu kunyit asam hangat, dan mengunjungi rumah tenun ikat tradisional Sidemen.", "Forage fresh garden roots with local hosts, press your own turmeric-tamarind jamu, and visit a quiet Sidemen handloom studio."),
          photo: "assets/photos/pkg-solo-culinary.jpg"
        },
        {
          day: 3,
          time: "07:30 – 13:00",
          title: bi("Mata Air Gembleng & Makan Siang Lembah", "Gembleng Rock Pools & Valley Farewell Lunch"),
          desc: bi("Berendam di kolam batu alami berpanorama hutan kelapa sebelum makan siang santai dan perjalanan kembali.", "Dip in spring-fed infinity rock pools overlooking palm groves before a relaxed valley lunch and drop-off."),
          photo: "assets/photos/pkg-sidemen-bali.jpg"
        }
      ],
      facilitiesGuide: [
        { icon: "home", label: bi("Vila kayu keluarga tepi sawah (2 malam)", "Family rice-field timber cottage (2 nights)") },
        { icon: "utensils", label: bi("Sarapan organik, kelas jamu & makan 4x", "Organic breakfasts, jamu class & 4 meals") },
        { icon: "compass", label: bi("Pemandu desa Sidemen & sesi yoga pagi", "Sidemen village host & morning yoga") }
      ],
      facilitiesAgency: [
        { icon: "car", label: bi("Antar-jemput privat Bandara Denpasar / Ubud", "Private Denpasar Airport / Ubud transfer") },
        { icon: "building", label: bi("Eco-villa bambu butik (2 malam)", "Boutique bamboo eco-villa (2 nights)") },
        { icon: "shield", label: bi("Pijat relaksasi Bali 60 menit & asuransi", "60-min Balinese massage & travel insurance") }
      ],
      guideIds: ["joseline", "richita"],
      agencyIds: ["travelik", "travelsmart"],
      reviews: [
        {
          author: "Nabila Putri",
          date: "Apr 2026",
          rating: 5,
          provider: bi("Nadia Kusuma (Tour Guide Lokal)", "Nadia Kusuma (Local Tour Guide)"),
          text: bi(
            "Sidemen masih sepi dan asri banget. Pulang dari retret ini badan terasa ringan dan dapat resep jamu segar buat di rumah.",
            "Sidemen is still wonderfully peaceful. Came back feeling completely recharged with fresh herbal jamu recipes to make at home."
          )
        }
      ]
    },
    {
      id: "belitung-granite-hopping",
      title: bi("Batu Granit Pulau Lengkuas & Layar Belitung", "Lengkuas Granite Islands & Belitung Sailing"),
      region: "Sumatra",
      province: bi("Bangka Belitung", "Bangka Belitung"),
      location: bi("Tanjung Kelayang, Belitung", "Tanjung Kelayang, Belitung"),
      category: "Pantai & Pulau",
      duration: "3H 2M",
      days: 3,
      nights: 2,
      rating: 4.88,
      reviewsCount: 137,
      priceGuide: 1120000,
      priceAgency: 1340000,
      minPax: 2,
      maxPax: 12,
      bookedPax: 7,
      featured: false,
      hiddenGem: false,
      photo: "assets/photos/pkg-belitung.jpg",
      gallery: [
        "assets/photos/pkg-belitung.jpg",
        "assets/photos/pkg-raja-ampat.jpg"
      ],
      summary: bi(
        "Island hopping perahu kayu di perairan tenang Belitung: menjelajahi formasi granit raksasa Tanjung Tinggi, mercusuar bersejarah Pulau Lengkuas, dan mencicipi mie Belitung.",
        "Sail calm turquoise waters on a wooden boat across Belitung's giant granite coastline—visit the historic Lengkuas lighthouse, hidden sandbars, and Manggar's famous coffee shops."
      ),
      localAdvantage: bi(
        "Kapten perahu nelayan Tanjung Kelayang yang tahu sudut granit sepi, ikan bakar pinggir pantai, dan tur kedai kopi legendaris Manggar.",
        "Local Tanjung Kelayang boat captain who knows uncrowded granite coves, beachside grilled catch, and classic Manggar coffee houses."
      ),
      agencyAdvantage: bi(
        "Antar-jemput Bandara H.A.S. Hanandjoeddin, hotel tepi pantai 2 malam, perahu privat, alat snorkeling, dan makan siang gangan khas Belitung.",
        "Hanandjoeddin Airport transfer, 2-night beachfront hotel, private island-hopping boat, snorkel gear, and traditional Belitung gangan lunch."
      ),
      cancelPolicy: bi("Pembatalan gratis hingga H-2 sebelum keberangkatan", "Free cancellation up to 2 days before departure"),
      dates: [
        { id: "d1", range: "16 – 18 Mei 2026", slotsLeft: 5, status: "Tersedia" },
        { id: "d2", range: "23 – 25 Mei 2026", slotsLeft: 7, status: "Tersedia" }
      ],
      itinerary: [
        {
          day: 1,
          time: "10:00 – 18:00",
          title: bi("Pantai Tanjung Tinggi & Senja Batu Granit", "Tanjung Tinggi Boulders & Sunset Cove"),
          desc: bi("Menyusuri celah batu granit purba berair jernih, bermain paddleboard santai, dan makan malam seafood khas Tanjung Pandan.", "Explore ancient coastal granite boulders, enjoy calm sunset swimming, and dine on fresh Tanjung Pandan seafood."),
          photo: "assets/photos/pkg-belitung.jpg"
        },
        {
          day: 2,
          time: "08:00 – 16:30",
          title: bi("Island Hopping Pulau Lengkuas, Batu Berlayar & Kepayang", "Lengkuas Lighthouse, Batu Berlayar & Kepayang"),
          desc: bi("Snorkeling di sekitar mercusuar kolonial 1882, singgah pulau pasir saat air surut, dan makan siang di Pulau Kepayang.", "Snorkel bright coral around the 1882 lighthouse, pause on tidal sand islands, and enjoy lunch on Kepayang Island."),
          photo: "assets/photos/pkg-raja-ampat.jpg"
        },
        {
          day: 3,
          time: "08:00 – 13:00",
          title: bi("Danau Kaolin & Kopi Kong Djie", "Kaolin Blue Lake & Heritage Coffee"),
          desc: bi("Melihat kontras air biru mineral Danau Kaolin dan menyeruput kopi tradisional sebelum pulang.", "Stop by the luminous mineral pools of Kaolin Lake and sip traditional Belitung drip coffee before departure."),
          photo: "assets/photos/pkg-belitung.jpg"
        }
      ],
      facilitiesGuide: [
        { icon: "compass", label: bi("Perahu kayu pulau + pemandu warga Belitung", "Wooden island boat + local Belitung guide") },
        { icon: "home", label: bi("Homestay bersih dekat pantai (2 malam)", "Coastal guesthouse stay (2 nights)") },
        { icon: "utensils", label: bi("Makan 4x termasuk mie Belitung & gangan", "4 meals including Belitung noodles & gangan") }
      ],
      facilitiesAgency: [
        { icon: "car", label: bi("Antar-jemput bandara & mobil MPV AC", "Airport transfer & private AC MPV") },
        { icon: "building", label: bi("Resort pantai bintang 3 (2 malam)", "3-star beachfront resort (2 nights)") },
        { icon: "camera", label: bi("Alat snorkeling lengkap & foto underwater", "Full snorkel set & underwater photos") }
      ],
      guideIds: ["joseline", "randi"],
      agencyIds: ["travelsmart", "travelik"],
      reviews: [
        {
          author: "Yudha Kusnadi",
          date: "Apr 2026",
          rating: 4.9,
          provider: bi("Nadia Kusuma (Tour Guide Lokal)", "Nadia Kusuma (Local Tour Guide)"),
          text: bi(
            "Ramah banget buat liburan keluarga maupun solo. Airnya tenang seperti kolam dan makanan lautnya segar semua.",
            "Super welcoming for both families and solo travelers. The sea was calm as a pool and every seafood meal was ocean-fresh."
          )
        }
      ]
    },
    {
      id: "banda-neira-spice",
      title: bi("Jejak Pala Banda Neira & Gunung Api Banda", "Banda Neira Spice Trail & Volcanic Reefs"),
      region: "Papua & Maluku",
      province: bi("Maluku", "Maluku"),
      location: bi("Kepulauan Banda, Maluku Tengah", "Banda Islands, Central Maluku"),
      category: "Hidden Gem",
      duration: "4H 3M",
      days: 4,
      nights: 3,
      rating: 4.96,
      reviewsCount: 68,
      priceGuide: 2890000,
      priceAgency: 3350000,
      minPax: 2,
      maxPax: 8,
      bookedPax: 4,
      featured: true,
      hiddenGem: true,
      photo: "assets/photos/pkg-banda-neira.jpg",
      gallery: [
        "assets/photos/pkg-banda-neira.jpg",
        "assets/photos/pkg-raja-ampat.jpg"
      ],
      summary: bi(
        "Menyusuri sejarah perdagangan rempah dunia di Benteng Belgica, mencicipi selai pala dan ikan kuah pala di rumah kolonial tua, lalu snorkeling di lava flow Gunung Api Banda.",
        "Walk centuries of spice-trade history at Fort Belgica, taste nutmeg jam and spiced reef fish at heritage waterfront homes, and snorkel coral growing over volcanic lava flow."
      ),
      localAdvantage: bi(
        "Dipandu sejarawan lokal Neira, kunjungan kebun pala berusia ratusan tahun di Pulau Banda Besar, dan perahu tradisional ke Pulau Hatta.",
        "Led by a local Neira historian, visiting centuries-old nutmeg groves on Banda Besar and crossing by wooden longboat to Hatta Island."
      ),
      agencyAdvantage: bi(
        "Koordinasi penuh tiket kapal cepat Ambon–Banda PP, penginapan heritage menghadap Gunung Api, alat snorkeling, dan asuransi perjalanan.",
        "Coordinated round-trip Ambon–Banda fast ferry tickets, volcano-view heritage inn, snorkel equipment, and full travel insurance."
      ),
      cancelPolicy: bi("Pembatalan gratis hingga H-7 sebelum keberangkatan", "Free cancellation up to 7 days before departure"),
      dates: [
        { id: "d1", range: "28 – 31 Mei 2026", slotsLeft: 4, status: "Tersedia" },
        { id: "d2", range: "18 – 21 Jun 2026", slotsLeft: 5, status: "Tersedia" }
      ],
      itinerary: [
        {
          day: 1,
          time: "09:00 – 18:00",
          title: bi("Dermaga Neira, Benteng Belgica & Rumah Pengasingan", "Neira Harbor, Fort Belgica & Heritage Walk"),
          desc: bi("Jalan kaki sore menyusuri bangunan bersejarah, rumah pengasingan Bung Hatta & Sjahrir, lalu melihat senja di puncak Benteng Belgica.", "Afternoon heritage stroll through colonial streets and independence exile houses, finishing with sunset atop pentagonal Fort Belgica."),
          photo: "assets/photos/pkg-banda-neira.jpg"
        },
        {
          day: 2,
          time: "07:30 – 16:30",
          title: bi("Snorkeling Lava Flow & Kebun Pala Banda Besar", "Lava Flow Reef & Banda Besar Nutmeg Groves"),
          desc: bi("Berenang di atas gugusan karang raksasa yang tumbuh di aliran lava 1988, lanjut mencicipi kue kenari dan sirup pala segar di kebun warga.", "Snorkel thriving table corals over the 1988 lava flow, then sample roasted kenari-nut cakes and fresh nutmeg syrup in village groves."),
          photo: "assets/photos/pkg-raja-ampat.jpg"
        },
        {
          day: 3,
          time: "07:00 – 17:00",
          title: bi("Pulau Hatta & Pantai Pasir Putih Nailaka", "Hatta Island & Nailaka Sandbar"),
          desc: bi("Menjelajahi terumbu dinding curam Pulau Hatta dan bersantai di pantai sunyi Nailaka tanpa sinyal.", "Drift along Hatta Island's crystal drop-off reef and unplug on Nailaka's untouched white sandbar."),
          photo: "assets/photos/pkg-belitung.jpg"
        },
        {
          day: 4,
          time: "07:30 – 14:00",
          title: bi("Pasar Ikan Pagi Neira & Kapal Kembali", "Neira Morning Market & Return Crossing"),
          desc: bi("Menikmati kopi kenari di tepi pelabuhan sebelum kapal cepat berangkat menuju Ambon.", "Sip warm kenari-almond coffee along the harbor before boarding the fast boat back to Ambon."),
          photo: "assets/photos/pkg-banda-neira.jpg"
        }
      ],
      facilitiesGuide: [
        { icon: "home", label: bi("Penginapan kolonial tepi laut Neira (3 malam)", "Waterfront heritage guesthouse in Neira (3 nights)") },
        { icon: "compass", label: bi("Pemandu sejarah & kapten perahu lokal", "Local Neira historian & wooden boat captain") },
        { icon: "utensils", label: bi("Makan 3x sehari menu khas rempah Banda", "3 daily Banda spice-island meals") }
      ],
      facilitiesAgency: [
        { icon: "ticket", label: bi("Tiket kapal cepat Ambon–Banda PP terjamin", "Guaranteed Ambon–Banda fast ferry tickets") },
        { icon: "building", label: bi("Hotel heritage menghadap Gunung Api (3 malam)", "Volcano-view heritage hotel (3 nights)") },
        { icon: "camera", label: bi("Perlengkapan snorkeling & foto bawah air", "Snorkel gear & underwater photo set") }
      ],
      guideIds: ["randi", "joseline"],
      agencyIds: ["travelsmart", "javaexpress"],
      reviews: [
        {
          author: "Dina Septiani",
          date: "Mar 2026",
          rating: 5,
          provider: bi("Dimas Wibowo (Tour Guide Lokal)", "Dimas Wibowo (Local Tour Guide)"),
          text: bi(
            "Banda Neira benar-benar bikin jatuh cinta. Perpaduan sejarah, aroma pala, dan karang lava flow-nya tiada tanding.",
            "Banda Neira steals your heart. The blend of living history, nutmeg groves, and volcanic coral reefs is unlike anywhere else."
          )
        }
      ]
    },
    {
      id: "solo-heritage-culinary",
      title: bi("Pasar Gede Solo, Keraton & Jamu Tradisional", "Solo Royal Quarter, Pasar Gede & Street Flavors"),
      region: "Jawa",
      province: bi("Jawa Tengah", "Central Java"),
      location: bi("Surakarta (Solo), Jawa Tengah", "Surakarta (Solo), Central Java"),
      category: "Kuliner & Kopi",
      duration: "2H 1M",
      days: 2,
      nights: 1,
      rating: 4.89,
      reviewsCount: 141,
      priceGuide: 640000,
      priceAgency: 790000,
      minPax: 1,
      maxPax: 10,
      bookedPax: 5,
      featured: false,
      hiddenGem: false,
      photo: "assets/photos/pkg-solo-culinary.jpg",
      gallery: [
        "assets/photos/pkg-solo-culinary.jpg",
        "assets/photos/pkg-gayo-coffee.jpg"
      ],
      summary: bi(
        "Jelajah rasa autentik Surakarta dari pagi hingga malam: 7 titik kuliner legendaris Pasar Gede, lokakarya batik Laweyan, serta meracik jamu gendong di kampung herbal.",
        "Taste Surakarta's living culinary heritage from morning to night: 7 iconic Pasar Gede tasting stops, a Laweyan batik house visit, and traditional herbal jamu blending."
      ),
      localAdvantage: bi(
        "Berjalan kaki bersama kurator kuliner lokal Solo tanpa antre panjang, mencicipi dawet telasih, tengkleng, selat, dan serabi hangat langsung dari dapur tua.",
        "Walk with a native Solo food curator skipping tourist traps—sampling dawet telasih, slow-simmered dishes, and warm clay-griddle serabi straight from heritage kitchens."
      ),
      agencyAdvantage: bi(
        "Penjemputan Stasiun Solo Balapan, hotel heritage di kawasan Mangkunegaran, becak wisata privat, dan seluruh kupon pencicipan kuliner.",
        "Solo Balapan train station pickup, heritage boutique hotel near Mangkunegaran, private rickshaw loop, and all tasting vouchers included."
      ),
      cancelPolicy: bi("Pembatalan gratis hingga H-2 sebelum keberangkatan", "Free cancellation up to 2 days before departure"),
      dates: [
        { id: "d1", range: "16 – 17 Mei 2026", slotsLeft: 5, status: "Tersedia" },
        { id: "d2", range: "23 – 24 Mei 2026", slotsLeft: 6, status: "Tersedia" }
      ],
      itinerary: [
        {
          day: 1,
          time: "08:30 – 20:30",
          title: bi("Pasar Gede, Pura Mangkunegaran & Kuliner Malam Ngarsopuro", "Pasar Gede Tastings, Mangkunegaran & Night Bites"),
          desc: bi("Pencicipan 5 jajanan ikonik Pasar Gede, tur sejarah arsitektur Pura Mangkunegaran, dan santap malam hangat di koridor Ngarsopuro.", "Sample five signature Pasar Gede bites, tour the Mangkunegaran Palace halls, and end with classic evening specialties along Ngarsopuro."),
          photo: "assets/photos/pkg-solo-culinary.jpg"
        },
        {
          day: 2,
          time: "07:30 – 14:00",
          title: bi("Kampung Batik Laweyan & Kelas Jamu Tradisional", "Laweyan Batik Quarter & Herbal Jamu Workshop"),
          desc: bi("Menyusuri lorong bersejarah Laweyan, belajar canting cap singkat, dan meracik jamu beras kencur bersama perajin lokal.", "Wander Laweyan's historic merchant alleys, try hand-stamped batik, and prepare spiced beras kencur tonic with a local herbalist."),
          photo: "assets/photos/pkg-solo-culinary.jpg"
        }
      ],
      facilitiesGuide: [
        { icon: "utensils", label: bi("Paket cicip 7 kuliner legendaris + kelas jamu", "7 heritage food tastings + jamu workshop") },
        { icon: "home", label: bi("Guesthouse jawa klasik kawasan Laweyan (1 malam)", "Classic Javanese guesthouse in Laweyan (1 night)") },
        { icon: "compass", label: bi("Kurator kuliner & sejarah lokal Solo", "Solo local food & history curator") }
      ],
      facilitiesAgency: [
        { icon: "building", label: bi("Hotel butik heritage Solo (1 malam)", "Solo heritage boutique hotel (1 night)") },
        { icon: "car", label: bi("Antar-jemput Stasiun Balapan & becak privat", "Balapan Station pickup & private pedicab") },
        { icon: "ticket", label: bi("Tiket Pura Mangkunegaran & seluruh kuliner", "Palace admission & all tasting vouchers") }
      ],
      guideIds: ["richita", "joseline"],
      agencyIds: ["travelik"],
      reviews: [
        {
          author: "Maya Puspita",
          date: "Apr 2026",
          rating: 4.9,
          provider: bi("Raisa Larasati (Tour Guide Lokal)", "Raisa Larasati (Local Tour Guide)"),
          text: bi(
            "Dari dawet telasih pagi sampai jamu hangat di Laweyan semuanya enak dan porsinya pas buat dicoba ramai-ramai.",
            "From morning dawet telasih to warm herbal tonics in Laweyan, every tasting stop was delicious and perfectly paced."
          )
        }
      ]
    },
    {
      id: "kerinci-gunung-tujuh",
      title: bi("Danau Kaldera Gunung Tujuh & Teh Kayu Aro", "Lake Gunung Tujuh Caldera & Kayu Aro Tea"),
      region: "Sumatra",
      province: bi("Jambi", "Jambi"),
      location: bi("Kerinci, Jambi, Sumatra", "Kerinci, Jambi, Sumatra"),
      category: "Gunung & Alam",
      duration: "3H 2M",
      days: 3,
      nights: 2,
      rating: 4.9,
      reviewsCount: 62,
      priceGuide: 1380000,
      priceAgency: 1620000,
      minPax: 2,
      maxPax: 8,
      bookedPax: 3,
      featured: false,
      hiddenGem: true,
      photo: "assets/photos/pkg-gunung-tujuh.jpg",
      gallery: [
        "assets/photos/pkg-gunung-tujuh.jpg",
        "assets/photos/pkg-gayo-coffee.jpg"
      ],
      summary: bi(
        "Mendaki ringan menembus hutan lumut menuju danau kaldera tertinggi di Asia Tenggara (1.950 mdpl), berkano di tepi air sebening cermin, dan menyeduh teh hitam Kayu Aro.",
        "Hike through mossy montane rainforest to Southeast Asia's highest caldera lake (1,950m), paddle a quiet canoe across misty water, and tour historic Kayu Aro tea estates."
      ),
      localAdvantage: bi(
        "Pemandu konservasi Desa Pelompek, kano kayu lokal di Danau Gunung Tujuh, serta menginap di pondok kayu kaki Gunung Kerinci.",
        "Conservation guide from Pelompek Village, local wooden canoe access on Lake Gunung Tujuh, and cozy timber homestay beneath Mount Kerinci."
      ),
      agencyAdvantage: bi(
        "Transportasi PP dari Bandara Minangkabau Padang, tenda & matras berkemah opsional, izin resmi TNKS, dan makan hangat 6x.",
        "Round-trip transport from Padang Airport, optional lakeside camp setup, Kerinci Seblat National Park permits, and 6 hot meals."
      ),
      cancelPolicy: bi("Pembatalan gratis hingga H-4 sebelum keberangkatan", "Free cancellation up to 4 days before departure"),
      dates: [
        { id: "d1", range: "22 – 24 Mei 2026", slotsLeft: 5, status: "Tersedia" },
        { id: "d2", range: "05 – 07 Jun 2026", slotsLeft: 6, status: "Tersedia" }
      ],
      itinerary: [
        {
          day: 1,
          time: "08:00 – 17:30",
          title: bi("Perkebunan Teh Kayu Aro & Desa Kersik Tuo", "Kayu Aro Tea Hills & Kersik Tuo Village"),
          desc: bi("Menyusuri hamparan kebun teh tertua di Indonesia berlatar kerucut Gunung Kerinci dan menikmati seduhan teh hitam segar.", "Stroll sprawling historic tea slopes framed by Mount Kerinci and enjoy freshly steeped highland black tea."),
          photo: "assets/photos/pkg-gayo-coffee.jpg"
        },
        {
          day: 2,
          time: "06:30 – 16:30",
          title: bi("Trekking Hutan Lumut & Danau Gunung Tujuh", "Cloud-Forest Hike & Lake Gunung Tujuh"),
          desc: bi("Pendakian 2,5 jam menuju bibir danau kaldera dikelilingi tujuh puncak hijau, makan siang piknik di tepian, dan mendayung perahu kayu.", "2.5-hour hike up to the tranquil caldera lake ringed by seven forest peaks, lakeside picnic lunch, and gentle boat crossing."),
          photo: "assets/photos/pkg-gunung-tujuh.jpg"
        },
        {
          day: 3,
          time: "08:00 – 14:00",
          title: bi("Rawa Bento & Kembali", "Rawa Bento Wetlands & Departure"),
          desc: bi("Menyusuri sungai padang rumput Rawa Bento dengan perahu kecil di pagi hari sebelum perjalanan pulang.", "Early-morning boat ride along the serene Rawa Bento highland marsh before heading home."),
          photo: "assets/photos/pkg-gunung-tujuh.jpg"
        }
      ],
      facilitiesGuide: [
        { icon: "compass", label: bi("Pemandu hutan Desa Pelompek & perahu danau", "Pelompek forest guide & lakeside boat") },
        { icon: "home", label: bi("Homestay kayu Kersik Tuo (2 malam)", "Kersik Tuo timber lodge (2 nights)") },
        { icon: "utensils", label: bi("Makan 5x, piknik danau & teh Kayu Aro", "5 meals, lakeside picnic & Kayu Aro tea") }
      ],
      facilitiesAgency: [
        { icon: "car", label: bi("Mobil MPV AC PP Padang – Kerinci", "Round-trip AC car Padang – Kerinci") },
        { icon: "ticket", label: bi("Simaksi resmi TNKS & tur Rawa Bento", "TNKS Park permits & Rawa Bento boat") },
        { icon: "shield", label: bi("Perlengkapan jas hujan, trekking pole & P3K", "Rain gear, trekking poles & first-aid kit") }
      ],
      guideIds: ["randi"],
      agencyIds: ["javaexpress", "travelik"],
      reviews: [
        {
          author: "Gilang Saputra",
          date: "Mar 2026",
          rating: 4.9,
          provider: bi("Dimas Wibowo (Tour Guide Lokal)", "Dimas Wibowo (Local Tour Guide)"),
          text: bi(
            "Danau Gunung Tujuh masih sunyi banget, jalurnya teduh dengan pohon lumut dan suara siamang di kejauhan.",
            "Lake Gunung Tujuh is remarkably peaceful—shaded moss trails with distant gibbon calls echoing across the caldera."
          )
        }
      ]
    },
    {
      id: "komodo-padar-sail",
      title: bi("Pelayaran Phinisi Pulau Padar & Taman Komodo", "Padar Ridge Phinisi Sail & Komodo Sanctuary"),
      region: "Bali & Nusa Tenggara",
      province: bi("Nusa Tenggara Timur", "East Nusa Tenggara"),
      location: bi("Labuan Bajo & Komodo, NTT", "Labuan Bajo & Komodo, Flores"),
      category: "Satwa & Petualangan",
      duration: "3H 2M",
      days: 3,
      nights: 2,
      rating: 4.95,
      reviewsCount: 183,
      priceGuide: 2950000,
      priceAgency: 3450000,
      minPax: 2,
      maxPax: 10,
      bookedPax: 7,
      featured: true,
      hiddenGem: false,
      photo: "assets/photos/pkg-komodo-padar.jpg",
      gallery: [
        "assets/photos/pkg-komodo-padar.jpg",
        "assets/photos/pkg-raja-ampat.jpg",
        "assets/photos/pkg-belitung.jpg"
      ],
      summary: bi(
        "Bermalam di atas kapal kayu Phinisi berlayar melintasi Taman Nasional Komodo: fajar di punggungan Pulau Padar, bertemu komodo bersama ranger resmi, dan berenang bersama pari manta.",
        "Live aboard a traditional wooden Phinisi schooner sailing through Komodo National Park: sunrise on Padar Ridge, ranger-led Komodo dragon walks, and snorkeling with manta rays."
      ),
      localAdvantage: bi(
        "Kapal Phinisi karya pelaut Bugis-Flores berkapasitas kecil (maks 10 orang), chef kapal lokal, dan jam sandar lebih awal agar jalur Padar lengang.",
        "Small-group wooden Phinisi (max 10 guests) run by local Bugis-Flores sailors, fresh onboard cooking, and early mooring to beat crowds on Padar Ridge."
      ),
      agencyAdvantage: bi(
        "Antar-jemput Bandara Komodo, kabin AC dengan kamar mandi dalam, dokumentasi drone & underwater, serta seluruh tiket masuk Taman Nasional.",
        "Komodo Airport transfers, AC cabins with en-suite bath, drone & underwater photography, and all National Park conservation fees."
      ),
      cancelPolicy: bi("Pembatalan gratis hingga H-5 sebelum keberangkatan", "Free cancellation up to 5 days before departure"),
      dates: [
        { id: "d1", range: "15 – 17 Mei 2026", slotsLeft: 3, status: "Tersedia" },
        { id: "d2", range: "29 – 31 Mei 2026", slotsLeft: 2, status: "Hampir penuh" }
      ],
      itinerary: [
        {
          day: 1,
          time: "10:00 – 20:00",
          title: bi("Pulau Kelor, Manjarite & Kalong saat Senja", "Kelor Island, Manjarite Reef & Kalong Sunset"),
          desc: bi("Berlayar dari Labuan Bajo, snorkeling santai di dermaga Manjarite, dan menyaksikan ribuan kelelawar buah terbang melintasi langit senja Pulau Kalong.", "Set sail from Labuan Bajo, snorkel Manjarite's crystal jetty, and watch thousands of fruit bats cross the crimson sky at Kalong Island."),
          photo: "assets/photos/pkg-komodo-padar.jpg"
        },
        {
          day: 2,
          time: "05:00 – 18:30",
          title: bi("Sunrise Pulau Padar, Pantai Pink & Pulau Komodo", "Padar Sunrise, Pink Beach & Komodo Ranger Walk"),
          desc: bi("Mendaki punggungan Padar untuk pemandangan tiga teluk ikonik, berenang di pasir merah muda, dan berjalan bersama ranger melihat komodo di habitat asli.", "Hike Padar's crest for its iconic triple-bay panorama, swim at rose-tinted Pink Beach, and walk safely with park rangers to spot wild Komodo dragons."),
          photo: "assets/photos/pkg-komodo-padar.jpg"
        },
        {
          day: 3,
          time: "07:00 – 13:30",
          title: bi("Manta Point, Taka Makassar & Kembali ke Labuan Bajo", "Manta Point, Taka Makassar & Return"),
          desc: bi("Snorkeling bersama pari manta, berfoto di gosong pasir Taka Makassar, lalu kapal bersandar kembali di Labuan Bajo.", "Drift snorkel with graceful reef mantas, stop at crescent-shaped Taka Makassar sandbar, and sail smoothly back to Labuan Bajo."),
          photo: "assets/photos/pkg-raja-ampat.jpg"
        }
      ],
      facilitiesGuide: [
        { icon: "compass", label: bi("Kapal Phinisi kabin sharing AC & pemandu lokal", "AC Phinisi cabin cruise & local sea guide") },
        { icon: "utensils", label: bi("Makan 7x, camilan sore & kopi Flores di dek", "7 meals, sunset snacks & Flores coffee on deck") },
        { icon: "ticket", label: bi("Tiket Taman Nasional Komodo & ranger resmi", "Komodo Park admission & certified ranger") }
      ],
      facilitiesAgency: [
        { icon: "home", label: bi("Kabin privat AC + kamar mandi dalam di Phinisi", "Private AC en-suite cabin aboard Phinisi") },
        { icon: "car", label: bi("Antar-jemput Bandara Komodo PP", "Round-trip Komodo Airport transfers") },
        { icon: "camera", label: bi("Fotografer kapal + drone & alat snorkeling", "Onboard photographer, drone & snorkel gear") }
      ],
      guideIds: ["randi", "joseline"],
      agencyIds: ["travelsmart", "javaexpress"],
      reviews: [
        {
          author: "Sinta Maharani",
          date: "Apr 2026",
          rating: 5,
          provider: bi("Travel Smart Nusantara", "Travel Smart Nusantara"),
          text: bi(
            "Kapalnya bersih, krunya sigap, dan kami jadi rombongan pertama yang sampai puncak Padar sebelum ramai!",
            "Spotless Phinisi, attentive crew, and we were the very first group to reach Padar viewpoint before the crowds arrived!"
          )
        }
      ]
    },
    {
      id: "hanoi-ninh-binh",
      title: bi("Sungai Karst Ninh Binh & Kopi Telur Hanoi", "Ninh Binh Karst Waterways & Hanoi Old Quarter"),
      region: "Luar Negeri",
      province: bi("Vietnam", "Vietnam"),
      location: bi("Hanoi & Ninh Binh, Vietnam", "Hanoi & Ninh Binh, Vietnam"),
      category: "Hidden Gem",
      duration: "4H 3M",
      days: 4,
      nights: 3,
      rating: 4.94,
      reviewsCount: 79,
      priceGuide: 4450000,
      priceAgency: 5150000,
      minPax: 2,
      maxPax: 8,
      bookedPax: 4,
      featured: true,
      hiddenGem: true,
      photo: "assets/photos/pkg-ninh-binh.jpg",
      gallery: [
        "assets/photos/pkg-ninh-binh.jpg",
        "assets/photos/pkg-chiang-mai.jpg"
      ],
      summary: bi(
        "Rute luar negeri bebas repot dengan pemandu dwibahasa: berperahu dayung menembus gua kapur Tam Coc di Ninh Binh, bersepeda di tepi sawah, dan tur kopi telur di Kota Tua Hanoi.",
        "Seamless international escape with a bilingual guide: glide by sampan through Tam Coc's limestone river caves in Ninh Binh, cycle quiet rice lanes, and taste egg coffee in Hanoi's Old Quarter."
      ),
      localAdvantage: bi(
        "Pemandu lokal fasih Bahasa Indonesia & Inggris, akses gang kuliner tersembunyi Hanoi, serta rute sepeda pedesaan Ninh Binh bebas rombongan bus besar.",
        "Indonesian- & English-speaking local host, hidden Old Quarter alleyway food gems, and backroad Ninh Binh cycling routes away from tour buses."
      ),
      agencyAdvantage: bi(
        "Penjemputan Bandara Noi Bai, hotel butik di Hanoi & bungalow lembah Tam Coc, transportasi van VIP, serta dukungan CS Lokara 24 jam.",
        "Noi Bai Airport pickup, Hanoi boutique hotel + Tam Coc valley bungalow, VIP limousine van transfers, and 24/7 Lokara support."
      ),
      cancelPolicy: bi("Pembatalan gratis hingga H-7 sebelum keberangkatan", "Free cancellation up to 7 days before departure"),
      dates: [
        { id: "d1", range: "18 – 21 Jun 2026", slotsLeft: 4, status: "Tersedia" },
        { id: "d2", range: "09 – 12 Jul 2026", slotsLeft: 6, status: "Tersedia" }
      ],
      itinerary: [
        {
          day: 1,
          time: "13:00 – 21:00",
          title: bi("Gang Kuliner Kota Tua Hanoi & Kopi Telur", "Hanoi Old Quarter Alleyways & Egg Coffee"),
          desc: bi("Jalan kaki sore mengelilingi Danau Hoan Kiem, mencicipi bun cha dan pho rumahan, lalu duduk di kedai kopi telur klasik lantai dua.", "Late-afternoon stroll around Hoan Kiem Lake, tasting family-run pho and bun cha before sipping classic whisked egg coffee above the street."),
          photo: "assets/photos/pkg-ninh-binh.jpg"
        },
        {
          day: 2,
          time: "08:00 – 17:30",
          title: bi("Perahu Dayung Tam Coc & Puncak Hang Mua", "Tam Coc Sampan Boats & Hang Mua Overlook"),
          desc: bi("Menyusuri Sungai Ngo Dong dengan perahu dayung melintasi tiga gua alam, makan siang desa, lalu mendaki tangga batu Hang Mua saat senja.", "Drift down the Ngo Dong River through three limestone river caves, enjoy countryside lunch, and climb Hang Mua Dragon Peak for golden hour."),
          photo: "assets/photos/pkg-ninh-binh.jpg"
        },
        {
          day: 3,
          time: "07:30 – 16:30",
          title: bi("Sepeda Desa Trang An & Pagoda Bich Dong", "Trang An Village Cycling & Bich Dong Pagoda"),
          desc: bi("Bersepeda santai di jalan setapak sawah dan kolam teratai menuju pagoda tebing kuno sebelum kembali ke Hanoi.", "Cycle quiet lanes bordered by lotus ponds and sheer karst cliffs to ancient Bich Dong cave pagoda before returning to Hanoi."),
          photo: "assets/photos/pkg-chiang-mai.jpg"
        },
        {
          day: 4,
          time: "08:30 – 13:00",
          title: bi("Pasar Pagi & Pengantaran Bandara Noi Bai", "Morning Craft Market & Airport Transfer"),
          desc: bi("Waktu santai membeli teh teratai dan keramik Bat Trang sebelum pengantaran ke bandara.", "Leisure morning browsing lotus tea and Bat Trang ceramics before seamless airport drop-off."),
          photo: "assets/photos/pkg-ninh-binh.jpg"
        }
      ],
      facilitiesGuide: [
        { icon: "compass", label: bi("Pemandu lokal berbahasa Indonesia & Inggris", "Indonesian- & English-speaking local guide") },
        { icon: "home", label: bi("Hotel butik Hanoi & bungalow Ninh Binh (3 malam)", "Hanoi boutique hotel & Ninh Binh bungalow (3 nights)") },
        { icon: "ticket", label: bi("Perahu dayung Tam Coc, sepeda & tiket situs", "Tam Coc sampan ride, bicycles & all entry tickets") }
      ],
      facilitiesAgency: [
        { icon: "car", label: bi("Antar-jemput Bandara Noi Bai & van VIP", "Noi Bai Airport pickup & VIP limousine van") },
        { icon: "utensils", label: bi("Sarapan harian + tur kuliner & kopi telur", "Daily breakfasts + guided street-food & coffee tour") },
        { icon: "shield", label: bi("Asuransi perjalanan luar negeri & CS 24 jam", "International travel insurance & 24/7 support") }
      ],
      guideIds: ["richita", "joseline"],
      agencyIds: ["travelik"],
      reviews: [
        {
          author: "Dewi Anggraini",
          date: "Apr 2026",
          rating: 5,
          provider: bi("Raisa Larasati (Tour Guide Lokal)", "Raisa Larasati (Local Tour Guide)"),
          text: bi(
            "Rute Ninh Binh-nya tenang banget, jauh lebih terasa autentik dibanding tur rombongan biasa. Kopi telur di gang kecil Hanoi juara!",
            "The Ninh Binh route felt calm and genuinely local—nothing like rushed bus tours. That hidden egg coffee spot in Hanoi was unforgettable!"
          )
        }
      ]
    },
    {
      id: "jeju-olle-trail",
      title: bi("Jalur Pesisir Jeju Olle & Kebun Teh Hijau", "Jeju Olle Coastal Trail & Green Tea Hills"),
      region: "Luar Negeri",
      province: bi("Korea Selatan", "South Korea"),
      location: bi("Pulau Jeju, Korea Selatan", "Jeju Island, South Korea"),
      category: "Desa & Wellness",
      duration: "4H 3M",
      days: 4,
      nights: 3,
      rating: 4.92,
      reviewsCount: 64,
      priceGuide: 5950000,
      priceAgency: 6750000,
      minPax: 2,
      maxPax: 8,
      bookedPax: 3,
      featured: false,
      hiddenGem: false,
      photo: "assets/photos/pkg-jeju-olle.jpg",
      gallery: [
        "assets/photos/pkg-jeju-olle.jpg",
        "assets/photos/pkg-sidemen-bali.jpg"
      ],
      summary: bi(
        "Menyusuri jalur jalan kaki pesisir batu basal Jeju Olle yang ikonik, mencicipi matcha segar di kebun teh O'sulloc, dan mengenal budaya penyelam wanita Haenyeo.",
        "Walk the windswept volcanic coast of the iconic Jeju Olle Trail, taste stone-ground green tea across rolling tea hills, and learn the living heritage of Jeju's Haenyeo sea divers."
      ),
      localAdvantage: bi(
        "Pemandu lokal Korea fasih Inggris & Indonesia, ritme jalan kaki santai 6–8 km per hari dengan singgah kafe pesisir independen dan kebun jeruk hallabong.",
        "Bilingual Jeju host guiding an unhurried 6–8 km daily coastal walk with stops at independent seaside roasteries and hallabong tangerine orchards."
      ),
      agencyAdvantage: bi(
        "Antar-jemput Bandara Internasional Jeju, hotel pemandangan laut di Seogwipo, mobil van privat untuk bagasi, dan rekomendasi kuliner ramah muslim/vegetarian.",
        "Jeju Airport pickup, ocean-view Seogwipo hotel, private luggage-support van, and curated halal/vegetarian dining options."
      ),
      cancelPolicy: bi("Pembatalan gratis hingga H-7 sebelum keberangkatan", "Free cancellation up to 7 days before departure"),
      dates: [
        { id: "d1", range: "25 – 28 Jun 2026", slotsLeft: 5, status: "Tersedia" },
        { id: "d2", range: "16 – 19 Jul 2026", slotsLeft: 6, status: "Tersedia" }
      ],
      itinerary: [
        {
          day: 1,
          time: "11:00 – 19:00",
          title: bi("Pantai Aewol & Jalur Pesisir Basal", "Aewol Coastline & Basalt Seaside Walk"),
          desc: bi("Tiba di Jeju, berjalan santai menyusuri jalur pesisir Handam berair biru jernih dan menikmati teh jeruk hallabong hangat saat senja.", "Arrive in Jeju, follow the Handam coastal boardwalk past crystal turquoise coves, and unwind with warm hallabong citrus tea at dusk."),
          photo: "assets/photos/pkg-jeju-olle.jpg"
        },
        {
          day: 2,
          time: "08:00 – 17:00",
          title: bi("Jalur Jeju Olle Rute 7 & Tebing Jusangjeolli", "Jeju Olle Route 7 & Jusangjeolli Cliffs"),
          desc: bi("Jalan santai melewati tebing heksagonal vulkanik, pelabuhan kecil nelayan, dan makan siang seafood segar di Seogwipo.", "Hike scenic coastal Route 7 past hexagonal volcanic cliffs, quiet fishing harbors, and savor fresh Seogwipo coastal cuisine."),
          photo: "assets/photos/pkg-jeju-olle.jpg"
        },
        {
          day: 3,
          time: "08:30 – 17:30",
          title: bi("Perkebunan Teh Hijau & Puncak Seongsan Ilchulbong", "Green Tea Fields & Seongsan Sunrise Peak"),
          desc: bi("Mencicipi teh hijau musiman di hamparan bukit teh, melihat pertunjukan Haenyeo, dan menjelajahi kawah pesisir Seongsan.", "Sample seasonal green tea overlooking manicured hills, meet Haenyeo coastal divers, and explore the iconic Seongsan volcanic cone."),
          photo: "assets/photos/pkg-sidemen-bali.jpg"
        },
        {
          day: 4,
          time: "09:00 – 13:30",
          title: bi("Pasar Dongmun & Kembali ke Bandara Jeju", "Dongmun Market & Jeju Airport Drop-Off"),
          desc: bi("Belanja camilan lokal dan teh Jeju di Pasar Dongmun sebelum pengantaran ke bandara.", "Pick up Jeju green tea and local market snacks at Dongmun Traditional Market before airport transfer."),
          photo: "assets/photos/pkg-jeju-olle.jpg"
        }
      ],
      facilitiesGuide: [
        { icon: "compass", label: bi("Pemandu jalan kaki Jeju berbahasa ID & EN", "Indonesian- & English-speaking Jeju trail host") },
        { icon: "home", label: bi("Guesthouse butik tepi laut Seogwipo (3 malam)", "Seogwipo seaside boutique stay (3 nights)") },
        { icon: "utensils", label: bi("Sarapan harian & sesi teh hijau Jeju", "Daily breakfast & Jeju green tea tasting") }
      ],
      facilitiesAgency: [
        { icon: "car", label: bi("Mobil privat + dukungan bagasi selama jalan", "Private van + daily luggage shuttle") },
        { icon: "building", label: bi("Hotel ocean-view bintang 4 (3 malam)", "4-star ocean-view hotel (3 nights)") },
        { icon: "shield", label: bi("Tiket situs UNESCO & asuransi perjalanan", "UNESCO site tickets & travel insurance") }
      ],
      guideIds: ["joseline", "richita"],
      agencyIds: ["travelik"],
      reviews: [
        {
          author: "Putri Wulandari",
          date: "Apr 2026",
          rating: 4.9,
          provider: bi("Nadia Kusuma (Tour Guide Lokal)", "Nadia Kusuma (Local Tour Guide)"),
          text: bi(
            "Jalan santai di Jeju Olle sambil lihat laut biru dan kebun teh benar-benar menyegarkan pikiran. Logistik bagasinya praktis sekali.",
            "Walking the Jeju Olle coast between cobalt water and green tea hills was deeply refreshing. Having luggage shuttled ahead made it effortless."
          )
        }
      ]
    },
    {
      id: "chiang-mai-lanna",
      title: bi("Lampion Lanna Chiang Mai & Desa Keramik", "Chiang Mai Lanna Craft Villages & Mountain Temples"),
      region: "Luar Negeri",
      province: bi("Thailand", "Thailand"),
      location: bi("Chiang Mai, Thailand Utara", "Chiang Mai, Northern Thailand"),
      category: "Budaya & Sejarah",
      duration: "3H 2M",
      days: 3,
      nights: 2,
      rating: 4.91,
      reviewsCount: 86,
      priceGuide: 3950000,
      priceAgency: 4550000,
      minPax: 2,
      maxPax: 8,
      bookedPax: 4,
      featured: false,
      hiddenGem: true,
      photo: "assets/photos/pkg-chiang-mai.jpg",
      gallery: [
        "assets/photos/pkg-chiang-mai.jpg",
        "assets/photos/pkg-ninh-binh.jpg"
      ],
      summary: bi(
        "Menjelajahi sisi tenang Chiang Mai di luar pusat wisata: desa seniman keramik Baan Kang Wat, jalur kuil hutan Wat Pha Lat, dan pasar malam lampion Lanna bersama pemandu lokal.",
        "Discover Chiang Mai's unhurried craft heart: artisan ceramic studios at Baan Kang Wat, the mossy jungle Monk's Trail to Wat Pha Lat, and glowing Lanna lantern courtyards at dusk."
      ),
      localAdvantage: bi(
        "Kelas membuat keramik langsung di bengkel seniman lokal, mencicipi Khao Soi rumahan autentik, dan trekking ringan pagi di jalur hutan Doi Suthep.",
        "Hands-on wheel-throwing session with local potters, authentic family-kitchen Khao Soi, and a shaded morning walk up the Doi Suthep Monk's Trail."
      ),
      agencyAdvantage: bi(
        "Antar-jemput Bandara Chiang Mai, hotel butik kayu jati di Old City, mobil van AC privat, dan dukungan CS Lokara berbahasa Indonesia.",
        "Chiang Mai Airport transfers, teakwood Old City boutique hotel, private AC van, and 24/7 Indonesian/English Lokara support."
      ),
      cancelPolicy: bi("Pembatalan gratis hingga H-5 sebelum keberangkatan", "Free cancellation up to 5 days before departure"),
      dates: [
        { id: "d1", range: "12 – 14 Jun 2026", slotsLeft: 4, status: "Tersedia" },
        { id: "d2", range: "03 – 05 Jul 2026", slotsLeft: 5, status: "Tersedia" }
      ],
      itinerary: [
        {
          day: 1,
          time: "13:00 – 21:00",
          title: bi("Old City Chiang Mai & Malam Lampion Kuil", "Chiang Mai Old City & Lantern Temple Evening"),
          desc: bi("Menyusuri dinding bata kuno Old City, mengunjungi Wat Chedi Luang saat senja menyala lampion, dan wisata kuliner Khao Soi.", "Walk ancient red-brick moat lanes, visit Wat Chedi Luang as warm lanterns light up at dusk, and savor rich Northern Khao Soi."),
          photo: "assets/photos/pkg-chiang-mai.jpg"
        },
        {
          day: 2,
          time: "07:30 – 17:00",
          title: bi("Jalur Hutan Wat Pha Lat & Desa Seniman Baan Kang Wat", "Monk's Trail to Wat Pha Lat & Baan Kang Wat"),
          desc: bi("Trekking ringan 45 menit menyusuri hutan pinus menuju kuil batu berlumut, lanjut lokakarya keramik dan ngopi santai di desa seniman.", "Easy 45-minute pine-forest hike to moss-covered Wat Pha Lat, followed by a ceramic workshop and slow pour-over at Baan Kang Wat."),
          photo: "assets/photos/pkg-chiang-mai.jpg"
        },
        {
          day: 3,
          time: "08:30 – 13:30",
          title: bi("Pasar Kerajinan Warorot & Pengantaran Bandara", "Warorot Craft Market & Airport Drop-Off"),
          desc: bi("Menjelajahi tekstil tenun utara dan teh bunga di Pasar Warorot sebelum pengantaran ke bandara.", "Explore northern handwoven textiles and floral teas at Warorot Market prior to airport drop-off."),
          photo: "assets/photos/pkg-ninh-binh.jpg"
        }
      ],
      facilitiesGuide: [
        { icon: "compass", label: bi("Pemandu seni & budaya Chiang Mai (ID & EN)", "Chiang Mai arts & heritage guide (ID & EN)") },
        { icon: "home", label: bi("Penginapan kayu Lanna Old City (2 malam)", "Lanna teak guesthouse in Old City (2 nights)") },
        { icon: "utensils", label: bi("Kelas keramik + tur kuliner Khao Soi & teh utara", "Ceramic class + Khao Soi & northern tea tasting") }
      ],
      facilitiesAgency: [
        { icon: "car", label: bi("Antar-jemput Bandara Chiang Mai & van AC", "Chiang Mai Airport pickup & private AC van") },
        { icon: "building", label: bi("Hotel butik Old City bintang 4 (2 malam)", "4-star Old City boutique hotel (2 nights)") },
        { icon: "shield", label: bi("Asuransi perjalanan internasional & tiket kuil", "International insurance & all temple admissions") }
      ],
      guideIds: ["richita", "randi"],
      agencyIds: ["travelik", "travelsmart"],
      reviews: [
        {
          author: "Reza Mahendra",
          date: "Apr 2026",
          rating: 4.9,
          provider: bi("Raisa Larasati (Tour Guide Lokal)", "Raisa Larasati (Local Tour Guide)"),
          text: bi(
            "Jalur Wat Pha Lat pagi hari sejuk dan magis banget. Kelas keramiknya santai, cocok buat yang suka liburan penuh cerita.",
            "Walking the morning trail to Wat Pha Lat felt quiet and magical. The pottery studio session made it a genuinely memorable cultural trip."
          )
        }
      ]
    }
  ];

  const GUIDES = {
    randi: {
      id: "randi",
      name: "Dimas Wibowo",
      role: "Tour Guide Lokal",
      city: bi("Banyuwangi & Flores", "Banyuwangi & Flores"),
      experience: "10 tahun pengalaman",
      rating: 4.96,
      tripsCompleted: 148,
      responseTime: "Balas ± 8 menit",
      languages: ["Indonesia", "English", "Jawa"],
      verified: true,
      specialty: bi("Ekspedisi kawah, satwa liar, dan pelayaran Nusantara", "Volcano treks, wildlife cruises, and island expeditions"),
      avatar: "assets/photos/guide-randi.jpg",
      bio: bi(
        "Pemandu lapangan berlisensi dengan pengalaman mendampingi wisatawan domestik dan mancanegara di Jawa Timur, Kalimantan, Maluku, dan Flores.",
        "Licensed field guide leading domestic and international travelers across East Java, Borneo, Maluku, and Flores."
      )
    },
    joseline: {
      id: "joseline",
      name: "Nadia Kusuma",
      role: "Tour Guide Lokal",
      city: bi("Bali & Raja Ampat", "Bali & Raja Ampat"),
      experience: "7 tahun pengalaman",
      rating: 4.92,
      tripsCompleted: 104,
      responseTime: "Balas ± 12 menit",
      languages: ["Indonesia", "English", "Korean"],
      verified: true,
      specialty: bi("Wisata bahari, retret desa, dan jalur jalan kaki pesisir", "Marine trips, village retreats, and coastal walking trails"),
      avatar: "assets/photos/guide-joseline.jpg",
      bio: bi(
        "Spesialis perjalanan kelompok kecil dan solo traveler yang mengutamakan ritme santai, keamanan laut, serta cerita warga lokal.",
        "Small-group and solo-travel specialist focused on unhurried pacing, coastal safety, and authentic community stories."
      )
    },
    richita: {
      id: "richita",
      name: "Raisa Larasati",
      role: "Tour Guide Lokal",
      city: bi("Solo & Asia Tenggara", "Solo & Southeast Asia"),
      experience: "6 tahun pengalaman",
      rating: 4.90,
      tripsCompleted: 93,
      responseTime: "Balas ± 10 menit",
      languages: ["Indonesia", "English", "Mandarin"],
      verified: true,
      specialty: bi("Kuliner warisan, kopi nusantara, dan rute budaya lintas negara", "Heritage cuisine, origin coffee, and regional culture routes"),
      avatar: "assets/photos/guide-richita.jpg",
      bio: bi(
        "Pemandu budaya dan kuliner dwibahasa yang mendampingi tamu menjelajahi Solo, Toraja, Gayo, hingga rute internasional di Hanoi dan Chiang Mai.",
        "Bilingual cultural & culinary guide hosting immersive trips from Solo, Toraja, and Gayo to Hanoi and Chiang Mai."
      )
    }
  };

  const AGENCIES = {
    travelik: {
      id: "travelik",
      name: "Travelik Tour & Travel",
      role: "Tour & Travel Resmi",
      city: "Surakarta & Jakarta",
      experience: "Mitra resmi sejak 2021",
      rating: 4.86,
      tripsCompleted: 428,
      responseTime: "Balas ± 15 menit",
      languages: ["Indonesia", "English"],
      verified: true,
      specialty: bi("Tur budaya, retret desa, dan rute internasional Asia", "Cultural circuits, village retreats, and Asian regional routes"),
      initials: "TT",
      bio: bi(
        "Biro perjalanan berizin resmi dengan standar operasional transparan, armada terawat, dan jaminan asuransi setiap peserta.",
        "Licensed travel operator offering transparent itineraries, well-maintained transport, and insured bookings."
      )
    },
    travelsmart: {
      id: "travelsmart",
      name: "Travel Smart Nusantara",
      role: "Tour & Travel Resmi",
      city: "Jakarta Selatan",
      experience: "Mitra resmi sejak 2022",
      rating: 4.84,
      tripsCompleted: 281,
      responseTime: "Balas ± 18 menit",
      languages: ["Indonesia", "English"],
      verified: true,
      specialty: bi("Pelayaran Phinisi, Raja Ampat, Belitung, dan Banda Neira", "Phinisi cruises, Raja Ampat, Belitung, and Banda Neira"),
      initials: "TS",
      bio: bi(
        "Penyelenggara open trip dan private trip bahari dengan jadwal terukur serta opsi diskon rombongan.",
        "Marine open-trip and private-charter operator with dependable schedules and automatic group discounts."
      )
    },
    javaexpress: {
      id: "javaexpress",
      name: "Java Express Expedition",
      role: "Tour & Travel Resmi",
      city: "Banyuwangi & Malang",
      experience: "Mitra resmi sejak 2020",
      rating: 4.88,
      tripsCompleted: 334,
      responseTime: "Balas ± 14 menit",
      languages: ["Indonesia", "English"],
      verified: true,
      specialty: bi("Ekspedisi Kawah Ijen, Kerinci, dan kapal Klotok Borneo", "Kawah Ijen treks, Kerinci highlands, and Borneo riverboats"),
      initials: "JE",
      bio: bi(
        "Operator petualangan alam berstandar keselamatan tinggi dengan dukungan pemandu gunung dan satwa bersertifikat.",
        "Safety-first adventure outfitter partnered with certified mountain guides and wildlife conservationists."
      )
    }
  };

  const INITIAL_TRIPS = [
    {
      bookingCode: "LKR-2605-IJEN",
      packageId: "ijen-bluefire-coffee",
      title: bi("Api Biru Kawah Ijen & Kebun Kopi Osing", "Kawah Ijen Blue Fire & Osing Coffee Estate"),
      location: bi("Banyuwangi, Jawa Timur", "Banyuwangi, East Java"),
      photo: "assets/photos/pkg-kawah-ijen.jpg",
      dateRange: "14 – 15 Des 2026",
      pax: 2,
      totalPrice: 2360000,
      providerName: "Dimas Wibowo",
      providerType: "Tour Guide Lokal",
      status: "ongoing",
      stops: [
        {
          id: "s1",
          day: "Hari 1",
          time: "11:00 – 14:30",
          name: bi("Desa Adat Kemiren & Kebun Kopi Licin", "Kemiren Osing Village & Licin Coffee Estate"),
          note: bi("Registrasi & sesi sangrai kopi selesai bersama pemandu", "Check-in & traditional coffee roast completed with guide"),
          distance: "Terverifikasi GPS",
          status: "confirmed",
          checkedAt: "11:18 WIB"
        },
        {
          id: "s2",
          day: "Hari 2",
          time: "01:00 – 02:30",
          name: bi("Pos Paltuding & Briefing Respirator", "Paltuding Trailhead & Respirator Briefing"),
          note: bi("Jendela check-in terbuka sekarang • 85 m dari titik temu", "Check-in window open now • 85 m from meeting point"),
          distance: "85 m dari lokasi",
          status: "ready",
          checkedAt: null
        },
        {
          id: "s3",
          day: "Hari 2",
          time: "03:30 – 05:30",
          name: bi("Bibir Kaldera Api Biru Kawah Ijen", "Kawah Ijen Blue Fire Crater Rim"),
          note: bi("Check-in dibuka mulai pukul 03:15 WIB", "Check-in opens at 03:15 WIB"),
          distance: "2,4 km lagi",
          status: "upcoming",
          checkedAt: null
        },
        {
          id: "s4",
          day: "Hari 2",
          time: "06:00 – 09:00",
          name: bi("Panorama Fajar Danau Toska & Sarapan Osing", "Turquoise Crater Sunrise & Village Breakfast"),
          note: bi("Titik penutup sebelum kembali ke Banyuwangi", "Final stop before transfer back to Banyuwangi"),
          distance: "Jadwal besok",
          status: "upcoming",
          checkedAt: null
        }
      ]
    },
    {
      bookingCode: "LKR-2606-HANOI",
      packageId: "hanoi-ninh-binh",
      title: bi("Sungai Karst Ninh Binh & Kopi Telur Hanoi", "Ninh Binh Karst Waterways & Hanoi Old Quarter"),
      location: bi("Hanoi & Ninh Binh, Vietnam", "Hanoi & Ninh Binh, Vietnam"),
      photo: "assets/photos/pkg-ninh-binh.jpg",
      dateRange: "18 – 21 Jun 2027",
      pax: 2,
      totalPrice: 8900000,
      providerName: "Raisa Larasati",
      providerType: "Tour Guide Lokal",
      status: "upcoming",
      stops: [
        {
          id: "h1",
          day: "Hari 1",
          time: "13:00 – 19:00",
          name: bi("Kota Tua Hanoi & Kedai Kopi Telur", "Hanoi Old Quarter & Egg Coffee Alley"),
          note: bi("Jendela check-in aktif saat hari keberangkatan", "Check-in activates on departure day"),
          distance: "Menunggu jadwal",
          status: "upcoming",
          checkedAt: null
        },
        {
          id: "h2",
          day: "Hari 2",
          time: "08:00 – 16:30",
          name: bi("Dermaga Perahu Tam Coc & Hang Mua", "Tam Coc Sampan Pier & Hang Mua Peak"),
          note: bi("Konfirmasi kehadiran bersama rombongan", "Group arrival verification on site"),
          distance: "Menunggu jadwal",
          status: "upcoming",
          checkedAt: null
        }
      ]
    },
    {
      bookingCode: "LKR-2610-BLTG",
      packageId: "belitung-granite-hopping",
      title: bi("Batu Granit Pulau Lengkuas & Layar Belitung", "Lengkuas Granite Islands & Belitung Sailing"),
      location: bi("Tanjung Kelayang, Belitung", "Tanjung Kelayang, Belitung"),
      photo: "assets/photos/pkg-belitung.jpg",
      dateRange: "18 – 20 Okt 2026",
      pax: 2,
      totalPrice: 2240000,
      providerName: "Nadia Kusuma",
      providerType: "Tour Guide Lokal",
      status: "completed",
      reviewed: false,
      stops: [
        {
          id: "b1",
          day: "Hari 1",
          time: "10:00",
          name: bi("Pantai Granit Tanjung Tinggi", "Tanjung Tinggi Granite Beach"),
          note: bi("Selesai tepat waktu", "Completed on schedule"),
          distance: "Selesai",
          status: "confirmed",
          checkedAt: "10:12 WIB"
        },
        {
          id: "b2",
          day: "Hari 2",
          time: "08:30",
          name: bi("Mercusuar Pulau Lengkuas & Kepayang", "Lengkuas Lighthouse & Kepayang Island"),
          note: bi("Selesai tepat waktu", "Completed on schedule"),
          distance: "Selesai",
          status: "confirmed",
          checkedAt: "08:38 WIB"
        }
      ]
    }
  ];

  const INITIAL_FORUM = [
    {
      id: "f1",
      author: "Ayu Kartika",
      handle: "@ayukartika",
      role: "Wisatawan",
      time: "2 jam lalu",
      location: bi("Wayag, Raja Ampat", "Wayag, Raja Ampat"),
      tag: "Pantai & Pulau",
      caption: bi(
        "Mendayung kayak jam 7 pagi di laguna Wayag rasanya seperti di kolam kaca raksasa. Enaknya pakai guide lokal di sini, jadwal langsung disesuaikan arus surut dan makan malamnya ikan kuah kuning hangat.",
        "Kayaking across Wayag lagoon at 7 AM felt like gliding over glass. Booking a local guide meant our timing matched slack tide and dinner was fresh yellow-broth reef fish."
      ),
      photo: "assets/photos/pkg-raja-ampat.jpg",
      likes: 64,
      liked: false,
      comments: [
        {
          author: "Fajar Nugraha",
          time: "1 jam lalu",
          text: bi("Untuk yang belum pernah main kayak laut aman nggak kak arusnya?", "Is the current calm enough for first-time sea kayakers?")
        },
        {
          author: "Ayu Kartika",
          time: "42 menit lalu",
          text: bi("Aman banget, perairan dalam teluknya tenang dan kru lokal selalu dampingin pakai perahu jaga.", "Super safe—inside the cove it's almost flat and the local boat crew stays right beside you.")
        }
      ]
    },
    {
      id: "f2",
      author: "Bagas Prakoso",
      handle: "@bagasprakoso",
      role: "Wisatawan",
      time: "Kemarin",
      location: bi("Ninh Binh, Vietnam", "Ninh Binh, Vietnam"),
      tag: "Hidden Gem",
      caption: bi(
        "Baru nyobain paket luar negeri Lokara ke Ninh Binh & Hanoi. Berangkat perahu Tam Coc jam 8 pagi sebelum bus wisata datang bikin sungai karstnya super tenang, lanjut sore bersepeda lewat sawah.",
        "Just tried Lokara's international Ninh Binh & Hanoi route. Getting on the Tam Coc rowboat at 8 AM before tour buses arrived made the karst river serene, followed by sunset paddy cycling."
      ),
      photo: "assets/photos/pkg-ninh-binh.jpg",
      likes: 81,
      liked: true,
      comments: [
        {
          author: "Tania Permata",
          time: "15 jam lalu",
          text: bi("Wah masuk wishlist bulan Juni! Berarti tetap dapat guide yang bisa Bahasa Indonesia ya?", "Going straight onto my June wishlist! Does it really include an Indonesian-speaking guide?")
        }
      ]
    },
    {
      id: "f3",
      author: "Putri Wulandari",
      handle: "@putriwul",
      role: "Wisatawan",
      time: "3 hari lalu",
      location: bi("Takengon, Aceh Gayo", "Takengon, Gayo Highlands"),
      tag: "Kuliner & Kopi",
      caption: bi(
        "Buat yang suka kopi wajib mampir ke kebun arabika Gayo saat musim petik merah. Sesi cupping di tepi Danau Lut Tawar sambil makan ikan depik goreng garing itu kombinasi terbaik.",
        "Coffee enthusiasts must visit the Gayo Arabica slopes during harvest. A lakeside cupping flight beside Lake Lut Tawar paired with crispy fried depik fish is unbeatable."
      ),
      photo: "assets/photos/pkg-gayo-coffee.jpg",
      likes: 93,
      liked: false,
      comments: [
        {
          author: "Raisa Larasati",
          time: "2 hari lalu",
          text: bi("Betul kak, bulan Mei sampai Juli ceri merahnya sedang manis-manisnya untuk honey process.", "Spot on—May to July has the sweetest red cherries for honey-process lots.")
        }
      ]
    },
    {
      id: "f4",
      author: "Dimas Wibowo",
      handle: "@dimaswibowo",
      role: "Tour Guide Lokal",
      time: "4 hari lalu",
      location: bi("Tanjung Puting, Kalimantan Tengah", "Tanjung Puting, Central Borneo"),
      tag: "Satwa & Petualangan",
      caption: bi(
        "Tips buat yang rencana naik Klotok ke Tanjung Puting: bawa teropong ringan dan baju lengan panjang warna netral. Pagi ini kami lihat induk orangutan dan anaknya tepat di dekat Camp Leakey.",
        "Quick tip for anyone booking a Tanjung Puting Klotok cruise: bring compact binoculars and earth-toned sleeves. This morning we spotted a mother orangutan and baby right near Camp Leakey."
      ),
      photo: "assets/photos/pkg-tanjung-puting.jpg",
      likes: 118,
      liked: false,
      comments: [
        {
          author: "Maya Puspita",
          time: "3 hari lalu",
          text: bi("Keren banget Mas Dimas! Semoga jadwal akhir Mei masih kebagian slot.", "Incredible shot, Dimas! Hoping late-May departures still have open spots.")
        }
      ]
    }
  ];

  const INITIAL_CHATS = [
    {
      id: "c-group-ijen",
      name: bi("Grup Kawah Ijen (14–15 Des)", "Kawah Ijen Group (14–15 Dec)"),
      subtitle: bi("6 peserta • Pemandu: Dimas Wibowo", "6 travelers • Guide: Dimas Wibowo"),
      category: "group",
      badge: "Grup tur",
      avatar: "assets/photos/pkg-kawah-ijen.jpg",
      unread: 2,
      isInternational: false,
      roles: ["traveler", "guide"],
      messages: [
        {
          sender: "Dimas Wibowo",
          senderRole: "guide",
          mine: false,
          time: "19:15",
          text: bi(
            "Selamat malam rekan-rekan, cuaca Paltuding cerah malam ini. Respirator & headlamp sudah disiapkan di mobil, kita kumpul pukul 00:45 WIB ya.",
            "Good evening team, skies over Paltuding are clear tonight. Respirators and headlamps are loaded in the 4x4—let's gather at 00:45 WIB."
          )
        },
        {
          sender: "Sinta",
          senderRole: "traveler",
          mine: false,
          time: "19:22",
          text: bi("Siap Mas Dimas, jaket lapis dalam dan sarung tangan sudah aman semua.", "Copy that Dimas, thermal layers and gloves are all packed.")
        },
        {
          sender: "Bagas Prakoso",
          senderRole: "traveler",
          mine: true,
          time: "19:26",
          text: bi("Siap mas, kami istirahat sebentar di homestay Licin dulu biar bugar saat naik.", "Ready! Getting a quick nap at the Licin homestay so we're fresh for the climb.")
        },
        {
          sender: "Dimas Wibowo",
          senderRole: "guide",
          mine: false,
          time: "00:52",
          text: bi(
            "Jendela Check-In Pos Paltuding sudah saya buka di tab Perjalanan. Silakan konfirmasi kehadiran sebelum kita mulai jalan pelan ke kawah.",
            "I've opened the Paltuding Trailhead Check-In window under Trips. Please tap check-in before we begin our steady ascent."
          )
        }
      ]
    },
    {
      id: "c-richita",
      name: "Raisa Larasati",
      subtitle: bi("Tour Guide Lokal • Solo & Asia Tenggara", "Local Tour Guide • Solo & Southeast Asia"),
      partnerName: bi("Bagas Prakoso (Peserta)", "Bagas Prakoso (Traveler)"),
      partnerSubtitle: bi("Peserta Ninh Binh & Hanoi • Terkonfirmasi", "Ninh Binh & Hanoi Guest • Confirmed"),
      partnerInitials: "BP",
      category: "guide",
      badge: "Pemandu",
      partnerBadge: "Pembeli",
      avatar: "assets/photos/guide-richita.jpg",
      unread: 1,
      isInternational: false,
      roles: ["traveler", "guide"],
      messages: [
        {
          sender: "Bagas Prakoso",
          senderRole: "traveler",
          mine: true,
          time: "Kemarin",
          text: bi(
            "Halo Kak Raisa, untuk paket Ninh Binh & Hanoi bulan Juni apakah tersedia opsi makanan halal atau vegetarian?",
            "Hi Raisa, for the June Ninh Binh & Hanoi route, are halal or vegetarian meal options available?"
          )
        },
        {
          sender: "Raisa Larasati",
          senderRole: "guide",
          mine: false,
          time: "Kemarin",
          text: bi(
            "Halo Bagas, sangat bisa! Kami sudah bekerja sama dengan dapur vegetarian dan restoran ramah muslim di Kota Tua Hanoi maupun Tam Coc.",
            "Hi Bagas, absolutely! We partner with trusted vegetarian kitchens and halal-friendly spots in both Hanoi Old Quarter and Tam Coc."
          )
        },
        {
          sender: "Raisa Larasati",
          senderRole: "guide",
          mine: false,
          time: "10:04",
          text: bi(
            "Nanti H-7 sebelum berangkat saya kirimkan checklist paspor, e-SIM, dan rute sepedanya ya.",
            "A week before departure I'll send over the passport, e-SIM, and countryside cycling checklist too."
          )
        }
      ]
    },
    {
      id: "c-elena",
      name: bi("Dewi Anggraini (Peserta Diaspora)", "Dewi Anggraini (Overseas Guest)"),
      subtitle: bi("Peserta Ninh Binh • Singapura", "Ninh Binh Traveler • Singapore"),
      category: "traveler",
      badge: "EN ↔ ID",
      avatar: "assets/photos/guide-joseline.jpg",
      unread: 1,
      isInternational: true,
      roles: ["traveler", "guide"],
      messages: [
        {
          sender: "Dewi Anggraini",
          senderRole: "traveler",
          mine: false,
          time: "11:12",
          text: "Hi there, I noticed we're both on the June Ninh Binh & Hanoi trip! Are bicycles provided for the Trang An valley ride?",
          translated: "Halo, saya lihat kita satu rombongan di tur Ninh Binh & Hanoi bulan Juni! Apakah sepeda sudah disediakan untuk rute lembah Trang An?"
        },
        {
          sender: "Bagas Prakoso",
          senderRole: "traveler",
          mine: true,
          time: "11:16",
          text: "Halo Dewi, sepeda lengkap dengan keranjang dan helm ringan sudah termasuk di paket, nanti kita gowes santai bareng Raisa.",
          translated: "Hi Dewi, bicycles with baskets and light helmets are already included—we'll ride at an easy pace together with Raisa."
        },
        {
          sender: "Dewi Anggraini",
          senderRole: "traveler",
          mine: false,
          time: "11:20",
          text: "Awesome, thank you so much! Can't wait to try the Hanoi egg coffee with the group.",
          translated: "Keren, terima kasih banyak! Tidak sabar mencoba kopi telur Hanoi bersama rombongan."
        }
      ]
    },
    {
      id: "c-travelik",
      name: "Travelik Tour & Travel",
      subtitle: bi("Tour & Travel Resmi • Terverifikasi", "Official Tour & Travel • Verified"),
      partnerName: bi("Bagas Prakoso — Tanya Diskon Grup", "Bagas Prakoso — Group Discount"),
      partnerSubtitle: bi("Calon pembeli • Phinisi Padar & Komodo", "Prospective buyer • Padar Phinisi & Komodo"),
      partnerInitials: "BP",
      category: "agency",
      badge: "Travel",
      partnerBadge: "Pembeli",
      initials: "TT",
      unread: 0,
      isInternational: false,
      roles: ["traveler", "provider"],
      messages: [
        {
          sender: "Travelik Tour & Travel",
          senderRole: "provider",
          mine: false,
          time: "Senin",
          text: bi(
            "Halo, terima kasih sudah menghubungi Travelik Tour & Travel. Sedang merencanakan tur domestik atau rute luar negeri (Hanoi, Jeju, Chiang Mai)?",
            "Hello, thanks for messaging Travelik Tour & Travel. Are you planning a domestic trip or an international route (Hanoi, Jeju, Chiang Mai)?"
          )
        },
        {
          sender: "Bagas Prakoso",
          senderRole: "traveler",
          mine: true,
          time: "Senin",
          text: bi("Apakah untuk 6 orang di paket Pelayaran Phinisi Padar & Komodo tersedia diskon grup?", "Is there a group discount for 6 guests on the Padar Phinisi & Komodo sailing?")
        },
        {
          sender: "Travelik Tour & Travel",
          senderRole: "provider",
          mine: false,
          time: "Senin",
          text: bi("Tersedia potongan grup 10% otomatis untuk pemesanan minimal 5 peserta dalam satu kode transaksi.", "Yes, a 10% group discount applies automatically for 5+ guests on a single booking code.")
        }
      ]
    },
    {
      id: "c-guide-tania",
      name: bi("Tania Permata — Rute Tana Toraja", "Tania Permata — Toraja Route Inquiry"),
      subtitle: bi("Pembeli • 4 peserta (22–24 Mei)", "Buyer • 4 guests (May 22–24)"),
      category: "buyer",
      badge: "Pembeli",
      initials: "TP",
      unread: 1,
      isInternational: false,
      roles: ["guide"],
      messages: [
        {
          sender: "Tania Permata",
          senderRole: "traveler",
          mine: false,
          time: "09:40",
          text: bi(
            "Halo Kak Raisa! Kami berempat sudah booking jadwal Tongkonan Kete Kesu 22–24 Mei. Apakah penjemputan bisa dari terminal bus malam Rantepao pukul 06:30?",
            "Hi Raisa! The four of us booked Kete Kesu Tongkonan for May 22–24. Can pickup be arranged from Rantepao bus terminal at 06:30?"
          )
        },
        {
          sender: "Raisa Larasati",
          senderRole: "guide",
          mine: false,
          time: "09:52",
          text: bi(
            "Halo Tania, bisa banget! Nanti saya tunggu di dekat pintu keluar terminal pukul 06:15 lalu kita langsung sarapan kopi Toraja hangat sebelum ke Kete Kesu.",
            "Hi Tania, absolutely! I'll meet you near the terminal exit at 06:15 and we'll grab warm Toraja coffee before heading to Kete Kesu."
          )
        },
        {
          sender: "Tania Permata",
          senderRole: "traveler",
          mine: false,
          time: "10:05",
          text: bi(
            "Mantap kak! Satu lagi, apakah perlu bawa jaket tebal buat sunrise Negeri di Atas Awan?",
            "Awesome! One more thing—should we pack heavy jackets for the sunrise above the clouds?"
          )
        }
      ]
    },
    {
      id: "c-prov-komodo",
      name: bi("Grup Phinisi Padar & Komodo (15–17 Mei)", "Padar Phinisi & Komodo Group (May 15–17)"),
      subtitle: bi("7 peserta terkonfirmasi • Kode LKR-2605-KMD", "7 confirmed buyers • Code LKR-2605-KMD"),
      category: "group",
      badge: "Grup tur",
      avatar: "assets/photos/pkg-komodo-padar.jpg",
      unread: 1,
      isInternational: false,
      roles: ["provider"],
      messages: [
        {
          sender: "Travelik Tour & Travel",
          senderRole: "provider",
          mine: false,
          time: "Kemarin",
          text: bi(
            "Selamat datang di grup keberangkatan Phinisi Padar & Komodo! Mohon kirimkan jadwal mendarat di Bandara Komodo Labuan Bajo agar tim shuttle kami menjemput tepat waktu.",
            "Welcome to the Padar Phinisi & Komodo departure group! Please share your Labuan Bajo flight arrival times so our shuttle team can meet you on time."
          )
        },
        {
          sender: "Hendra Gunawan",
          senderRole: "traveler",
          mine: false,
          time: "10:14",
          text: bi(
            "Halo tim Travelik, rombongan kami (3 orang) mendarat pukul 10:20 WITA. Oh iya, 1 peserta kami vegetarian ya, apakah menu di kapal bisa disesuaikan?",
            "Hi Travelik team, our party of 3 lands at 10:20 WITA. Also, 1 guest is vegetarian—can onboard meals accommodate that?"
          )
        },
        {
          sender: "Ayu Kartika",
          senderRole: "traveler",
          mine: false,
          time: "10:28",
          text: bi(
            "Saya dan pasangan mendarat 10:45 WITA, apakah alat snorkeling & pelampung sudah termasuk semua di paket?",
            "My partner and I land at 10:45 WITA—are snorkeling gear and life vests included in the package?"
          )
        }
      ]
    },
    {
      id: "c-prov-nabila",
      name: bi("Nabila Putri — Custom Trip Ninh Binh", "Nabila Putri — Ninh Binh Custom Inquiry"),
      subtitle: bi("Calon pembeli • 6 peserta • Potensi Diskon Grup", "Prospective buyer • 6 guests • Group Discount"),
      category: "buyer",
      badge: "Pembeli",
      initials: "NP",
      unread: 1,
      isInternational: false,
      roles: ["provider"],
      messages: [
        {
          sender: "Nabila Putri",
          senderRole: "traveler",
          mine: false,
          time: "11:02",
          text: bi(
            "Halo Travelik! Kami keluarga 6 orang (termasuk 1 anak usia 7 tahun) tertarik paket Sungai Karst Ninh Binh & Hanoi bulan Juni. Apakah van VIP bisa tambah 1 kursi anak dan tetap dapat diskon grup 10%?",
            "Hi Travelik! Our family of 6 (including a 7-year-old) is eyeing the June Ninh Binh & Hanoi package. Can the VIP van add a booster seat and still qualify for the 10% group discount?"
          )
        }
      ]
    }
  ];

  const GUIDE_AVAILABLE_TOURS = [
    {
      id: "gt1",
      title: bi("Tongkonan Kete Kesu & Kabut Negeri Toraja", "Kete Kesu Tongkonan & Misty Toraja Highlands"),
      location: bi("Rantepao, Tana Toraja", "Rantepao, Tana Toraja"),
      dateRange: "22 – 24 Mei 2026",
      duration: "3H 2M",
      paxBooked: 4,
      paxMax: 8,
      fee: 1950000,
      enrolled: false,
      verification: "Terverifikasi"
    },
    {
      id: "gt2",
      title: bi("Pasar Gede Solo, Keraton & Jamu Tradisional", "Solo Royal Quarter, Pasar Gede & Street Flavors"),
      location: bi("Surakarta, Jawa Tengah", "Surakarta, Central Java"),
      dateRange: "16 – 17 Mei 2026",
      duration: "2H 1M",
      paxBooked: 5,
      paxMax: 10,
      fee: 950000,
      enrolled: true,
      verification: "Terverifikasi"
    },
    {
      id: "gt3",
      title: bi("Sungai Karst Ninh Binh & Kopi Telur Hanoi", "Ninh Binh Karst Waterways & Hanoi Old Quarter"),
      location: bi("Hanoi & Ninh Binh, Vietnam", "Hanoi & Ninh Binh, Vietnam"),
      dateRange: "18 – 21 Jun 2026",
      duration: "4H 3M",
      paxBooked: 4,
      paxMax: 8,
      fee: 3250000,
      enrolled: false,
      verification: "Terverifikasi"
    }
  ];

  const PROVIDER_PACKAGES = [
    {
      id: "pp1",
      title: bi("Laguna Karst Wayag & Kayak Raja Ampat", "Wayag Karst Lagoons & Raja Ampat Kayaking"),
      photo: "assets/photos/pkg-raja-ampat.jpg",
      dates: "14 – 17 Mei 2026",
      registered: 5,
      maxPax: 8,
      price: 5250000,
      groupDiscount: true,
      updatedAt: "Diperbarui 10 menit lalu",
      status: "Tayang",
      step: 3,
      itinerarySummary: bi("4 hari: Friwen Coral → Karst Wayag → Mansuar → Sorong", "4 days: Friwen Coral → Wayag Karst → Mansuar → Sorong")
    },
    {
      id: "pp2",
      title: bi("Pelayaran Phinisi Pulau Padar & Taman Komodo", "Padar Ridge Phinisi Sail & Komodo Sanctuary"),
      photo: "assets/photos/pkg-komodo-padar.jpg",
      dates: "15 – 17 Mei 2026",
      registered: 7,
      maxPax: 10,
      price: 3450000,
      groupDiscount: true,
      updatedAt: "Diperbarui 24 menit lalu",
      status: "Tayang",
      step: 3,
      itinerarySummary: bi("3 hari: Kelor & Kalong → Sunrise Padar & Komodo → Manta Point", "3 days: Kelor & Kalong → Padar & Komodo → Manta Point")
    },
    {
      id: "pp3",
      title: bi("Jalur Pesisir Jeju Olle & Kebun Teh Hijau", "Jeju Olle Coastal Trail & Green Tea Hills"),
      photo: "assets/photos/pkg-jeju-olle.jpg",
      dates: "25 – 28 Jun 2026",
      registered: 3,
      maxPax: 8,
      price: 6750000,
      groupDiscount: false,
      updatedAt: "Diajukan hari ini, 11:05",
      status: "Ditinjau Admin",
      step: 2,
      itinerarySummary: bi("4 hari: Pantai Aewol → Rute Olle 7 → Kebun Teh & Seongsan → Dongmun", "4 days: Aewol Coast → Olle Route 7 → Tea Hills & Seongsan → Dongmun")
    }
  ];

  const ADMIN_QUEUE = [
    {
      id: "aq1",
      type: "Paket Wisata",
      name: bi("Jalur Pesisir Jeju Olle & Kebun Teh Hijau", "Jeju Olle Coastal Trail & Green Tea Hills"),
      owner: "Travelik Tour & Travel",
      location: bi("Pulau Jeju, Korea Selatan", "Jeju Island, South Korea"),
      submittedAt: "Hari ini, 11:05",
      priority: "Tinggi",
      status: "pending",
      note: bi(
        "Kelengkapan izin mitra internasional dan rincian akomodasi Seogwipo sudah lengkap.",
        "International partner license and Seogwipo accommodation itinerary verified complete."
      )
    },
    {
      id: "aq2",
      type: "Tour Guide Lokal",
      name: "Bima Aditya",
      owner: bi("Pendaftaran Guide • Banda Neira", "Guide Registration • Banda Neira"),
      location: bi("Maluku Tengah, Maluku", "Central Maluku"),
      submittedAt: "Hari ini, 09:40",
      priority: "Normal",
      status: "pending",
      note: bi(
        "Sertifikasi HPI & penyelam dasar aktif, menguasai Bahasa Indonesia & Inggris.",
        "Active HPI & open-water safety certifications; fluent in Indonesian & English."
      )
    },
    {
      id: "aq3",
      type: "Paket Wisata",
      name: bi("Lampion Lanna Chiang Mai & Desa Keramik", "Chiang Mai Lanna Craft Villages & Mountain Temples"),
      owner: "Travel Smart Nusantara",
      location: bi("Chiang Mai, Thailand", "Chiang Mai, Thailand"),
      submittedAt: "Kemarin, 16:20",
      priority: "Normal",
      status: "pending",
      note: bi(
        "Menunggu konfirmasi batas maksimal peserta kelas keramik per sesi.",
        "Awaiting final confirmation on max studio seats per pottery workshop session."
      )
    }
  ];

  const ANALYTICS = {
    months: ["Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
    providerBookings: [18, 24, 21, 29, 34, 42],
    adminBookings: [112, 138, 129, 164, 189, 236],
    providerMonthly: [
      { month: "Jul", fullMonth: bi("Juli 2026", "July 2026"), bookings: 18, revenueM: 24.8, growth: "+12,5%", growthPos: true, avgPax: 3.1, topRoute: bi("Batu Granit Belitung", "Belitung Granite Sail") },
      { month: "Agu", fullMonth: bi("Agustus 2026", "August 2026"), bookings: 24, revenueM: 33.6, growth: "+33,3%", growthPos: true, avgPax: 3.4, topRoute: bi("Api Biru Kawah Ijen", "Kawah Ijen Blue Fire") },
      { month: "Sep", fullMonth: bi("September 2026", "September 2026"), bookings: 21, revenueM: 29.1, growth: "-12,5%", growthPos: false, avgPax: 3.0, topRoute: bi("Retret Sawah Sidemen", "Sidemen Valley Retreat") },
      { month: "Okt", fullMonth: bi("Oktober 2026", "October 2026"), bookings: 29, revenueM: 41.2, growth: "+38,1%", growthPos: true, avgPax: 3.6, topRoute: bi("Phinisi Pulau Padar", "Padar Ridge Phinisi") },
      { month: "Nov", fullMonth: bi("November 2026", "November 2026"), bookings: 34, revenueM: 47.2, growth: "+17,2%", growthPos: true, avgPax: 3.8, topRoute: bi("Laguna Karst Wayag", "Wayag Karst Lagoons") },
      { month: "Des", fullMonth: bi("Desember 2026", "December 2026"), bookings: 42, revenueM: 58.4, growth: "+23,5%", growthPos: true, avgPax: 4.1, topRoute: bi("Ninh Binh & Hanoi", "Ninh Binh & Hanoi") }
    ],
    adminMonthly: [
      { month: "Jul", fullMonth: bi("Juli 2026", "July 2026"), bookings: 112, revenueM: 168.4, growth: "+9,8%", growthPos: true, newUsers: 215, topRoute: bi("Api Biru Kawah Ijen", "Kawah Ijen Blue Fire") },
      { month: "Agu", fullMonth: bi("Agustus 2026", "August 2026"), bookings: 138, revenueM: 212.5, growth: "+23,2%", growthPos: true, newUsers: 268, topRoute: bi("Phinisi Pulau Padar", "Padar Ridge Phinisi") },
      { month: "Sep", fullMonth: bi("September 2026", "September 2026"), bookings: 129, revenueM: 194.0, growth: "-6,5%", growthPos: false, newUsers: 230, topRoute: bi("Kopi Arabika Gayo", "Gayo Arabica Harvest") },
      { month: "Okt", fullMonth: bi("Oktober 2026", "October 2026"), bookings: 164, revenueM: 258.6, growth: "+27,1%", growthPos: true, newUsers: 312, topRoute: bi("Laguna Karst Wayag", "Wayag Karst Lagoons") },
      { month: "Nov", fullMonth: bi("November 2026", "November 2026"), bookings: 189, revenueM: 304.2, growth: "+15,2%", growthPos: true, newUsers: 356, topRoute: bi("Tongkonan Toraja", "Toraja Highlands") },
      { month: "Des", fullMonth: bi("Desember 2026", "December 2026"), bookings: 236, revenueM: 386.8, growth: "+24,9%", growthPos: true, newUsers: 438, topRoute: bi("Ninh Binh & Hanoi", "Ninh Binh & Hanoi") }
    ],
    topPackages: [
      { name: bi("Api Biru Kawah Ijen & Kopi Osing", "Kawah Ijen Blue Fire & Coffee"), bookings: 58, revenue: "Rp 80,6 jt", share: 88 },
      { name: bi("Phinisi Padar & Taman Komodo", "Padar Ridge Phinisi & Komodo"), bookings: 49, revenue: "Rp 169,0 jt", share: 76 },
      { name: bi("Laguna Karst Wayag Raja Ampat", "Wayag Karst Raja Ampat"), bookings: 38, revenue: "Rp 199,5 jt", share: 64 },
      { name: bi("Ninh Binh & Kopi Telur Hanoi", "Ninh Binh & Hanoi Old Quarter"), bookings: 31, revenue: "Rp 137,9 jt", share: 52 }
    ]
  };

  const PASSPORT_STAMPS = [
    { id: "st1", icon: "award", title: bi("Penjelajah Budaya", "Culture Explorer"), subtitle: bi("Menyelesaikan 2 tur sejarah & desa adat", "Completed 2 heritage & traditional village tours"), unlocked: true, points: 150 },
    { id: "st2", icon: "tent", title: bi("Pemburu Fajar", "Dawn Chaser"), subtitle: bi("Check-in di 3 destinasi gunung & alam", "Checked in at 3 mountain & nature stops"), unlocked: true, points: 125 },
    { id: "st4", icon: "compass", title: bi("Kaki Gunung Nusantara", "Archipelago Summiter"), subtitle: bi("Menyelesaikan 2 rute pendakian atau kawah", "Completed 2 volcanic crater or peak routes"), unlocked: true, points: 175 },
    { id: "st5", icon: "utensils", title: bi("Penikmat Kopi & Kuliner", "Coffee & Culinary Scout"), subtitle: bi("Mencicipi kuliner lokal di 3 kota berbeda", "Sampled regional food & coffee across 3 cities"), unlocked: true, points: 100 },
    { id: "st3", icon: "star", title: bi("Pengulas Tepercaya", "Trusted Reviewer"), subtitle: bi("Menulis ulasan terverifikasi setelah tur selesai", "Write a verified review after a completed trip"), unlocked: false, points: 100 },
    { id: "st6", icon: "mapPin", title: bi("Sahabat Sekitar", "Nearby Regular"), subtitle: bi("Ikut 2 kegiatan komunitas di menu Sekitar", "Join 2 community meetups in the Nearby map"), unlocked: false, points: 120 },
    { id: "st7", icon: "route", title: bi("Penjelajah Lintas Negara", "Cross-Border Voyager"), subtitle: bi("Menyelesaikan 1 paket rute Luar Negeri", "Complete 1 curated International route"), unlocked: false, points: 200 },
    { id: "st8", icon: "camera", title: bi("Pencinta Pulau & Bahari", "Island & Reef Seeker"), subtitle: bi("Check-in di 2 destinasi pantai atau pulau", "Check in at 2 island or coastal destinations"), unlocked: false, points: 150 }
  ];

  const REWARD_ITEMS = [
    {
      id: "rw-coffee",
      icon: "utensils",
      title: bi("Voucher Kopi Lokal Rp 35.000", "Local Coffee Voucher IDR 35k"),
      desc: bi("Berlaku di kedai kopi mitra Lokara di titik kumpul tur (Solo, Jogja, Bandung, Bali).", "Redeemable at partner local coffee shops near tour meeting points."),
      points: 120,
      codePrefix: "LKR-KOPI"
    },
    {
      id: "rw-disc75",
      icon: "ticket",
      title: bi("Potongan Paket Wisata Rp 75.000", "Tour Discount IDR 75,000"),
      desc: bi("Langsung mengurangi total pembayaran saat memesan paket Nusantara atau Sekitar.", "Instant discount off any curated Indonesia package booking."),
      points: 200,
      codePrefix: "LKR-75K"
    },
    {
      id: "rw-insure",
      icon: "shield",
      title: bi("Gratis Asuransi Perjalanan 1 Trip", "Free Travel Insurance (1 Trip)"),
      desc: bi("Perlindungan kesehatan & keterlambatan bagasi penuh untuk 1 perjalanan aktif.", "Full medical & luggage delay protection for 1 upcoming trip."),
      points: 250,
      codePrefix: "LKR-SAFE"
    },
    {
      id: "rw-seat",
      icon: "car",
      title: bi("Upgrade Kursi Van & Bagasi Ekstra", "Priority Van Seat & Extra Bag"),
      desc: bi("Prioritas kursi depan nyaman & tambahan bagasi 10 kg untuk rute darat.", "Front-row priority seating plus 10 kg extra luggage allowance."),
      points: 300,
      codePrefix: "LKR-SEAT"
    },
    {
      id: "rw-merch",
      icon: "briefcase",
      title: bi("Tumbler & Tote Bag Edisi Lokara", "Lokara Tumbler & Canvas Tote"),
      desc: bi("Tumbler insulated 500 ml + tote kanvas ramah lingkungan dikirim ke alamat Anda.", "500 ml insulated tumbler + eco canvas tote shipped to your address."),
      points: 350,
      codePrefix: "LKR-GEAR"
    },
    {
      id: "rw-disc200",
      icon: "award",
      title: bi("Potongan Paket Premium Rp 200.000", "Premium Tour Voucher IDR 200k"),
      desc: bi("Berlaku untuk paket Raja Ampat, Komodo, maupun rute Luar Negeri (Hanoi, Jeju, Chiang Mai).", "Valid on Raja Ampat, Komodo, or International routes."),
      points: 450,
      codePrefix: "LKR-200K"
    }
  ];

  const NEARBY_ACTIVITIES = [
    {
      id: "nb-gbk-run",
      title: bi("Lari Sore Santai 5K Ring Road GBK", "Easy 5K Evening Run at GBK Ring Road"),
      category: "Lari & Olahraga",
      scope: "jabodetabek",
      location: bi("Gelora Bung Karno (Pintu 5), Senayan", "Gelora Bung Karno (Gate 5), Senayan"),
      meetingPoint: bi("Gate 5 Plaza Timur GBK", "Gate 5 East Plaza GBK"),
      distance: "1,8 km",
      date: "Sabtu, 19 Des 2026",
      time: "16:30 – 18:15 WIB",
      hostName: "Fajar Nugraha",
      hostType: "Pengguna",
      costLabel: "Gratis",
      costAmount: 0,
      maxParticipants: 12,
      participants: ["Fajar Nugraha", "Tania Permata", "Gilang Saputra", "Ayu Kartika", "Yudha Kusnadi"],
      joined: false,
      x: 40,
      y: 50,
      photo: "assets/photos/pkg-sidemen-bali.jpg",
      note: bi(
        "Pace santai 6:30–7:30/km, cocok untuk pemula yang cari teman lari sore sambil ngobrol. Setelah selesai lanjut minum kelapa muda bareng di dekat gate.",
        "Conversational 6:30–7:30/km pace, beginner-friendly for anyone wanting evening running buddies. Grabbing fresh young coconuts near Gate 5 afterward."
      )
    },
    {
      id: "nb-gede-hike",
      title: bi("Cari Teman Naik Gunung Gede via Putri (Tektok / 2H1M)", "Looking for Mt. Gede Hiking Buddies via Putri"),
      category: "Naik Gunung",
      scope: "jabodetabek",
      location: bi("Gunung Gede Pangrango, Cianjur", "Mt. Gede Pangrango, Cianjur"),
      meetingPoint: bi("Basecamp Jalur Putri (atau barengan mobil dari Cawang)", "Putri Trailhead (or carpool from Cawang)"),
      distance: "64 km",
      date: "26 – 27 Des 2026",
      time: "05:30 WIB",
      hostName: "Reza Mahendra",
      hostType: "Pengguna",
      costLabel: "Patungan ± Rp 185.000",
      costAmount: 185000,
      maxParticipants: 8,
      participants: ["Reza Mahendra", "Sinta Maharani", "Hendra Gunawan", "Bayu Santoso"],
      joined: false,
      x: 64,
      y: 79,
      photo: "assets/photos/pkg-gunung-tujuh.jpg",
      note: bi(
        "Butuh 3–4 teman lagi untuk melengkapi kuota simaksi & patungan transportasi mobil dari Jakarta. Tenda sudah ada 2 buah, tinggal bawa sleeping bag pribadi.",
        "Looking for 3–4 more hikers to complete our park permit group and split carpool costs from Jakarta. Two tents are ready—just bring your sleeping bag."
      )
    },
    {
      id: "nb-pulau-pari",
      title: bi("Wisata Bareng Pulau Pari & Pantai Pasir Perawan", "Group Day Trip to Pari Island & Virgin Sand Beach"),
      category: "Wisata Bareng",
      scope: "jabodetabek",
      location: bi("Pulau Pari, Kepulauan Seribu", "Pari Island, Thousand Islands"),
      meetingPoint: bi("Dermaga Kali Adem, Muara Angke", "Kali Adem Pier, North Jakarta"),
      distance: "14,2 km",
      date: "Minggu, 20 Des 2026",
      time: "06:45 – 16:30 WIB",
      hostName: "Nadia Kusuma",
      hostType: "Tour Guide Lokal",
      costLabel: "Patungan Rp 275.000",
      costAmount: 275000,
      maxParticipants: 10,
      participants: ["Nadia Kusuma", "Dina Septiani", "Putri Wulandari", "Tari Oktaviani", "Maya Puspita", "Nabila Putri"],
      joined: false,
      x: 34,
      y: 26,
      photo: "assets/photos/pkg-belitung.jpg",
      note: bi(
        "Wisata bareng satu hari tanpa perlu ambil cuti: sudah termasuk kapal PP, sepeda keliling pulau, snorkeling 1 spot dangkal, dan makan siang ikan bakar.",
        "Zero-leave Sunday island escape: round-trip boat, island bicycle rental, shallow reef snorkeling, and freshly grilled beach fish lunch included."
      )
    },
    {
      id: "nb-kotatua-walk",
      title: bi("Wisata Bareng & Photo Walk Sore di Kota Tua", "Old Town Heritage & Golden-Hour Photo Walk"),
      category: "Wisata Bareng",
      scope: "jabodetabek",
      location: bi("Kawasan Kota Tua & Kali Besar, Jakarta Barat", "Kota Tua & Kali Besar, West Jakarta"),
      meetingPoint: bi("Pintu Utama Stasiun Jakarta Kota", "Jakarta Kota Station Main Entrance"),
      distance: "6,5 km",
      date: "Minggu, 20 Des 2026",
      time: "15:00 – 18:30 WIB",
      hostName: "Komunitas Langkah Pagi",
      hostType: "Komunitas",
      costLabel: "Gratis (tiket museum mandiri)",
      costAmount: 0,
      maxParticipants: 15,
      participants: ["Komunitas Langkah Pagi", "Ayu Kartika", "Bima Aditya", "Tania Permata", "Yudha Kusnadi", "Dina Septiani", "Fajar Nugraha"],
      joined: false,
      x: 48,
      y: 37,
      photo: "assets/photos/pkg-solo-culinary.jpg",
      note: bi(
        "Jalan kaki santai menyusuri bangunan bersejarah, Museum Wayang, hingga senja di Kali Besar. Boleh bawa kamera HP maupun kamera analog.",
        "Relaxed heritage stroll past historic buildings, Puppet Museum, and Kali Besar canal at sunset. Phone cameras and film cameras both welcome."
      )
    },
    {
      id: "nb-sentul-curug",
      title: bi("Wisata Bareng Trekking Ringan Curug Leuwi Hejo Sentul", "Easy Waterfall Hike to Leuwi Hejo, Sentul"),
      category: "Wisata Bareng",
      scope: "jabodetabek",
      location: bi("Sentul, Kabupaten Bogor", "Sentul, Bogor Regency"),
      meetingPoint: bi("Parkiran JungleLand Sentul", "JungleLand Sentul Parking Area"),
      distance: "38 km",
      date: "Sabtu, 26 Des 2026",
      time: "07:00 – 13:00 WIB",
      hostName: "Travel Smart Nusantara",
      hostType: "Tour & Travel",
      costLabel: "Rp 145.000 /pax",
      costAmount: 145000,
      maxParticipants: 12,
      participants: ["Travel Smart Nusantara", "Sinta Maharani", "Gilang Saputra", "Putri Wulandari"],
      joined: false,
      x: 56,
      y: 68,
      photo: "assets/photos/pkg-tanjung-puting.jpg",
      note: bi(
        "Cocok buat yang ingin refreshing air terjun dekat Jakarta. Sudah termasuk pemandu jalur lokal, trekking pole pinjaman, dan makan siang nasi liwet.",
        "Refreshing half-day waterfall trek close to Jakarta. Includes local trail guide, loaner trekking poles, and hot nasi liwet lunch."
      )
    },
    {
      id: "nb-blokm-kuliner",
      title: bi("Jelajah Kopi & Kuliner Malam Blok M – Melawai", "Blok M – Melawai Night Food & Coffee Crawl"),
      category: "Kuliner & Hangout",
      scope: "jabodetabek",
      location: bi("Blok M Square & Little Tokyo, Jakarta Selatan", "Blok M Square & Little Tokyo, South Jakarta"),
      meetingPoint: bi("Stasiun MRT Blok M BCA (Pintu Keluar Timur)", "Blok M BCA MRT Station (East Exit)"),
      distance: "3,1 km",
      date: "Jumat, 18 Des 2026",
      time: "19:00 – 21:30 WIB",
      hostName: "Tari Oktaviani",
      hostType: "Pengguna",
      costLabel: "Bayar masing-masing",
      costAmount: 0,
      maxParticipants: 8,
      participants: ["Tari Oktaviani", "Maya Puspita", "Hendra Gunawan"],
      joined: false,
      x: 34,
      y: 64,
      photo: "assets/photos/pkg-gayo-coffee.jpg",
      note: bi(
        "Cari teman nyobain 4 spot kuliner legendaris Blok M dan ngopi santai setelah jam kerja. Bebas datang sendiri, suasananya ramah buat solo.",
        "Looking for foodie buddies to sample 4 classic Blok M supper spots and specialty coffee after work. Very solo-friendly!"
      )
    },
    {
      id: "nb-ijen-carpool",
      title: bi("Naik Bareng Kawah Ijen & Kopi Kemiren dari Surabaya", "Kawah Ijen Blue Fire & Kemiren Carpool from Surabaya"),
      category: "Naik Gunung",
      scope: "nusantara",
      location: bi("Banyuwangi, Jawa Timur", "Banyuwangi, East Java"),
      meetingPoint: bi("Stasiun Surabaya Gubeng / Pelabuhan Ketapang", "Surabaya Gubeng Station / Ketapang Pier"),
      distance: "290 km",
      date: "2 – 3 Jan 2027",
      time: "19:00 WIB",
      hostName: "Hendra Gunawan",
      hostType: "Pengguna",
      costLabel: "Patungan ± Rp 280.000",
      costAmount: 280000,
      maxParticipants: 8,
      participants: ["Hendra Gunawan", "Fajar Nugraha", "Ayu Kartika"],
      joined: false,
      x: 68,
      y: 72,
      photo: "assets/photos/pkg-kawah-ijen.jpg",
      note: bi(
        "Berangkat bareng dari Surabaya sore hari, naik santai ke Kawah Ijen dini hari, lalu sarapan dan ngopi hangat di Desa Osing Kemiren.",
        "Evening carpool departure from Surabaya, easy pre-dawn climb to Kawah Ijen crater, followed by warm village coffee in Kemiren."
      )
    },
    {
      id: "nb-solo-culinary-walk",
      title: bi("Wisata Bareng Jelajah Pasar Gede & Batik Laweyan", "Pasar Gede Street Food & Laweyan Morning Walk"),
      category: "Wisata Bareng",
      scope: "nusantara",
      location: bi("Surakarta, Jawa Tengah", "Surakarta, Central Java"),
      meetingPoint: bi("Gerbang Utama Pasar Gede Hardjonagoro", "Pasar Gede Main Gate, Solo"),
      distance: "450 km",
      date: "Sabtu, 9 Jan 2027",
      time: "07:30 – 12:00 WIB",
      hostName: "Raisa Larasati",
      hostType: "Tour Guide Lokal",
      costLabel: "Patungan Rp 110.000",
      costAmount: 110000,
      maxParticipants: 10,
      participants: ["Raisa Larasati", "Nabila Putri", "Gilang Saputra", "Tania Permata"],
      joined: false,
      x: 44,
      y: 72,
      photo: "assets/photos/pkg-solo-culinary.jpg",
      note: bi(
        "Jalan santai mencicipi dawet telasih, kopi klotok pasar, dan mampir ke rumah batik Laweyan sambil kenalan dengan sesama traveler.",
        "Easy morning walk sampling dawet telasih, market coffee, and historic Laweyan batik courtyards with fellow travelers."
      )
    },
    {
      id: "nb-sidemen-cycling",
      title: bi("Wisata Bareng Gowes Pagi Lembah Sidemen Bali", "Morning Valley Cycling in Sidemen, East Bali"),
      category: "Wisata Bareng",
      scope: "nusantara",
      location: bi("Sidemen, Karangasem, Bali", "Sidemen, East Bali"),
      meetingPoint: bi("Jembatan Kuning Sidemen", "Sidemen Yellow Bridge"),
      distance: "960 km",
      date: "Minggu, 17 Jan 2027",
      time: "06:30 – 11:30 WITA",
      hostName: "Dimas Wibowo",
      hostType: "Tour Guide Lokal",
      costLabel: "Patungan Rp 195.000",
      costAmount: 195000,
      maxParticipants: 8,
      participants: ["Dimas Wibowo", "Dewi Anggraini", "Yudha Kusnadi"],
      joined: false,
      x: 72,
      y: 78,
      photo: "assets/photos/pkg-sidemen-bali.jpg",
      note: bi(
        "Bersepeda santai menyusuri jalur sawah Sidemen berlatar Gunung Agung, mampir meracik loloh cemcem segar, dan sarapan tepi sungai.",
        "Scenic morning ride along Sidemen's quiet rice lanes beneath Mount Agung, stopping for chilled herbal loloh and riverside breakfast."
      )
    }
  ];

  global.LOKARA_DATA = {
    PACKAGES,
    GUIDES,
    AGENCIES,
    INITIAL_TRIPS,
    INITIAL_FORUM,
    INITIAL_CHATS,
    GUIDE_AVAILABLE_TOURS,
    PROVIDER_PACKAGES,
    ADMIN_QUEUE,
    ANALYTICS,
    PASSPORT_STAMPS,
    REWARD_ITEMS,
    NEARBY_ACTIVITIES
  };
})(window);
