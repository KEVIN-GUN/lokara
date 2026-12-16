/* ==========================================================================
   Lokara — Interactive Multi-Role Travel Web Application
   Mobile-First (80% HP) + Full Desktop Shell | 100% Local Offline Compatible
   ========================================================================== */
(function () {
  "use strict";

  const DATA = window.LOKARA_DATA;

  // ---------- Single Consistent Lucide Icon Set (18px, stroke 1.6) ----------
  const ICONS = {
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    languages: '<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    building: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/>',
    car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    tent: '<path d="M3.5 21 14 3"/><path d="M20.5 21 10 3"/><path d="M15.5 21 12 15l-3.5 6"/><path d="M2 21h20"/>',
    barChart: '<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>',
    briefcase: '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    helpCircle: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    logOut: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    locate: '<line x1="2" x2="5" y1="12" y2="12"/><line x1="19" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="5"/><line x1="12" x2="12" y1="19" y2="22"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/>',
    minus: '<path d="M5 12h14"/>'
  };

  function ico(name, extraClass = "") {
    const body = ICONS[name] || ICONS.compass;
    return `<svg class="ico ${extraClass}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
  }

  // ---------- Localization Labels (ID / EN Switcher) ----------
  const COPY = {
    id: {
      nav: { explore: "Jelajah", nearby: "Sekitar", trips: "Perjalanan", forum: "Komunitas", chat: "Pesan", profile: "Profil" },
      navShort: { explore: "Jelajah", nearby: "Sekitar", trips: "Trip", forum: "Forum", chat: "Pesan", profile: "Profil" },
      roles: { traveler: "Wisatawan", guide: "Tour Guide", provider: "Tour Provider", admin: "Admin" },
      menuLabel: "Menu utama",
      roleLabel: "Mode peran",
      heroMeta: "14 rute kurasi Nusantara & Asia • Pemandu lokal terverifikasi • Check-in harian",
      heroTitle: "Jelajahi destinasi lokal bersama pemandu tepercaya",
      heroSub: "Pilih dipandu Tour Guide Lokal untuk pengalaman desa & budaya autentik, atau Tour & Travel resmi yang terstruktur—lengkap dengan check-in tiap destinasi.",
      heroPrimary: "Jelajahi paket",
      heroSecondary: "Buka Check-In aktif",
      searchPlaceholder: "Cari destinasi, provinsi, atau nama paket",
      allRegions: "Semua wilayah",
      sortPopular: "Terpopuler",
      sortLow: "Harga terendah",
      sortRating: "Rating tertinggi",
      packagesTitle: "Paket wisata & destinasi pilihan",
      packagesSub: "Harga transparan tanpa biaya tersembunyi, kuota peserta tertera jelas",
      guidesTitle: "Pemandu lokal & mitra resmi",
      guidesSub: "Kontak dilakukan aman melalui Pesan di dalam aplikasi untuk menjaga privasi dan transaksi"
    },
    en: {
      nav: { explore: "Explore", nearby: "Nearby", trips: "Trips", forum: "Community", chat: "Inbox", profile: "Profile" },
      navShort: { explore: "Explore", nearby: "Nearby", trips: "Trips", forum: "Forum", chat: "Inbox", profile: "Profile" },
      roles: { traveler: "Traveler", guide: "Tour Guide", provider: "Tour Provider", admin: "Admin" },
      menuLabel: "Main menu",
      roleLabel: "Workspace role",
      heroMeta: "14 curated Indonesia & Asia routes • Verified local guides • Daily check-in",
      heroTitle: "Explore local destinations with trusted guides",
      heroSub: "Choose a verified Local Tour Guide for authentic village immersion, or a licensed Tour & Travel agency—with live itinerary check-in.",
      heroPrimary: "Browse packages",
      heroSecondary: "Open live Check-In",
      searchPlaceholder: "Search destinations, regions, or tour packages",
      allRegions: "All regions",
      sortPopular: "Most popular",
      sortLow: "Lowest price",
      sortRating: "Highest rated",
      packagesTitle: "Curated tours & destinations",
      packagesSub: "Transparent pricing with zero hidden fees and live seat availability",
      guidesTitle: "Verified local guides & partners",
      guidesSub: "All pre-booking messages stay inside Lokara Inbox to protect privacy and bookings"
    }
  };

  const tr = (id, en) => (state.lang === "en" ? en : id);
  const EN_DICT = {
    "Semua": "All",
    "Budaya": "Culture",
    "Budaya & Sejarah": "Culture & Heritage",
    "Gunung & Alam": "Mountains & Nature",
    "Pantai & Pulau": "Beaches & Islands",
    "Kuliner & Kopi": "Food & Coffee",
    "Satwa & Petualangan": "Wildlife & Adventure",
    "Desa & Wellness": "Villages & Wellness",
    "Hidden Gem": "Hidden Gems",
    "Wisata Bareng": "Group Trips",
    "Lari & Olahraga": "Running & Sports",
    "Naik Gunung": "Hiking",
    "Kuliner & Hangout": "Food & Hangouts",
    "Lainnya": "Others",
    "Jawa": "Java",
    "Bali & Nusa Tenggara": "Bali & Nusa Tenggara",
    "Sumatra": "Sumatra",
    "Kalimantan & Sulawesi": "Kalimantan & Sulawesi",
    "Papua & Maluku": "Papua & Maluku",
    "Luar Negeri": "International",
    "Tour Guide Lokal": "Local Tour Guide",
    "Tour & Travel Resmi": "Official Tour & Travel",
    "Tour & Travel": "Tour & Travel",
    "Pengguna": "Community Host",
    "Komunitas": "Community",
    "Wisatawan": "Traveler",
    "Grup tur": "Group trip",
    "Pemandu": "Guide",
    "Pembeli": "Buyer",
    "Travel": "Agency",
    "Sekitar": "Nearby",
    "Tersedia": "Available",
    "Hampir penuh": "Almost full",
    "Terverifikasi": "Verified",
    "Tayang": "Published",
    "Ditinjau Admin": "Under Review",
    "Disetujui": "Approved",
    "Perlu revisi": "Needs Revision",
    "Menunggu": "Pending",
    "Paket Wisata": "Tour Package",
    "Tinggi": "High",
    "Normal": "Normal",
    "3H 2M": "3D 2N",
    "2H 1M": "2D 1N",
    "4H 3M": "4D 3N",
    "1H": "1D",
    "Gratis": "Free",
    "Gratis (tiket museum mandiri)": "Free (own museum ticket)",
    "Bayar masing-masing": "Pay individually",
    "Gratis / Patungan bareng": "Free / Shared split",
    "Penjelajah Budaya": "Culture Explorer",
    "Menyelesaikan 2 tur sejarah & desa adat": "Completed 2 heritage & village tours",
    "Pemburu Fajar": "Dawn Chaser",
    "Check-in di 3 destinasi gunung & alam": "Checked in at 3 mountain & nature stops",
    "Pengulas Tepercaya": "Trusted Reviewer",
    "Menulis ulasan terverifikasi setelah tur selesai": "Wrote a verified review after a completed trip",
    "Agu": "Aug",
    "Okt": "Oct",
    "Des": "Dec",
    "Berhasil check-in bersama rombongan": "Checked in with the group",
    "Jendela check-in titik berikutnya telah dibuka": "Next stop check-in window is now open",
    "Kehadiran terverifikasi bersama pemandu lapangan": "Attendance verified on-site with field guide",
    "Aktif saat rombongan tiba": "Unlocks upon arrival",
    "Selesai tepat waktu": "Completed on schedule",
    "Menunggu jadwal keberangkatan": "Scheduled for departure",
    "Berfoto dan eksplorasi kaldera": "Sunrise photos & caldera exploration",
    "Selesai dengan rating 5★": "Completed with a 5★ rating",
    "Pengeluaran Rp 58,4 jt": "Gross Rp 58.4M"
  };

  function trLabel(val) {
    if (state.lang !== "en" || !val) return val;
    if (EN_DICT[val]) return EN_DICT[val];
    return String(val)
      .replace(/(\d+)\s+tahun pengalaman/gi, "$1 yrs experience")
      .replace(/Mitra resmi sejak (\d+)/gi, "Partner since $1")
      .replace(/Balas\s*±\s*(\d+)\s*menit/gi, "Replies ~ $1m")
      .replace(/Patungan\s*±\s*/gi, "Est. split ")
      .replace(/Patungan\s+/gi, "Split ")
      .replace(/Baru saja/gi, "Just now")
      .replace(/(\d+)\s+menit lalu/gi, "$1m ago")
      .replace(/(\d+)\s+jam lalu/gi, "$1h ago")
      .replace(/Kemarin/gi, "Yesterday")
      .replace(/(\d+)\s+hari lalu/gi, "$1d ago")
      .replace(/\(1\s+Hari\)/gi, "(1 Day)")
      .replace(/\bMei\b/g, "May")
      .replace(/\bJun\b/g, "Jun")
      .replace(/\bJul\b/g, "Jul")
      .replace(/\bAgu\b/g, "Aug")
      .replace(/\bOkt\b/g, "Oct")
      .replace(/\bDes\b/g, "Dec")
      .replace(/\bSabtu,/g, "Sat,")
      .replace(/\bMinggu,/g, "Sun,")
      .replace(/\bJumat,/g, "Fri,")
      .replace(/\bSenin,/g, "Mon,")
      .replace(/\bSenin\b/g, "Mon")
      .replace(/\bRabu,/g, "Wed,")
      .replace(/Hari\s+(\d+)/gi, "Day $1")
      .replace(/Diperbarui\s+/gi, "Updated ")
      .replace(/Diajukan hari ini,\s*/gi, "Submitted today, ")
      .replace(/Diajukan baru saja/gi, "Submitted just now")
      .replace(/Hari ini,\s*/gi, "Today, ")
      .replace(/Kemarin,\s*/gi, "Yesterday, ")
      .replace(/Direvisi & diajukan ulang baru saja/gi, "Revised & resubmitted just now")
      .replace(/Perlu revisi Admin baru saja/gi, "Revision requested just now")
      .replace(/Diajukan ulang baru saja/gi, "Resubmitted just now")
      .replace(/Disetujui Admin baru saja/gi, "Approved just now")
      .replace(/Lokasi baru/gi, "New spot")
      .replace(/Terverifikasi GPS/gi, "GPS Verified")
      .replace(/dari titik temu/gi, "from meeting point")
      .replace(/dari lokasi/gi, "from location")
      .replace(/Jendela check-in terbuka sekarang/gi, "Check-in window open now")
      .replace(/Registrasi simaksi & briefing jalur bersama pemandu/gi, "Permit check & trail briefing with guide")
      .replace(/lagi/gi, "away")
      .replace(/Jadwal besok/gi, "Tomorrow's schedule")
      .replace(/Menunggu jadwal/gi, "Scheduled")
      .replace(/Selesai/gi, "Completed")
      .replace(/Siap di lokasi/gi, "Ready on site")
      .replace(/Terjadwal/gi, "Scheduled");
  }

  function L(v) {
    if (v == null) return "";
    if (typeof v === "object" && ("id" in v || "en" in v)) {
      return state.lang === "en" ? (v.en ?? v.id ?? "") : (v.id ?? v.en ?? "");
    }
    return trLabel(v);
  }

  function searchable(v) {
    if (v == null) return "";
    if (typeof v === "object") return `${v.id || ""} ${v.en || ""}`;
    return String(v);
  }

  // ---------- Application State ----------
  const validPkgIds = new Set(DATA.PACKAGES.map((p) => p.id));
  const savedWishlist = (() => {
    const defaults = ["raja-ampat-wayag", "hanoi-ninh-binh"];
    try {
      const parsed = JSON.parse(localStorage.getItem("lokara_wishlist") || "null");
      if (Array.isArray(parsed)) {
        const clean = parsed.filter((id) => validPkgIds.has(id));
        if (clean.length) return clean;
      }
      return defaults;
    } catch { return defaults; }
  })();

  const state = {
    lang: "id",
    isAuthenticated: false,
    authMode: "login", // login | register
    accountType: "traveler", // traveler | guide | provider | admin
    role: "traveler", // traveler | guide | provider | admin
    tab: "explore",   // explore | nearby | trips | forum | chat | profile
    guideTab: "dashboard",    // dashboard | chat
    providerTab: "dashboard", // dashboard | chat
    guideApplication: {
      status: "none", // none | pending | verified
      submittedByUser: false,
      city: "",
      languages: "",
      bio: "",
      docName: ""
    },
    providerChartMetric: "bookings", // bookings | revenue
    providerChartRange: "6m",        // 6m | 3m
    providerChartIdx: 5,
    adminChartMetric: "bookings",    // bookings | revenue
    adminChartRange: "6m",           // 6m | 3m
    adminChartIdx: 5,
    user: {
      name: "Bagas Prakoso",
      handle: "@bagasprakoso",
      email: "bagas.prakoso@lokara.example",
      phone: "0812-0000-4719",
      city: "Jakarta Selatan",
      points: 550,
      signedIn: true
    },
    redeemedRewards: [],
    filters: {
      query: "",
      region: "Semua",
      category: "Semua",
      sort: "popular"
    },
    wishlist: new Set(savedWishlist),
    tripsTab: "ongoing",
    trips: JSON.parse(JSON.stringify(DATA.INITIAL_TRIPS)),
    forumTag: "Semua",
    forumPosts: JSON.parse(JSON.stringify(DATA.INITIAL_FORUM)),
    openComments: new Set(["f1"]),
    chatFilter: "all",
    activeChatId: "c-group-ijen",
    mobileRoomOpen: false,
    autoTranslate: true,
    chats: JSON.parse(JSON.stringify(DATA.INITIAL_CHATS)),
    profileTab: "passport", // passport | wishlist | settings
    stamps: JSON.parse(JSON.stringify(DATA.PASSPORT_STAMPS)),
    guideTours: JSON.parse(JSON.stringify(DATA.GUIDE_AVAILABLE_TOURS)),
    providerPackages: JSON.parse(JSON.stringify(DATA.PROVIDER_PACKAGES)),
    adminQueue: JSON.parse(JSON.stringify(DATA.ADMIN_QUEUE)),
    nearbyScope: "jabodetabek",
    nearbyCategory: "Semua",
    nearbySelectedId: "nb-gbk-run",
    mapZoom: 1,
    mapPanX: 0,
    mapPanY: 0,
    nearbyActivities: JSON.parse(JSON.stringify(DATA.NEARBY_ACTIVITIES)),
    sidebarCollapsed: (() => { try { return localStorage.getItem("lokara_sidebar_collapsed") === "1"; } catch { return false; } })(),
    guideRevisionNotices: [],
    reports: []
  };

  // Helpers
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const esc = (str) => String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
  const formatIDR = (n) => "Rp " + Math.round(n).toLocaleString("id-ID");

  function persistWishlist() {
    try { localStorage.setItem("lokara_wishlist", JSON.stringify([...state.wishlist])); } catch {}
  }

  function showToast(msg, iconName = "checkCircle") {
    const box = $("#toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `${ico(iconName, "ico-sm")}<span>${esc(msg)}</span>`;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(6px)";
      el.style.transition = "opacity 180ms ease, transform 180ms ease";
      setTimeout(() => el.remove(), 200);
    }, 2800);
  }

  function getChatsForRole(role = state.role) {
    return state.chats.filter((c) => {
      const roles = Array.isArray(c.roles) && c.roles.length ? c.roles : ["traveler"];
      return roles.includes(role);
    });
  }

  function unreadChatCount(role = state.role) {
    return getChatsForRole(role).reduce((acc, c) => acc + (c.unread || 0), 0);
  }

  function getThreadDisplay(c, role = state.role) {
    const isPartner = role === "guide" || role === "provider";
    return {
      name: isPartner && c.partnerName ? c.partnerName : c.name,
      subtitle: isPartner && c.partnerSubtitle ? c.partnerSubtitle : c.subtitle,
      badge: isPartner && c.partnerBadge ? c.partnerBadge : c.badge,
      avatar: isPartner && c.partnerInitials ? null : c.avatar,
      initials: (isPartner && c.partnerInitials) || c.initials || "LK"
    };
  }

  function isMessageMine(m, role = state.role) {
    if (m && m.senderRole) return m.senderRole === role;
    return role === "traveler" ? Boolean(m && m.mine) : !(m && m.mine);
  }

  // ---------- Modal Controller ----------
  function openModal({ title, bodyHtml, footerHtml = "", onMount = null }) {
    $("#modal-title").textContent = title;
    $("#modal-body").innerHTML = bodyHtml;
    const footer = $("#modal-footer");
    if (footerHtml) {
      footer.innerHTML = footerHtml;
      footer.style.display = "flex";
    } else {
      footer.innerHTML = "";
      footer.style.display = "none";
    }
    $("#modal-backdrop").classList.add("open");
    document.body.style.overflow = "hidden";
    if (typeof onMount === "function") onMount($("#modal-body"), footer);
    $("#modal-close-btn").focus();
  }

  function closeModal() {
    $("#modal-backdrop").classList.remove("open");
    document.body.style.overflow = "";
  }

  // ---------- Auth Gate & Role Session Management ----------
  const ACCOUNT_PROFILES = {
    traveler: {
      name: "Bagas Prakoso",
      handle: "@bagasprakoso",
      email: "bagas.prakoso@lokara.example",
      city: "Jakarta Selatan",
      points: 550
    },
    guide: {
      name: "Raisa Larasati",
      handle: "@raisalarasati",
      email: "raisa.guide@lokara.example",
      city: "Solo & Asia Tenggara",
      points: 640
    },
    provider: {
      name: "Travelik Tour & Travel",
      handle: "@travelik.partner",
      email: "ops@travelik.example",
      city: "Surakarta & Jakarta",
      points: 0
    },
    admin: {
      name: "Admin Lokara",
      handle: "@admin.lokara",
      email: "admin@lokara.example",
      city: "Operasional Pusat",
      points: 0
    }
  };

  function canSwitchGuideRole() {
    return state.accountType === "guide" || state.guideApplication.status === "verified";
  }

  function loginAs(accountType, customUser = null) {
    const base = ACCOUNT_PROFILES[accountType] || ACCOUNT_PROFILES.traveler;
    state.isAuthenticated = true;
    state.accountType = accountType;
    state.role = accountType;
    state.user.name = (customUser && customUser.name) || base.name;
    state.user.email = (customUser && customUser.email) || base.email;
    state.user.city = (customUser && customUser.city) || base.city;
    state.user.handle = customUser && customUser.name
      ? "@" + customUser.name.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 14)
      : base.handle;
    state.user.points = base.points;
    state.user.signedIn = true;
    if (accountType === "guide" && !state.guideApplication.submittedByUser) {
      state.guideApplication.status = "verified";
    } else if (accountType === "traveler" && !state.guideApplication.submittedByUser && state.guideApplication.status === "verified" && !customUser) {
      state.guideApplication.status = "none";
    }
    if (accountType === "traveler") state.tab = "explore";
    if (accountType === "guide") state.guideTab = "dashboard";
    if (accountType === "provider") state.providerTab = "dashboard";
    state.chatFilter = "all";
    state.mobileRoomOpen = false;
    window.scrollTo({ top: 0, behavior: "instant" });
    render();
  }

  function logoutToAuthGate() {
    stopHeroSlideshow();
    closeModal();
    state.isAuthenticated = false;
    state.authMode = "login";
    render();
  }

  function renderAuthGate() {
    const isReg = state.authMode === "register";
    const gate = $("#auth-gate");
    const shell = $("#app-shell");
    if (!gate || !shell) return;

    document.documentElement.lang = state.lang;
    gate.hidden = false;
    shell.hidden = true;

    const quickRoles = [
      {
        id: "traveler",
        icon: "compass",
        title: tr("Wisatawan", "Traveler"),
        desc: tr("Jelajah paket, peta Sekitar, Check-In & daftar jadi Guide.", "Explore packages, Nearby map, Check-In & become a Guide.")
      },
      {
        id: "guide",
        icon: "mapPin",
        title: tr("Tour Guide", "Tour Guide"),
        desc: tr("Portal pemandu lokal, ambil jadwal tur & kirim itinerary.", "Local guide portal, claim tour dates & send itineraries.")
      },
      {
        id: "provider",
        icon: "briefcase",
        title: tr("Tour Provider", "Tour Provider"),
        desc: tr("Dashboard mitra travel, tren interaktif & buat paket.", "Agency dashboard, interactive trends & package builder.")
      },
      {
        id: "admin",
        icon: "barChart",
        title: tr("Admin", "Admin"),
        desc: tr("Konsol verifikasi paket/guide & analitik platform.", "Verification console & platform-wide growth analytics.")
      }
    ];

    const visualHtml = `
      <aside class="auth-visual" data-auth-lang="${state.lang}" aria-label="${tr("Sorotan Lokara", "Lokara Showcase")}">
        <img class="auth-visual-img" src="assets/photos/hero-lokara-v2.jpg" alt="" />
        <div class="auth-visual-scrim"></div>
        <div class="auth-visual-top">
          <div class="auth-visual-brand">
            <svg class="brand-mark" viewBox="0 0 256 256" aria-hidden="true">
              <path fill="#FDFBF7" d="M 85.7 223.0 A 104 104 0 1 1 223.0 85.7 A 22 22 0 0 1 182.8 103.6 A 60 60 0 1 0 103.6 182.8 A 22 22 0 0 1 85.7 223.0 Z"/>
              <path fill="#FDFBF7" d="M 223.0 170.3 A 104 104 0 0 1 170.3 223.0 A 22 22 0 0 1 152.4 182.8 A 60 60 0 0 0 182.8 152.4 A 22 22 0 0 1 223.0 170.3 Z"/>
              <circle cx="128" cy="128" r="26" fill="#E49854"/>
            </svg>
            <span class="brand-name">Lokara</span>
          </div>
        </div>
        <div class="auth-visual-bottom">
          <h1 class="auth-visual-title">${tr("Perjalanan lokal yang terverifikasi, transparan, dan penuh cerita.", "Verified local journeys, transparent pricing, real stories.")}</h1>
          <p class="auth-visual-sub">${tr("Satu ekosistem untuk wisatawan, pemandu lokal, biro travel resmi, dan tim verifikasi—lengkap dengan Check-In titik itinerary dan peta Sekitar.", "One ecosystem connecting travelers, local tour guides, licensed agencies, and review ops—complete with live itinerary Check-In and Nearby meetups.")}</p>
          <div class="auth-visual-points">
            <div class="auth-point">${ico("shield", "ico-sm")}<span>${tr("Pemandu lokal & mitra travel terverifikasi Admin", "Admin-verified local guides & licensed travel agencies")}</span></div>
            <div class="auth-point">${ico("mapPin", "ico-sm")}<span>${tr("Peta Sekitar untuk lari bareng, naik gunung & wisata bareng", "Interactive Nearby map for runs, hikes & group trips")}</span></div>
            <div class="auth-point">${ico("route", "ico-sm")}<span>${tr("Check-In harian & perlindungan escrow otomatis", "Daily itinerary Check-In with built-in escrow protection")}</span></div>
          </div>
        </div>
      </aside>
    `;

    const cardHtml = `
      <section class="auth-card" aria-labelledby="auth-heading">
        <div class="auth-card-head">
          <div>
            <h2 class="auth-card-title" id="auth-heading">${isReg ? tr("Buat akun Lokara", "Create your Lokara account") : tr("Masuk ke Lokara", "Sign in to Lokara")}</h2>
            <p class="auth-card-sub">${isReg ? tr("Cukup email & kata sandi tanpa perlu NIK saat mendaftar.", "Email and password only—no government ID required.") : tr("Masuk dengan email Anda atau pilih peran demo di bawah.", "Sign in with email or pick a temporary demo role below.")}</p>
          </div>
          <button type="button" class="lang-btn" id="auth-lang-btn" aria-label="${tr("Ganti bahasa", "Switch language")}">${state.lang.toUpperCase()}</button>
        </div>

        <div class="segmented-tabs" role="tablist" style="margin-bottom:16px;">
          <button type="button" class="seg-tab ${!isReg ? "active" : ""}" data-auth-mode="login">${tr("Masuk", "Sign in")}</button>
          <button type="button" class="seg-tab ${isReg ? "active" : ""}" data-auth-mode="register">${tr("Daftar baru", "Register")}</button>
        </div>

        <form class="form-grid" id="auth-email-form" novalidate>
          ${isReg ? `
            <div class="form-grid two-col">
              <div class="field-group">
                <label class="field-label" for="auth-name">${tr("Nama lengkap", "Full name")}</label>
                <input id="auth-name" class="text-input" placeholder="${tr("Contoh: Bagas Prakoso", "Example: Bagas Prakoso")}" autocomplete="name" />
              </div>
              <div class="field-group">
                <label class="field-label" for="auth-city">${tr("Kota domisili", "City")}</label>
                <input id="auth-city" class="text-input" placeholder="${tr("Contoh: Jakarta Selatan", "Example: South Jakarta")}" />
              </div>
            </div>
          ` : ""}
          <div class="field-group">
            <label class="field-label" for="auth-email">${tr("Alamat email", "Email address")}</label>
            <input id="auth-email" class="text-input" type="email" value="${isReg ? "" : "bagas.prakoso@lokara.example"}" placeholder="nama@email.com" autocomplete="email" />
          </div>
          <div class="field-group">
            <label class="field-label" for="auth-pass">${tr("Kata sandi", "Password")}</label>
            <input id="auth-pass" class="text-input" type="password" value="${isReg ? "" : "lokara2026"}" placeholder="••••••••" autocomplete="${isReg ? "new-password" : "current-password"}" />
          </div>
          <button type="submit" class="btn btn-primary btn-full" id="auth-submit-btn">
            ${isReg ? tr("Daftar &amp; masuk sebagai Wisatawan", "Create account &amp; continue") : tr("Masuk dengan Email", "Sign in with Email")}
          </button>
          <button type="button" class="btn-google" id="auth-google-btn">
            <svg class="google-mark" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.88Z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.11A12 12 0 0 0 12 24Z"/>
              <path fill="#FBBC05" d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28V6.61H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.11Z"/>
              <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.11c.95-2.84 3.6-4.95 6.72-4.95Z"/>
            </svg>
            <span>${isReg ? tr("Daftar dengan Google", "Sign up with Google") : tr("Masuk dengan Google", "Continue with Google")}</span>
          </button>
        </form>

        <div class="auth-divider"><span>${tr("Akses cepat sementara — Masuk sebagai", "Temporary quick access — Sign in as")}</span></div>

        <div class="quick-roles-grid" role="group" aria-label="${tr("Pilih peran masuk cepat", "Quick role login")}">
          ${quickRoles.map((r) => `
            <button type="button" class="quick-role-btn" data-quick-login="${r.id}">
              <span class="quick-role-head">${ico(r.icon, "ico-sm")}<span>${esc(r.title)}</span></span>
              <span class="quick-role-desc">${esc(r.desc)}</span>
            </button>
          `).join("")}
        </div>
      </section>
    `;

    const existingVisual = $(".auth-visual", gate);
    const existingPanel = $(".auth-panel-wrap", gate);
    if (existingVisual && existingPanel && existingVisual.getAttribute("data-auth-lang") === state.lang) {
      existingPanel.innerHTML = cardHtml;
    } else {
      gate.innerHTML = `${visualHtml}<main class="auth-panel-wrap">${cardHtml}</main>`;
    }

    $("#auth-lang-btn", gate).addEventListener("click", () => {
      state.lang = state.lang === "id" ? "en" : "id";
      renderAuthGate();
    });
    gate.querySelectorAll("[data-auth-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.authMode = btn.getAttribute("data-auth-mode");
        renderAuthGate();
      });
    });
    $("#auth-email-form", gate).addEventListener("submit", (e) => {
      e.preventDefault();
      const emailEl = $("#auth-email", gate);
      const passEl = $("#auth-pass", gate);
      const email = emailEl.value.trim();
      const pass = passEl.value.trim();
      if (!email || !email.includes("@") || !pass) {
        const card = $(".auth-card", gate);
        card.classList.remove("field-shake");
        void card.offsetWidth;
        card.classList.add("field-shake");
        showToast(tr("Masukkan alamat email dan kata sandi yang valid", "Please enter a valid email and password"), "alert");
        if (!email || !email.includes("@")) emailEl.focus();
        else passEl.focus();
        return;
      }
      const nameVal = isReg ? ($("#auth-name", gate)?.value.trim() || email.split("@")[0]) : "";
      const cityVal = isReg ? ($("#auth-city", gate)?.value.trim() || "Jakarta Selatan") : "";
      showToast(isReg ? tr(`Akun ${nameVal} berhasil dibuat!`, `Account ${nameVal} created!`) : tr("Berhasil masuk ke Lokara", "Signed in to Lokara"));
      loginAs("traveler", isReg ? { name: nameVal, email, city: cityVal } : { email });
    });
    $("#auth-google-btn", gate).addEventListener("click", () => {
      showToast(tr("Masuk dengan akun Google — Bagas Prakoso", "Signed in with Google — Bagas Prakoso"), "user");
      loginAs("traveler", { name: "Bagas Prakoso", email: "bagas.prakoso@gmail.com", city: "Jakarta Selatan" });
    });
    gate.querySelectorAll("[data-quick-login]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetRole = btn.getAttribute("data-quick-login");
        const labels = {
          traveler: tr("Wisatawan", "Traveler"),
          guide: tr("Tour Guide", "Tour Guide"),
          provider: tr("Tour Provider", "Tour Provider"),
          admin: tr("Admin Lokara", "Lokara Admin")
        };
        showToast(tr(`Masuk sebagai ${labels[targetRole]}`, `Signed in as ${labels[targetRole]}`), "user");
        loginAs(targetRole);
      });
    });
  }

  // ---------- Navigation Rendering (Role-Specific Desktop Sidebar + Mobile Nav) ----------
  function renderChrome() {
    const t = COPY[state.lang];
    document.documentElement.lang = state.lang;
    const unread = unreadChatCount(state.role);
    const guideUnread = unreadChatCount("guide");
    const provUnread = unreadChatCount("provider");
    const ongoingCount = state.trips.filter((trp) => trp.status === "ongoing").length;
    const pendingAdminCount = state.adminQueue.filter((q) => q.status === "pending").length;
    const isPartnerOrAdmin = state.accountType === "provider" || state.accountType === "admin";

    $("#desktop-lang-btn").textContent = state.lang.toUpperCase();
    $("#mobile-lang-btn").textContent = state.lang.toUpperCase();
    const mobOut = $("#mobile-logout-btn");
    if (mobOut) {
      mobOut.innerHTML = ico("logOut", "ico-sm");
      mobOut.setAttribute("aria-label", tr("Keluar atau ganti akun", "Sign out or switch account"));
      mobOut.setAttribute("title", tr("Keluar / Ganti akun", "Sign out / Switch account"));
    }

    const shellEl = $("#app-shell");
    if (shellEl) {
      shellEl.classList.toggle("sidebar-collapsed", Boolean(state.sidebarCollapsed));
      shellEl.setAttribute("data-workspace", state.role);
    }
    const sbToggle = $("#sidebar-toggle-btn");
    if (sbToggle) {
      const tip = state.sidebarCollapsed ? tr("Perluas sidebar", "Expand sidebar") : tr("Ciutkan sidebar", "Collapse sidebar");
      sbToggle.innerHTML = ico(state.sidebarCollapsed ? "chevronRight" : "chevronLeft", "ico-sm");
      sbToggle.setAttribute("aria-expanded", state.sidebarCollapsed ? "false" : "true");
      sbToggle.setAttribute("aria-label", tip);
      sbToggle.setAttribute("title", tip);
    }

    // Distinct workspace badge pill for Guide / Provider / Admin
    const wsPill = $("#sidebar-workspace-pill");
    if (wsPill) {
      if (state.role === "provider") {
        wsPill.hidden = false;
        wsPill.className = "sidebar-workspace-pill ws-provider";
        wsPill.innerHTML = `${ico("briefcase", "ico-sm")}<span>${tr("Portal Tour Provider", "Tour Provider Console")}</span>`;
      } else if (state.role === "admin") {
        wsPill.hidden = false;
        wsPill.className = "sidebar-workspace-pill ws-admin";
        wsPill.innerHTML = `${ico("shield", "ico-sm")}<span>${tr("Konsol Admin Lokara", "Lokara Admin Console")}</span>`;
      } else if (state.role === "guide") {
        wsPill.hidden = false;
        wsPill.className = "sidebar-workspace-pill ws-guide";
        wsPill.innerHTML = `${ico("mapPin", "ico-sm")}<span>${tr("Portal Tour Guide", "Tour Guide Portal")}</span>`;
      } else {
        wsPill.hidden = true;
      }
    }

    $("#mobile-role-label").textContent = t.roles[state.role];
    const mobRoleBtn = $("#mobile-role-btn");
    if (mobRoleBtn) {
      mobRoleBtn.style.pointerEvents = canSwitchGuideRole() ? "" : "none";
    }

    const initials = state.user.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    $("#sidebar-avatar").textContent = initials;
    $("#sidebar-user-name").textContent = state.user.name;
    $("#sidebar-user-meta").textContent = state.accountType === "provider"
      ? tr("Mitra Travel Resmi", "Verified Agency")
      : state.accountType === "admin"
      ? tr("Administrator", "Administrator")
      : `${state.user.points} ${tr("poin jelajah", "travel points")}`;
    $("#desktop-auth-btn").textContent = tr("Keluar", "Sign out");
    $("#desktop-auth-btn").title = tr("Keluar atau ganti akun", "Sign out or switch account");

    const desktopNavEl = $("#desktop-nav");
    const mobileBottomEl = $("#mobile-bottom-nav");
    const roleLabelEl = $("#lbl-role-desktop");
    const roleSwitcherEl = $("#desktop-role-switcher");
    const guideCtaWrap = $("#sidebar-guide-cta-wrap");

    if (state.role === "provider") {
      $("#lbl-menu-desktop").textContent = tr("Menu Mitra Travel", "Provider Menu");
      const provNav = [
        { ptab: "dashboard", target: "#prov-analytics-sec", label: tr("Analitik & Tren", "Analytics & Trends"), icon: "barChart", count: "" },
        { ptab: "dashboard", target: "#prov-packages-sec", label: tr("Daftar Paket", "My Packages"), icon: "briefcase", count: state.providerPackages.length },
        { ptab: "chat", label: tr("Pesan Pembeli", "Buyer Inbox"), icon: "message", count: provUnread || "" },
        { action: "add-provider-pkg", label: tr("Tambah Paket Baru", "Create Package"), icon: "plus", count: "" }
      ];
      desktopNavEl.innerHTML = provNav.map((item, i) => {
        const isActive = item.ptab === "chat"
          ? state.providerTab === "chat"
          : (item.ptab === "dashboard" && state.providerTab === "dashboard" && i === 0);
        const attrs = item.action
          ? `data-action="${item.action}"`
          : `data-prov-tab="${item.ptab}"${item.target ? ` data-scroll="${item.target}"` : ""}`;
        return `
          <button type="button" class="snav-item ${isActive ? "active" : ""}" ${attrs} title="${esc(item.label)}">
            <span class="snav-item-left">${ico(item.icon)}<span>${esc(item.label)}</span></span>
            ${item.count ? `<span class="snav-count">${item.count}</span>` : ""}
          </button>
        `;
      }).join("");
      mobileBottomEl.style.display = "";
      mobileBottomEl.innerHTML = `
        <button type="button" class="bnav-item ${state.providerTab === "dashboard" ? "active" : ""}" data-prov-tab="dashboard" style="grid-column:span 3">
          ${ico("barChart")}<span>${tr("Dashboard", "Dashboard")}</span>
        </button>
        <button type="button" class="bnav-item ${state.providerTab === "chat" ? "active" : ""}" data-prov-tab="chat" style="grid-column:span 3">
          ${ico("message")}<span>${tr("Pesan Pembeli", "Buyer Inbox")}</span>
          ${provUnread ? `<span class="nav-badge">${provUnread}</span>` : ""}
        </button>
      `;
      roleLabelEl.style.display = "none";
      roleSwitcherEl.style.display = "none";
      if (guideCtaWrap) guideCtaWrap.innerHTML = "";
    } else if (state.role === "admin") {
      $("#lbl-menu-desktop").textContent = tr("Menu Admin", "Admin Console");
      const adminNav = [
        { target: "#admin-overview-sec", label: tr("Ringkasan & Tren", "Overview & Trends"), icon: "barChart", count: "" },
        { target: "#admin-queue-sec", label: tr("Antrian Verifikasi", "Review Queue"), icon: "shield", count: pendingAdminCount || "" }
      ];
      desktopNavEl.innerHTML = adminNav.map((item, i) => `
        <button type="button" class="snav-item ${i === 0 ? "active" : ""}" data-scroll="${item.target}" title="${esc(item.label)}">
          <span class="snav-item-left">${ico(item.icon)}<span>${esc(item.label)}</span></span>
          ${item.count ? `<span class="snav-count">${item.count}</span>` : ""}
        </button>
      `).join("");
      mobileBottomEl.style.display = "none";
      roleLabelEl.style.display = "none";
      roleSwitcherEl.style.display = "none";
      if (guideCtaWrap) guideCtaWrap.innerHTML = "";
    } else {
      // Traveler or Tour Guide account
      // Mode Peran (2 pilihan: Wisatawan & Tour Guide) HANYA tampil jika akun Tour Guide / Guide Terverifikasi
      const showTwoRoleSwitcher = canSwitchGuideRole();
      roleLabelEl.style.display = showTwoRoleSwitcher ? "" : "none";
      roleSwitcherEl.style.display = showTwoRoleSwitcher ? "" : "none";
      roleLabelEl.textContent = t.roleLabel;
      mobileBottomEl.style.display = "";

      if (state.role === "guide") {
        $("#lbl-menu-desktop").textContent = tr("Menu Tour Guide", "Tour Guide Menu");
        const guideNav = [
          { gtab: "dashboard", target: "#guide-stats-sec", label: tr("Ringkasan Guide", "Guide Overview"), icon: "award", count: "" },
          { gtab: "dashboard", target: "#guide-tours-sec", label: tr("Jadwal Tur", "Tour Schedules"), icon: "route", count: state.guideTours.length },
          { gtab: "dashboard", target: "#guide-template-sec", label: tr("Template Itinerary", "Itinerary Template"), icon: "send", count: "" },
          { gtab: "chat", label: tr("Pesan Peserta", "Guest Inbox"), icon: "message", count: guideUnread || "" }
        ];
        desktopNavEl.innerHTML = guideNav.map((item, i) => {
          const isActive = item.gtab === "chat"
            ? state.guideTab === "chat"
            : (state.guideTab === "dashboard" && i === 0);
          return `
            <button type="button" class="snav-item ${isActive ? "active" : ""}" data-guide-tab="${item.gtab}"${item.target ? ` data-scroll="${item.target}"` : ""} title="${esc(item.label)}">
              <span class="snav-item-left">${ico(item.icon)}<span>${esc(item.label)}</span></span>
              ${item.count ? `<span class="snav-count">${item.count}</span>` : ""}
            </button>
          `;
        }).join("");
        mobileBottomEl.innerHTML = `
          <button type="button" class="bnav-item ${state.guideTab === "dashboard" ? "active" : ""}" data-guide-tab="dashboard" style="grid-column:span 2">
            ${ico("mapPin")}<span>${tr("Portal Guide", "Guide Portal")}</span>
          </button>
          <button type="button" class="bnav-item ${state.guideTab === "chat" ? "active" : ""}" data-guide-tab="chat" style="grid-column:span 2">
            ${ico("message")}<span>${tr("Pesan", "Inbox")}</span>
            ${guideUnread ? `<span class="nav-badge">${guideUnread}</span>` : ""}
          </button>
          <button type="button" class="bnav-item" data-role="traveler" style="grid-column:span 2">
            ${ico("compass")}<span>${tr("Wisatawan", "Traveler")}</span>
          </button>
        `;
      } else {
        $("#lbl-menu-desktop").textContent = t.menuLabel;
        const navItems = [
          { id: "explore", label: t.nav.explore, shortLabel: t.navShort.explore, icon: "compass", count: "" },
          { id: "nearby", label: t.nav.nearby, shortLabel: t.navShort.nearby, icon: "mapPin", count: "" },
          { id: "trips", label: t.nav.trips, shortLabel: t.navShort.trips, icon: "route", count: ongoingCount || "" },
          { id: "forum", label: t.nav.forum, shortLabel: t.navShort.forum, icon: "users", count: "" },
          { id: "chat", label: t.nav.chat, shortLabel: t.navShort.chat, icon: "message", count: unread || "" },
          { id: "profile", label: t.nav.profile, shortLabel: t.navShort.profile, icon: "user", count: "" }
        ];
        desktopNavEl.innerHTML = navItems.map((item) => `
          <button type="button" class="snav-item ${state.tab === item.id ? "active" : ""}" data-nav="${item.id}" title="${esc(item.label)}">
            <span class="snav-item-left">${ico(item.icon)}<span>${esc(item.label)}</span></span>
            ${item.count ? `<span class="snav-count">${item.count}</span>` : ""}
          </button>
        `).join("");
        mobileBottomEl.innerHTML = navItems.map((item) => `
          <button type="button" class="bnav-item ${state.tab === item.id ? "active" : ""}" data-nav="${item.id}" aria-label="${esc(item.label)}">
            ${ico(item.icon)}
            <span>${esc(item.shortLabel)}</span>
            ${item.count ? `<span class="nav-badge">${item.count}</span>` : ""}
          </button>
        `).join("");
      }

      // Mode Peran: HANYA tampil untuk akun Tour Guide / Guide Terverifikasi
      if (showTwoRoleSwitcher) {
        const roleItems = [
          { id: "traveler", label: t.roles.traveler, icon: "compass" },
          { id: "guide", label: t.roles.guide, icon: "mapPin" }
        ];
        roleSwitcherEl.innerHTML = roleItems.map((r) => `
          <button type="button" class="role-opt ${state.role === r.id ? "active" : ""}" data-role="${r.id}" title="${esc(r.label)}">
            ${ico(r.icon, "ico-sm")}<span>${esc(r.label)}</span>
          </button>
        `).join("");
      } else {
        roleSwitcherEl.innerHTML = "";
      }

      if (guideCtaWrap) {
        if (state.role === "traveler" && state.guideApplication.status !== "verified") {
          const btnTxt = state.guideApplication.status === "pending"
            ? tr("Status daftar Guide: Ditinjau", "Guide application: Pending")
            : tr("Daftar jadi Tour Guide", "Become a Tour Guide");
          guideCtaWrap.innerHTML = `
            <button type="button" class="sidebar-guide-btn" data-action="register-guide" title="${esc(btnTxt)}">
              ${ico("award", "ico-sm")}<span>${esc(btnTxt)}</span>
            </button>
          `;
        } else {
          guideCtaWrap.innerHTML = "";
        }
      }
    }
  }

  const HERO_SLIDES = [
    {
      src: "assets/photos/hero-lokara-v2.jpg",
      label: { id: "Lembah Sidemen, Bali", en: "Sidemen Valley, Bali" }
    },
    {
      src: "assets/photos/pkg-raja-ampat.jpg",
      label: { id: "Laguna Karst Wayag, Raja Ampat", en: "Wayag Karst Lagoons, Raja Ampat" }
    },
    {
      src: "assets/photos/pkg-kawah-ijen.jpg",
      label: { id: "Kaldera Kawah Ijen, Jawa Timur", en: "Kawah Ijen Crater, East Java" }
    },
    {
      src: "assets/photos/pkg-komodo-padar.jpg",
      label: { id: "Pulau Padar, Taman Nasional Komodo", en: "Padar Island, Komodo National Park" }
    },
    {
      src: "assets/photos/pkg-ninh-binh.jpg",
      label: { id: "Sungai Karst Ninh Binh, Vietnam", en: "Ninh Binh Karst River, Vietnam" }
    }
  ];
  let heroSlideIdx = 0;
  let heroSlideTimer = null;

  function stopHeroSlideshow() {
    if (heroSlideTimer) {
      clearInterval(heroSlideTimer);
      heroSlideTimer = null;
    }
  }

  // ---------- Main View Router ----------
  function render() {
    stopHeroSlideshow();
    const gate = $("#auth-gate");
    const shell = $("#app-shell");
    if (!state.isAuthenticated) {
      renderAuthGate();
      return;
    }
    if (gate) gate.hidden = true;
    if (shell) shell.hidden = false;

    renderChrome();
    const root = $("#app-root");

    const mountView = (html) => {
      root.innerHTML = `<div class="view-body">${html}</div>${renderFooter()}`;
    };

    if (state.role === "guide") {
      if (state.guideTab === "chat") {
        mountView(renderChatView());
        bindChatEvents();
      } else {
        mountView(renderGuideWorkspace());
        bindGuideEvents();
      }
      return;
    }
    if (state.role === "provider") {
      if (state.providerTab === "chat") {
        mountView(renderChatView());
        bindChatEvents();
      } else {
        mountView(renderProviderWorkspace());
        bindProviderEvents();
      }
      return;
    }
    if (state.role === "admin") {
      mountView(renderAdminWorkspace());
      bindAdminEvents();
      return;
    }

    // Traveler Tabs
    if (state.tab === "explore") {
      mountView(renderExploreView());
      bindExploreEvents();
    } else if (state.tab === "nearby") {
      mountView(renderNearbyView());
      bindNearbyEvents();
    } else if (state.tab === "trips") {
      mountView(renderTripsView());
      bindTripsEvents();
    } else if (state.tab === "forum") {
      mountView(renderForumView());
      bindForumEvents();
    } else if (state.tab === "chat") {
      mountView(renderChatView());
      bindChatEvents();
    } else if (state.tab === "profile") {
      mountView(renderProfileView());
      bindProfileEvents();
    }
  }

  function renderFooter() {
    const isEn = state.lang === "en";
    const isPartnerOrAdmin = state.accountType === "provider" || state.accountType === "admin";
    return `
      <footer class="site-footer" aria-label="Footer Lokara">
        <div class="footer-brand">
          <span>© 2026 Lokara</span>
          <span class="footer-sep" aria-hidden="true">·</span>
          <span>${isEn ? "Verified local guides & itinerary check-in" : "Pemandu lokal terverifikasi & check-in perjalanan"}</span>
        </div>
        <div class="footer-links">
          ${!isPartnerOrAdmin ? `<button type="button" class="footer-link" data-nav="explore">${isEn ? "Explore packages" : "Jelajahi paket"}</button>` : ""}
          <button type="button" class="footer-link" data-action="help">${isEn ? "Help & FAQ" : "Bantuan & FAQ"}</button>
          <button type="button" class="footer-link" data-action="logout">${isEn ? "Switch account" : "Ganti akun"}</button>
        </div>
      </footer>
    `;
  }

  // ==========================================================================
  // VIEW 1: JELAJAH (Unified Home + Search + Curated Discovery)
  // ==========================================================================
  function getFilteredPackages() {
    const q = state.filters.query.trim().toLowerCase();
    let list = DATA.PACKAGES.filter((p) => {
      if (state.filters.region !== "Semua" && p.region !== state.filters.region) return false;
      if (state.filters.category !== "Semua" && p.category !== state.filters.category) return false;
      if (q) {
        const hay = `${searchable(p.title)} ${searchable(p.location)} ${searchable(p.province)} ${p.region} ${EN_DICT[p.region] || ""} ${p.category} ${EN_DICT[p.category] || ""} ${searchable(p.summary)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.filters.sort === "low") list = [...list].sort((a, b) => a.priceGuide - b.priceGuide);
    else if (state.filters.sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    else list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || b.reviewsCount - a.reviewsCount);

    return list;
  }

  function renderPackageCard(p) {
    const isSaved = state.wishlist.has(p.id);
    const slotsLeft = Math.max(1, p.maxPax - p.bookedPax);
    return `
      <article class="pkg-card">
        <div class="pkg-media" data-open-pkg="${p.id}">
          <img src="${p.photo}" alt="${esc(L(p.title))}" />
          <div class="pkg-media-scrim"></div>
          <div class="pkg-top-row">
            <span class="tag-pill ${p.hiddenGem ? "hidden-gem" : ""}">${esc(trLabel(p.category))}</span>
            <button type="button" class="bookmark-btn ${isSaved ? "saved" : ""}" data-toggle-save="${p.id}" aria-label="${isSaved ? tr("Hapus dari tersimpan", "Remove from saved") : tr("Simpan ke favorit", "Save to favorites")}">
              ${ico("bookmark", isSaved ? "ico-sm ico-fill" : "ico-sm")}
            </button>
          </div>
          <div class="pkg-bottom-meta tabular">
            <span>${esc(trLabel(p.duration))}</span>
            <span>${tr(`Sisa ${slotsLeft} dari ${p.maxPax} slot`, `${slotsLeft} of ${p.maxPax} slots left`)}</span>
          </div>
        </div>
        <div class="pkg-body">
          <div class="pkg-loc-row">
            <span class="pkg-loc">${ico("mapPin", "ico-sm")}<span>${esc(L(p.location))}</span></span>
            <span class="rating-inline tabular">${ico("star", "ico-sm")}<span>${p.rating.toFixed(2)}</span><span style="color:var(--ink-muted);font-weight:400">(${p.reviewsCount})</span></span>
          </div>
          <h3 class="pkg-title" data-open-pkg="${p.id}">${esc(L(p.title))}</h3>
          <p class="pkg-summary">${esc(L(p.summary))}</p>
          <div class="pkg-meta-strip tabular">
            <span class="meta-chip">Min ${p.minPax}–${p.maxPax} pax</span>
            <span class="meta-chip">${tr("Guide Lokal &amp; Travel", "Local Guide &amp; Agency")}</span>
          </div>
          <div class="pkg-footer">
            <div class="price-stack">
              <span class="price-label">${tr("Mulai dari", "Starting from")}</span>
              <span class="price-value tabular">${formatIDR(p.priceGuide)} <span class="price-unit">/pax</span></span>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-open-pkg="${p.id}">${tr("Lihat detail", "View details")}</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderExploreView() {
    const t = COPY[state.lang];
    const pkgs = getFilteredPackages();
    const regions = ["Semua", "Jawa", "Sumatra", "Bali & Nusa Tenggara", "Kalimantan & Sulawesi", "Papua & Maluku", "Luar Negeri"];
    const categories = ["Semua", "Budaya & Sejarah", "Gunung & Alam", "Pantai & Pulau", "Kuliner & Kopi", "Satwa & Petualangan", "Desa & Wellness", "Hidden Gem"];
    const guidesArr = Object.values(DATA.GUIDES);

    const activeSlide = HERO_SLIDES[heroSlideIdx] || HERO_SLIDES[0];

    return `
      <section class="hero-banner" id="hero-slideshow" aria-label="${tr("Sorotan Lokara", "Lokara Highlights")}">
        <div class="hero-slides" aria-hidden="true">
          ${HERO_SLIDES.map((sl, idx) => `
            <img class="hero-slide ${idx === heroSlideIdx ? "active" : ""}" src="${sl.src}" alt="${esc(L(sl.label))}" />
          `).join("")}
        </div>
        <div class="hero-scrim"></div>
        <div class="hero-content">
          <div class="hero-meta-line">
            <span class="hero-meta-dot" aria-hidden="true"></span>
            <span>${esc(t.heroMeta)}</span>
          </div>
          <h1 class="hero-title">${esc(t.heroTitle)}</h1>
          <p class="hero-sub">${esc(t.heroSub)}</p>
          <div class="hero-bottom-row">
            <div class="hero-actions">
              <a href="#catalog-section" class="btn btn-primary">${esc(t.heroPrimary)}</a>
              <button type="button" class="btn btn-secondary" data-nav="trips">${esc(t.heroSecondary)}</button>
            </div>
            <span class="hero-slide-caption" id="hero-slide-caption">
              ${ico("mapPin", "ico-sm")}<span id="hero-slide-label">${esc(L(activeSlide.label))}</span>
            </span>
          </div>
        </div>
        <div class="hero-dots" role="tablist" aria-label="${tr("Pilih foto sorotan", "Select highlight photo")}">
          ${HERO_SLIDES.map((sl, idx) => `
            <button type="button" class="hero-dot ${idx === heroSlideIdx ? "active" : ""}" data-hero-dot="${idx}" aria-label="${esc(L(sl.label))}" aria-selected="${idx === heroSlideIdx ? "true" : "false"}"></button>
          `).join("")}
        </div>
      </section>

      <section class="search-panel" id="catalog-section" aria-label="Pencarian dan filter destinasi">
        <div class="search-row">
          <div class="input-wrap">
            ${ico("search")}
            <input type="search" id="search-input" class="text-input" value="${esc(state.filters.query)}" placeholder="${esc(t.searchPlaceholder)}" aria-label="${esc(t.searchPlaceholder)}" />
          </div>
          <div class="filter-selects">
            <select id="region-select" class="select-input" aria-label="${tr("Filter wilayah", "Filter region")}">
              ${regions.map((r) => `<option value="${esc(r)}" ${state.filters.region === r ? "selected" : ""}>${r === "Semua" ? esc(t.allRegions) : esc(trLabel(r))}</option>`).join("")}
            </select>
            <select id="sort-select" class="select-input" aria-label="${tr("Urutkan paket", "Sort packages")}">
              <option value="popular" ${state.filters.sort === "popular" ? "selected" : ""}>${esc(t.sortPopular)}</option>
              <option value="low" ${state.filters.sort === "low" ? "selected" : ""}>${esc(t.sortLow)}</option>
              <option value="rating" ${state.filters.sort === "rating" ? "selected" : ""}>${esc(t.sortRating)}</option>
            </select>
          </div>
        </div>
        <div class="chip-rail" role="tablist" aria-label="${tr("Kategori wisata", "Tour categories")}">
          ${categories.map((cat) => `
            <button type="button" class="chip ${state.filters.category === cat ? "active" : ""}" data-cat="${esc(cat)}">${esc(trLabel(cat))}</button>
          `).join("")}
        </div>
      </section>

      <section aria-labelledby="packages-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="packages-heading">${esc(t.packagesTitle)}</h2>
            <p class="section-sub">${esc(t.packagesSub)}</p>
          </div>
          <span class="result-count tabular">${pkgs.length} ${tr("paket", "packages")}</span>
        </div>

        ${pkgs.length ? `
          <div class="cards-grid">
            ${pkgs.map(renderPackageCard).join("")}
          </div>
        ` : `
          <div class="panel-card" style="text-align:center; padding:36px 20px; margin-bottom:32px;">
            <p style="font-size:15px; font-weight:500; margin-bottom:8px;">${tr("Belum ada paket yang cocok dengan filter ini", "No packages match your current filters")}</p>
            <p style="font-size:13px; color:var(--ink-secondary); margin-bottom:16px;">${tr("Coba reset kata kunci atau pilih wilayah lain untuk melihat seluruh rute Lokara.", "Try clearing your search or choosing another region to see all Lokara routes.")}</p>
            <button type="button" class="btn btn-secondary btn-sm" id="reset-filters-btn">${tr("Tampilkan semua paket", "Show all packages")}</button>
          </div>
        `}
      </section>

      <section aria-labelledby="guides-heading">
        <div class="section-head">
          <div>
            <h2 class="section-title" id="guides-heading">${esc(t.guidesTitle)}</h2>
            <p class="section-sub">${esc(t.guidesSub)}</p>
          </div>
        </div>
        <div class="guides-grid">
          ${guidesArr.map((g) => `
            <div class="guide-card">
              <img class="avatar" src="${g.avatar}" alt="${esc(g.name)}" />
              <div class="guide-info">
                <div class="guide-name-row">
                  <span class="guide-name">${esc(g.name)}</span>
                  <span class="verified-badge">${ico("shield", "ico-sm")}${tr("Terverifikasi", "Verified")}</span>
                </div>
                <div class="guide-sub">${esc(L(g.city))} • ${esc(trLabel(g.experience))}</div>
                <div class="guide-stats tabular">
                  <span class="rating-inline">${ico("star", "ico-sm")} ${g.rating.toFixed(2)}</span>
                  <span>${g.tripsCompleted} ${tr("trip selesai", "trips completed")}</span>
                  <span>${esc(trLabel(g.responseTime))}</span>
                </div>
                <div class="guide-langs">
                  ${g.languages.map((l) => `<span class="lang-tag">${esc(l)}</span>`).join("")}
                </div>
                <div style="margin-top:12px;">
                  <button type="button" class="btn btn-secondary btn-sm" data-chat-guide="${g.id}">${ico("message", "ico-sm")}${tr("Tanya via Pesan", "Message Guide")}</button>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  function bindExploreEvents() {
    // Hero Slideshow (auto-advance every 4.5s, pause on hover, dots + prev/next + touch swipe)
    const heroEl = $("#hero-slideshow");
    if (heroEl) {
      const slides = Array.from(heroEl.querySelectorAll(".hero-slide"));
      const dots = Array.from(heroEl.querySelectorAll("[data-hero-dot]"));
      const labelEl = $("#hero-slide-label", heroEl);

      const applySlide = (nextIdx) => {
        heroSlideIdx = (nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length;
        slides.forEach((img, i) => img.classList.toggle("active", i === heroSlideIdx));
        dots.forEach((d, i) => {
          d.classList.toggle("active", i === heroSlideIdx);
          d.setAttribute("aria-selected", i === heroSlideIdx ? "true" : "false");
        });
        if (labelEl) labelEl.textContent = L(HERO_SLIDES[heroSlideIdx].label);
      };

      const startTimer = () => {
        stopHeroSlideshow();
        heroSlideTimer = setInterval(() => applySlide(heroSlideIdx + 1), 4500);
      };

      dots.forEach((d) => d.addEventListener("click", () => {
        applySlide(Number(d.getAttribute("data-hero-dot")));
        startTimer();
      }));

      heroEl.addEventListener("mouseenter", stopHeroSlideshow);
      heroEl.addEventListener("mouseleave", startTimer);

      let touchStartX = null;
      heroEl.addEventListener("touchstart", (e) => { touchStartX = e.touches[0]?.clientX ?? null; }, { passive: true });
      heroEl.addEventListener("touchend", (e) => {
        if (touchStartX == null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 40) {
          applySlide(heroSlideIdx + (dx < 0 ? 1 : -1));
          startTimer();
        }
      }, { passive: true });

      startTimer();
    }

    const searchInput = $("#search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.filters.query = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const fresh = $("#search-input");
        if (fresh) { fresh.focus(); fresh.setSelectionRange(pos, pos); }
      });
    }
    const regionSel = $("#region-select");
    if (regionSel) regionSel.addEventListener("change", (e) => { state.filters.region = e.target.value; render(); });
    const sortSel = $("#sort-select");
    if (sortSel) sortSel.addEventListener("change", (e) => { state.filters.sort = e.target.value; render(); });
    const resetBtn = $("#reset-filters-btn");
    if (resetBtn) resetBtn.addEventListener("click", () => {
      state.filters = { query: "", region: "Semua", category: "Semua", sort: "popular" };
      render();
    });

    document.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filters.category = btn.getAttribute("data-cat");
        render();
      });
    });

    document.querySelectorAll("[data-toggle-save]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-toggle-save");
        if (state.wishlist.has(id)) {
          state.wishlist.delete(id);
          showToast(tr("Dihapus dari daftar tersimpan", "Removed from saved list"), "bookmark");
        } else {
          state.wishlist.add(id);
          showToast(tr("Disimpan ke Profil > Tersimpan", "Saved to Profile > Saved"), "bookmark");
        }
        persistWishlist();
        render();
      });
    });

    document.querySelectorAll("[data-open-pkg]").forEach((el) => {
      el.addEventListener("click", () => openPackageDetailModal(el.getAttribute("data-open-pkg")));
    });

    document.querySelectorAll("[data-chat-guide]").forEach((btn) => {
      btn.addEventListener("click", () => startChatWithProvider("guide", btn.getAttribute("data-chat-guide")));
    });
  }

  // ==========================================================================
  // PACKAGE DETAIL & DUAL-PROVIDER CHECKOUT FLOW
  // ==========================================================================
  function openPackageDetailModal(pkgId) {
    const pkg = DATA.PACKAGES.find((p) => p.id === pkgId);
    if (!pkg) return;

    let providerMode = "guide"; // guide | agency
    let selectedProviderId = pkg.guideIds[0];
    let selectedDateId = pkg.dates[0].id;
    let activeSubTab = "overview"; // overview | itinerary | facility | dates
    let activePhoto = pkg.photo;

    function renderModalContent() {
      const unitPrice = providerMode === "guide" ? pkg.priceGuide : pkg.priceAgency;
      const providers = providerMode === "guide"
        ? pkg.guideIds.map((id) => DATA.GUIDES[id]).filter(Boolean)
        : pkg.agencyIds.map((id) => DATA.AGENCIES[id]).filter(Boolean);
      if (!providers.some((pr) => pr.id === selectedProviderId) && providers[0]) {
        selectedProviderId = providers[0].id;
      }
      const chosenProv = providers.find((pr) => pr.id === selectedProviderId) || providers[0];
      const facilities = providerMode === "guide" ? pkg.facilitiesGuide : pkg.facilitiesAgency;

      const bodyHtml = `
        <div class="detail-hero">
          <img src="${activePhoto}" alt="${esc(L(pkg.title))}" />
        </div>
        ${pkg.gallery.length > 1 ? `
          <div class="gallery-thumbs">
            ${pkg.gallery.map((img) => `
              <button type="button" class="gallery-thumb ${activePhoto === img ? "active" : ""}" data-thumb="${img}" aria-label="${tr("Lihat foto galeri", "View gallery photo")}">
                <img src="${img}" alt="" />
              </button>
            `).join("")}
          </div>
        ` : ""}

        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:8px;">
          <span class="meta-chip">${esc(trLabel(pkg.category))}</span>
          <span class="meta-chip tabular">${esc(trLabel(pkg.duration))}</span>
          <span class="meta-chip tabular">Min ${pkg.minPax}–${pkg.maxPax} pax</span>
          <span class="rating-inline tabular" style="margin-left:auto;">${ico("star", "ico-sm")} ${pkg.rating.toFixed(2)} (${pkg.reviewsCount} ${tr("ulasan", "reviews")})</span>
        </div>
        <p style="font-size:13px; color:var(--ink-secondary); display:flex; align-items:center; gap:5px; margin-bottom:14px;">
          ${ico("mapPin", "ico-sm")}<span>${esc(L(pkg.location))} • ${esc(L(pkg.cancelPolicy))}</span>
        </p>

        <div style="font-size:14px; font-weight:600; margin-bottom:4px;">${tr("Pilih gaya pemanduan", "Choose your guiding style")}</div>
        <div class="provider-toggle-grid">
          <button type="button" class="provider-choice ${providerMode === "guide" ? "active" : ""}" data-pmode="guide">
            <div class="provider-choice-top">
              <span>${tr("Tour Guide Lokal", "Local Tour Guide")}</span>
              <span class="tabular" style="color:var(--accent-ink)">${formatIDR(pkg.priceGuide)}</span>
            </div>
            <div class="provider-choice-desc">${tr("Ritme santai, akses desa lokal, kuliner rumahan, dan wawasan warga setempat.", "Unhurried pace, village access, home-cooked food, and genuine local insight.")}</div>
          </button>
          <button type="button" class="provider-choice ${providerMode === "agency" ? "active" : ""}" data-pmode="agency">
            <div class="provider-choice-top">
              <span>${tr("Tour &amp; Travel Resmi", "Official Tour &amp; Travel")}</span>
              <span class="tabular" style="color:var(--accent-ink)">${formatIDR(pkg.priceAgency)}</span>
            </div>
            <div class="provider-choice-desc">${tr("Jadwal terstruktur, armada ber-AC, hotel pilihan, dan asuransi perjalanan resmi.", "Structured schedule, AC transport, curated hotels, and licensed travel insurance.")}</div>
          </button>
        </div>

        <div style="font-size:14px; font-weight:600; margin-bottom:8px;">
          ${providerMode === "guide" ? tr("Pilih Tour Guide Lokal terverifikasi", "Choose a verified Local Tour Guide") : tr("Pilih mitra Tour & Travel resmi", "Choose an official Tour & Travel partner")}
        </div>
        <div style="margin-bottom:18px;">
          ${providers.map((pr) => `
            <div class="selectable-card ${pr.id === selectedProviderId ? "active" : ""}" data-pick-prov="${pr.id}">
              <div style="display:flex; align-items:center; gap:12px; min-width:0;">
                ${pr.avatar
                  ? `<img class="avatar" style="width:44px;height:44px" src="${pr.avatar}" alt="${esc(pr.name)}" />`
                  : `<div class="avatar-initials" style="width:44px;height:44px;font-size:13px">${esc(pr.initials)}</div>`
                }
                <div style="min-width:0;">
                  <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                    <strong style="font-size:14px; font-weight:600">${esc(pr.name)}</strong>
                    <span class="verified-badge">${ico("shield", "ico-sm")}${tr("Terverifikasi", "Verified")}</span>
                  </div>
                  <div style="font-size:12px; color:var(--ink-secondary); margin-top:2px;" class="tabular">
                    ★ ${pr.rating.toFixed(2)} • ${pr.tripsCompleted} ${tr("trip", "trips")} • ${esc(trLabel(pr.responseTime))} • ${esc(pr.languages.join(", "))}
                  </div>
                </div>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-quick-chat="${providerMode}:${pr.id}" aria-label="Chat ${esc(pr.name)}">
                ${ico("message", "ico-sm")}<span>${tr("Tanya", "Ask")}</span>
              </button>
            </div>
          `).join("")}
        </div>

        <div class="segmented-tabs" role="tablist">
          <button type="button" class="seg-tab ${activeSubTab === "overview" ? "active" : ""}" data-subtab="overview">${tr("Ringkasan", "Overview")}</button>
          <button type="button" class="seg-tab ${activeSubTab === "itinerary" ? "active" : ""}" data-subtab="itinerary">${tr("Itinerary", "Itinerary")}</button>
          <button type="button" class="seg-tab ${activeSubTab === "facility" ? "active" : ""}" data-subtab="facility">${tr("Fasilitas", "Facilities")}</button>
          <button type="button" class="seg-tab ${activeSubTab === "dates" ? "active" : ""}" data-subtab="dates">${tr("Tanggal &amp; Ulasan", "Dates &amp; Reviews")}</button>
        </div>

        ${activeSubTab === "overview" ? `
          <p style="font-size:14px; color:var(--ink-primary); line-height:1.6; margin-bottom:12px;">${esc(L(pkg.summary))}</p>
          <div class="summary-box">
            <strong style="font-size:13px; color:var(--accent-ink);">${providerMode === "guide" ? tr("Keunggulan opsi Tour Guide Lokal", "Why choose a Local Tour Guide") : tr("Keunggulan opsi Tour & Travel Resmi", "Why choose an Official Tour & Travel")}</strong>
            <p style="font-size:13px; color:var(--ink-secondary); line-height:1.55;">${esc(L(providerMode === "guide" ? pkg.localAdvantage : pkg.agencyAdvantage))}</p>
          </div>
        ` : ""}

        ${activeSubTab === "itinerary" ? `
          <div class="route-timeline">
            ${pkg.itinerary.map((it) => `
              <div class="route-stop ready">
                <div class="route-rail"><span class="route-node"></span><span class="route-line"></span></div>
                <div class="stop-card">
                  <div class="stop-top">
                    <span class="stop-name">${tr("Hari", "Day")} ${it.day} — ${esc(L(it.title))}</span>
                    <span class="stop-time tabular">${esc(it.time)}</span>
                  </div>
                  <p class="stop-note">${esc(L(it.desc))}</p>
                </div>
              </div>
            `).join("")}
          </div>
        ` : ""}

        ${activeSubTab === "facility" ? `
          <div class="list-stack">
            ${facilities.map((f) => `
              <div style="display:flex; align-items:center; gap:10px; padding:10px 12px; background:var(--bg); border:1px solid var(--hairline); border-radius:var(--r-sm); font-size:14px;">
                <span style="color:var(--accent)">${ico(f.icon, "ico-sm")}</span>
                <span>${esc(L(f.label))}</span>
              </div>
            `).join("")}
          </div>
        ` : ""}

        ${activeSubTab === "dates" ? `
          <div style="margin-bottom:16px;">
            <div style="font-size:14px; font-weight:600; margin-bottom:8px;">${tr("Pilih jadwal keberangkatan", "Select departure dates")}</div>
            ${pkg.dates.map((d) => `
              <div class="selectable-card ${d.id === selectedDateId ? "active" : ""}" data-pick-date="${d.id}">
                <div>
                  <div style="font-size:14px; font-weight:600" class="tabular">${esc(trLabel(d.range))}</div>
                  <div style="font-size:12px; color:var(--ink-muted)" class="tabular">${tr(`Sisa ${d.slotsLeft} kursi dari ${pkg.maxPax} kapasitas`, `${d.slotsLeft} of ${pkg.maxPax} seats left`)}</div>
                </div>
                <span class="status-pill ${d.slotsLeft <= 2 ? "status-warning" : "status-confirmed"}">${esc(trLabel(d.status))}</span>
              </div>
            `).join("")}
          </div>
          <div>
            <div style="font-size:14px; font-weight:600; margin-bottom:8px;">${tr("Ulasan peserta sebelumnya", "Traveler reviews")}</div>
            <div class="list-stack">
              ${pkg.reviews.map((rv) => `
                <div style="background:var(--bg); border:1px solid var(--hairline); border-radius:var(--r-md); padding:12px 14px;">
                  <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:4px;">
                    <strong>${esc(rv.author)}</strong>
                    <span class="tabular" style="color:var(--ink-muted)">★ ${rv.rating} • ${esc(trLabel(rv.date))}</span>
                  </div>
                  <div style="font-size:12px; color:var(--accent-ink); margin-bottom:6px;">${esc(L(rv.provider))}</div>
                  <p style="font-size:13px; color:var(--ink-secondary); line-height:1.5;">${esc(L(rv.text))}</p>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}
      `;

      const footerHtml = `
        <div class="price-stack">
          <span class="price-label">${esc(chosenProv ? chosenProv.name : "")}</span>
          <span class="price-value tabular">${formatIDR(unitPrice)} <span class="price-unit">/pax</span></span>
        </div>
        <button type="button" class="btn btn-primary" id="proceed-checkout-btn">${tr("Lanjut pemesanan", "Continue booking")}</button>
      `;

      openModal({
        title: L(pkg.title),
        bodyHtml,
        footerHtml,
        onMount(body, footer) {
          body.querySelectorAll("[data-thumb]").forEach((b) => b.addEventListener("click", () => { activePhoto = b.getAttribute("data-thumb"); renderModalContent(); }));
          body.querySelectorAll("[data-pmode]").forEach((b) => b.addEventListener("click", () => { providerMode = b.getAttribute("data-pmode"); renderModalContent(); }));
          body.querySelectorAll("[data-pick-prov]").forEach((c) => c.addEventListener("click", () => { selectedProviderId = c.getAttribute("data-pick-prov"); renderModalContent(); }));
          body.querySelectorAll("[data-subtab]").forEach((b) => b.addEventListener("click", () => { activeSubTab = b.getAttribute("data-subtab"); renderModalContent(); }));
          body.querySelectorAll("[data-pick-date]").forEach((c) => c.addEventListener("click", () => { selectedDateId = c.getAttribute("data-pick-date"); renderModalContent(); }));
          body.querySelectorAll("[data-quick-chat]").forEach((b) => b.addEventListener("click", (e) => {
            e.stopPropagation();
            const [m, pid] = b.getAttribute("data-quick-chat").split(":");
            closeModal();
            startChatWithProvider(m, pid);
          }));
          const checkoutBtn = $("#proceed-checkout-btn", footer);
          if (checkoutBtn) {
            checkoutBtn.addEventListener("click", () => {
              const dateObj = pkg.dates.find((d) => d.id === selectedDateId) || pkg.dates[0];
              openCheckoutModal(pkg, providerMode, chosenProv, dateObj, unitPrice);
            });
          }
        }
      });
    }

    renderModalContent();
  }

  function openCheckoutModal(pkg, providerMode, provider, dateObj, unitPrice) {
    let pax = Math.max(pkg.minPax, 2);
    let paymentMethod = "qris";
    let useProfile = true;

    function renderCheckout() {
      const subtotal = unitPrice * pax;
      const discount = pax >= 5 ? Math.round(subtotal * 0.1) : 0;
      const total = subtotal - discount;
      const maxAllowed = Math.min(pkg.maxPax, dateObj.slotsLeft + 2);

      const bodyHtml = `
        <div class="summary-box" style="margin-bottom:16px;">
          <div style="font-weight:600; font-size:15px;">${esc(L(pkg.title))}</div>
          <div style="font-size:13px; color:var(--ink-secondary);">${esc(provider.name)} (${providerMode === "guide" ? tr("Tour Guide Lokal", "Local Tour Guide") : tr("Tour & Travel Resmi", "Official Tour & Travel")})</div>
          <div style="font-size:13px; color:var(--ink-secondary);" class="tabular">${tr("Jadwal", "Dates")}: ${esc(trLabel(dateObj.range))} • ${esc(trLabel(pkg.duration))}</div>
        </div>

        <div class="form-grid">
          <div style="display:flex; align-items:center; justify-content:space-between; padding:12px 14px; background:var(--surface); border:1px solid var(--hairline); border-radius:var(--r-md);">
            <div>
              <div class="field-label">${tr("Jumlah peserta", "Travelers")}</div>
              <div class="field-hint tabular">${tr(`Minimal ${pkg.minPax}, maksimal ${maxAllowed} orang • Diskon 10% untuk 5+ pax`, `Min ${pkg.minPax}, max ${maxAllowed} guests • 10% group discount for 5+ pax`)}</div>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
              <button type="button" class="btn btn-secondary btn-sm" id="pax-dec" aria-label="${tr("Kurangi peserta", "Decrease guests")}">−</button>
              <strong class="tabular" style="min-width:24px; text-align:center;">${pax}</strong>
              <button type="button" class="btn btn-secondary btn-sm" id="pax-inc" aria-label="${tr("Tambah peserta", "Increase guests")}">+</button>
            </div>
          </div>

          <label style="display:flex; align-items:center; gap:10px; font-size:14px; cursor:pointer;">
            <input type="checkbox" id="use-profile-chk" ${useProfile ? "checked" : ""} style="width:18px; height:18px; accent-color:var(--accent);" />
            <span>${tr(`Gunakan data profil (${state.user.name})`, `Autofill from profile (${state.user.name})`)}</span>
          </label>

          <div class="form-grid two-col">
            <div class="field-group">
              <label class="field-label" for="co-name">${tr("Nama lengkap wisatawan", "Full name")}</label>
              <input id="co-name" class="text-input" value="${esc(useProfile ? state.user.name : "")}" placeholder="${tr("Nama sesuai identitas", "Name as on ID")}" />
            </div>
            <div class="field-group">
              <label class="field-label" for="co-phone">${tr("Nomor WhatsApp / Telepon", "WhatsApp / Phone number")}</label>
              <input id="co-phone" class="text-input" value="${esc(useProfile ? state.user.phone : "")}" placeholder="08xx-xxxx-xxxx" />
            </div>
          </div>

          <div class="form-grid two-col">
            <div class="field-group">
              <label class="field-label" for="co-email">${tr("Email konfirmasi e-tiket", "E-ticket email")}</label>
              <input id="co-email" class="text-input" type="email" value="${esc(useProfile ? state.user.email : "")}" placeholder="nama@email.example" />
            </div>
            <div class="field-group">
              <label class="field-label" for="co-nik">${tr("NIK / Paspor (opsional)", "National ID / Passport (optional)")}</label>
              <input id="co-nik" class="text-input" placeholder="${tr("Hanya jika diminta izin taman nasional", "Only if required by park permits")}" />
            </div>
          </div>

          <div class="field-group">
            <span class="field-label">${tr("Metode pembayaran (dengan jaminan escrow Lokara)", "Payment method (protected by Lokara escrow)")}</span>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              ${[
                { id: "qris", label: tr("QRIS Instan", "Instant QRIS") },
                { id: "gopay", label: "GoPay / E-Wallet" },
                { id: "va", label: tr("Virtual Account Bank", "Bank Virtual Account") },
                { id: "cicilan", label: tr("Cicilan 0% (3x)", "0% Installments (3x)") }
              ].map((m) => `
                <button type="button" class="selectable-card ${paymentMethod === m.id ? "active" : ""}" style="margin:0; justify-content:center; font-size:13px; font-weight:500;" data-pay="${m.id}">
                  ${esc(m.label)}
                </button>
              `).join("")}
            </div>
          </div>

          <div class="summary-box tabular">
            <div class="summary-line"><span>${formatIDR(unitPrice)} × ${pax} ${tr("peserta", "guests")}</span><span>${formatIDR(subtotal)}</span></div>
            ${discount > 0 ? `<div class="summary-line" style="color:var(--positive)"><span>${tr("Diskon grup (10%)", "Group discount (10%)")}</span><span>−${formatIDR(discount)}</span></div>` : ""}
            <div class="summary-line"><span>${tr("Biaya layanan transparan", "Transparent platform fee")}</span><span>Rp 0</span></div>
            <div class="summary-line summary-total"><span>${tr("Total pembayaran", "Total payment")}</span><span>${formatIDR(total)}</span></div>
            <div class="field-hint">${tr("Dana ditahan aman oleh Lokara hingga itinerary perjalanan selesai di-check-in.", "Funds are held securely in escrow until all itinerary check-ins are completed.")}</div>
          </div>
        </div>
      `;

      const footerHtml = `
        <button type="button" class="btn btn-secondary" id="co-back-btn">${tr("Kembali", "Back")}</button>
        <button type="button" class="btn btn-primary" id="co-pay-btn">${tr("Bayar", "Pay")} ${formatIDR(total)}</button>
      `;

      openModal({
        title: tr("Konfirmasi pemesanan", "Booking confirmation"),
        bodyHtml,
        footerHtml,
        onMount(body, footer) {
          $("#pax-dec", body).addEventListener("click", () => { if (pax > pkg.minPax) { pax--; renderCheckout(); } });
          $("#pax-inc", body).addEventListener("click", () => { if (pax < maxAllowed) { pax++; renderCheckout(); } });
          $("#use-profile-chk", body).addEventListener("change", (e) => { useProfile = e.target.checked; renderCheckout(); });
          body.querySelectorAll("[data-pay]").forEach((b) => b.addEventListener("click", () => { paymentMethod = b.getAttribute("data-pay"); renderCheckout(); }));
          $("#co-back-btn", footer).addEventListener("click", () => openPackageDetailModal(pkg.id));
          $("#co-pay-btn", footer).addEventListener("click", () => {
            const code = "LKR-" + Math.floor(1000 + Math.random() * 9000);
            const newTrip = {
              bookingCode: code,
              packageId: pkg.id,
              title: pkg.title,
              location: pkg.location,
              photo: pkg.photo,
              dateRange: dateObj.range,
              pax,
              totalPrice: total,
              providerId: provider.id,
              providerKind: providerMode,
              providerName: provider.name,
              providerType: providerMode === "guide" ? "Tour Guide Lokal" : "Tour & Travel Resmi",
              chatId: `c-trip-${code}`,
              status: "ongoing",
              stops: pkg.itinerary.map((it, idx) => ({
                id: `${code}-s${idx}`,
                day: `Hari ${it.day}`,
                time: it.time,
                name: it.title,
                note: idx === 0
                  ? { id: "Jendela check-in dibuka untuk simulasi perjalanan", en: "Check-in window open for live trip check-in" }
                  : { id: "Menunggu jadwal hari kegiatan", en: "Waiting for scheduled activity day" },
                distance: idx === 0 ? "Siap di lokasi" : "Terjadwal",
                status: idx === 0 ? "ready" : "upcoming",
                checkedAt: null
              }))
            };
            state.trips.unshift(newTrip);
            ensureTripChat(newTrip);
            state.user.points += 50;
            openBookingSuccessModal(newTrip, paymentMethod);
          });
        }
      });
    }

    renderCheckout();
  }

  function ensureTripChat(trip) {
    if (!trip) return null;
    const chatId = trip.chatId || (trip.bookingCode === "LKR-2605-IJEN" ? "c-group-ijen" : `c-trip-${trip.bookingCode}`);
    trip.chatId = chatId;
    let thread = state.chats.find((c) => c.id === chatId);
    if (!thread) {
      const titleId = typeof trip.title === "object" ? trip.title.id : trip.title;
      const titleEn = typeof trip.title === "object" ? trip.title.en : trip.title;
      const dateEn = String(trip.dateRange || "").replace(/\bMei\b/g, "May").replace(/\bAgu\b/g, "Aug").replace(/\bOkt\b/g, "Oct").replace(/\bDes\b/g, "Dec");
      const isAgency = String(trip.providerType || "").toLowerCase().includes("travel");
      thread = {
        id: chatId,
        name: { id: `Grup: ${titleId}`, en: `Group: ${titleEn}` },
        subtitle: { id: `${trip.pax} peserta • ${trip.providerName} • ${trip.bookingCode}`, en: `${trip.pax} guests • ${trip.providerName} • ${trip.bookingCode}` },
        category: "group",
        badge: "Grup tur",
        avatar: trip.photo,
        unread: 0,
        isInternational: false,
        roles: ["traveler", isAgency ? "provider" : "guide"],
        messages: [
          {
            sender: trip.providerName,
            senderRole: isAgency ? "provider" : "guide",
            mine: false,
            time: "Baru saja",
            text: {
              id: `Halo ${state.user.name}, pemesanan ${titleId} (${trip.bookingCode}) untuk ${trip.pax} peserta pada ${trip.dateRange} sudah terkonfirmasi! Silakan tanyakan titik jemput, perlengkapan, atau kebutuhan khusus Anda di sini ya.`,
              en: `Hi ${state.user.name}, your booking for ${titleEn} (${trip.bookingCode}) for ${trip.pax} guests on ${dateEn} is confirmed! Feel free to ask about pickup points, packing gear, or any special requests right here.`
            }
          }
        ]
      };
      state.chats.unshift(thread);
    }
    return thread;
  }

  function openChatForTrip(trip) {
    const thread = ensureTripChat(trip);
    if (!thread) return;
    state.role = "traveler";
    state.tab = "chat";
    state.chatFilter = "all";
    state.activeChatId = thread.id;
    state.mobileRoomOpen = true;
    thread.unread = 0;
    render();
  }

  function openBookingSuccessModal(trip, paymentMethod) {
    const bodyHtml = `
      <div style="text-align:center; padding:12px 0 8px;">
        <div style="width:56px; height:56px; border-radius:50%; background:var(--positive-soft); color:var(--positive); display:inline-flex; align-items:center; justify-content:center; margin-bottom:14px;">
          ${ico("checkCircle")}
        </div>
        <h3 style="font-size:20px; font-weight:600; margin-bottom:6px;">${tr("Pembayaran terkonfirmasi", "Payment confirmed")}</h3>
        <p style="font-size:14px; color:var(--ink-secondary); margin-bottom:18px;">
          ${tr("Pemesanan tercatat dan jadwal Check-In harian sudah aktif di tab Perjalanan. Anda mendapat +50 poin jelajah.", "Your booking is recorded and daily Check-In is now live under Trips. You earned +50 travel points.")}
        </p>
        <div class="summary-box tabular" style="text-align:left;">
          <div class="summary-line"><span style="color:var(--ink-muted)">${tr("Kode booking", "Booking code")}</span><strong>${esc(trip.bookingCode)}</strong></div>
          <div class="summary-line"><span style="color:var(--ink-muted)">${tr("Paket", "Package")}</span><span>${esc(L(trip.title))}</span></div>
          <div class="summary-line"><span style="color:var(--ink-muted)">${tr("Pemandu / Mitra", "Guide / Partner")}</span><span>${esc(trip.providerName)}</span></div>
          <div class="summary-line"><span style="color:var(--ink-muted)">${tr("Jadwal", "Schedule")}</span><span>${esc(trLabel(trip.dateRange))} (${trip.pax} pax)</span></div>
          <div class="summary-line"><span style="color:var(--ink-muted)">${tr("Metode", "Method")}</span><span style="text-transform:uppercase">${esc(paymentMethod)}</span></div>
          <div class="summary-line summary-total"><span>${tr("Total dibayar", "Total paid")}</span><span>${formatIDR(trip.totalPrice)}</span></div>
        </div>
      </div>
    `;
    const footerHtml = `
      <button type="button" class="btn btn-secondary" id="succ-chat-btn">${ico("message", "ico-sm")}${tr("Chat pemandu", "Message guide")}</button>
      <button type="button" class="btn btn-primary" id="succ-trips-btn">${tr("Lihat Check-In perjalanan", "View Trip Check-In")}</button>
    `;
    openModal({
      title: tr("E-Tiket Lokara", "Lokara E-Ticket"),
      bodyHtml,
      footerHtml,
      onMount(_, footer) {
        if (window.LokaraPixelFx) window.LokaraPixelFx.playBookingConfetti(footer);
        $("#succ-trips-btn", footer).addEventListener("click", () => {
          closeModal();
          state.tab = "trips";
          state.tripsTab = "ongoing";
          render();
        });
        $("#succ-chat-btn", footer).addEventListener("click", () => {
          closeModal();
          openChatForTrip(trip);
        });
      }
    });
  }

  // ==========================================================================
  // VIEW 1B: SEKITAR (Near Me Interactive Map & Wisata Bareng)
  // ==========================================================================
  function nearbyCatClass(cat) {
    if (cat === "Wisata Bareng") return "wisata";
    if (cat === "Lari & Olahraga") return "olahraga";
    if (cat === "Naik Gunung") return "gunung";
    if (cat === "Kuliner & Hangout") return "kuliner";
    return "lainnya";
  }

  function defaultNearbyPhoto(cat) {
    const map = {
      "Wisata Bareng": "assets/photos/pkg-belitung.jpg",
      "Lari & Olahraga": "assets/photos/pkg-sidemen-bali.jpg",
      "Naik Gunung": "assets/photos/pkg-gunung-tujuh.jpg",
      "Kuliner & Hangout": "assets/photos/pkg-solo-culinary.jpg",
      "Lainnya": "assets/photos/hero-lokara-v2.jpg"
    };
    return map[cat] || "assets/photos/hero-lokara-v2.jpg";
  }

  function defaultForumPhoto(tag) {
    const map = {
      "Hidden Gem": "assets/photos/pkg-ninh-binh.jpg",
      "Budaya & Sejarah": "assets/photos/pkg-toraja.jpg",
      "Gunung & Alam": "assets/photos/pkg-kawah-ijen.jpg",
      "Pantai & Pulau": "assets/photos/pkg-raja-ampat.jpg",
      "Kuliner & Kopi": "assets/photos/pkg-gayo-coffee.jpg",
      "Satwa & Petualangan": "assets/photos/pkg-komodo-padar.jpg",
      "Desa & Wellness": "assets/photos/pkg-sidemen-bali.jpg"
    };
    return map[tag] || "assets/photos/hero-lokara-v2.jpg";
  }

  function renderCartographicSvg(scope) {
    if (scope === "nusantara") {
      return `
        <svg class="map-svg-bg" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="800" height="520" fill="#DCE7EC"/>
          <!-- Subtle map grid -->
          <g stroke="rgba(31,27,22,0.05)" stroke-width="1">
            <line x1="0" y1="130" x2="800" y2="130"/><line x1="0" y1="260" x2="800" y2="260"/><line x1="0" y1="390" x2="800" y2="390"/>
            <line x1="200" y1="0" x2="200" y2="520"/><line x1="400" y1="0" x2="400" y2="520"/><line x1="600" y1="0" x2="600" y2="520"/>
          </g>
          <!-- Southern Sumatra tip -->
          <path d="M 0 180 L 65 235 L 35 280 L 0 265 Z" fill="#F0EBE1" stroke="#D5CCC0" stroke-width="1.5"/>
          <!-- Java Island -->
          <path d="M 75 275 Q 150 250 245 275 Q 355 295 450 315 Q 515 330 535 370 Q 490 405 405 395 Q 290 385 180 355 Q 105 340 75 275 Z" fill="#F0EBE1" stroke="#D5CCC0" stroke-width="1.5"/>
          <!-- Mountain highland belts -->
          <ellipse cx="200" cy="335" rx="34" ry="16" fill="#DCE6DA"/>
          <ellipse cx="340" cy="355" rx="40" ry="18" fill="#DCE6DA"/>
          <ellipse cx="465" cy="368" rx="32" ry="15" fill="#DCE6DA"/>
          <!-- Bali -->
          <path d="M 552 365 Q 585 352 606 375 Q 598 408 564 404 Q 545 392 552 365 Z" fill="#F0EBE1" stroke="#D5CCC0" stroke-width="1.5"/>
          <ellipse cx="578" cy="378" rx="14" ry="8" fill="#DCE6DA"/>
          <!-- Lombok & Sumbawa -->
          <path d="M 622 372 Q 656 364 668 394 Q 652 418 624 412 Q 612 396 622 372 Z" fill="#F0EBE1" stroke="#D5CCC0" stroke-width="1.5"/>
          <path d="M 684 380 Q 752 368 790 398 Q 770 426 704 420 Q 678 408 684 380 Z" fill="#F0EBE1" stroke="#D5CCC0" stroke-width="1.5"/>
          <!-- Kalimantan southern coast -->
          <path d="M 260 0 L 580 0 Q 565 78 495 104 Q 405 122 330 94 Q 272 72 260 0 Z" fill="#F0EBE1" stroke="#D5CCC0" stroke-width="1.5"/>
          <!-- Trans-Java route hint -->
          <path d="M 110 295 Q 225 322 338 352 T 520 365" fill="none" stroke="#CBBFAE" stroke-width="2" stroke-dasharray="6 5"/>
          <!-- Labels -->
          <g fill="#7A7064" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="500">
            <text x="115" y="290">Jakarta</text>
            <text x="184" y="346">Bandung &amp; Garut</text>
            <text x="310" y="342">Dieng &amp; Magelang</text>
            <text x="445" y="358">Malang &amp; Bromo</text>
            <text x="556" y="424">Bali &amp; Penida</text>
            <text x="632" y="428">Lombok</text>
            <text x="380" y="64">Kalimantan</text>
            <text x="355" y="205" fill="#6F8A96" font-size="11">Laut Jawa</text>
          </g>
        </svg>
      `;
    }

    // Default: Jabodetabek & Sekitar (Jakarta, GBK, Kota Tua, Pulau Pari, Sentul, Gunung Gede)
    return `
      <svg class="map-svg-bg" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <!-- Teluk Jakarta / Ocean top -->
        <rect width="800" height="520" fill="#DCE7EC"/>
        <!-- Kepulauan Seribu tiny islets -->
        <ellipse cx="208" cy="82" rx="22" ry="9" fill="#F0EBE1" stroke="#D5CCC0" stroke-width="1.2"/>
        <ellipse cx="148" cy="64" rx="14" ry="6" fill="#F0EBE1" stroke="#D5CCC0" stroke-width="1.2"/>
        <ellipse cx="268" cy="96" rx="12" ry="5" fill="#F0EBE1" stroke="#D5CCC0" stroke-width="1.2"/>
        <!-- Mainland Jabodetabek -->
        <path d="M 0 165 Q 115 170 215 148 Q 335 128 455 152 Q 615 162 800 132 L 800 520 L 0 520 Z" fill="#F0EBE1" stroke="#D5CCC0" stroke-width="1.5"/>
        <!-- Ciliwung / Cisadane subtle river ribbons -->
        <path d="M 305 140 Q 325 225 365 295 T 435 435 L 470 520" fill="none" stroke="#C9DCE4" stroke-width="5" stroke-linecap="round"/>
        <path d="M 150 162 Q 175 260 155 375 T 195 520" fill="none" stroke="#C9DCE4" stroke-width="4" stroke-linecap="round"/>
        <!-- Green Parks & Highland Zones (GBK, Ragunan, Sentul, Gunung Gede) -->
        <ellipse cx="352" cy="272" rx="34" ry="22" fill="#DCE6DA" stroke="#C5D6C2" stroke-width="1"/>
        <ellipse cx="385" cy="360" rx="26" ry="18" fill="#DCE6DA"/>
        <path d="M 445 360 Q 545 340 615 385 Q 675 435 725 465 L 725 520 L 420 520 Z" fill="#DCE6DA"/>
        <ellipse cx="624" cy="436" rx="56" ry="34" fill="#CEE0CB"/>
        <!-- Arterial road network -->
        <g fill="none" stroke="#DFD7CA" stroke-width="2.5" stroke-linecap="round">
          <path d="M 290 148 L 352 272 L 385 335 L 480 410 L 625 445"/>
          <path d="M 90 255 Q 250 245 352 272 T 690 250"/>
          <path d="M 180 160 L 290 230 L 352 272"/>
          <path d="M 385 335 L 250 405 L 140 465"/>
          <path d="M 480 410 L 580 355 L 720 340"/>
        </g>
        <!-- Subtle inner ring road around GBK -->
        <ellipse cx="352" cy="272" rx="18" ry="11" fill="none" stroke="#C9BFA9" stroke-width="1.5"/>
        <!-- District labels -->
        <g fill="#7A7064" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="500">
          <text x="176" y="64" fill="#688390">Kepulauan Seribu</text>
          <text x="272" y="168">Kota Tua &amp; Ancol</text>
          <text x="330" y="252" fill="#4E6B4B">Senayan / GBK</text>
          <text x="382" y="346">Blok M &amp; Kemang</text>
          <text x="120" y="286">Tangerang</text>
          <text x="580" y="242">Bekasi</text>
          <text x="488" y="400" fill="#4E6B4B">Sentul &amp; Bogor</text>
          <text x="576" y="468" fill="#4E6B4B">Puncak &amp; Gn. Gede</text>
        </g>
      </svg>
    `;
  }

  function getFilteredNearby() {
    return state.nearbyActivities.filter((a) => {
      if (a.scope !== state.nearbyScope) return false;
      if (state.nearbyCategory !== "Semua" && a.category !== state.nearbyCategory) return false;
      return true;
    });
  }

  function renderNearbyView() {
    const isEn = state.lang === "en";
    const list = getFilteredNearby();
    const categories = ["Semua", "Wisata Bareng", "Lari & Olahraga", "Naik Gunung", "Kuliner & Hangout", "Lainnya"];
    let selected = list.find((x) => x.id === state.nearbySelectedId) || list[0] || null;
    if (selected) state.nearbySelectedId = selected.id;
    const zoomPct = Math.round(state.mapZoom * 100);

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title" style="font-size:26px;">${isEn ? "Nearby & Open Meetups" : "Sekitar & Wisata Bareng"}</h1>
          <p class="section-sub">${isEn ? "Tap map pins to join runs, hikes, or buddy trips hosted by anyone around you" : "Zoom dan klik pin di peta untuk gabung lari sore, naik gunung, atau wisata bareng dari siapa saja"}</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="create-nearby-btn">${ico("plus", "ico-sm")}${isEn ? "Post activity" : "Buat ajakan"}</button>
      </div>

      <section class="nearby-toolbar" aria-label="${tr("Filter peta sekitar", "Nearby map filters")}">
        <div class="nearby-top-controls">
          <div class="segmented-tabs" style="margin-bottom:0;" role="tablist" aria-label="${tr("Area peta", "Map region")}">
            <button type="button" class="seg-tab ${state.nearbyScope === "jabodetabek" ? "active" : ""}" data-nscope="jabodetabek">${tr("Jabodetabek", "Greater Jakarta")}</button>
            <button type="button" class="seg-tab ${state.nearbyScope === "nusantara" ? "active" : ""}" data-nscope="nusantara">${tr("Jawa &amp; Bali", "Java &amp; Bali")}</button>
          </div>
          <span class="result-count tabular">${list.length} ${tr("ajakan aktif di peta", "active pins on map")}</span>
        </div>
        <div class="chip-rail" role="tablist" aria-label="${tr("Kategori aktivitas sekitar", "Nearby activity categories")}">
          ${categories.map((cat) => `
            <button type="button" class="chip ${state.nearbyCategory === cat ? "active" : ""}" data-ncat="${esc(cat)}">${esc(trLabel(cat))}</button>
          `).join("")}
        </div>
      </section>

      <div class="nearby-layout">
        <!-- Interactive Zoomable & Clickable Map Card -->
        <div class="map-card">
          <div class="map-viewport" id="nearby-map-viewport" aria-label="${tr("Peta interaktif kegiatan sekitar", "Interactive nearby activities map")}">
            <div class="map-hud-top">
              <span class="map-hud-pill">${ico("mapPin", "ico-sm")}<span>${state.nearbyScope === "jabodetabek" ? tr("Senayan, Jaksel", "Senayan, South Jakarta") : tr("Jawa & Bali", "Java & Bali")}</span></span>
              <span class="map-hud-pill tabular" id="map-zoom-badge">Zoom ${zoomPct}%</span>
            </div>

            <div class="map-canvas-layer" id="nearby-map-layer" style="transform: translate(${state.mapPanX}px, ${state.mapPanY}px) scale(${state.mapZoom});">
              ${renderCartographicSvg(state.nearbyScope)}
              <div class="map-pins-layer">
                ${state.nearbyScope === "jabodetabek" ? `
                  <div class="map-user-loc" style="left:46%; top:56%;" title="${tr("Lokasi Anda saat ini", "Your current location")}">
                    <span class="map-user-dot"></span>
                  </div>
                ` : ""}
                ${list.map((item) => {
                  const isSel = selected && selected.id === item.id;
                  const shortTag = item.category === "Wisata Bareng"
                    ? tr("Wisata", "Trip")
                    : item.category === "Lari & Olahraga"
                    ? tr("Lari", "Run")
                    : item.category === "Naik Gunung"
                    ? tr("Gunung", "Hike")
                    : item.category === "Kuliner & Hangout"
                    ? tr("Kuliner", "Food")
                    : tr("Lainnya", "Other");
                  const inv = (1 / Math.max(0.9, state.mapZoom)).toFixed(3);
                  return `
                    <button type="button"
                      class="map-pin ${isSel ? "active" : ""}"
                      style="left:${item.x}%; top:${item.y}%; transform: translate(-50%, -100%) scale(${inv});"
                      data-pin-id="${item.id}"
                      aria-label="${esc(L(item.title))}">
                      <span class="pin-dot ${nearbyCatClass(item.category)}" aria-hidden="true"></span>
                      <span>${esc(shortTag)}</span>
                      <span class="tabular" style="opacity:0.8">${item.participants.length}/${item.maxParticipants}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>

            <div class="map-zoom-controls">
              <button type="button" class="map-ctrl-btn" id="map-zoom-in" aria-label="${tr("Perbesar peta", "Zoom in")}">${ico("plus", "ico-sm")}</button>
              <button type="button" class="map-ctrl-btn" id="map-zoom-out" aria-label="${tr("Perkecil peta", "Zoom out")}">${ico("minus", "ico-sm")}</button>
              <button type="button" class="map-ctrl-btn" id="map-reset" aria-label="${tr("Pusatkan ulang peta", "Recenter map")}">${ico("locate", "ico-sm")}</button>
            </div>
          </div>

          <div class="map-legend" aria-hidden="true">
            <span class="legend-item"><span class="pin-dot wisata"></span>${tr("Wisata Bareng", "Group Trips")}</span>
            <span class="legend-item"><span class="pin-dot olahraga"></span>${tr("Olahraga", "Sports")}</span>
            <span class="legend-item"><span class="pin-dot gunung"></span>${tr("Gunung", "Hiking")}</span>
            <span class="legend-item"><span class="pin-dot kuliner"></span>${tr("Kuliner", "Food")}</span>
            <span class="legend-item"><span class="pin-dot lainnya"></span>${tr("Lainnya", "Others")}</span>
          </div>

          ${selected ? `
            <div class="map-selected-bar">
              <div style="min-width:0; flex:1;">
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:4px;">
                  <span class="status-pill ${selected.joined ? "status-confirmed" : "status-ready"}">${esc(trLabel(selected.category))}</span>
                  <span class="field-hint tabular">${esc(trLabel(selected.distance))} • ${esc(trLabel(selected.date))}</span>
                </div>
                <div style="font-size:15px; font-weight:600; color:var(--ink-primary);">${esc(L(selected.title))}</div>
                <div style="font-size:13px; color:var(--ink-secondary); margin-top:2px;">
                  ${tr("Oleh", "Hosted by")} <strong>${esc(selected.hostName)}</strong> (${esc(trLabel(selected.hostType))}) • <span class="tabular">${selected.participants.length}/${selected.maxParticipants} ${tr("ikut", "joined")}</span>
                </div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-open-nearby="${selected.id}">
                ${selected.joined ? tr("Detail &amp; Grup", "Details &amp; Group") : tr("Lihat &amp; Gabung", "View &amp; Join")}
              </button>
            </div>
          ` : `
            <div class="map-selected-bar">
              <span class="field-hint">${tr("Belum ada ajakan pada kategori ini. Buat ajakan pertama Anda di lokasi ini.", "No open meetups in this category yet. Post the first one here.")}</span>
              <button type="button" class="btn btn-primary btn-sm" id="empty-create-nearby-btn">${tr("Buat ajakan", "Post activity")}</button>
            </div>
          `}
        </div>

        <!-- Nearby Activity List -->
        <div class="nearby-list">
          ${list.map((item) => {
            const isSel = selected && selected.id === item.id;
            const slotsLeft = Math.max(0, item.maxParticipants - item.participants.length);
            return `
              <article class="nearby-card ${isSel ? "selected" : ""}" data-select-nearby="${item.id}">
                <div class="nearby-card-top">
                  <img class="nearby-thumb" src="${item.photo}" alt="${esc(L(item.title))}" />
                  <div style="flex:1; min-width:0;">
                    <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; flex-wrap:wrap; margin-bottom:4px;">
                      <span class="meta-chip">${esc(trLabel(item.category))}</span>
                      <span class="field-hint tabular">${esc(trLabel(item.distance))}</span>
                    </div>
                    <h2 style="font-size:15px; font-weight:600; line-height:1.35; color:var(--ink-primary);">${esc(L(item.title))}</h2>
                    <div style="font-size:12px; color:var(--ink-secondary); margin-top:4px;" class="tabular">
                      ${esc(trLabel(item.date))} • ${esc(item.time)}
                    </div>
                  </div>
                </div>

                <div class="nearby-host-row">
                  <span>${tr("Penyelenggara", "Host")}: <strong style="color:var(--ink-primary)">${esc(item.hostName)}</strong></span>
                  <span class="meta-chip">${esc(trLabel(item.hostType))}</span>
                  <span class="tabular" style="margin-left:auto; font-weight:600; color:var(--ink-primary);">${esc(trLabel(item.costLabel))}</span>
                </div>

                <div class="nearby-card-foot">
                  <div style="display:flex; align-items:center; gap:8px;">
                    <div class="avatar-stack" aria-hidden="true">
                      ${item.participants.slice(0, 4).map((p) => {
                        const ini = p.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
                        return `<span class="avatar-mini">${esc(ini)}</span>`;
                      }).join("")}
                    </div>
                    <span class="field-hint tabular">${item.participants.length}/${item.maxParticipants} ${tr("ikut", "joined")} (${tr("sisa", "left")} ${slotsLeft})</span>
                  </div>
                  <button type="button" class="btn ${item.joined ? "btn-positive" : "btn-secondary"} btn-sm" data-open-nearby="${item.id}">
                    ${item.joined ? `${ico("check", "ico-sm")}${tr("Sudah ikut", "Joined")}` : tr("Detail &amp; Gabung", "Details &amp; Join")}
                  </button>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function applyMapTransform() {
    const layer = $("#nearby-map-layer");
    const badge = $("#map-zoom-badge");
    if (!layer) return;
    const maxPan = Math.max(0, (state.mapZoom - 0.9) * 240);
    state.mapPanX = Math.max(-maxPan, Math.min(maxPan, state.mapPanX));
    state.mapPanY = Math.max(-maxPan, Math.min(maxPan, state.mapPanY));
    layer.style.transform = `translate(${state.mapPanX}px, ${state.mapPanY}px) scale(${state.mapZoom})`;
    if (badge) badge.textContent = `Zoom ${Math.round(state.mapZoom * 100)}%`;
    const inv = (1 / Math.max(0.9, state.mapZoom)).toFixed(3);
    layer.querySelectorAll(".map-pin").forEach((pin) => {
      const isAct = pin.classList.contains("active");
      pin.style.transform = `translate(-50%, ${isAct ? "-108%" : "-100%"}) scale(${inv})`;
    });
  }

  function bindNearbyEvents() {
    document.querySelectorAll("[data-nscope]").forEach((b) => {
      b.addEventListener("click", () => {
        state.nearbyScope = b.getAttribute("data-nscope");
        state.mapZoom = 1;
        state.mapPanX = 0;
        state.mapPanY = 0;
        render();
      });
    });

    document.querySelectorAll("[data-ncat]").forEach((b) => {
      b.addEventListener("click", () => {
        state.nearbyCategory = b.getAttribute("data-ncat");
        render();
      });
    });

    const zoomIn = $("#map-zoom-in");
    const zoomOut = $("#map-zoom-out");
    const resetBtn = $("#map-reset");
    if (zoomIn) zoomIn.addEventListener("click", () => { state.mapZoom = Math.min(2.6, +(state.mapZoom + 0.35).toFixed(2)); applyMapTransform(); });
    if (zoomOut) zoomOut.addEventListener("click", () => { state.mapZoom = Math.max(0.9, +(state.mapZoom - 0.35).toFixed(2)); applyMapTransform(); });
    if (resetBtn) resetBtn.addEventListener("click", () => { state.mapZoom = 1; state.mapPanX = 0; state.mapPanY = 0; applyMapTransform(); showToast(tr("Peta dipusatkan ke lokasi Anda", "Map recentered to your location"), "locate"); });

    // Mouse-wheel zoom & pointer drag pan (works on both desktop mouse and mobile touch!)
    const vp = $("#nearby-map-viewport");
    if (vp) {
      vp.addEventListener("wheel", (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.2 : -0.2;
        state.mapZoom = Math.max(0.9, Math.min(2.6, +(state.mapZoom + delta).toFixed(2)));
        applyMapTransform();
      }, { passive: false });

      let dragging = false, startX = 0, startY = 0, baseX = 0, baseY = 0;
      vp.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button")) return;
        dragging = true;
        startX = e.clientX; startY = e.clientY;
        baseX = state.mapPanX; baseY = state.mapPanY;
        vp.classList.add("dragging");
        vp.setPointerCapture(e.pointerId);
      });
      vp.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        state.mapPanX = baseX + (e.clientX - startX);
        state.mapPanY = baseY + (e.clientY - startY);
        applyMapTransform();
      });
      const stopDrag = () => { dragging = false; vp.classList.remove("dragging"); };
      vp.addEventListener("pointerup", stopDrag);
      vp.addEventListener("pointercancel", stopDrag);
    }

    document.querySelectorAll("[data-pin-id]").forEach((pin) => {
      pin.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = pin.getAttribute("data-pin-id");
        state.nearbySelectedId = id;
        render();
      });
    });

    document.querySelectorAll("[data-select-nearby]").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-open-nearby]")) return;
        state.nearbySelectedId = card.getAttribute("data-select-nearby");
        render();
      });
    });

    document.querySelectorAll("[data-open-nearby]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openNearbyDetailModal(btn.getAttribute("data-open-nearby"));
      });
    });

    const createBtn = $("#create-nearby-btn");
    if (createBtn) createBtn.addEventListener("click", openCreateNearbyModal);
    const emptyCreateBtn = $("#empty-create-nearby-btn");
    if (emptyCreateBtn) emptyCreateBtn.addEventListener("click", openCreateNearbyModal);
  }

  function openNearbyDetailModal(id) {
    const item = state.nearbyActivities.find((a) => a.id === id);
    if (!item) return;

    function drawDetail() {
      const slotsLeft = Math.max(0, item.maxParticipants - item.participants.length);
      const bodyHtml = `
        <div class="detail-hero" style="margin-bottom:14px;">
          <img src="${item.photo}" alt="${esc(L(item.title))}" />
        </div>
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:10px;">
          <span class="status-pill ${item.joined ? "status-confirmed" : "status-ready"}">${esc(trLabel(item.category))}</span>
          <span class="meta-chip">${esc(trLabel(item.hostType))}</span>
          <span class="meta-chip tabular">${esc(trLabel(item.distance))} ${tr("dari lokasi Anda", "from you")}</span>
        </div>

        <div class="summary-box" style="margin-bottom:14px;">
          <div class="summary-line"><span style="color:var(--ink-muted)">${tr("Penyelenggara", "Host")}</span><strong>${esc(item.hostName)}</strong></div>
          <div class="summary-line"><span style="color:var(--ink-muted)">${tr("Jadwal", "Schedule")}</span><span class="tabular">${esc(trLabel(item.date))} • ${esc(item.time)}</span></div>
          <div class="summary-line"><span style="color:var(--ink-muted)">${tr("Titik kumpul", "Meeting point")}</span><span>${esc(L(item.meetingPoint))}</span></div>
          <div class="summary-line"><span style="color:var(--ink-muted)">${tr("Estimasi biaya", "Estimated cost")}</span><strong class="tabular">${esc(trLabel(item.costLabel))}</strong></div>
        </div>

        <p style="font-size:14px; color:var(--ink-primary); line-height:1.55; margin-bottom:16px;">${esc(L(item.note))}</p>

        <div style="font-size:14px; font-weight:600; margin-bottom:8px;" class="tabular">
          ${tr("Peserta yang ikut", "Participants")} (${item.participants.length} / ${item.maxParticipants} • ${tr("sisa", "left")} ${slotsLeft} ${tr("slot", "spots")})
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          ${item.participants.map((p) => `<span class="lang-tag">${esc(p)}</span>`).join("")}
        </div>
      `;

      const footerHtml = `
        <button type="button" class="btn btn-secondary" id="nb-chat-btn">${ico("message", "ico-sm")}${tr("Grup obrolan", "Group chat")}</button>
        <button type="button" class="btn ${item.joined ? "btn-danger-soft" : "btn-primary"}" id="nb-join-btn">
          ${item.joined ? tr("Batalkan keikutsertaan", "Leave activity") : tr("Ikut gabung sekarang", "Join activity")}
        </button>
      `;

      openModal({
        title: L(item.title),
        bodyHtml,
        footerHtml,
        onMount(_, footer) {
          $("#nb-join-btn", footer).addEventListener("click", () => {
            if (item.joined) {
              item.joined = false;
              item.participants = item.participants.filter((n) => n !== state.user.name);
              showToast(tr(`Anda keluar dari ${L(item.title)}`, `You left ${L(item.title)}`));
            } else {
              if (item.participants.length >= item.maxParticipants) {
                showToast(tr("Kuota ajakan ini sudah penuh", "This meetup is already full"), "alert");
                return;
              }
              item.joined = true;
              if (!item.participants.includes(state.user.name)) item.participants.push(state.user.name);
              state.user.points += 15;
              if (window.LokaraPixelFx) window.LokaraPixelFx.playCheckIn($("#nb-join-btn", footer));
              showToast(tr(`Berhasil gabung di ${L(item.title)} (+15 poin)`, `Joined ${L(item.title)} (+15 pts)`));
            }
            render();
            drawDetail();
          });

          $("#nb-chat-btn", footer).addEventListener("click", () => {
            const chatId = `c-nb-${item.id}`;
            let thread = state.chats.find((c) => c.id === chatId);
            if (!thread) {
              thread = {
                id: chatId,
                name: { id: `Grup: ${typeof item.title === "object" ? item.title.id : item.title}`, en: `Group: ${typeof item.title === "object" ? item.title.en : item.title}` },
                subtitle: { id: `${item.participants.length} peserta • Host: ${item.hostName}`, en: `${item.participants.length} joined • Host: ${item.hostName}` },
                category: "group",
                badge: "Sekitar",
                avatar: item.photo,
                unread: 0,
                isInternational: false,
                messages: [
                  { sender: item.hostName, mine: false, time: "Baru saja", text: { id: `Halo teman-teman, titik kumpul kita di ${typeof item.meetingPoint === "object" ? item.meetingPoint.id : item.meetingPoint} pada ${item.date} (${item.time}). Kabari di sini kalau butuh barengan berangkat ya.`, en: `Hi everyone, our meeting point is ${typeof item.meetingPoint === "object" ? item.meetingPoint.en : item.meetingPoint} on ${trLabel(item.date)} (${item.time}). Drop a message here if you want to commute together!` } }
                ]
              };
              state.chats.unshift(thread);
            }
            closeModal();
            state.tab = "chat";
            state.activeChatId = chatId;
            state.mobileRoomOpen = true;
            render();
          });
        }
      });
    }
    drawDetail();
  }

  function bindPhotoAttach(root, { inputSel, dropSel, previewSel, previewImgSel, nameSel, removeSel, onChange }) {
    const fileInput = $(inputSel, root);
    const dropEl = $(dropSel, root);
    const previewEl = $(previewSel, root);
    const previewImg = $(previewImgSel, root);
    const nameEl = $(nameSel, root);
    const removeBtn = $(removeSel, root);

    const clearPhoto = () => {
      if (fileInput) fileInput.value = "";
      if (previewEl) previewEl.style.display = "none";
      if (dropEl) dropEl.style.display = "flex";
      onChange("");
    };

    const handleFile = (file) => {
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        showToast(tr("Pilih file gambar (JPG, PNG, atau WebP)", "Please select an image file (JPG, PNG, or WebP)"), "alert");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        showToast(tr("Ukuran foto maksimal 10 MB", "Maximum photo size is 10 MB"), "alert");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const rawUrl = String(reader.result || "");
        const img = new Image();
        img.onload = () => {
          let finalUrl = rawUrl;
          try {
            const maxW = 1200;
            if (img.width > maxW) {
              const scale = maxW / img.width;
              const cv = document.createElement("canvas");
              cv.width = Math.round(img.width * scale);
              cv.height = Math.round(img.height * scale);
              cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
              finalUrl = cv.toDataURL("image/jpeg", 0.86);
            }
          } catch {}
          if (previewImg) previewImg.src = finalUrl;
          if (nameEl) nameEl.textContent = file.name;
          if (previewEl) previewEl.style.display = "block";
          if (dropEl) dropEl.style.display = "none";
          onChange(finalUrl);
        };
        img.onerror = () => {
          if (previewImg) previewImg.src = rawUrl;
          if (nameEl) nameEl.textContent = file.name;
          if (previewEl) previewEl.style.display = "block";
          if (dropEl) dropEl.style.display = "none";
          onChange(rawUrl);
        };
        img.src = rawUrl;
      };
      reader.readAsDataURL(file);
    };

    if (fileInput) {
      fileInput.addEventListener("change", (e) => handleFile(e.target.files?.[0]));
    }
    if (dropEl) {
      dropEl.addEventListener("dragover", (e) => { e.preventDefault(); dropEl.classList.add("dragover"); });
      dropEl.addEventListener("dragleave", () => dropEl.classList.remove("dragover"));
      dropEl.addEventListener("drop", (e) => {
        e.preventDefault();
        dropEl.classList.remove("dragover");
        handleFile(e.dataTransfer?.files?.[0]);
      });
    }
    if (removeBtn) removeBtn.addEventListener("click", clearPhoto);
  }

  function openCreateNearbyModal() {
    let pinX = 50, pinY = 50;
    let pickScope = state.nearbyScope;
    let attachedNearbyPhoto = "";

    function drawCreate() {
      openModal({
        title: tr("Buat ajakan baru di peta", "Post a new meetup on the map"),
        bodyHtml: `
          <p style="font-size:13px; color:var(--ink-secondary); margin-bottom:14px;">
            ${tr("Siapa saja bisa mengajak teman untuk lari sore, naik gunung, atau wisata bareng. Klik titik di peta untuk meletakkan pin lokasi kegiatan.", "Anyone can host an evening run, hike, or buddy trip. Tap anywhere on the map to drop your activity pin.")}
          </p>
          <div class="form-grid">
            <div class="field-group">
              <label class="field-label" for="cn-title">${tr("Judul ajakan", "Activity title")}</label>
              <input id="cn-title" class="text-input" placeholder="${tr("Contoh: Lari sore 5K di GBK atau Cari teman naik Gunung Prau", "Example: 5K Evening Run at GBK or Hiking Buddy to Mt. Prau")}" />
            </div>
            <div class="form-grid two-col">
              <div class="field-group">
                <label class="field-label" for="cn-cat">${tr("Kategori kegiatan", "Category")}</label>
                <select id="cn-cat" class="select-input">
                  <option value="Wisata Bareng">${tr("Wisata Bareng", "Group Trips")}</option>
                  <option value="Lari & Olahraga">${tr("Lari &amp; Olahraga", "Running &amp; Sports")}</option>
                  <option value="Naik Gunung">${tr("Naik Gunung", "Hiking")}</option>
                  <option value="Kuliner & Hangout">${tr("Kuliner &amp; Hangout", "Food &amp; Hangouts")}</option>
                  <option value="Lainnya">${tr("Lainnya", "Others")}</option>
                </select>
              </div>
              <div class="field-group">
                <label class="field-label" for="cn-scope">${tr("Area peta", "Map region")}</label>
                <select id="cn-scope" class="select-input">
                  <option value="jabodetabek" ${pickScope === "jabodetabek" ? "selected" : ""}>${tr("Jabodetabek", "Greater Jakarta")}</option>
                  <option value="nusantara" ${pickScope === "nusantara" ? "selected" : ""}>${tr("Jawa &amp; Bali", "Java &amp; Bali")}</option>
                </select>
              </div>
            </div>

            <div class="field-group">
              <span class="field-label">${tr("Tentukan titik pin di peta (klik / ketuk peta)", "Tap the map to place your pin")}</span>
              <div class="mini-picker-map" id="cn-picker-map">
                ${renderCartographicSvg(pickScope)}
                <div class="picker-drop-pin" id="cn-drop-pin" style="left:${pinX}%; top:${pinY}%;">${tr("Titik lokasi", "Pin location")}</div>
              </div>
            </div>

            <div class="form-grid two-col">
              <div class="field-group">
                <label class="field-label" for="cn-loc">${tr("Nama lokasi / titik kumpul", "Meeting point")}</label>
                <input id="cn-loc" class="text-input" placeholder="${tr("Contoh: Pintu 5 GBK Senayan", "Example: Gate 5 Senayan Park")}" />
              </div>
              <div class="field-group">
                <label class="field-label" for="cn-date">${tr("Tanggal &amp; jam", "Date &amp; time")}</label>
                <input id="cn-date" class="text-input" value="Minggu, 27 Des 2026 • 16:30 WIB" />
              </div>
            </div>

            <div class="form-grid two-col">
              <div class="field-group">
                <label class="field-label" for="cn-max">${tr("Kuota teman", "Max participants")}</label>
                <input id="cn-max" class="text-input" type="number" min="2" max="30" value="8" />
              </div>
              <div class="field-group">
                <label class="field-label" for="cn-cost">${tr("Skema biaya", "Cost split")}</label>
                <input id="cn-cost" class="text-input" value="${tr("Gratis / Patungan bareng", "Free / Shared split")}" />
              </div>
            </div>

            <div class="field-group">
              <label class="field-label" for="cn-file">${tr("Foto sampul kegiatan (opsional)", "Cover photo (optional)")}</label>
              <div class="photo-upload-box">
                <div class="photo-dropzone" id="cn-dropzone">
                  <input id="cn-file" type="file" accept="image/*" aria-label="${tr("Lampirkan foto kegiatan", "Attach activity photo")}" />
                  <span style="color:var(--accent)">${ico("camera")}</span>
                  <span class="photo-dropzone-title">${tr("Lampirkan foto dari HP / PC", "Attach photo from device")}</span>
                  <span class="photo-dropzone-hint">${tr("JPG, PNG, WebP (maks 10 MB) • Jika kosong, foto otomatis disesuaikan kategori", "JPG, PNG, WebP (max 10 MB) • Auto-assigned by category if left empty")}</span>
                </div>
                <div class="photo-preview-card" id="cn-preview" style="display:none;">
                  <img id="cn-preview-img" src="" alt="${tr("Pratinjau foto kegiatan", "Activity photo preview")}" />
                  <div class="photo-preview-bar">
                    <span class="photo-preview-name" id="cn-preview-name"></span>
                    <button type="button" class="btn btn-secondary btn-sm" id="cn-remove-photo">${tr("Hapus foto", "Remove")}</button>
                  </div>
                </div>
              </div>
            </div>

            <div class="field-group">
              <label class="field-label" for="cn-note">${tr("Catatan untuk peserta", "Notes for participants")}</label>
              <textarea id="cn-note" class="textarea-input" placeholder="${tr("Tulis info pace lari, perlengkapan wajib, atau rencana patungan transportasi", "Share pace details, gear checklist, or shared transport plan")}"></textarea>
            </div>
          </div>
        `,
        footerHtml: `
          <button type="button" class="btn btn-secondary" id="cn-cancel">${tr("Batal", "Cancel")}</button>
          <button type="button" class="btn btn-primary" id="cn-submit">${tr("Terbitkan ke peta", "Publish to map")}</button>
        `,
        onMount(body, footer) {
          const mapBox = $("#cn-picker-map", body);
          const pinEl = $("#cn-drop-pin", body);
          mapBox.addEventListener("click", (e) => {
            const rect = mapBox.getBoundingClientRect();
            pinX = Math.max(10, Math.min(90, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
            pinY = Math.max(15, Math.min(90, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
            pinEl.style.left = pinX + "%";
            pinEl.style.top = pinY + "%";
          });
          $("#cn-scope", body).addEventListener("change", (e) => {
            pickScope = e.target.value;
            mapBox.querySelector("svg").outerHTML = renderCartographicSvg(pickScope);
          });
          bindPhotoAttach(body, {
            inputSel: "#cn-file",
            dropSel: "#cn-dropzone",
            previewSel: "#cn-preview",
            previewImgSel: "#cn-preview-img",
            nameSel: "#cn-preview-name",
            removeSel: "#cn-remove-photo",
            onChange: (dataUrl) => { attachedNearbyPhoto = dataUrl; }
          });
          $("#cn-cancel", footer).addEventListener("click", closeModal);
          $("#cn-submit", footer).addEventListener("click", () => {
            const title = $("#cn-title", body).value.trim();
            if (!title) { showToast(tr("Isi judul ajakan terlebih dahulu", "Please enter an activity title first"), "alert"); return; }
            const cat = $("#cn-cat", body).value;
            const loc = $("#cn-loc", body).value.trim() || "Jakarta";
            const dateStr = $("#cn-date", body).value.trim() || tr("Akhir pekan ini", "This weekend");
            const maxP = Math.max(2, Math.min(30, Number($("#cn-max", body).value) || 8));
            const costLabel = $("#cn-cost", body).value.trim() || tr("Gratis", "Free");
            const photo = attachedNearbyPhoto || defaultNearbyPhoto(cat);
            const note = $("#cn-note", body).value.trim() || tr("Terbuka untuk siapa saja yang ingin ikut jalan santai bersama.", "Open for anyone who wants to join this casual meetup.");

            const newItem = {
              id: "nb-" + Date.now(),
              title,
              category: cat,
              scope: pickScope,
              location: loc,
              meetingPoint: loc,
              distance: tr("Lokasi baru", "New pin"),
              date: dateStr.split("•")[0].trim(),
              time: (dateStr.split("•")[1] || tr("Sesuai kesepakatan", "Flexible time")).trim(),
              hostName: state.user.name,
              hostType: "Pengguna",
              costLabel,
              costAmount: 0,
              maxParticipants: maxP,
              participants: [state.user.name],
              joined: true,
              x: pinX,
              y: pinY,
              photo,
              note
            };
            state.nearbyActivities.unshift(newItem);
            state.nearbyScope = pickScope;
            state.nearbyCategory = "Semua";
            state.nearbySelectedId = newItem.id;
            state.user.points += 20;
            if (window.LokaraPixelFx) window.LokaraPixelFx.playStamp(footer);
            closeModal();
            showToast(tr("Ajakan Anda terpasang di peta Sekitar (+20 poin)", "Your activity pin is live on the Nearby map (+20 pts)"), "mapPin");
            render();
          });
        }
      });
    }

    drawCreate();
  }

  // ==========================================================================
  // VIEW 2: PERJALANAN (Live Check-In Route Timeline + Report + Instant Review)
  // ==========================================================================
  function renderTripsView() {
    const filtered = state.trips.filter((t) => t.status === state.tripsTab);
    return `
      <div class="section-head">
        <div>
          <h1 class="section-title" style="font-size:26px;">${tr("Perjalanan &amp; Check-In", "Trips &amp; Live Check-In")}</h1>
          <p class="section-sub">${tr("Konfirmasi setiap titik itinerary saat tiba agar perjalanan transparan dan aman", "Verify every itinerary stop upon arrival to keep every journey transparent and safe")}</p>
        </div>
      </div>

      <div class="segmented-tabs" role="tablist">
        <button type="button" class="seg-tab ${state.tripsTab === "ongoing" ? "active" : ""}" data-triptab="ongoing">${tr("Berlangsung", "Ongoing")} (${state.trips.filter((x) => x.status === "ongoing").length})</button>
        <button type="button" class="seg-tab ${state.tripsTab === "upcoming" ? "active" : ""}" data-triptab="upcoming">${tr("Akan datang", "Upcoming")} (${state.trips.filter((x) => x.status === "upcoming").length})</button>
        <button type="button" class="seg-tab ${state.tripsTab === "completed" ? "active" : ""}" data-triptab="completed">${tr("Selesai", "Completed")} (${state.trips.filter((x) => x.status === "completed").length})</button>
      </div>

      <div class="trips-layout">
        ${filtered.length ? filtered.map((trip) => {
          const doneCount = trip.stops.filter((s) => s.status === "confirmed").length;
          return `
            <article class="trip-card">
              <div class="trip-head">
                <img class="trip-thumb" src="${trip.photo}" alt="${esc(L(trip.title))}" />
                <div style="flex:1; min-width:0;">
                  <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                    <span class="meta-chip tabular">${esc(trip.bookingCode)}</span>
                    <span class="status-pill ${trip.status === "completed" ? "status-confirmed" : trip.status === "ongoing" ? "status-ready" : "status-upcoming"}">
                      ${trip.status === "completed" ? tr("Selesai", "Completed") : trip.status === "ongoing" ? `${doneCount}/${trip.stops.length} ${tr("titik selesai", "stops done")}` : tr("Terjadwal", "Scheduled")}
                    </span>
                  </div>
                  <h2 class="trip-title" style="margin-top:6px;">${esc(L(trip.title))}</h2>
                  <div class="trip-meta tabular">${esc(trLabel(trip.dateRange))} • ${trip.pax} ${tr("peserta", "guests")} • ${esc(trip.providerName)}</div>
                </div>
              </div>

              <div class="route-timeline">
                ${trip.stops.map((st) => `
                  <div class="route-stop ${st.status}">
                    <div class="route-rail">
                      <span class="route-node"></span>
                      <span class="route-line"></span>
                    </div>
                    <div class="stop-card">
                      <div class="stop-top">
                        <div>
                          <div class="stop-name">${esc(trLabel(st.day))} • ${esc(L(st.name))}</div>
                          <div class="stop-time tabular">${esc(st.time)} • ${esc(trLabel(st.distance))}</div>
                        </div>
                        <span class="status-pill ${st.status === "confirmed" ? "status-confirmed" : st.status === "ready" ? "status-ready" : "status-upcoming"}">
                          ${st.status === "confirmed" ? `${tr("Terkonfirmasi", "Confirmed")} ${st.checkedAt || ""}` : st.status === "ready" ? tr("Siap Check-In", "Ready for Check-In") : tr("Menunggu", "Waiting")}
                        </span>
                      </div>
                      <p class="stop-note">${esc(L(st.note))}</p>
                      ${st.status === "ready" ? `
                        <div class="stop-actions">
                          <button type="button" class="btn btn-positive btn-sm" data-checkin="${trip.bookingCode}:${st.id}">
                            ${ico("check", "ico-sm")}<span>${tr("Check-In lokasi sekarang", "Check in at stop now")}</span>
                          </button>
                          <span class="field-hint">${tr("+25 poin jelajah", "+25 travel points")}</span>
                        </div>
                      ` : ""}
                    </div>
                  </div>
                `).join("")}
              </div>

              <div class="trip-footer-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-trip-chat="${trip.bookingCode}">${ico("message", "ico-sm")}${tr("Buka grup chat", "Open group chat")}</button>
                ${trip.status === "ongoing" ? `
                  <button type="button" class="btn btn-danger-soft btn-sm" data-report-trip="${trip.bookingCode}">
                    ${ico("alert", "ico-sm")}${tr("Laporkan destinasi terlewat", "Report missed stop")}
                  </button>
                ` : ""}
                ${trip.status === "completed" ? `
                  <button type="button" class="btn btn-primary btn-sm" data-review-trip="${trip.bookingCode}">
                    ${ico("star", "ico-sm")}${trip.reviewed ? tr("Lihat ulasan terkirim", "View submitted review") : tr("Beri ulasan perjalanan", "Leave trip review")}
                  </button>
                ` : ""}
              </div>
            </article>
          `;
        }).join("") : `
          <div class="panel-card" style="text-align:center; padding:32px 20px;">
            <p style="font-size:15px; font-weight:500; margin-bottom:6px;">${tr("Belum ada perjalanan di kategori ini", "No trips in this tab yet")}</p>
            <p style="font-size:13px; color:var(--ink-secondary); margin-bottom:14px;">${tr("Mulai jelajahi destinasi dan pesan paket bersama pemandu lokal.", "Start exploring destinations and book a trip with local guides.")}</p>
            <button type="button" class="btn btn-primary btn-sm" data-nav="explore">${tr("Jelajahi paket", "Browse packages")}</button>
          </div>
        `}
      </div>
    `;
  }

  function bindTripsEvents() {
    document.querySelectorAll("[data-triptab]").forEach((b) => {
      b.addEventListener("click", () => { state.tripsTab = b.getAttribute("data-triptab"); render(); });
    });

    document.querySelectorAll("[data-checkin]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [code, stopId] = btn.getAttribute("data-checkin").split(":");
        const trip = state.trips.find((t) => t.bookingCode === code);
        if (!trip) return;
        const idx = trip.stops.findIndex((s) => s.id === stopId);
        if (idx === -1) return;

        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        trip.stops[idx].status = "confirmed";
        trip.stops[idx].checkedAt = `${hh}:${mm} WIB`;
        trip.stops[idx].note = "Kehadiran terverifikasi bersama pemandu lapangan";

        if (trip.stops[idx + 1] && trip.stops[idx + 1].status === "upcoming") {
          trip.stops[idx + 1].status = "ready";
          trip.stops[idx + 1].note = "Jendela check-in titik berikutnya telah dibuka";
        }
        state.user.points += 25;
        if (window.LokaraPixelFx) window.LokaraPixelFx.playCheckIn(btn);
        showToast(tr(`Check-In ${L(trip.stops[idx].name)} terkonfirmasi (+25 poin)`, `Checked in at ${L(trip.stops[idx].name)} (+25 pts)`));
        render();
      });
    });

    document.querySelectorAll("[data-trip-chat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const trip = state.trips.find((t) => t.bookingCode === btn.getAttribute("data-trip-chat"));
        if (trip) openChatForTrip(trip);
      });
    });

    document.querySelectorAll("[data-report-trip]").forEach((btn) => {
      btn.addEventListener("click", () => openReportMissedModal(btn.getAttribute("data-report-trip")));
    });

    document.querySelectorAll("[data-review-trip]").forEach((btn) => {
      btn.addEventListener("click", () => openReviewModal(btn.getAttribute("data-review-trip")));
    });
  }

  function openReportMissedModal(code) {
    const trip = state.trips.find((t) => t.bookingCode === code);
    if (!trip) return;
    openModal({
      title: tr("Laporkan destinasi terlewat", "Report missed destination"),
      bodyHtml: `
        <p style="font-size:13px; color:var(--ink-secondary); margin-bottom:14px;">
          ${tr(`Laporan terhubung langsung dengan tim CS real-time Lokara untuk verifikasi jadwal bersama ${esc(trip.providerName)} dan perlindungan dana peserta.`, `Reports connect directly with Lokara real-time support to verify the itinerary with ${esc(trip.providerName)} and protect your escrow payment.`)}
        </p>
        <div class="form-grid">
          <div class="field-group">
            <label class="field-label" for="rep-stop">${tr("Titik destinasi yang terkendala", "Affected itinerary stop")}</label>
            <select id="rep-stop" class="select-input">
              ${trip.stops.map((s) => `<option value="${esc(L(s.name))}">${esc(trLabel(s.day))} — ${esc(L(s.name))}</option>`).join("")}
            </select>
          </div>
          <div class="field-group">
            <label class="field-label" for="rep-reason">${tr("Kronologi singkat", "Brief summary")}</label>
            <textarea id="rep-reason" class="textarea-input" placeholder="${tr("Jelaskan kendala di lapangan, misalnya jadwal dipotong atau titik tidak dikunjungi", "Describe what happened on-site, e.g. cut schedule or skipped stop")}"></textarea>
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" id="rep-cancel">${tr("Batal", "Cancel")}</button>
        <button type="button" class="btn btn-primary" id="rep-submit">${tr("Kirim ke CS real-time", "Send to live support")}</button>
      `,
      onMount(body, footer) {
        $("#rep-cancel", footer).addEventListener("click", closeModal);
        $("#rep-submit", footer).addEventListener("click", () => {
          const stop = $("#rep-stop", body).value;
          const reason = $("#rep-reason", body).value.trim() || tr("Memerlukan verifikasi kunjungan titik itinerary", "Requires verification of itinerary stop");
          state.reports.push({ code, stop, reason, time: tr("Baru saja", "Just now") });
          closeModal();
          showToast(tr(`Tiket CS untuk ${stop} dibuat. Agen Lokara merespons < 5 menit`, `Support ticket created for ${stop}. Response < 5 mins`), "shield");
        });
      }
    });
  }

  function openReviewModal(code) {
    const trip = state.trips.find((t) => t.bookingCode === code);
    if (!trip) return;
    let chosenStars = 5;

    function drawReview() {
      openModal({
        title: tr("Beri ulasan perjalanan", "Rate & review trip"),
        bodyHtml: `
          <div class="summary-box" style="margin-bottom:14px;">
            <strong>${esc(L(trip.title))}</strong>
            <span style="font-size:13px; color:var(--ink-secondary);">${tr("Dipandu oleh", "Guided by")} ${esc(trip.providerName)} (${esc(trLabel(trip.providerType))})</span>
          </div>
          <div class="field-group" style="margin-bottom:14px;">
            <span class="field-label">${tr("Penilaian keseluruhan", "Overall rating")}</span>
            <div class="stars-picker">
              ${[1, 2, 3, 4, 5].map((n) => `
                <button type="button" class="star-btn ${n <= chosenStars ? "active" : ""}" data-star="${n}" aria-label="${n} ${tr("bintang", "stars")}">
                  ${ico("star", n <= chosenStars ? "ico-fill" : "")}
                </button>
              `).join("")}
            </div>
          </div>
          <div class="field-group">
            <label class="field-label" for="rev-text">${tr("Ceritakan pengalaman Anda", "Share your experience")}</label>
            <textarea id="rev-text" class="textarea-input" placeholder="${tr("Bagaimana ketepatan jadwal, komunikasi pemandu, dan kualitas destinasi?", "How were the punctuality, guide communication, and destination experience?")}"></textarea>
          </div>
        `,
        footerHtml: `
          <button type="button" class="btn btn-secondary" id="rev-cancel">${tr("Tutup", "Close")}</button>
          <button type="button" class="btn btn-primary" id="rev-send">${tr("Kirim ulasan", "Submit review")}</button>
        `,
        onMount(body, footer) {
          body.querySelectorAll("[data-star]").forEach((b) => b.addEventListener("click", () => {
            chosenStars = Number(b.getAttribute("data-star"));
            drawReview();
          }));
          $("#rev-cancel", footer).addEventListener("click", closeModal);
          $("#rev-send", footer).addEventListener("click", () => {
            const text = $("#rev-text", body).value.trim() || tr("Perjalanan rapi, pemandu komunikatif, dan seluruh titik check-in tercapai.", "Smooth trip, responsive guide, and every check-in stop completed.");
            const pkg = DATA.PACKAGES.find((p) => p.id === trip.packageId);
            if (pkg) {
              pkg.reviews.unshift({ author: state.user.name, date: "Baru saja", rating: chosenStars, provider: `${trip.providerName} (${trip.providerType})`, text });
              pkg.reviewsCount += 1;
            }
            trip.reviewed = true;
            const stamp = state.stamps.find((s) => s.id === "st3");
            if (stamp && !stamp.unlocked) {
              stamp.unlocked = true;
              state.user.points += stamp.points;
            }
            if (window.LokaraPixelFx) window.LokaraPixelFx.playStamp(footer);
            closeModal();
            showToast(tr("Ulasan diterbitkan dan lencana Pengulas Tepercaya terbuka", "Review published & Trusted Reviewer badge unlocked"), "award");
            render();
          });
        }
      });
    }
    drawReview();
  }

  // ==========================================================================
  // VIEW 3: KOMUNITAS (Forum with Visible Engagement Counts & Replies)
  // ==========================================================================
  function renderForumView() {
    const tags = ["Semua", "Budaya & Sejarah", "Gunung & Alam", "Pantai & Pulau", "Kuliner & Kopi", "Satwa & Petualangan", "Desa & Wellness", "Hidden Gem"];
    const posts = state.forumPosts.filter((p) => state.forumTag === "Semua" || p.tag === state.forumTag);

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title" style="font-size:26px;">${tr("Komunitas traveler", "Traveler community")}</h1>
          <p class="section-sub">${tr("Catatan lapangan, tips rute, dan ulasan nyata dari sesama penjelajah", "Field notes, route tips, and authentic reviews from fellow travelers")}</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="create-post-btn">${ico("plus", "ico-sm")}${tr("Buat cerita", "Share story")}</button>
      </div>

      <div class="chip-rail" style="margin-bottom:20px;">
        ${tags.map((tg) => `
          <button type="button" class="chip ${state.forumTag === tg ? "active" : ""}" data-ftag="${esc(tg)}">${esc(trLabel(tg))}</button>
        `).join("")}
      </div>

      <div class="forum-grid">
        ${posts.map((post) => {
          const isOpen = state.openComments.has(post.id);
          const init = post.author.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
          return `
            <article class="forum-card">
              <div class="forum-head">
                <div class="forum-author">
                  <div class="avatar-sm">${esc(init)}</div>
                  <div>
                    <div style="font-size:14px; font-weight:600;">${esc(post.author)} <span style="font-weight:400; color:var(--ink-muted)">${esc(post.handle)}</span></div>
                    <div style="font-size:12px; color:var(--ink-muted);">${esc(trLabel(post.role))} • ${esc(trLabel(post.time))}</div>
                  </div>
                </div>
                <span class="meta-chip">${esc(trLabel(post.tag))}</span>
              </div>
              <p class="forum-caption">${esc(L(post.caption))}</p>
              ${post.photo ? `<img class="forum-photo" src="${post.photo}" alt="${esc(L(post.location))}" />` : ""}
              <div class="forum-bar">
                <span style="display:inline-flex; align-items:center; gap:5px; font-size:13px; color:var(--ink-secondary);">
                  ${ico("mapPin", "ico-sm")}<span>${esc(L(post.location))}</span>
                </span>
                <div class="forum-actions tabular">
                  <button type="button" class="engage-btn ${post.liked ? "liked" : ""}" data-like-post="${post.id}">
                    ${ico("heart", post.liked ? "ico-sm ico-fill" : "ico-sm")}<span>${post.likes}</span>
                  </button>
                  <button type="button" class="engage-btn" data-toggle-comments="${post.id}">
                    ${ico("message", "ico-sm")}<span>${post.comments.length} ${tr("balasan", "replies")}</span>
                  </button>
                </div>
              </div>
              ${isOpen ? `
                <div class="comments-box">
                  ${post.comments.map((cm) => `
                    <div class="comment-item">
                      <div class="comment-meta"><strong>${esc(cm.author)}</strong><span>${esc(trLabel(cm.time))}</span></div>
                      <div>${esc(L(cm.text))}</div>
                    </div>
                  `).join("")}
                  <form class="reply-form" data-reply-form="${post.id}">
                    <input class="text-input" name="reply" placeholder="${tr("Tulis balasan Anda", "Write a reply")}" aria-label="${tr("Tulis balasan", "Write a reply")}" />
                    <button type="submit" class="btn btn-dark btn-sm">${tr("Kirim", "Send")}</button>
                  </form>
                </div>
              ` : ""}
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function bindForumEvents() {
    document.querySelectorAll("[data-ftag]").forEach((b) => {
      b.addEventListener("click", () => { state.forumTag = b.getAttribute("data-ftag"); render(); });
    });
    document.querySelectorAll("[data-like-post]").forEach((b) => {
      b.addEventListener("click", () => {
        const post = state.forumPosts.find((p) => p.id === b.getAttribute("data-like-post"));
        if (!post) return;
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        render();
      });
    });
    document.querySelectorAll("[data-toggle-comments]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-toggle-comments");
        if (state.openComments.has(id)) state.openComments.delete(id);
        else state.openComments.add(id);
        render();
      });
    });
    document.querySelectorAll("[data-reply-form]").forEach((f) => {
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        const id = f.getAttribute("data-reply-form");
        const text = f.elements.reply.value.trim();
        if (!text) return;
        const post = state.forumPosts.find((p) => p.id === id);
        if (post) {
          post.comments.push({ author: state.user.name, time: "Baru saja", text });
          render();
        }
      });
    });
    const createBtn = $("#create-post-btn");
    if (createBtn) createBtn.addEventListener("click", openCreatePostModal);
  }

  function openCreatePostModal() {
    let attachedPostPhoto = "";
    openModal({
      title: tr("Buat cerita perjalanan", "Share travel story"),
      bodyHtml: `
        <div class="form-grid">
          <div class="form-grid two-col">
            <div class="field-group">
              <label class="field-label" for="fp-loc">${tr("Lokasi destinasi", "Destination")}</label>
              <input id="fp-loc" class="text-input" placeholder="${tr("Contoh: Wayag, Raja Ampat", "Example: Wayag, Raja Ampat")}" />
            </div>
            <div class="field-group">
              <label class="field-label" for="fp-tag">${tr("Kategori", "Category")}</label>
              <select id="fp-tag" class="select-input">
                <option value="Hidden Gem">${tr("Hidden Gem", "Hidden Gems")}</option>
                <option value="Budaya & Sejarah">${tr("Budaya &amp; Sejarah", "Culture &amp; Heritage")}</option>
                <option value="Gunung & Alam">${tr("Gunung &amp; Alam", "Mountains &amp; Nature")}</option>
                <option value="Pantai & Pulau">${tr("Pantai &amp; Pulau", "Beaches &amp; Islands")}</option>
                <option value="Kuliner & Kopi">${tr("Kuliner &amp; Kopi", "Food &amp; Coffee")}</option>
                <option value="Satwa & Petualangan">${tr("Satwa &amp; Petualangan", "Wildlife &amp; Adventure")}</option>
                <option value="Desa & Wellness">${tr("Desa &amp; Wellness", "Villages &amp; Wellness")}</option>
              </select>
            </div>
          </div>
          <div class="field-group">
            <label class="field-label" for="fp-file">${tr("Lampirkan foto destinasi (opsional)", "Attach destination photo (optional)")}</label>
            <div class="photo-upload-box">
              <div class="photo-dropzone" id="fp-dropzone">
                <input id="fp-file" type="file" accept="image/*" aria-label="${tr("Lampirkan foto cerita", "Attach story photo")}" />
                <span style="color:var(--accent)">${ico("camera")}</span>
                <span class="photo-dropzone-title">${tr("Lampirkan foto dari HP / PC", "Attach photo from device")}</span>
                <span class="photo-dropzone-hint">${tr("JPG, PNG, WebP (maks 10 MB) • Jika kosong, foto otomatis disesuaikan kategori", "JPG, PNG, WebP (max 10 MB) • Auto-assigned by category if left empty")}</span>
              </div>
              <div class="photo-preview-card" id="fp-preview" style="display:none;">
                <img id="fp-preview-img" src="" alt="${tr("Pratinjau foto cerita", "Story photo preview")}" />
                <div class="photo-preview-bar">
                  <span class="photo-preview-name" id="fp-preview-name"></span>
                  <button type="button" class="btn btn-secondary btn-sm" id="fp-remove-photo">${tr("Hapus foto", "Remove")}</button>
                </div>
              </div>
            </div>
          </div>
          <div class="field-group">
            <label class="field-label" for="fp-cap">${tr("Cerita &amp; tips perjalanan", "Story &amp; route tips")}</label>
            <textarea id="fp-cap" class="textarea-input" placeholder="${tr("Bagikan kondisi jalur, rekomendasi jam kunjungan, atau kesan bersama pemandu lokal", "Share trail conditions, best visiting hours, or highlights with your local guide")}"></textarea>
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" id="fp-cancel">${tr("Batal", "Cancel")}</button>
        <button type="button" class="btn btn-primary" id="fp-publish">${tr("Terbitkan cerita", "Publish story")}</button>
      `,
      onMount(body, footer) {
        bindPhotoAttach(body, {
          inputSel: "#fp-file",
          dropSel: "#fp-dropzone",
          previewSel: "#fp-preview",
          previewImgSel: "#fp-preview-img",
          nameSel: "#fp-preview-name",
          removeSel: "#fp-remove-photo",
          onChange: (dataUrl) => { attachedPostPhoto = dataUrl; }
        });
        $("#fp-cancel", footer).addEventListener("click", closeModal);
        $("#fp-publish", footer).addEventListener("click", () => {
          const loc = $("#fp-loc", body).value.trim() || "Indonesia";
          const cap = $("#fp-cap", body).value.trim();
          if (!cap) { showToast(tr("Tuliskan cerita perjalanan terlebih dahulu", "Please write your story first"), "alert"); return; }
          const chosenTag = $("#fp-tag", body).value;
          const newPost = {
            id: "f-" + Date.now(),
            author: state.user.name,
            handle: state.user.handle,
            role: "Wisatawan",
            time: "Baru saja",
            location: loc,
            tag: chosenTag,
            caption: cap,
            photo: attachedPostPhoto || defaultForumPhoto(chosenTag),
            likes: 1,
            liked: true,
            comments: []
          };
          state.forumPosts.unshift(newPost);
          state.user.points += 15;
          closeModal();
          showToast(tr("Cerita diterbitkan di Komunitas (+15 poin)", "Story published to Community (+15 pts)"));
          render();
        });
      }
    });
  }

  // ==========================================================================
  // VIEW 4: PESAN (Unified Inbox + Group Chat + 1-Click Auto-Translate ID ↔ EN)
  // ==========================================================================
  function startChatWithProvider(kind, provId) {
    const entity = kind === "guide" ? DATA.GUIDES[provId] : DATA.AGENCIES[provId];
    if (!entity) return;
    const chatId = `c-${provId}`;
    let thread = state.chats.find((c) => c.id === chatId);
    if (!thread) {
      const buyerInit = state.user.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
      thread = {
        id: chatId,
        name: entity.name,
        subtitle: { id: `${entity.role} • ${typeof entity.city === "object" ? entity.city.id : entity.city}`, en: `${EN_DICT[entity.role] || entity.role} • ${typeof entity.city === "object" ? entity.city.en : entity.city}` },
        partnerName: { id: `${state.user.name} (Pembeli)`, en: `${state.user.name} (Buyer)` },
        partnerSubtitle: { id: `Tanya paket • ${state.user.city}`, en: `Package inquiry • ${state.user.city}` },
        partnerInitials: buyerInit,
        partnerBadge: "Pembeli",
        category: kind === "guide" ? "guide" : "agency",
        badge: kind === "guide" ? "Pemandu" : "Travel",
        avatar: entity.avatar || null,
        initials: entity.initials || entity.name.slice(0, 2).toUpperCase(),
        unread: 0,
        isInternational: false,
        roles: ["traveler", kind === "guide" ? "guide" : "provider"],
        messages: [
          { sender: entity.name, senderRole: kind === "guide" ? "guide" : "provider", mine: false, time: "Baru saja", text: { id: `Halo, terima kasih telah menghubungi ${entity.name}. Silakan sampaikan tanggal rencana atau pertanyaan rute yang ingin didiskusikan.`, en: `Hello, thanks for messaging ${entity.name}. Let me know your preferred travel dates or any route questions!` } }
        ]
      };
      state.chats.unshift(thread);
    }
    state.role = "traveler";
    state.tab = "chat";
    state.activeChatId = thread.id;
    state.mobileRoomOpen = true;
    thread.unread = 0;
    render();
  }

  function getChatMsgParts(m) {
    if (m && m.text && typeof m.text === "object") {
      return {
        original: m.text.id || m.text.en || "",
        translated: m.text.en || m.translated || ""
      };
    }
    return {
      original: String(m?.text || ""),
      translated: m?.translated || ""
    };
  }

  function renderChatView() {
    const role = state.role;
    const roleChats = getChatsForRole(role);
    const filterList = role === "traveler"
      ? [
          { id: "all", label: tr("Semua", "All") },
          { id: "group", label: tr("Grup tur", "Group trip") },
          { id: "guide", label: tr("Pemandu", "Guide") },
          { id: "agency", label: tr("Travel", "Agency") }
        ]
      : [
          { id: "all", label: tr("Semua", "All") },
          { id: "group", label: tr("Grup tur", "Group trips") },
          { id: "buyer", label: tr("Pembeli", "Buyers") }
        ];

    const filtered = roleChats.filter((c) => {
      if (state.chatFilter === "all") return true;
      if (role !== "traveler" && state.chatFilter === "buyer") {
        return c.category !== "group";
      }
      return c.category === state.chatFilter;
    });

    const active = filtered.find((c) => c.id === state.activeChatId) || filtered[0] || roleChats[0];
    if (active) {
      state.activeChatId = active.id;
      active.unread = 0;
    }
    const activeDisp = active ? getThreadDisplay(active, role) : null;

    const headTitle = role === "guide"
      ? tr("Pesan Peserta &amp; Grup Tur", "Guest &amp; Tour Group Inbox")
      : role === "provider"
      ? tr("Pesan Pembeli &amp; Grup Keberangkatan", "Buyer &amp; Departure Inbox")
      : tr("Pesan &amp; Grup tur", "Inbox &amp; Group chats");
    const headSub = role === "guide"
      ? tr("Balas pertanyaan calon peserta, koordinasi titik kumpul, dan kirim update jadwal tur", "Reply to travelers, share meeting points, and send live itinerary updates")
      : role === "provider"
      ? tr("Layani pertanyaan calon pembeli, permintaan khusus peserta, dan konfirmasi penjemputan", "Answer buyer inquiries, handle guest requests, and coordinate pickups")
      : tr("Komunikasi langsung dengan pemandu lokal, travel resmi, dan peserta internasional", "Direct messaging with local guides, licensed agencies, and international travelers");

    const quickReplies = role === "guide"
      ? [
          tr("Titik kumpul dibuka 15 menit sebelum jadwal ya, mohon hadir tepat waktu.", "Meeting point opens 15 mins before departure—please arrive on time."),
          tr("Jendela Check-In titik berikutnya sudah aktif di tab Perjalanan.", "The next Check-In stop window is now live in your Trips tab."),
          tr("Halo! Untuk jaket hangat dan air minum akan kita cek bersama saat briefing H-1.", "Hi! We will double-check warm layers and gear together during T-1 briefing.")
        ]
      : role === "provider"
      ? [
          tr("Siap! Diskon grup 10% aktif otomatis untuk minimal 5 peserta dalam 1 transaksi.", "Confirmed! Our 10% group discount applies automatically for 5+ guests."),
          tr("Permintaan menu vegetarian & penjemputan bandara sudah kami catat di manifest tim lapangan.", "Your vegetarian meal request and airport shuttle time are noted on our field manifest."),
          tr("Perlengkapan snorkeling, pelampung, dan air mineral sudah termasuk penuh dalam paket.", "Snorkeling gear, life vests, and drinking water are fully included in the package.")
        ]
      : [];

    return `
      <div class="section-head">
        <div>
          <h1 class="section-title" style="font-size:26px;">${headTitle}</h1>
          <p class="section-sub">${headSub}</p>
        </div>
        ${role === "guide" ? `<button type="button" class="btn btn-secondary btn-sm" data-guide-tab="dashboard">${ico("chevronLeft", "ico-sm")}${tr("Kembali ke Portal Guide", "Back to Guide Portal")}</button>` : ""}
        ${role === "provider" ? `<button type="button" class="btn btn-secondary btn-sm" data-prov-tab="dashboard">${ico("chevronLeft", "ico-sm")}${tr("Kembali ke Dashboard", "Back to Dashboard")}</button>` : ""}
      </div>

      <div class="chat-shell ${state.mobileRoomOpen ? "room-open" : ""}">
        <div class="chat-list-pane">
          <div class="chat-list-head">
            <div class="chip-rail">
              ${filterList.map((cf) => `
                <button type="button" class="chip ${state.chatFilter === cf.id ? "active" : ""}" data-cfilter="${cf.id}">${cf.label}</button>
              `).join("")}
            </div>
          </div>
          <div>
            ${filtered.map((c) => {
              const disp = getThreadDisplay(c, role);
              const last = c.messages[c.messages.length - 1];
              return `
                <button type="button" class="chat-thread-item ${active && active.id === c.id ? "active" : ""}" data-open-chat="${c.id}">
                  ${disp.avatar
                    ? `<img class="avatar" style="width:44px;height:44px" src="${disp.avatar}" alt="${esc(L(disp.name))}" />`
                    : `<div class="avatar-initials" style="width:44px;height:44px;font-size:13px">${esc(disp.initials)}</div>`
                  }
                  <div class="chat-item-body">
                    <div class="chat-item-top">
                      <span class="chat-item-name">${esc(L(disp.name))}</span>
                      <span class="meta-chip">${esc(trLabel(disp.badge))}</span>
                    </div>
                    <div class="chat-preview">${esc(last ? getChatMsgParts(last).original : L(disp.subtitle))}</div>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <div class="chat-room-pane">
          ${active && activeDisp ? `
            <div class="chat-room-head">
              <div class="chat-room-title">
                <button type="button" class="btn btn-secondary btn-sm chat-back-btn" id="chat-back-btn" aria-label="${tr("Kembali ke daftar pesan", "Back to threads")}">
                  ${ico("chevronLeft", "ico-sm")}
                </button>
                <div>
                  <div style="font-size:15px; font-weight:600;">${esc(L(activeDisp.name))}</div>
                  <div style="font-size:12px; color:var(--ink-secondary);">${esc(L(activeDisp.subtitle))}</div>
                </div>
              </div>
              <button type="button" class="chip ${state.autoTranslate ? "active" : ""}" id="toggle-translate-btn">
                ${ico("languages", "ico-sm")}<span>${tr("Terjemahan ID ↔ EN:", "ID ↔ EN Translate:")} ${state.autoTranslate ? tr("Aktif", "On") : tr("Mati", "Off")}</span>
              </button>
            </div>
            <div class="chat-messages" id="chat-messages-box">
              ${active.messages.map((m) => {
                const parts = getChatMsgParts(m);
                const mine = isMessageMine(m, role);
                return `
                  <div class="msg-bubble ${mine ? "mine" : ""}">
                    ${!mine ? `<div class="msg-sender">${esc(m.sender)}</div>` : ""}
                    <div>${esc(parts.original)}</div>
                    ${state.autoTranslate && parts.translated ? `<div class="msg-translated">${tr("Terjemahan:", "Translation:")} ${esc(parts.translated)}</div>` : ""}
                    <div class="msg-time tabular">${esc(trLabel(m.time))}</div>
                  </div>
                `;
              }).join("")}
            </div>
            ${quickReplies.length ? `
              <div class="chat-quick-replies" aria-label="${tr("Balasan cepat", "Quick replies")}">
                ${quickReplies.map((qr, idx) => `
                  <button type="button" class="chip" data-quick-reply="${idx}">${esc(qr.length > 44 ? qr.slice(0, 44) + "…" : qr)}</button>
                `).join("")}
              </div>
            ` : ""}
            <form class="chat-composer" id="chat-send-form">
              <input class="text-input" name="msg" placeholder="${tr(`Balas pesan ke ${esc(L(activeDisp.name))}`, `Reply to ${esc(L(activeDisp.name))}`)}" aria-label="${tr("Tulis pesan", "Write a message")}" />
              <button type="submit" class="btn btn-primary">${ico("send", "ico-sm")}<span>${tr("Kirim", "Send")}</span></button>
            </form>
          ` : ""}
        </div>
      </div>
    `;
  }

  function bindChatEvents() {
    document.querySelectorAll("[data-cfilter]").forEach((b) => {
      b.addEventListener("click", () => { state.chatFilter = b.getAttribute("data-cfilter"); render(); });
    });
    document.querySelectorAll("[data-open-chat]").forEach((b) => {
      b.addEventListener("click", () => {
        state.activeChatId = b.getAttribute("data-open-chat");
        state.mobileRoomOpen = true;
        render();
      });
    });
    const backBtn = $("#chat-back-btn");
    if (backBtn) backBtn.addEventListener("click", () => { state.mobileRoomOpen = false; render(); });
    const trBtn = $("#toggle-translate-btn");
    if (trBtn) trBtn.addEventListener("click", () => {
      state.autoTranslate = !state.autoTranslate;
      showToast(state.autoTranslate ? tr("Penerjemah otomatis ID ↔ EN diaktifkan", "ID ↔ EN auto-translate enabled") : tr("Penerjemah otomatis dimatikan", "Auto-translate disabled"), "languages");
      render();
    });
    const form = $("#chat-send-form");
    const quickTexts = state.role === "guide"
      ? [
          tr("Titik kumpul dibuka 15 menit sebelum jadwal ya, mohon hadir tepat waktu.", "Meeting point opens 15 mins before departure—please arrive on time."),
          tr("Jendela Check-In titik berikutnya sudah aktif di tab Perjalanan.", "The next Check-In stop window is now live in your Trips tab."),
          tr("Halo! Untuk jaket hangat dan air minum akan kita cek bersama saat briefing H-1.", "Hi! We will double-check warm layers and gear together during T-1 briefing.")
        ]
      : state.role === "provider"
      ? [
          tr("Siap! Diskon grup 10% aktif otomatis untuk minimal 5 peserta dalam 1 transaksi.", "Confirmed! Our 10% group discount applies automatically for 5+ guests."),
          tr("Permintaan menu vegetarian & penjemputan bandara sudah kami catat di manifest tim lapangan.", "Your vegetarian meal request and airport shuttle time are noted on our field manifest."),
          tr("Perlengkapan snorkeling, pelampung, dan air mineral sudah termasuk penuh dalam paket.", "Snorkeling gear, life vests, and drinking water are fully included in the package.")
        ]
      : [];
    document.querySelectorAll("[data-quick-reply]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = quickTexts[Number(btn.getAttribute("data-quick-reply"))];
        if (form && text) {
          form.elements.msg.value = text;
          form.elements.msg.focus();
        }
      });
    });
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const txt = form.elements.msg.value.trim();
        if (!txt) return;
        const active = state.chats.find((c) => c.id === state.activeChatId);
        if (!active) return;
        const now = new Date();
        const stamp = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        active.messages.push({
          sender: state.user.name,
          senderRole: state.role,
          mine: state.role === "traveler",
          time: stamp,
          text: txt,
          translated: state.lang === "en" ? `[Auto-ID] ${txt}` : `[Auto-EN] ${txt}`
        });
        render();
        const box = $("#chat-messages-box");
        if (box) box.scrollTop = box.scrollHeight;
      });
    }
  }

  // ==========================================================================
  // VIEW 5: PROFIL (Passport Stamps, Wishlist, Settings, Progressive Auth)
  // ==========================================================================
  function renderProfileView() {
    const savedPkgs = DATA.PACKAGES.filter((p) => state.wishlist.has(p.id));
    const initials = state.user.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

    return `
      <section class="profile-banner">
        <div class="profile-top">
          <div class="avatar-lg">${esc(initials)}</div>
          <div style="flex:1; min-width:0;">
            <h1 style="font-size:22px; font-weight:600; line-height:1.2;">${esc(state.user.signedIn ? state.user.name : tr("Pengguna Tamu", "Guest Mode"))}</h1>
            <div style="font-size:13px; color:var(--ink-secondary); margin-top:3px;">${esc(state.user.handle)} • ${esc(state.user.city)}</div>
            <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;" class="tabular">
              <span class="status-pill status-ready">${state.user.points} ${tr("poin jelajah", "travel points")}</span>
              <span class="meta-chip">${state.trips.length} ${tr("perjalanan", "trips")}</span>
              <span class="meta-chip">${savedPkgs.length} ${tr("tersimpan", "saved")}</span>
            </div>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" class="btn btn-secondary btn-sm" id="edit-profile-btn">${tr("Edit profil", "Edit profile")}</button>
          ${canSwitchGuideRole() ? `<button type="button" class="btn btn-ghost btn-sm" id="open-role-modal-btn">${tr("Ganti peran (Wisatawan / Guide)", "Switch role (Traveler / Guide)")}</button>` : ""}
        </div>
      </section>

      <section class="guide-cta-card" aria-label="${tr("Daftar jadi Tour Guide Lokal", "Become a Local Tour Guide")}">
        <div style="min-width:220px; flex:1;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
            <strong style="font-size:15px;">${tr("Ingin memandu wisatawan di kotamu?", "Want to guide travelers in your hometown?")}</strong>
            ${state.guideApplication.status === "pending"
              ? `<span class="status-pill status-warning">${tr("Ditinjau Admin", "Under Review")}</span>`
              : state.guideApplication.status === "verified"
              ? `<span class="status-pill status-confirmed">${tr("Guide Terverifikasi", "Verified Guide")}</span>`
              : `<span class="meta-chip">${tr("Terbuka untuk warga lokal", "Open to locals")}</span>`
            }
          </div>
          <p style="font-size:13px; color:var(--ink-secondary); line-height:1.45;">
            ${state.guideApplication.status === "pending"
              ? tr("Pendaftaran Tour Guide Anda sudah masuk ke antrian verifikasi Admin Lokara. Anda bisa mengecek status atau membuka Portal Guide.", "Your Tour Guide application is in the Lokara Admin review queue. You can check status or preview the Guide Portal.")
              : state.guideApplication.status === "verified"
              ? tr("Akun Anda sudah aktif sebagai Tour Guide Lokal terverifikasi. Kelola jadwal tur Anda langsung dari Portal Guide.", "Your account is active as a verified Local Tour Guide. Manage your open tour slots in the Guide Portal.")
              : tr("Bagikan budaya, kuliner, dan rute tersembunyi daerahmu bersama Lokara dengan jadwal fleksibel & pencairan honor otomatis.", "Share your region's culture, cuisine, and hidden trails on Lokara with flexible schedules & automatic payouts.")
            }
          </p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${state.guideApplication.status === "verified"
            ? `<button type="button" class="btn btn-primary btn-sm" data-role="guide">${ico("mapPin", "ico-sm")}${tr("Buka Portal Guide", "Open Guide Portal")}</button>`
            : `<button type="button" class="btn btn-primary btn-sm" data-action="register-guide">${ico("award", "ico-sm")}${state.guideApplication.status === "pending" ? tr("Lihat / Ubah Pendaftaran", "View / Edit Application") : tr("Daftar jadi Tour Guide", "Register as Tour Guide")}</button>`
          }
        </div>
      </section>

      <div class="segmented-tabs" role="tablist">
        <button type="button" class="seg-tab ${state.profileTab === "passport" ? "active" : ""}" data-ptab="passport">${tr("Paspor &amp; Lencana", "Passport &amp; Badges")}</button>
        <button type="button" class="seg-tab ${state.profileTab === "wishlist" ? "active" : ""}" data-ptab="wishlist">${tr("Tersimpan", "Saved")} (${savedPkgs.length})</button>
        <button type="button" class="seg-tab ${state.profileTab === "settings" ? "active" : ""}" data-ptab="settings">${tr("Pengaturan", "Settings")}</button>
      </div>

      ${state.profileTab === "passport" ? `
        <div class="section-head">
          <div>
            <h2 class="section-title">${tr("Lencana perjalanan Lokara", "Lokara travel badges")}</h2>
            <p class="section-sub">${tr("Kumpulkan cap perjalanan dari setiap check-in, kegiatan Sekitar, dan ulasan terverifikasi", "Collect travel badges from verified check-ins, Nearby meetups, and trip reviews")}</p>
          </div>
          <span class="status-pill status-ready tabular">${state.stamps.filter((s) => s.unlocked).length}/${state.stamps.length} ${tr("terbuka", "unlocked")}</span>
        </div>
        <div class="stamps-grid">
          ${state.stamps.map((st) => `
            <button type="button" class="stamp-card ${st.unlocked ? "" : "locked"}" data-stamp-id="${st.id}">
              <div>
                <div style="display:flex; align-items:center; gap:6px; font-weight:600; font-size:15px;">
                  <span style="color:${st.unlocked ? "var(--accent)" : "var(--ink-muted)"}">${ico(st.icon || "award", "ico-sm")}</span>
                  <span>${esc(L(st.title))}</span>
                </div>
                <p style="font-size:13px; color:var(--ink-secondary); margin-top:4px;">${esc(L(st.subtitle))}</p>
              </div>
              <span class="status-pill ${st.unlocked ? "status-confirmed" : "status-upcoming"} tabular">
                ${st.unlocked ? `+${st.points} pt` : `${st.points} pt`}
              </span>
            </button>
          `).join("")}
        </div>

        <section class="rewards-section" id="rewards-store-sec">
          <div class="section-head">
            <div>
              <h2 class="section-title">${tr("Tukar poin jadi hadiah", "Redeem points for rewards")}</h2>
              <p class="section-sub">${tr("Tukarkan poin jelajah dari lencana aktif menjadi voucher potongan paket, kopi lokal, hingga merchandise resmi", "Spend your travel points on tour discounts, local coffee vouchers, seat upgrades, and gear")}</p>
            </div>
            <span class="status-pill status-confirmed tabular" id="rewards-balance-pill">${state.user.points} ${tr("poin tersedia", "pts available")}</span>
          </div>

          <div class="rewards-grid">
            ${(DATA.REWARD_ITEMS || []).map((rw) => {
              const canAfford = state.user.points >= rw.points;
              const shortage = rw.points - state.user.points;
              return `
                <article class="reward-card">
                  <div>
                    <div class="reward-top">
                      <div class="reward-ico">${ico(rw.icon || "award")}</div>
                      <span class="meta-chip tabular">${rw.points} ${tr("poin", "pts")}</span>
                    </div>
                    <h3 class="reward-title" style="margin-top:10px;">${esc(L(rw.title))}</h3>
                    <p class="reward-desc">${esc(L(rw.desc))}</p>
                  </div>
                  <div class="reward-foot tabular">
                    <span class="reward-cost">${canAfford ? tr("Siap ditukar", "Ready to redeem") : tr(`Kurang ${shortage} poin`, `Need ${shortage} more pts`)}</span>
                    <button type="button" class="btn ${canAfford ? "btn-primary" : "btn-secondary"} btn-sm" data-redeem-reward="${rw.id}" ${canAfford ? "" : "disabled"}>
                      ${tr("Tukar poin", "Redeem")}
                    </button>
                  </div>
                </article>
              `;
            }).join("")}
          </div>

          ${state.redeemedRewards.length ? `
            <div class="voucher-box" id="my-vouchers-box">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                <strong style="font-size:15px;">${tr("Hadiah &amp; Voucher Saya", "My Redeemed Rewards &amp; Vouchers")}</strong>
                <span class="meta-chip tabular">${state.redeemedRewards.length} ${tr("voucher aktif", "active")}</span>
              </div>
              ${state.redeemedRewards.map((v) => `
                <div class="voucher-item">
                  <div>
                    <div style="font-size:14px; font-weight:600;">${esc(L(v.title))}</div>
                    <div style="font-size:12px; color:var(--ink-secondary);">${tr("Ditukar", "Redeemed")} ${esc(trLabel(v.redeemedAt))} • -${v.points} ${tr("poin", "pts")}</div>
                  </div>
                  <span class="voucher-code tabular">${ico("ticket", "ico-sm")}<span>${esc(v.code)}</span></span>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </section>
      ` : ""}

      ${state.profileTab === "wishlist" ? `
        ${savedPkgs.length ? `
          <div class="cards-grid">${savedPkgs.map(renderPackageCard).join("")}</div>
        ` : `
          <div class="panel-card" style="text-align:center; padding:32px 20px;">
            <p style="font-size:15px; font-weight:500; margin-bottom:6px;">${tr("Belum ada paket yang disimpan", "No saved packages yet")}</p>
            <p style="font-size:13px; color:var(--ink-secondary); margin-bottom:14px;">${tr("Tekan ikon simpan pada kartu paket di Jelajah untuk membandingkan destinasi pilihan Anda.", "Tap the bookmark icon on any package in Explore to compare your favorites.")}</p>
            <button type="button" class="btn btn-primary btn-sm" data-nav="explore">${tr("Jelajahi paket", "Browse packages")}</button>
          </div>
        `}
      ` : ""}

      ${state.profileTab === "settings" ? `
        <div class="settings-list">
          <button type="button" class="settings-row" id="set-edit-prof">
            <span class="settings-row-left">${ico("user")}<span>${tr("Edit profil &amp; preferensi wisata", "Edit profile &amp; travel preferences")}</span></span>
            ${ico("chevronRight", "ico-sm")}
          </button>
          <button type="button" class="settings-row" id="set-reg-guide">
            <span class="settings-row-left">${ico("award")}<span>${tr("Daftar jadi Tour Guide Lokal", "Register as a Local Tour Guide")}</span></span>
            ${ico("chevronRight", "ico-sm")}
          </button>
          <button type="button" class="settings-row" id="set-help-faq">
            <span class="settings-row-left">${ico("helpCircle")}<span>${tr("Pusat bantuan, CS real-time &amp; FAQ", "Help center, live support &amp; FAQ")}</span></span>
            ${ico("chevronRight", "ico-sm")}
          </button>
          <button type="button" class="settings-row" id="set-logout" style="color:var(--danger);">
            <span class="settings-row-left" style="color:var(--danger);">${ico("logOut")}<span>${tr("Keluar / Ganti akun", "Sign out / Switch account")}</span></span>
            ${ico("chevronRight", "ico-sm")}
          </button>
        </div>
      ` : ""}
    `;
  }

  function bindProfileEvents() {
    document.querySelectorAll("[data-ptab]").forEach((b) => {
      b.addEventListener("click", () => { state.profileTab = b.getAttribute("data-ptab"); render(); });
    });
    document.querySelectorAll("[data-stamp-id]").forEach((b) => {
      b.addEventListener("click", () => {
        const st = state.stamps.find((x) => x.id === b.getAttribute("data-stamp-id"));
        if (st && st.unlocked) {
          if (window.LokaraPixelFx) window.LokaraPixelFx.playStamp(b);
          showToast(tr(`Lencana "${L(st.title)}" aktif (+${st.points} poin jelajah)`, `Badge "${L(st.title)}" active (+${st.points} pts)`), "award");
        } else if (st) {
          showToast(tr(`Selesaikan: ${L(st.subtitle)} (+${st.points} pt)`, `To unlock: ${L(st.subtitle)} (+${st.points} pts)`), "award");
        }
      });
    });
    document.querySelectorAll("[data-redeem-reward]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rw = (DATA.REWARD_ITEMS || []).find((r) => r.id === btn.getAttribute("data-redeem-reward"));
        if (!rw) return;
        openRedeemRewardModal(rw);
      });
    });
    document.querySelectorAll("[data-open-pkg]").forEach((el) => {
      el.addEventListener("click", () => openPackageDetailModal(el.getAttribute("data-open-pkg")));
    });
    document.querySelectorAll("[data-toggle-save]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.getAttribute("data-toggle-save");
        state.wishlist.delete(id);
        persistWishlist();
        showToast(tr("Dihapus dari daftar tersimpan", "Removed from saved"), "bookmark");
        render();
      });
    });

    if ($("#edit-profile-btn")) $("#edit-profile-btn").addEventListener("click", openEditProfileModal);
    if ($("#set-edit-prof")) $("#set-edit-prof").addEventListener("click", openEditProfileModal);
    if ($("#open-role-modal-btn")) $("#open-role-modal-btn").addEventListener("click", openRoleSwitcherModal);
    if ($("#set-reg-guide")) $("#set-reg-guide").addEventListener("click", openRegisterGuideModal);
    if ($("#set-help-faq")) $("#set-help-faq").addEventListener("click", openHelpFaqModal);
    if ($("#set-logout")) $("#set-logout").addEventListener("click", logoutToAuthGate);
  }

  function openRedeemRewardModal(rw) {
    if (state.user.points < rw.points) {
      showToast(tr("Poin jelajah belum cukup untuk hadiah ini", "Not enough travel points for this reward"), "alert");
      return;
    }
    const afterPts = state.user.points - rw.points;
    openModal({
      title: tr("Konfirmasi tukar poin", "Confirm points redemption"),
      bodyHtml: `
        <div class="summary-box" style="margin-bottom:14px;">
          <strong style="font-size:15px;">${esc(L(rw.title))}</strong>
          <p style="font-size:13px; color:var(--ink-secondary); margin-top:4px;">${esc(L(rw.desc))}</p>
        </div>
        <div class="summary-box tabular">
          <div class="summary-line"><span>${tr("Poin Anda saat ini", "Current points")}</span><strong>${state.user.points} pt</strong></div>
          <div class="summary-line"><span>${tr("Biaya penukaran", "Redemption cost")}</span><strong style="color:var(--accent-ink)">-${rw.points} pt</strong></div>
          <div class="summary-line"><span>${tr("Sisa poin setelah tukar", "Remaining points")}</span><strong>${afterPts} pt</strong></div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" id="rw-cancel">${tr("Batal", "Cancel")}</button>
        <button type="button" class="btn btn-primary" id="rw-confirm">${ico("award", "ico-sm")}${tr("Tukar sekarang", "Redeem now")}</button>
      `,
      onMount(_, footer) {
        $("#rw-cancel", footer).addEventListener("click", closeModal);
        $("#rw-confirm", footer).addEventListener("click", () => {
          state.user.points = Math.max(0, state.user.points - rw.points);
          const randNum = Math.floor(1000 + Math.random() * 9000);
          const code = `${rw.codePrefix}-${randNum}`;
          state.redeemedRewards.unshift({
            id: "v-" + Date.now(),
            title: rw.title,
            points: rw.points,
            code,
            redeemedAt: "Baru saja"
          });
          if (window.LokaraPixelFx) window.LokaraPixelFx.playStamp(footer);
          closeModal();
          showToast(tr(`Berhasil ditukar! Kode voucher ${code} tersimpan di Profil`, `Redeemed! Voucher ${code} saved to your Profile`), "award");
          render();
        });
      }
    });
  }

  function openRegisterGuideModal() {
    let attachedCert = state.guideApplication.docName || "";
    openModal({
      title: tr("Daftar jadi Tour Guide Lokal Lokara", "Apply to become a Local Tour Guide"),
      bodyHtml: `
        <p style="font-size:13px; color:var(--ink-secondary); margin-bottom:14px;">
          ${tr("Lengkapi profil pemandu lokal Anda. Tim Admin Lokara akan meninjau dokumen dan mengaktifkan akses Portal Tour Guide maksimal dalam 2 jam.", "Complete your local guide profile. Lokara Admin reviews applications and activates Guide Portal access within 2 hours.")}
        </p>
        <div class="form-grid">
          <div class="form-grid two-col">
            <div class="field-group">
              <label class="field-label" for="rg-name">${tr("Nama lengkap", "Full name")}</label>
              <input id="rg-name" class="text-input" value="${esc(state.user.name)}" />
            </div>
            <div class="field-group">
              <label class="field-label" for="rg-city">${tr("Kota / wilayah pemanduan", "Guiding city / region")}</label>
              <input id="rg-city" class="text-input" value="${esc(state.guideApplication.city || state.user.city)}" placeholder="${tr("Contoh: Bandung & Garut", "Example: Bandung & Garut")}" />
            </div>
          </div>
          <div class="form-grid two-col">
            <div class="field-group">
              <label class="field-label" for="rg-lang">${tr("Bahasa yang dikuasai", "Languages spoken")}</label>
              <input id="rg-lang" class="text-input" value="${esc(state.guideApplication.languages || "Indonesia, English")}" placeholder="Indonesia, English, Sunda" />
            </div>
            <div class="field-group">
              <label class="field-label" for="rg-spec">${tr("Keahlian utama", "Primary specialty")}</label>
              <select id="rg-spec" class="select-input">
                <option value="Budaya & Sejarah">${tr("Budaya &amp; Sejarah", "Culture &amp; Heritage")}</option>
                <option value="Gunung & Alam">${tr("Gunung &amp; Alam", "Mountains &amp; Nature")}</option>
                <option value="Pantai & Pulau">${tr("Pantai &amp; Pulau", "Beaches &amp; Islands")}</option>
                <option value="Kuliner & Kopi">${tr("Kuliner &amp; Kopi", "Food &amp; Coffee")}</option>
                <option value="Desa & Wellness">${tr("Desa &amp; Wellness", "Villages &amp; Wellness")}</option>
              </select>
            </div>
          </div>
          <div class="field-group">
            <label class="field-label" for="rg-doc">${tr("Sertifikasi HPI / Portofolio (opsional)", "HPI License / Portfolio (optional)")}</label>
            <div class="photo-dropzone" style="padding:12px;">
              <input id="rg-doc" type="file" accept="image/*,.pdf" aria-label="${tr("Unggah sertifikasi HPI", "Upload HPI license")}" />
              <span style="color:var(--accent)">${ico("camera", "ico-sm")}</span>
              <span class="photo-dropzone-title" id="rg-doc-name">${attachedCert ? `${tr("Terlampir:", "Attached:")} ${esc(attachedCert)}` : tr("Lampirkan kartu HPI / portofolio dari HP atau PC", "Attach HPI card / portfolio from device")}</span>
              <span class="photo-dropzone-hint">JPG, PNG, PDF</span>
            </div>
          </div>
          <div class="field-group">
            <label class="field-label" for="rg-bio">${tr("Pengalaman singkat memandu", "Short guiding bio")}</label>
            <textarea id="rg-bio" class="textarea-input" placeholder="${tr("Ceritakan rute favorit, pengalaman lapangan, atau keunikan budaya lokal yang biasa Anda kenalkan", "Share your favorite routes, field experience, or local heritage stories")}"></textarea>
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" id="rg-cancel">${tr("Batal", "Cancel")}</button>
        <button type="button" class="btn btn-primary" id="rg-submit">${tr("Kirim pendaftaran Guide", "Submit Guide Application")}</button>
      `,
      onMount(body, footer) {
        if (state.guideApplication.bio) $("#rg-bio", body).value = state.guideApplication.bio;
        $("#rg-doc", body).addEventListener("change", (e) => {
          const f = e.target.files?.[0];
          if (f) {
            attachedCert = f.name;
            $("#rg-doc-name", body).textContent = `${tr("Terlampir:", "Attached:")} ${f.name}`;
          }
        });
        $("#rg-cancel", footer).addEventListener("click", closeModal);
        $("#rg-submit", footer).addEventListener("click", () => {
          const name = $("#rg-name", body).value.trim() || state.user.name;
          const city = $("#rg-city", body).value.trim() || state.user.city;
          const langs = $("#rg-lang", body).value.trim() || "Indonesia, English";
          const spec = $("#rg-spec", body).value;
          const bio = $("#rg-bio", body).value.trim() || tr("Siap mendampingi wisatawan lokal maupun mancanegara dengan ritme santai.", "Ready to host domestic and international travelers at an authentic local pace.");

          state.guideApplication = { status: "pending", submittedByUser: true, city, languages: langs, bio, docName: attachedCert };
          const qid = "aq-guide-" + Date.now();
          state.adminQueue = state.adminQueue.filter((q) => !String(q.id).startsWith("aq-guide-user"));
          state.adminQueue.unshift({
            id: "aq-guide-user",
            type: "Tour Guide Lokal",
            name,
            owner: { id: `Pendaftaran Guide • ${city}`, en: `Guide Application • ${city}` },
            location: city,
            submittedAt: "Baru saja",
            priority: "Tinggi",
            status: "pending",
            isCurrentUserGuide: true,
            note: `${trLabel(spec)} • ${langs}${attachedCert ? ` • ${attachedCert}` : ""} — ${bio}`
          });
          if (window.LokaraPixelFx) window.LokaraPixelFx.playStamp(footer);
          closeModal();
          showToast(tr("Pendaftaran Tour Guide terkirim ke antrian verifikasi Admin!", "Tour Guide application submitted to Admin review queue!"), "award");
          render();
        });
      }
    });
  }

  function openEditProfileModal() {
    openModal({
      title: tr("Edit profil", "Edit profile"),
      bodyHtml: `
        <div class="form-grid">
          <div class="field-group">
            <label class="field-label" for="ep-name">${tr("Nama lengkap", "Full name")}</label>
            <input id="ep-name" class="text-input" value="${esc(state.user.name)}" />
          </div>
          <div class="field-group">
            <label class="field-label" for="ep-city">${tr("Kota domisili", "Home city")}</label>
            <input id="ep-city" class="text-input" value="${esc(state.user.city)}" />
          </div>
          <div class="field-group">
            <label class="field-label" for="ep-email">${tr("Email", "Email")}</label>
            <input id="ep-email" class="text-input" type="email" value="${esc(state.user.email)}" />
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" id="ep-cancel">${tr("Batal", "Cancel")}</button>
        <button type="button" class="btn btn-primary" id="ep-save">${tr("Simpan perubahan", "Save changes")}</button>
      `,
      onMount(body, footer) {
        $("#ep-cancel", footer).addEventListener("click", closeModal);
        $("#ep-save", footer).addEventListener("click", () => {
          state.user.name = $("#ep-name", body).value.trim() || state.user.name;
          state.user.city = $("#ep-city", body).value.trim() || state.user.city;
          state.user.email = $("#ep-email", body).value.trim() || state.user.email;
          closeModal();
          showToast(tr("Profil berhasil diperbarui", "Profile updated"));
          render();
        });
      }
    });
  }

  function openAuthModal() {
    openModal({
      title: tr("Masuk atau daftar akun Lokara", "Sign in or join Lokara"),
      bodyHtml: `
        <p style="font-size:13px; color:var(--ink-secondary); margin-bottom:14px;">
          ${tr("Pendaftaran cukup menggunakan Email atau nomor WhatsApp. Data identitas seperti NIK tidak diminta saat daftar demi menjaga privasi Anda.", "Sign up with just an Email or WhatsApp number. Government IDs are never required on sign-up to protect your privacy.")}
        </p>
        <div class="form-grid">
          <div class="field-group">
            <label class="field-label" for="au-name">${tr("Nama panggilan", "Display name")}</label>
            <input id="au-name" class="text-input" value="${esc(state.user.name)}" />
          </div>
          <div class="field-group">
            <label class="field-label" for="au-contact">${tr("Email atau nomor HP", "Email or phone number")}</label>
            <input id="au-contact" class="text-input" value="${esc(state.user.email)}" />
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" id="au-guest">${tr("Lanjut sebagai tamu", "Continue as guest")}</button>
        <button type="button" class="btn btn-primary" id="au-submit">${tr("Masuk akun", "Sign in")}</button>
      `,
      onMount(body, footer) {
        $("#au-guest", footer).addEventListener("click", () => {
          state.user.signedIn = false;
          closeModal();
          showToast(tr("Mode Tamu aktif — Anda bebas menjelajah seluruh paket", "Guest Mode active — browse all packages freely"));
          render();
        });
        $("#au-submit", footer).addEventListener("click", () => {
          state.user.name = $("#au-name", body).value.trim() || "Bagas Prakoso";
          state.user.email = $("#au-contact", body).value.trim() || state.user.email;
          state.user.signedIn = true;
          closeModal();
          showToast(tr(`Masuk sebagai ${state.user.name}`, `Signed in as ${state.user.name}`));
          render();
        });
      }
    });
  }

  function openHelpFaqModal() {
    openModal({
      title: tr("Pusat bantuan & FAQ Lokara", "Lokara Help Center & FAQ"),
      bodyHtml: `
        <div class="list-stack">
          <div class="summary-box">
            <strong>${tr("Kapan saya harus melakukan Check-In?", "When do I perform a Check-In?")}</strong>
            <p style="font-size:13px; color:var(--ink-secondary);">${tr("Jendela Check-In otomatis terbuka saat pemandu tiba di titik temu sesuai jam itinerary. Anda juga dapat menekan tombol Check-In di tab Perjalanan.", "Check-In opens automatically when your guide reaches the scheduled meeting point. You can also tap Check-In inside the Trips tab.")}</p>
          </div>
          <div class="summary-box">
            <strong>${tr("Apa beda Tour Guide Lokal dan Tour &amp; Travel Resmi?", "What is the difference between a Local Guide and an Official Agency?")}</strong>
            <p style="font-size:13px; color:var(--ink-secondary);">${tr("Tour Guide Lokal cocok bagi wisatawan yang menginginkan ritme santai, homestay desa, dan pengalaman budaya mendalam. Tour &amp; Travel Resmi mencakup armada ber-AC, hotel, dan jadwal terstruktur.", "Local Tour Guides offer relaxed pacing, village homestays, and deep cultural immersion. Official Tour &amp; Travel agencies provide AC transport, hotels, and fixed itineraries.")}</p>
          </div>
          <div class="summary-box">
            <strong>${tr("Bagaimana jika ada destinasi yang terlewat?", "What if an itinerary destination is skipped?")}</strong>
            <p style="font-size:13px; color:var(--ink-secondary);">${tr("Gunakan tombol Laporkan destinasi terlewat di tab Perjalanan. Dana escrow peserta terlindungi hingga tim CS real-time Lokara menyelesaikan verifikasi.", "Tap Report missed stop in the Trips tab. Your escrow funds remain protected until Lokara live support completes verification.")}</p>
          </div>
        </div>
      `
    });
  }

  // ==========================================================================
  // MULTI-ROLE WORKSPACE: TOUR GUIDE
  // ==========================================================================
  function renderGuideWorkspace() {
    const enrolledCount = state.guideTours.filter((g) => g.enrolled).length;
    return `
      <div class="section-head">
        <div>
          <h1 class="section-title" style="font-size:26px;">${tr("Portal Tour Guide", "Tour Guide Portal")} — ${esc(state.user.name)}</h1>
          <p class="section-sub">${tr("Kelola jadwal pemanduan fleksibel, status verifikasi, dan template itinerary", "Manage flexible guiding schedules, verification status, and itinerary templates")}</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" data-guide-tab="chat">${ico("message", "ico-sm")}${tr("Pesan Peserta", "Guest Inbox")}${unreadChatCount("guide") ? ` (${unreadChatCount("guide")})` : ""}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-role="traveler">${tr("Kembali ke Wisatawan", "Switch to Traveler")}</button>
        </div>
      </div>

      ${state.guideRevisionNotices.length ? `
        <div class="list-stack" style="margin-bottom:20px;">
          ${state.guideRevisionNotices.map((rev) => `
            <div class="revision-box">
              <div class="revision-box-body">
                <span class="revision-box-title">${ico("alert", "ico-sm")}${tr(`Permintaan revisi dari Admin — ${esc(L(rev.name))}`, `Revision requested by Admin — ${esc(L(rev.name))}`)}</span>
                <p class="revision-box-text">${esc(rev.reason)}</p>
              </div>
              <div class="revision-box-action">
                <button type="button" class="btn btn-secondary btn-sm" data-resubmit-guide="${rev.id}">${tr("Revisi &amp; ajukan ulang", "Edit &amp; resubmit")}</button>
              </div>
            </div>
          `).join("")}
        </div>
      ` : ""}

      <div class="stats-row tabular" id="guide-stats-sec">
        <div class="stat-card">
          <div class="stat-label">${tr("Status pendaftaran guide", "Guide verification status")}</div>
          <div class="stat-figure" style="font-size:22px; color:${state.guideApplication.status === "pending" ? "var(--warning)" : "var(--positive)"};">${state.guideApplication.status === "pending" ? tr("Ditinjau Admin", "Under Review") : tr("Terverifikasi", "Verified")}</div>
          <div class="stat-delta">${state.guideApplication.status === "pending" ? tr("Menunggu persetujuan tim Admin", "Awaiting Admin team review") : tr("Dokumen HPI aktif hingga 2027", "HPI license valid through 2027")}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">${tr("Jadwal diambil bulan ini", "Tours claimed this month")}</div>
          <div class="stat-figure">${enrolledCount} ${tr("tur", enrolledCount === 1 ? "tour" : "tours")}</div>
          <div class="stat-delta">${tr("Prioritas jadwal aktif (★ 4.88)", "Active priority schedule (★ 4.88)")}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">${tr("Estimasi pendapatan", "Estimated earnings")}</div>
          <div class="stat-figure">${formatIDR(state.guideTours.filter((x) => x.enrolled).reduce((a, b) => a + b.fee, 0))}</div>
          <div class="stat-delta">${tr("Cair otomatis setelah check-in", "Auto-disbursed after trip check-in")}</div>
        </div>
      </div>

      <div class="section-head" id="guide-tours-sec">
        <div>
          <h2 class="section-title">${tr("Tur tersedia untuk diambil (rentang tanggal jelas)", "Open tours to claim (clear date ranges)")}</h2>
          <p class="section-sub">${tr("Pilih jadwal sesuai ketersediaan Anda tanpa bentrok waktu", "Pick schedules that fit your availability with zero overlap")}</p>
        </div>
      </div>

      <div class="list-stack" style="margin-bottom:24px;">
        ${state.guideTours.map((gt) => `
          <div class="ops-row">
            <div class="ops-row-head">
              <div>
                <div style="font-size:15px; font-weight:600;">${esc(L(gt.title))}</div>
                <div style="font-size:13px; color:var(--ink-secondary); margin-top:3px;" class="tabular">
                  ${esc(L(gt.location))} • ${tr("Rentang:", "Dates:")} <strong>${esc(trLabel(gt.dateRange))}</strong> (${esc(trLabel(gt.duration))})
                </div>
              </div>
              <span class="status-pill ${gt.enrolled ? "status-confirmed" : "status-upcoming"}">${gt.enrolled ? tr("Terjadwal di Anda", "Assigned to you") : tr("Slot terbuka", "Open slot")}</span>
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;" class="tabular">
              <span style="font-size:13px; color:var(--ink-muted);">${tr("Peserta terdaftar:", "Booked travelers:")} ${gt.paxBooked}/${gt.paxMax} ${tr("orang", "pax")} • ${tr("Honor:", "Payout:")} <strong style="color:var(--ink-primary)">${formatIDR(gt.fee)}</strong></span>
              <button type="button" class="btn ${gt.enrolled ? "btn-secondary" : "btn-primary"} btn-sm" data-enroll-guide="${gt.id}">
                ${gt.enrolled ? tr("Batalkan jadwal", "Release slot") : tr("Ambil jadwal ini", "Claim this tour")}
              </button>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="panel-card" id="guide-template-sec">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
          <div>
            <h2 class="section-title" style="font-size:17px;">${tr("Template itinerary cepat", "Quick itinerary template")}</h2>
            <p class="section-sub">${tr("Kirim ringkasan jadwal ke grup chat peserta dalam satu klik", "Send a schedule summary to the group chat in one tap")}</p>
          </div>
          <button type="button" class="btn btn-dark btn-sm" id="send-template-btn">${tr("Kirim ke Grup Kawah Ijen", "Send to Kawah Ijen Group")}</button>
        </div>
        <div class="summary-box" style="font-size:13px; color:var(--ink-secondary);">
          ${tr("Hari 1: 11:00 Desa Kemiren & Kopi Osing → 19:00 Istirahat Licin. Hari 2: 01:00 Check-In Paltuding → 03:30 Api Biru Kawah Ijen → 06:00 Fajar Danau Toska.", "Day 1: 11:00 Kemiren Village & Osing Coffee → 19:00 Rest in Licin. Day 2: 01:00 Paltuding Check-In → 03:30 Kawah Ijen Blue Fire → 06:00 Crater Lake Sunrise.")}
        </div>
      </div>
    `;
  }

  function bindGuideEvents() {
    document.querySelectorAll("[data-enroll-guide]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const gt = state.guideTours.find((x) => x.id === btn.getAttribute("data-enroll-guide"));
        if (!gt) return;
        gt.enrolled = !gt.enrolled;
        if (gt.enrolled) {
          openModal({
            title: tr("Jadwal pemanduan dikonfirmasi", "Guiding schedule confirmed"),
            bodyHtml: `
              <p style="font-size:14px; color:var(--ink-secondary); margin-bottom:12px;">
                ${tr(`Anda terdaftar sebagai Tour Guide Lokal untuk <strong>${esc(L(gt.title))}</strong> pada <strong>${esc(trLabel(gt.dateRange))}</strong>. Pengingat H-1 otomatis aktif.`, `You are assigned as Local Tour Guide for <strong>${esc(L(gt.title))}</strong> on <strong>${esc(trLabel(gt.dateRange))}</strong>. T-1 day reminders are enabled.`)}
              </p>
              <div class="summary-box tabular">
                <div class="summary-line"><span>${tr("Lokasi", "Location")}</span><span>${esc(L(gt.location))}</span></div>
                <div class="summary-line"><span>${tr("Peserta saat ini", "Current guests")}</span><span>${gt.paxBooked} / ${gt.paxMax} ${tr("orang", "pax")}</span></div>
                <div class="summary-line"><span>${tr("Honor pemanduan", "Guide fee")}</span><strong>${formatIDR(gt.fee)}</strong></div>
              </div>
            `,
            footerHtml: `<button type="button" class="btn btn-primary btn-full" id="gt-ok-btn">${tr("Selesai &amp; tutup", "Done &amp; close")}</button>`,
            onMount(_, footer) {
              $("#gt-ok-btn", footer).addEventListener("click", closeModal);
            }
          });
        } else {
          showToast(tr(`Jadwal ${L(gt.title)} dilepaskan`, `Released schedule for ${L(gt.title)}`));
        }
        render();
      });
    });

    document.querySelectorAll("[data-resubmit-guide]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-resubmit-guide");
        const rev = state.guideRevisionNotices.find((r) => r.id === qid);
        if (rev) openGuideRevisionModal(rev);
      });
    });

    const tmplBtn = $("#send-template-btn");
    if (tmplBtn) {
      tmplBtn.addEventListener("click", () => {
        const grp = state.chats.find((c) => c.id === "c-group-ijen");
        if (grp) {
          grp.messages.push({
            sender: tr("Raisa Larasati (Template Itinerary)", "Raisa Larasati (Itinerary Template)"),
            senderRole: "guide",
            mine: false,
            time: "Baru saja",
            text: { id: "Ringkasan jadwal: 11:00 Desa Kemiren → 01:00 Pos Paltuding → 03:30 Api Biru Kawah Ijen → 06:00 Fajar Danau Toska.", en: "Schedule summary: 11:00 Kemiren Village → 01:00 Paltuding Post → 03:30 Kawah Ijen Blue Fire → 06:00 Turquoise Crater Sunrise." }
          });
          grp.unread += 1;
        }
        showToast(tr("Template itinerary dikirim ke Grup Kawah Ijen", "Itinerary template sent to Kawah Ijen Group"), "send");
      });
    }
  }

  function openGuideRevisionModal(rev) {
    let attachedDocName = "";
    openModal({
      title: tr("Perbaiki & ajukan ulang verifikasi guide", "Edit & resubmit guide verification"),
      bodyHtml: `
        <div class="revision-box" style="margin-bottom:14px;">
          <div class="revision-box-body">
            <span class="revision-box-title">${ico("alert", "ico-sm")}${tr("Catatan revisi dari Admin", "Revision note from Admin")}</span>
            <p class="revision-box-text">${esc(rev.reason)}</p>
          </div>
        </div>
        <div class="form-grid">
          <div class="field-group">
            <label class="field-label" for="gr-doc">${tr("Lampirkan dokumen / foto perbaikan (opsional)", "Attach updated document or photo (optional)")}</label>
            <div class="photo-dropzone" id="gr-dropzone">
              <input id="gr-doc" type="file" accept="image/*,.pdf" aria-label="${tr("Lampirkan dokumen perbaikan", "Attach updated document")}" />
              <span style="color:var(--accent)">${ico("camera")}</span>
              <span class="photo-dropzone-title" id="gr-doc-label">${tr("Pilih file lisensi HPI / foto terbaru", "Choose updated HPI license or photo")}</span>
              <span class="photo-dropzone-hint">JPG, PNG, WebP, PDF</span>
            </div>
          </div>
          <div class="field-group">
            <label class="field-label" for="gr-note">${tr("Catatan perbaikan untuk Admin", "Summary of updates for Admin")}</label>
            <textarea id="gr-note" class="textarea-input" placeholder="${tr("Contoh: Foto lisensi HPI terbaru sudah diunggah lengkap dengan tanggal berlaku 2027", "Example: Uploaded clear HPI license scan showing 2027 expiry date")}"></textarea>
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" id="gr-cancel">${tr("Batal", "Cancel")}</button>
        <button type="button" class="btn btn-primary" id="gr-submit">${tr("Simpan &amp; ajukan ulang", "Save &amp; resubmit")}</button>
      `,
      onMount(body, footer) {
        $("#gr-doc", body).addEventListener("change", (e) => {
          const f = e.target.files?.[0];
          if (f) {
            attachedDocName = f.name;
            $("#gr-doc-label", body).textContent = `${tr("Terlampir:", "Attached:")} ${f.name}`;
          }
        });
        $("#gr-cancel", footer).addEventListener("click", closeModal);
        $("#gr-submit", footer).addEventListener("click", () => {
          const note = $("#gr-note", body).value.trim();
          if (!note && !attachedDocName) {
            showToast(tr("Isi catatan perbaikan atau lampirkan dokumen terlebih dahulu", "Add a revision note or attach a file first"), "alert");
            return;
          }
          state.guideRevisionNotices = state.guideRevisionNotices.filter((r) => r.id !== rev.id);
          const aq = state.adminQueue.find((q) => q.id === rev.id);
          if (aq) {
            aq.status = "pending";
            aq.revisionReason = "";
            aq.submittedAt = "Direvisi & diajukan ulang baru saja";
            const docSuffix = attachedDocName ? ` (${tr("Lampiran:", "Attachment:")} ${attachedDocName})` : "";
            aq.note = `${tr("Revisi guide:", "Guide update:")} ${note || tr("Dokumen diperbarui", "Documents updated")}${docSuffix}`;
          }
          closeModal();
          showToast(tr("Perbaikan disimpan & diajukan ulang ke antrian Admin", "Updates saved & resubmitted to Admin queue"));
          render();
        });
      }
    });
  }

  // ---------- Shared Interactive Trend Bar Chart (Admin & Tour Provider) ----------
  function renderInteractiveTrendCard({ id, title, series, metric, range, selectedIdx, isAdmin }) {
    const visible = range === "3m" ? series.slice(-3) : series;
    const safeIdx = Math.max(0, Math.min(visible.length - 1, selectedIdx >= visible.length ? visible.length - 1 : selectedIdx));
    const vals = visible.map((d) => (metric === "revenue" ? d.revenueM : d.bookings));
    const maxV = Math.max(...vals, 1);
    const active = visible[safeIdx];
    const fmtVal = (d) => metric === "revenue"
      ? (state.lang === "en" ? `${d.revenueM.toFixed(1)}M` : `${String(d.revenueM.toFixed(1)).replace(".", ",")} jt`)
      : String(d.bookings);
    const fmtFullVal = (d) => metric === "revenue"
      ? (state.lang === "en" ? `IDR ${d.revenueM.toFixed(1)}M` : `Rp ${String(d.revenueM.toFixed(1)).replace(".", ",")} jt`)
      : `${d.bookings} ${tr("booking", "bookings")}`;

    return `
      <div class="panel-card" id="${id}-card">
        <div class="ichart-head">
          <h2 class="section-title" style="font-size:16px;">${title}</h2>
          <div class="ichart-controls" role="group" aria-label="${tr("Pengaturan grafik", "Chart controls")}">
            <button type="button" class="ichart-pill ${metric === "bookings" ? "active" : ""}" data-chart-metric="${id}:bookings">${tr("Booking", "Bookings")}</button>
            <button type="button" class="ichart-pill ${metric === "revenue" ? "active" : ""}" data-chart-metric="${id}:revenue">${tr("Pendapatan", "Revenue")}</button>
            <button type="button" class="ichart-pill ${range === "6m" ? "active" : ""}" data-chart-range="${id}:6m">${tr("6 Bln", "6M")}</button>
            <button type="button" class="ichart-pill ${range === "3m" ? "active" : ""}" data-chart-range="${id}:3m">${tr("3 Bln", "3M")}</button>
          </div>
        </div>

        <div class="ichart-inspector tabular" id="${id}-inspector">
          <div class="ichart-insp-main">
            <span class="ichart-insp-month" data-insp="month">${esc(L(active.fullMonth))}</span>
            <span class="ichart-insp-val" data-insp="val">${esc(fmtFullVal(active))}</span>
            <span class="status-pill ${active.growthPos ? "status-confirmed" : "status-danger"}" data-insp="growth">${esc(active.growth)}</span>
          </div>
          <div class="ichart-insp-meta">
            <span data-insp="sub">${isAdmin
              ? `${active.newUsers} ${tr("wisatawan baru", "new travelers")}`
              : `${tr("Rata-rata", "Avg")} ${active.avgPax} pax`
            }</span>
            <span aria-hidden="true">·</span>
            <span data-insp="top">${tr("Terlaris:", "Top:")} <strong>${esc(L(active.topRoute))}</strong></span>
          </div>
        </div>

        <div class="ichart-bars has-focus tabular" id="${id}-bars" role="list">
          ${visible.map((d, i) => {
            const v = metric === "revenue" ? d.revenueM : d.bookings;
            const pct = Math.max(12, Math.round((v / maxV) * 100));
            return `
              <button type="button"
                class="ichart-col ${i === safeIdx ? "active" : ""}"
                data-chart-bar="${id}:${i}"
                aria-pressed="${i === safeIdx ? "true" : "false"}"
                aria-label="${esc(L(d.fullMonth))}: ${esc(fmtFullVal(d))}">
                <span class="ichart-col-val">${esc(fmtVal(d))}</span>
                <span class="ichart-track">
                  <span class="ichart-fill" style="height:${pct}%"></span>
                </span>
                <span class="ichart-col-label">${esc(trLabel(d.month))}</span>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function bindInteractiveTrendCard({ id, series, isAdmin }) {
    const metricKey = isAdmin ? "adminChartMetric" : "providerChartMetric";
    const rangeKey = isAdmin ? "adminChartRange" : "providerChartRange";
    const idxKey = isAdmin ? "adminChartIdx" : "providerChartIdx";

    document.querySelectorAll(`[data-chart-metric^="${id}:"]`).forEach((btn) => {
      btn.addEventListener("click", () => {
        state[metricKey] = btn.getAttribute("data-chart-metric").split(":")[1];
        render();
      });
    });
    document.querySelectorAll(`[data-chart-range^="${id}:"]`).forEach((btn) => {
      btn.addEventListener("click", () => {
        state[rangeKey] = btn.getAttribute("data-chart-range").split(":")[1];
        state[idxKey] = state[rangeKey] === "3m" ? 2 : 5;
        render();
      });
    });

    const visible = state[rangeKey] === "3m" ? series.slice(-3) : series;
    const metric = state[metricKey];
    const bars = Array.from(document.querySelectorAll(`[data-chart-bar^="${id}:"]`));
    const insp = $(`#${id}-inspector`);

    const focusBar = (idx) => {
      const d = visible[idx];
      if (!d || !insp) return;
      state[idxKey] = idx;
      bars.forEach((b, i) => {
        b.classList.toggle("active", i === idx);
        b.setAttribute("aria-pressed", i === idx ? "true" : "false");
      });
      const fullVal = metric === "revenue"
        ? (state.lang === "en" ? `IDR ${d.revenueM.toFixed(1)}M` : `Rp ${String(d.revenueM.toFixed(1)).replace(".", ",")} jt`)
        : `${d.bookings} ${tr("booking", "bookings")}`;
      $('[data-insp="month"]', insp).textContent = L(d.fullMonth);
      $('[data-insp="val"]', insp).textContent = fullVal;
      const gEl = $('[data-insp="growth"]', insp);
      gEl.textContent = d.growth;
      gEl.className = `status-pill ${d.growthPos ? "status-confirmed" : "status-danger"}`;
      $('[data-insp="sub"]', insp).textContent = isAdmin
        ? `${d.newUsers} ${tr("wisatawan baru", "new travelers")}`
        : `${tr("Rata-rata", "Avg")} ${d.avgPax} pax`;
      $('[data-insp="top"]', insp).innerHTML = `${tr("Terlaris:", "Top:")} <strong>${esc(L(d.topRoute))}</strong>`;
    };

    bars.forEach((b) => {
      const idx = Number(b.getAttribute("data-chart-bar").split(":")[1]);
      b.addEventListener("click", () => focusBar(idx));
      b.addEventListener("mouseenter", () => focusBar(idx));
      b.addEventListener("focus", () => focusBar(idx));
    });
  }

  // ==========================================================================
  // MULTI-ROLE WORKSPACE: TOUR PROVIDER (Analytics + Live Pax + Preview Publish)
  // ==========================================================================
  function renderProviderWorkspace() {
    return `
      <div class="section-head" id="prov-analytics-sec">
        <div>
          <h1 class="section-title" style="font-size:26px;">${tr("Dashboard Tour Provider — Travelik", "Tour Provider Dashboard — Travelik")}</h1>
          <p class="section-sub">${tr("Pantau performa booking, tren interaktif, dan kelola paket wisata beserta itinerary", "Monitor booking trends, live participant counts, and manage tour packages & itineraries")}</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary btn-sm" data-prov-tab="chat">${ico("message", "ico-sm")}${tr("Pesan Pembeli", "Buyer Inbox")}${unreadChatCount("provider") ? ` (${unreadChatCount("provider")})` : ""}</button>
          <button type="button" class="btn btn-primary btn-sm" id="add-prov-pkg-btn">${ico("plus", "ico-sm")}${tr("Tambah paket", "Add package")}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-action="logout">${ico("logOut", "ico-sm")}${tr("Ganti akun", "Switch account")}</button>
        </div>
      </div>

      <div class="stats-row tabular">
        <div class="stat-card">
          <div class="stat-label">${tr("Pemesanan Desember 2026", "Bookings Dec 2026")}</div>
          <div class="stat-figure">42</div>
          <div class="stat-delta">${tr("+23,5% dibanding November", "+23.5% vs November")}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">${tr("Pendapatan kotor bulan ini", "Gross revenue this month")}</div>
          <div class="stat-figure">${tr("Rp 58,4 jt", "IDR 58.4M")}</div>
          <div class="stat-delta">${tr("+Rp 11,2 jt dibanding bulan lalu", "+IDR 11.2M vs last month")}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">${tr("Rating rata-rata mitra", "Average partner rating")}</div>
          <div class="stat-figure">4.85</div>
          <div class="stat-delta">${tr("Dari 412 perjalanan selesai", "Across 412 completed trips")}</div>
        </div>
      </div>

      <div class="analytics-grid">
        ${renderInteractiveTrendCard({
          id: "prov-trend",
          title: tr("Tren performa bulanan", "Monthly performance trend"),
          series: DATA.ANALYTICS.providerMonthly,
          metric: state.providerChartMetric,
          range: state.providerChartRange,
          selectedIdx: state.providerChartIdx,
          isAdmin: false
        })}

        <div class="panel-card">
          <h2 class="section-title" style="font-size:16px;">${tr("Paket terlaris", "Top-selling packages")}</h2>
          <div class="rank-list tabular">
            ${DATA.ANALYTICS.topPackages.map((tp) => `
              <div class="rank-row">
                <div class="rank-top">
                  <span>${esc(L(tp.name))}</span>
                  <span style="color:var(--ink-secondary)">${tp.bookings} ${tr("booking", "bookings")}</span>
                </div>
                <div class="rank-track"><div class="rank-bar" style="width:${tp.share}%"></div></div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <div class="section-head" id="prov-packages-sec">
        <div>
          <h2 class="section-title">${tr("Daftar paket &amp; progres verifikasi admin", "Packages &amp; admin review pipeline")}</h2>
          <p class="section-sub">${tr("Jumlah pendaftar, gambar sampul, dan ringkasan kegiatan ditampilkan langsung", "Live registered pax, cover photos, and activity itineraries")}</p>
        </div>
      </div>

      <div class="list-stack">
        ${state.providerPackages.map((pp) => `
          <div class="ops-row">
            <div class="ops-row-head">
              <div class="ops-pkg-head">
                ${pp.photo ? `<img class="ops-pkg-thumb" src="${pp.photo}" alt="${esc(L(pp.title))}" />` : ""}
                <div style="min-width:0;">
                  <div style="font-size:15px; font-weight:600;">${esc(L(pp.title))}</div>
                  <div style="font-size:13px; color:var(--ink-secondary); margin-top:2px;" class="tabular">
                    ${esc(trLabel(pp.dates))} • ${formatIDR(pp.price)}/pax • <strong>${pp.registered}/${pp.maxPax} ${tr("peserta terdaftar", "pax registered")}</strong>
                  </div>
                  ${pp.itinerarySummary ? `<div style="font-size:12px; color:var(--ink-secondary); margin-top:3px;">${esc(L(pp.itinerarySummary))}</div>` : ""}
                  <div class="field-hint" style="margin-top:3px;">${esc(trLabel(pp.updatedAt))}</div>
                </div>
              </div>
              <span class="status-pill ${pp.status === "Tayang" ? "status-confirmed" : pp.status === "Perlu revisi" ? "status-danger" : "status-warning"}">${esc(trLabel(pp.status))}</span>
            </div>
            ${pp.status === "Perlu revisi" && pp.revisionReason ? `
              <div class="revision-box">
                <div class="revision-box-body">
                  <span class="revision-box-title">${ico("alert", "ico-sm")}${tr("Catatan revisi dari Admin Lokara", "Revision note from Lokara Admin")}</span>
                  <p class="revision-box-text">${esc(pp.revisionReason)}</p>
                </div>
                <div class="revision-box-action">
                  <button type="button" class="btn btn-secondary btn-sm" data-resubmit-pkg="${pp.id}">${tr("Revisi &amp; ajukan ulang", "Edit &amp; resubmit")}</button>
                </div>
              </div>
            ` : ""}
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
              <div class="progress-steps">
                <span class="p-step done">${tr("1. Diajukan", "1. Submitted")}</span>
                <span class="p-step ${pp.step >= 3 ? "done" : pp.status === "Perlu revisi" ? "danger" : "current"}">${pp.status === "Perlu revisi" ? tr("2. Perlu Revisi", "2. Needs Revision") : tr("2. Ditinjau Admin", "2. Admin Review")}</span>
                <span class="p-step ${pp.step >= 3 ? "done" : ""}">${tr("3. Tayang", "3. Published")}</span>
              </div>
              <button type="button" class="chip ${pp.groupDiscount ? "active" : ""}" data-toggle-disc="${pp.id}">
                ${tr("Diskon grup 10%:", "10% Group Discount:")} ${pp.groupDiscount ? tr("Aktif", "On") : tr("Mati", "Off")}
              </button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function openProviderRevisionModal(pp) {
    const prevTitle = L(pp.title);
    let attachedFileName = "";
    openModal({
      title: tr("Revisi paket wisata & ajukan ulang", "Edit tour package & resubmit"),
      bodyHtml: `
        <div class="revision-box" style="margin-bottom:14px;">
          <div class="revision-box-body">
            <span class="revision-box-title">${ico("alert", "ico-sm")}${tr("Catatan revisi dari Admin Lokara", "Revision note from Lokara Admin")}</span>
            <p class="revision-box-text">${esc(pp.revisionReason || "")}</p>
          </div>
        </div>
        <div class="form-grid">
          <div class="field-group">
            <label class="field-label" for="rp-title">${tr("Nama paket wisata", "Package title")}</label>
            <input id="rp-title" class="text-input" value="${esc(prevTitle)}" />
          </div>
          <div class="form-grid two-col">
            <div class="field-group">
              <label class="field-label" for="rp-dates">${tr("Rentang tanggal", "Date range")}</label>
              <input id="rp-dates" class="text-input" value="${esc(pp.dates)}" />
            </div>
            <div class="field-group">
              <label class="field-label" for="rp-price">${tr("Harga per peserta (IDR)", "Price per guest (IDR)")}</label>
              <input id="rp-price" class="text-input" type="number" value="${pp.price}" />
            </div>
          </div>
          <div class="form-grid two-col">
            <div class="field-group">
              <label class="field-label" for="rp-max">${tr("Maksimal peserta", "Max participants")}</label>
              <input id="rp-max" class="text-input" type="number" value="${pp.maxPax}" />
            </div>
            <div class="field-group">
              <label class="field-label" for="rp-file">${tr("Lampiran dokumen / foto (opsional)", "Supporting document / photo (optional)")}</label>
              <div class="photo-dropzone" style="padding:10px 12px; min-height:44px; flex-direction:row;">
                <input id="rp-file" type="file" accept="image/*,.pdf" aria-label="${tr("Lampirkan dokumen revisi", "Attach revision document")}" />
                <span style="color:var(--accent)">${ico("camera", "ico-sm")}</span>
                <span class="photo-dropzone-title" id="rp-file-label" style="font-size:12px;">${tr("Lampirkan izin / foto baru", "Attach license / photo")}</span>
              </div>
            </div>
          </div>
          <div class="field-group">
            <label class="field-label" for="rp-note">${tr("Catatan perbaikan untuk Admin", "Revision summary for Admin")}</label>
            <textarea id="rp-note" class="textarea-input" placeholder="${tr("Jelaskan apa yang sudah diperbarui sesuai catatan Admin (misal: dokumen izin sudah dilampirkan, rincian fasilitas dilengkapi)", "Explain what was updated to address Admin feedback")}"></textarea>
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" id="rp-cancel">${tr("Batal", "Cancel")}</button>
        <button type="button" class="btn btn-primary" id="rp-submit">${tr("Simpan revisi &amp; ajukan ulang", "Save &amp; resubmit")}</button>
      `,
      onMount(body, footer) {
        $("#rp-file", body).addEventListener("change", (e) => {
          const f = e.target.files?.[0];
          if (f) {
            attachedFileName = f.name;
            $("#rp-file-label", body).textContent = f.name;
          }
        });
        $("#rp-cancel", footer).addEventListener("click", closeModal);
        $("#rp-submit", footer).addEventListener("click", () => {
          const newTitle = $("#rp-title", body).value.trim();
          if (!newTitle) {
            showToast(tr("Nama paket tidak boleh kosong", "Package title cannot be empty"), "alert");
            return;
          }
          const newDates = $("#rp-dates", body).value.trim() || pp.dates;
          const newPrice = Number($("#rp-price", body).value) || pp.price;
          const newMax = Math.max(2, Number($("#rp-max", body).value) || pp.maxPax);
          const fixNote = $("#rp-note", body).value.trim();

          const aq = state.adminQueue.find((q) => L(q.name) === prevTitle || q.id === pp.queueId);
          pp.title = newTitle;
          pp.dates = newDates;
          pp.price = newPrice;
          pp.maxPax = newMax;
          pp.status = "Ditinjau Admin";
          pp.step = 2;
          pp.revisionReason = "";
          pp.updatedAt = "Direvisi & diajukan ulang baru saja";

          if (aq) {
            aq.name = newTitle;
            aq.status = "pending";
            aq.revisionReason = "";
            aq.submittedAt = "Direvisi & diajukan ulang baru saja";
            const filePart = attachedFileName ? ` • ${tr("Lampiran:", "Attachment:")} ${attachedFileName}` : "";
            aq.note = `${tr("Revisi mitra:", "Partner revision:")} ${fixNote || tr(`Diperbarui (${newDates}, ${formatIDR(newPrice)}/pax, maks ${newMax} pax)`, `Updated (${newDates}, ${formatIDR(newPrice)}/pax, max ${newMax} pax)`)}${filePart}`;
          }
          closeModal();
          showToast(tr(`Revisi ${newTitle} disimpan & diajukan ulang ke Admin`, `Revision for ${newTitle} saved & resubmitted to Admin`));
          render();
        });
      }
    });
  }

  function openCreateProviderPackageModal() {
    let attachedPkgPhoto = "";
    let itinDays = [
      { day: 1, time: "08:00 – 17:00", title: "", desc: "" },
      { day: 2, time: "07:00 – 14:00", title: "", desc: "" }
    ];

    openModal({
      title: tr("Tambah paket wisata, foto & itinerary", "Create tour package, photo & itinerary"),
      bodyHtml: `
        <div class="form-grid">
          <div class="field-group">
            <label class="field-label" for="np-title">${tr("Nama paket wisata", "Package title")}</label>
            <input id="np-title" class="text-input" placeholder="${tr("Contoh: Jelajah Gua Jomblang & Pantai Timang", "Example: Jomblang Cave & Timang Beach Tour")}" />
          </div>

          <div class="form-grid two-col">
            <div class="field-group">
              <label class="field-label" for="np-cat">${tr("Kategori wisata", "Category")}</label>
              <select id="np-cat" class="select-input">
                <option value="Budaya & Sejarah">${tr("Budaya &amp; Sejarah", "Culture &amp; Heritage")}</option>
                <option value="Gunung & Alam" selected>${tr("Gunung &amp; Alam", "Mountains &amp; Nature")}</option>
                <option value="Pantai & Pulau">${tr("Pantai &amp; Pulau", "Beaches &amp; Islands")}</option>
                <option value="Kuliner & Kopi">${tr("Kuliner &amp; Kopi", "Food &amp; Coffee")}</option>
                <option value="Satwa & Petualangan">${tr("Satwa &amp; Petualangan", "Wildlife &amp; Adventure")}</option>
                <option value="Desa & Wellness">${tr("Desa &amp; Wellness", "Villages &amp; Wellness")}</option>
                <option value="Hidden Gem">${tr("Hidden Gem", "Hidden Gems")}</option>
              </select>
            </div>
            <div class="field-group">
              <label class="field-label" for="np-region">${tr("Wilayah / Kawasan", "Region")}</label>
              <select id="np-region" class="select-input">
                <option value="Jawa">${tr("Jawa", "Java")}</option>
                <option value="Sumatra">Sumatra</option>
                <option value="Bali & Nusa Tenggara">Bali &amp; Nusa Tenggara</option>
                <option value="Kalimantan & Sulawesi">Kalimantan &amp; Sulawesi</option>
                <option value="Papua & Maluku">Papua &amp; Maluku</option>
                <option value="Luar Negeri">${tr("Luar Negeri", "International")}</option>
              </select>
            </div>
          </div>

          <div class="form-grid two-col">
            <div class="field-group">
              <label class="field-label" for="np-dates">${tr("Rentang tanggal", "Date range")}</label>
              <input id="np-dates" class="text-input" value="20 – 22 Jun 2026" />
            </div>
            <div class="field-group">
              <label class="field-label" for="np-price">${tr("Harga per peserta (IDR)", "Price per guest (IDR)")}</label>
              <input id="np-price" class="text-input" type="number" value="1250000" />
            </div>
          </div>

          <div class="form-grid two-col">
            <div class="field-group">
              <label class="field-label" for="np-max">${tr("Maksimal peserta", "Max participants")}</label>
              <input id="np-max" class="text-input" type="number" value="8" />
            </div>
            <div class="field-group">
              <label class="field-label" for="np-loc">${tr("Lokasi detail", "Location")}</label>
              <input id="np-loc" class="text-input" value="Gunungkidul, D.I. Yogyakarta" />
            </div>
          </div>

          <div class="field-group">
            <label class="field-label" for="np-file">${tr("Gambar paket wisata (opsional)", "Tour package cover photo (optional)")}</label>
            <div class="photo-upload-box">
              <div class="photo-dropzone" id="np-dropzone">
                <input id="np-file" type="file" accept="image/*" aria-label="${tr("Unggah gambar paket wisata", "Upload tour package photo")}" />
                <span style="color:var(--accent)">${ico("camera")}</span>
                <span class="photo-dropzone-title">${tr("Lampirkan foto utama destinasi dari HP / PC", "Attach main destination photo from device")}</span>
                <span class="photo-dropzone-hint">${tr("JPG, PNG, WebP (maks 10 MB) • Jika kosong, foto disesuaikan kategori", "JPG, PNG, WebP (max 10 MB) • Auto-assigned by category if blank")}</span>
              </div>
              <div class="photo-preview-card" id="np-preview-card" style="display:none;">
                <img id="np-preview-img" src="" alt="${tr("Pratinjau foto paket", "Package photo preview")}" />
                <div class="photo-preview-bar">
                  <span class="photo-preview-name" id="np-preview-name"></span>
                  <button type="button" class="btn btn-secondary btn-sm" id="np-remove-photo">${tr("Hapus foto", "Remove")}</button>
                </div>
              </div>
            </div>
          </div>

          <div class="field-group">
            <label class="field-label" for="np-summary">${tr("Ringkasan &amp; catatan kegiatan paket", "Package overview &amp; activity notes")}</label>
            <textarea id="np-summary" class="textarea-input" placeholder="${tr("Jelaskan daya tarik utama, tingkat kesulitan, atau perlengkapan yang disediakan untuk peserta", "Describe highlights, activity pace, or gear included for guests")}"></textarea>
          </div>

          <div class="field-group">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
              <span class="field-label">${tr("Rencana kegiatan / Itinerary harian", "Day-by-day activity itinerary")}</span>
              <button type="button" class="btn btn-secondary btn-sm" id="np-add-day">${ico("plus", "ico-sm")}${tr("Tambah hari", "Add day")}</button>
            </div>
            <div class="itin-builder-list" id="np-itin-list"></div>
          </div>

          <div class="summary-box" id="np-preview">
            <span class="field-hint">${tr("Preview kartu tampilan wisatawan", "Traveler card preview")}</span>
            <div class="np-preview-row">
              <img class="np-preview-thumb" id="np-prev-thumb" src="assets/photos/pkg-kawah-ijen.jpg" alt="" />
              <div style="min-width:0;">
                <strong id="np-prev-title" style="display:block;">${tr("Jelajah Gua Jomblang &amp; Pantai Timang", "Jomblang Cave &amp; Timang Beach Tour")}</strong>
                <span style="font-size:13px; color:var(--ink-secondary);" class="tabular" id="np-prev-meta">20 – 22 Jun 2026 • Rp 1.250.000/pax • ${tr("Kuota 8 orang • 2 hari kegiatan", "Cap 8 pax • 2 activity days")}</span>
              </div>
            </div>
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" id="np-cancel">${tr("Batal", "Cancel")}</button>
        <button type="button" class="btn btn-primary" id="np-submit">${tr("Ajukan ke Admin", "Submit for review")}</button>
      `,
      onMount(body, footer) {
        const itinListEl = $("#np-itin-list", body);

        const renderItinRows = () => {
          itinListEl.innerHTML = itinDays.map((d, idx) => `
            <div class="itin-builder-row" data-itin-idx="${idx}">
              <div class="itin-builder-top">
                <strong style="font-size:13px; color:var(--accent-ink);">${tr("Hari", "Day")} ${idx + 1}</strong>
                ${itinDays.length > 1 ? `<button type="button" class="btn btn-ghost btn-sm" data-del-day="${idx}" style="min-height:28px; padding:0 8px; font-size:12px;">${tr("Hapus", "Remove")}</button>` : ""}
              </div>
              <div class="form-grid two-col">
                <input class="text-input" data-itin-field="time:${idx}" value="${esc(d.time)}" placeholder="${tr("Contoh: 08:00 – 16:00", "Example: 08:00 – 16:00")}" aria-label="${tr("Jam kegiatan", "Activity time")}" />
                <input class="text-input" data-itin-field="title:${idx}" value="${esc(d.title)}" placeholder="${tr("Judul kegiatan (mis: Caving Gua Jomblang)", "Activity title (e.g., Jomblang Cave rappelling)")}" aria-label="${tr("Judul kegiatan", "Activity title")}" />
              </div>
              <input class="text-input" data-itin-field="desc:${idx}" value="${esc(d.desc)}" placeholder="${tr("Catatan aktivitas, titik kumpul, atau konsumsi hari ini", "Activity details, meeting point, or meals for this day")}" aria-label="${tr("Detail kegiatan", "Activity notes")}" />
            </div>
          `).join("");

          itinListEl.querySelectorAll("[data-itin-field]").forEach((inp) => {
            inp.addEventListener("input", () => {
              const [field, idxStr] = inp.getAttribute("data-itin-field").split(":");
              itinDays[Number(idxStr)][field] = inp.value;
            });
          });
          itinListEl.querySelectorAll("[data-del-day]").forEach((btn) => {
            btn.addEventListener("click", () => {
              itinDays.splice(Number(btn.getAttribute("data-del-day")), 1);
              renderItinRows();
              syncPreview();
            });
          });
        };

        const syncPreview = () => {
          const tVal = $("#np-title", body).value.trim() || tr("Jelajah Gua Jomblang & Pantai Timang", "Jomblang Cave & Timang Beach Tour");
          const dVal = $("#np-dates", body).value.trim() || "-";
          const pVal = Number($("#np-price", body).value) || 0;
          const mVal = Number($("#np-max", body).value) || 8;
          const catVal = $("#np-cat", body).value;
          $("#np-prev-title", body).textContent = tVal;
          $("#np-prev-meta", body).textContent = `${dVal} • ${formatIDR(pVal)}/pax • ${tr("Kuota", "Cap")} ${mVal} ${tr("orang", "pax")} • ${itinDays.length} ${tr("hari kegiatan", "days")}`;
          $("#np-prev-thumb", body).src = attachedPkgPhoto || defaultForumPhoto(catVal);
        };

        bindPhotoAttach(body, {
          inputSel: "#np-file",
          dropSel: "#np-dropzone",
          previewSel: "#np-preview-card",
          previewImgSel: "#np-preview-img",
          nameSel: "#np-preview-name",
          removeSel: "#np-remove-photo",
          onChange: (dataUrl) => { attachedPkgPhoto = dataUrl; syncPreview(); }
        });

        $("#np-add-day", body).addEventListener("click", () => {
          itinDays.push({ day: itinDays.length + 1, time: "08:00 – 15:00", title: "", desc: "" });
          renderItinRows();
          syncPreview();
        });

        renderItinRows();
        syncPreview();

        ["#np-title", "#np-dates", "#np-price", "#np-max", "#np-cat"].forEach((s) => $(s, body).addEventListener("input", syncPreview));
        $("#np-cat", body).addEventListener("change", syncPreview);
        $("#np-cancel", footer).addEventListener("click", closeModal);
        $("#np-submit", footer).addEventListener("click", () => {
          const title = $("#np-title", body).value.trim() || "Jelajah Gua Jomblang & Pantai Timang";
          const dates = $("#np-dates", body).value.trim() || "20 – 22 Jun 2026";
          const price = Number($("#np-price", body).value) || 1250000;
          const maxPax = Math.max(2, Number($("#np-max", body).value) || 8);
          const loc = $("#np-loc", body).value.trim() || "Indonesia";
          const cat = $("#np-cat", body).value;
          const region = $("#np-region", body).value;
          const summary = $("#np-summary", body).value.trim() || tr(`Paket tur terstruktur bersama Travelik menjelajahi ${loc}.`, `Structured Travelik tour exploring ${loc}.`);
          const coverPhoto = attachedPkgPhoto || defaultForumPhoto(cat);

          const cleanItin = itinDays.map((d, i) => ({
            day: i + 1,
            time: d.time.trim() || "08:00 – 16:00",
            title: d.title.trim() || `${tr("Kegiatan Hari", "Day Activity")} ${i + 1} — ${loc}`,
            desc: d.desc.trim() || summary,
            photo: coverPhoto
          }));
          const itinSummaryStr = `${cleanItin.length} ${tr("hari", "days")}: ${cleanItin.map((d) => d.title).join(" → ")}`;
          const aqId = "aq-" + Date.now();
          const pkgId = "pkg-prov-" + Date.now();

          const draftPackage = {
            id: pkgId,
            title,
            region,
            province: loc,
            location: loc,
            category: cat,
            duration: `${cleanItin.length}H ${Math.max(0, cleanItin.length - 1)}M`,
            days: cleanItin.length,
            nights: Math.max(0, cleanItin.length - 1),
            rating: 4.9,
            reviewsCount: 1,
            priceGuide: Math.round(price * 0.9),
            priceAgency: price,
            minPax: 2,
            maxPax,
            bookedPax: 0,
            featured: true,
            hiddenGem: cat === "Hidden Gem",
            photo: coverPhoto,
            gallery: [coverPhoto],
            summary,
            localAdvantage: summary,
            agencyAdvantage: tr("Termasuk transportasi AC, akomodasi terkurasi, asuransi, dan itinerary terstruktur Travelik.", "Includes AC transport, curated lodging, insurance, and Travelik's structured itinerary."),
            cancelPolicy: tr("Pembatalan gratis hingga H-3 sebelum keberangkatan", "Free cancellation up to 3 days before departure"),
            dates: [{ id: "d1", range: dates, slotsLeft: maxPax, status: "Tersedia" }],
            itinerary: cleanItin,
            facilitiesGuide: [{ icon: "compass", label: tr("Pemandu lokal berlisensi & koordinasi rute", "Licensed local guide & route support") }],
            facilitiesAgency: [
              { icon: "car", label: tr("Transportasi AC & penjemputan lokasi", "AC transport & pickup") },
              { icon: "shield", label: tr("Asuransi perjalanan & jadwal resmi Travelik", "Travel insurance & official Travelik itinerary") }
            ],
            guideIds: ["richita", "randi"],
            agencyIds: ["travelik"],
            reviews: []
          };

          state.providerPackages.unshift({
            id: "pp-" + Date.now(),
            queueId: aqId,
            title,
            photo: coverPhoto,
            dates,
            registered: 0,
            maxPax,
            price,
            groupDiscount: true,
            updatedAt: "Diajukan baru saja",
            status: "Ditinjau Admin",
            step: 2,
            itinerarySummary: itinSummaryStr,
            draftPackage
          });
          state.adminQueue.unshift({
            id: aqId,
            type: "Paket Wisata",
            name: title,
            photo: coverPhoto,
            owner: "Travelik Tour & Travel",
            location: loc,
            submittedAt: "Baru saja",
            priority: "Tinggi",
            status: "pending",
            draftPackage,
            note: `${tr("Kuota", "Cap")} ${maxPax} pax • ${formatIDR(price)}/pax • ${itinSummaryStr}`
          });
          closeModal();
          showToast(tr("Paket + foto & itinerary diajukan ke antrian prioritas Admin", "Package + photo & itinerary submitted to Admin queue"));
          render();
        });
      }
    });
  }

  function bindProviderEvents() {
    bindInteractiveTrendCard({ id: "prov-trend", series: DATA.ANALYTICS.providerMonthly, isAdmin: false });

    document.querySelectorAll("[data-resubmit-pkg]").forEach((b) => {
      b.addEventListener("click", () => {
        const pp = state.providerPackages.find((x) => x.id === b.getAttribute("data-resubmit-pkg"));
        if (pp) openProviderRevisionModal(pp);
      });
    });

    document.querySelectorAll("[data-toggle-disc]").forEach((b) => {
      b.addEventListener("click", () => {
        const pp = state.providerPackages.find((x) => x.id === b.getAttribute("data-toggle-disc"));
        if (!pp) return;
        pp.groupDiscount = !pp.groupDiscount;
        pp.updatedAt = "Diperbarui baru saja";
        showToast(tr(`Diskon group booking ${L(pp.title)} ${pp.groupDiscount ? "diaktifkan" : "dimatikan"}`, `Group discount for ${L(pp.title)} ${pp.groupDiscount ? "enabled" : "turned off"}`));
        render();
      });
    });

    const addBtn = $("#add-prov-pkg-btn");
    if (addBtn) addBtn.addEventListener("click", openCreateProviderPackageModal);
  }

  // ==========================================================================
  // MULTI-ROLE WORKSPACE: ADMIN (Priority Verification Queue + Platform Report)
  // ==========================================================================
  function renderAdminWorkspace() {
    const pendingCount = state.adminQueue.filter((q) => q.status === "pending").length;

    return `
      <div class="section-head" id="admin-overview-sec">
        <div>
          <h1 class="section-title" style="font-size:26px;">${tr("Admin Lokara — Verifikasi &amp; Laporan", "Lokara Admin — Review &amp; Reports")}</h1>
          <p class="section-sub">${tr("Kelola persetujuan paket prioritas, verifikasi Guide baru, dan tren ekosistem wisata", "Approve priority listings, review Guide applications, and inspect marketplace trends")}</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-action="logout">${ico("logOut", "ico-sm")}${tr("Ganti akun", "Switch account")}</button>
      </div>

      <div class="stats-row tabular">
        <div class="stat-card">
          <div class="stat-label">${tr("Total booking Desember 2026", "Total bookings Dec 2026")}</div>
          <div class="stat-figure">236</div>
          <div class="stat-delta">${tr("+24,9% dibanding November", "+24.9% vs November")}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">${tr("Wisatawan aktif baru", "New active travelers")}</div>
          <div class="stat-figure">1.420</div>
          <div class="stat-delta">${tr("48 guide lokal • 14 travel resmi", "48 local guides • 14 official agencies")}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">${tr("Antrian verifikasi menunggu", "Pending review queue")}</div>
          <div class="stat-figure">${pendingCount}</div>
          <div class="stat-delta">${tr("Target SLA konfirmasi &lt; 2 jam", "Target review SLA &lt; 2 hours")}</div>
        </div>
      </div>

      <div class="analytics-grid">
        ${renderInteractiveTrendCard({
          id: "admin-trend",
          title: tr("Pertumbuhan transaksi platform", "Platform transaction trend"),
          series: DATA.ANALYTICS.adminMonthly,
          metric: state.adminChartMetric,
          range: state.adminChartRange,
          selectedIdx: state.adminChartIdx,
          isAdmin: true
        })}

        <div class="panel-card">
          <h2 class="section-title" style="font-size:16px;">${tr("Komposisi peran aktif", "Active role breakdown")}</h2>
          <div class="rank-list tabular">
            <div class="rank-row"><div class="rank-top"><span>${tr("Wisatawan aktif", "Active travelers")}</span><span>1.420</span></div><div class="rank-track"><div class="rank-bar" style="width:94%"></div></div></div>
            <div class="rank-row"><div class="rank-top"><span>${tr("Tour Guide Lokal", "Local Tour Guides")}</span><span>48</span></div><div class="rank-track"><div class="rank-bar" style="width:46%"></div></div></div>
            <div class="rank-row"><div class="rank-top"><span>${tr("Tour &amp; Travel Resmi", "Official Agencies")}</span><span>14</span></div><div class="rank-track"><div class="rank-bar" style="width:24%"></div></div></div>
          </div>
        </div>
      </div>

      <div class="section-head" id="admin-queue-sec">
        <div>
          <h2 class="section-title">${tr("Antrian verifikasi prioritas", "Priority verification queue")}</h2>
          <p class="section-sub">${tr("Persetujuan langsung menayangkan paket baru ke Wisatawan & memperbarui status mitra", "Approvals immediately publish new packages to Travelers & sync partner status")}</p>
        </div>
      </div>

      <div class="list-stack">
        ${state.adminQueue.map((item) => `
          <div class="ops-row">
            <div class="ops-row-head">
              <div class="ops-pkg-head">
                ${item.photo ? `<img class="ops-pkg-thumb" src="${item.photo}" alt="${esc(L(item.name))}" />` : ""}
                <div style="min-width:0;">
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span class="meta-chip">${esc(trLabel(item.type))}</span>
                    <strong style="font-size:15px;">${esc(L(item.name))}</strong>
                  </div>
                  <div style="font-size:13px; color:var(--ink-secondary); margin-top:4px;">${esc(L(item.owner))} • ${esc(L(item.location))} • ${esc(trLabel(item.submittedAt))}</div>
                  <p style="font-size:13px; color:var(--ink-muted); margin-top:4px;">${esc(L(item.note))}</p>
                </div>
              </div>
              <span class="status-pill ${item.status === "approved" ? "status-confirmed" : item.status === "rejected" ? "status-danger" : "status-warning"}">
                ${item.status === "approved" ? tr("Disetujui", "Approved") : item.status === "rejected" ? tr("Perlu revisi", "Needs revision") : tr("Menunggu", "Pending")}
              </span>
            </div>
            ${item.status === "rejected" && item.revisionReason ? `
              <div class="revision-box">
                <div class="revision-box-body">
                  <span class="revision-box-title">${ico("alert", "ico-sm")}${tr("Catatan revisi terkirim ke mitra", "Revision feedback sent to partner")}</span>
                  <p class="revision-box-text">${esc(item.revisionReason)}</p>
                </div>
              </div>
            ` : ""}
            ${item.status === "pending" ? `
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <button type="button" class="btn btn-positive btn-sm" data-admin-act="approve:${item.id}">${ico("check", "ico-sm")}${tr("Setujui &amp; tayangkan", "Approve &amp; publish")}</button>
                <button type="button" class="btn btn-danger-soft btn-sm" data-admin-act="reject:${item.id}">${tr("Minta revisi", "Request revision")}</button>
              </div>
            ` : ""}
          </div>
        `).join("")}
      </div>
    `;
  }

  function openAdminRevisionModal(item) {
    const quickReasons = item.type === "Tour Guide Lokal"
      ? [
          tr("Lampiran sertifikasi HPI belum terbaca jelas", "HPI certification scan is not clearly legible"),
          tr("Lengkapi nomor kontak darurat & wilayah operasional", "Add emergency contact & operating regions"),
          tr("Tambahkan portofolio atau pengalaman pemanduan", "Include guiding portfolio or trip track record")
        ]
      : [
          tr("Lengkapi rincian fasilitas & biaya yang tidak termasuk", "Clarify included & excluded facilities"),
          tr("Perjelas batas maksimal peserta dan jadwal harian", "Clarify max guest capacity & daily itinerary"),
          tr("Lampirkan dokumen izin operasional terbaru", "Attach updated operator license document")
        ];

    openModal({
      title: tr("Minta revisi ke mitra", "Request partner revision"),
      bodyHtml: `
        <div class="summary-box" style="margin-bottom:14px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="meta-chip">${esc(trLabel(item.type))}</span>
            <strong>${esc(L(item.name))}</strong>
          </div>
          <span style="font-size:13px; color:var(--ink-secondary);">${esc(L(item.owner))} • ${esc(L(item.location))}</span>
        </div>

        <div class="form-grid">
          <div class="field-group">
            <span class="field-label">${tr("Pilih alasan cepat (opsional)", "Quick feedback chips (optional)")}</span>
            <div style="display:flex; flex-wrap:wrap; gap:6px;">
              ${quickReasons.map((r) => `
                <button type="button" class="chip" data-quick-rev="${esc(r)}">${esc(r)}</button>
              `).join("")}
            </div>
          </div>
          <div class="field-group">
            <label class="field-label" for="adm-rev-reason">${tr("Alasan &amp; catatan revisi untuk mitra", "Revision reason &amp; notes for partner")}</label>
            <textarea id="adm-rev-reason" class="textarea-input" placeholder="${tr("Tuliskan bagian apa saja yang perlu diperbaiki agar pengajuan dapat disetujui", "Describe specifically what needs to be updated before approval")}"></textarea>
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" id="adm-rev-cancel">${tr("Batal", "Cancel")}</button>
        <button type="button" class="btn btn-primary" id="adm-rev-send">${tr("Kirim catatan revisi", "Send revision note")}</button>
      `,
      onMount(body, footer) {
        const ta = $("#adm-rev-reason", body);
        body.querySelectorAll("[data-quick-rev]").forEach((chip) => {
          chip.addEventListener("click", () => {
            const val = chip.getAttribute("data-quick-rev");
            chip.classList.toggle("active");
            const activeReasons = Array.from(body.querySelectorAll("[data-quick-rev].active")).map((c) => c.getAttribute("data-quick-rev"));
            ta.value = activeReasons.join(". ") + (activeReasons.length ? "." : "");
          });
        });
        $("#adm-rev-cancel", footer).addEventListener("click", closeModal);
        $("#adm-rev-send", footer).addEventListener("click", () => {
          const reason = ta.value.trim();
          if (!reason) {
            showToast(tr("Isi alasan revisi terlebih dahulu", "Please enter a revision reason first"), "alert");
            ta.focus();
            return;
          }
          item.status = "rejected";
          item.revisionReason = reason;

          if (item.type === "Tour Guide Lokal") {
            state.guideRevisionNotices = state.guideRevisionNotices.filter((r) => r.id !== item.id);
            state.guideRevisionNotices.unshift({
              id: item.id,
              name: item.name,
              owner: item.owner,
              reason,
              time: "Baru saja"
            });
          } else {
            let match = state.providerPackages.find((p) => L(p.title) === L(item.name));
            if (!match) {
              match = {
                id: "pp-rev-" + item.id,
                queueId: item.id,
                title: item.name,
                dates: "12 – 14 Jun 2026",
                registered: 0,
                maxPax: 8,
                price: 3950000,
                groupDiscount: false,
                updatedAt: "Perlu revisi Admin baru saja",
                status: "Perlu revisi",
                step: 2,
                revisionReason: reason
              };
              state.providerPackages.unshift(match);
            } else {
              match.queueId = item.id;
              match.status = "Perlu revisi";
              match.step = 2;
              match.revisionReason = reason;
              match.updatedAt = "Perlu revisi Admin baru saja";
            }
          }

          closeModal();
          showToast(tr(`Catatan revisi dikirim untuk ${L(item.name)}`, `Revision feedback sent for ${L(item.name)}`), "alert");
          render();
        });
      }
    });
  }

  function bindAdminEvents() {
    bindInteractiveTrendCard({ id: "admin-trend", series: DATA.ANALYTICS.adminMonthly, isAdmin: true });

    document.querySelectorAll("[data-admin-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [act, id] = btn.getAttribute("data-admin-act").split(":");
        const item = state.adminQueue.find((q) => q.id === id);
        if (!item) return;
        if (act === "reject") {
          openAdminRevisionModal(item);
          return;
        }
        item.status = "approved";
        item.revisionReason = "";
        const match = state.providerPackages.find((p) => L(p.title) === L(item.name) || p.queueId === item.id);
        if (match) {
          match.status = "Tayang";
          match.step = 3;
          match.revisionReason = "";
          match.updatedAt = "Disetujui Admin baru saja";
        }
        if (item.draftPackage && !DATA.PACKAGES.some((p) => p.id === item.draftPackage.id)) {
          DATA.PACKAGES.unshift(item.draftPackage);
        }
        if (item.isCurrentUserGuide) {
          state.guideApplication.status = "verified";
        }
        state.guideRevisionNotices = state.guideRevisionNotices.filter((r) => r.id !== item.id);
        showToast(tr(`${L(item.name)} disetujui dan langsung tayang`, `${L(item.name)} approved and published`));
        render();
      });
    });
  }

  // ---------- Role Switcher Modal (2 User Roles: Wisatawan & Tour Guide) ----------
  function openRoleSwitcherModal() {
    if (!canSwitchGuideRole()) {
      return;
    }
    const roles = [
      { id: "traveler", title: tr("Wisatawan", "Traveler"), desc: tr("Jelajah destinasi, bandingkan Guide Lokal vs Travel, Check-In harian, Sekitar, Forum, dan Pesan.", "Browse trips, compare Local Guides vs Agencies, live Check-In, Nearby, Forum, and Inbox.") },
      { id: "guide", title: tr("Tour Guide Lokal", "Local Tour Guide"), desc: tr("Lihat tur tersedia dengan rentang tanggal jelas, ambil jadwal, dan kirim template itinerary.", "View open tours with clear dates, claim slots, and share itinerary templates.") }
    ];
    openModal({
      title: tr("Pilih mode peran", "Switch role"),
      bodyHtml: `
        <p style="font-size:13px; color:var(--ink-secondary); margin-bottom:14px;">
          ${tr("Mode peran pada akun pribadi tersedia untuk Wisatawan dan Tour Guide Lokal. Untuk akses Tour Provider atau Admin, silakan masuk melalui layar Login.", "Personal accounts switch between Traveler and Local Tour Guide. For Tour Provider or Admin consoles, sign in via the Login screen.")}
        </p>
        ${roles.map((r) => `
          <div class="selectable-card ${state.role === r.id ? "active" : ""}" data-modal-role="${r.id}">
            <div>
              <div style="font-size:15px; font-weight:600;">${esc(r.title)}</div>
              <div style="font-size:13px; color:var(--ink-secondary); margin-top:2px;">${esc(r.desc)}</div>
            </div>
            ${state.role === r.id ? `<span class="status-pill status-ready">${tr("Aktif", "Active")}</span>` : ""}
          </div>
        `).join("")}
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary btn-full" id="modal-switch-account-btn">${ico("logOut", "ico-sm")}${tr("Keluar / Ganti akun (Provider / Admin)", "Sign out / Switch account (Provider / Admin)")}</button>
      `,
      onMount(body, footer) {
        body.querySelectorAll("[data-modal-role]").forEach((c) => {
          c.addEventListener("click", () => {
            state.role = c.getAttribute("data-modal-role");
            closeModal();
            window.scrollTo({ top: 0, behavior: "smooth" });
            render();
          });
        });
        $("#modal-switch-account-btn", footer).addEventListener("click", logoutToAuthGate);
      }
    });
  }

  // ---------- Global Delegated Events ----------
  document.addEventListener("click", (e) => {
    const brandHome = e.target.closest("[data-brand-home]");
    if (brandHome) {
      e.preventDefault();
      if (state.role === "provider") {
        state.providerTab = "dashboard";
        render();
      } else if (state.role === "guide") {
        state.guideTab = "dashboard";
        render();
      } else if (state.accountType === "traveler" || state.accountType === "guide") {
        state.role = "traveler";
        state.tab = "explore";
        render();
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const guideTabBtn = e.target.closest("[data-guide-tab]");
    if (guideTabBtn) {
      e.preventDefault();
      const nextGTab = guideTabBtn.getAttribute("data-guide-tab");
      const scrollSel = guideTabBtn.getAttribute("data-scroll");
      state.role = "guide";
      state.guideTab = nextGTab;
      state.chatFilter = "all";
      state.mobileRoomOpen = false;
      render();
      if (scrollSel && nextGTab === "dashboard") {
        const target = document.querySelector(scrollSel);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const provTabBtn = e.target.closest("[data-prov-tab]");
    if (provTabBtn) {
      e.preventDefault();
      const nextPTab = provTabBtn.getAttribute("data-prov-tab");
      const scrollSel = provTabBtn.getAttribute("data-scroll");
      state.role = "provider";
      state.providerTab = nextPTab;
      state.chatFilter = "all";
      state.mobileRoomOpen = false;
      render();
      if (scrollSel && nextPTab === "dashboard") {
        const target = document.querySelector(scrollSel);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const scrollBtn = e.target.closest("[data-scroll]");
    if (scrollBtn) {
      e.preventDefault();
      const target = document.querySelector(scrollBtn.getAttribute("data-scroll"));
      document.querySelectorAll("#desktop-nav .snav-item").forEach((n) => n.classList.remove("active"));
      scrollBtn.classList.add("active");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      e.preventDefault();
      state.role = "traveler";
      state.tab = navBtn.getAttribute("data-nav");
      state.mobileRoomOpen = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
      render();
      return;
    }
    const roleBtn = e.target.closest("[data-role]");
    if (roleBtn) {
      const nextRole = roleBtn.getAttribute("data-role");
      if (nextRole === "traveler" || nextRole === "guide") {
        state.role = nextRole;
        window.scrollTo({ top: 0, behavior: "smooth" });
        render();
      }
      return;
    }
    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      const act = actionBtn.getAttribute("data-action");
      if (act === "help") openHelpFaqModal();
      else if (act === "roles") openRoleSwitcherModal();
      else if (act === "logout") logoutToAuthGate();
      else if (act === "register-guide") openRegisterGuideModal();
      else if (act === "add-provider-pkg") openCreateProviderPackageModal();
      return;
    }
  });

  $("#modal-close-btn").addEventListener("click", closeModal);
  $("#modal-backdrop").addEventListener("click", (e) => { if (e.target.id === "modal-backdrop") closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  const toggleLang = () => {
    state.lang = state.lang === "id" ? "en" : "id";
    showToast(state.lang === "id" ? "Bahasa tampilan: Indonesia" : "Display language: English", "languages");
    render();
  };
  $("#desktop-lang-btn").addEventListener("click", toggleLang);
  $("#mobile-lang-btn").addEventListener("click", toggleLang);
  $("#mobile-role-btn").addEventListener("click", openRoleSwitcherModal);
  $("#desktop-auth-btn").addEventListener("click", logoutToAuthGate);
  const mobileLogoutBtn = $("#mobile-logout-btn");
  if (mobileLogoutBtn) mobileLogoutBtn.addEventListener("click", logoutToAuthGate);
  const sidebarAvatar = $("#sidebar-avatar");
  if (sidebarAvatar) sidebarAvatar.addEventListener("click", () => {
    if (state.role === "traveler") { state.tab = "profile"; render(); }
    else logoutToAuthGate();
  });
  const sidebarToggleBtn = $("#sidebar-toggle-btn");
  if (sidebarToggleBtn) {
    sidebarToggleBtn.addEventListener("click", () => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      try { localStorage.setItem("lokara_sidebar_collapsed", state.sidebarCollapsed ? "1" : "0"); } catch {}
      renderChrome();
    });
  }

  // Optional query params for deep-linking & verification (?role=provider&tab=trips&lang=en)
  const params = new URLSearchParams(window.location.search);
  if (["id", "en"].includes(params.get("lang"))) {
    state.lang = params.get("lang");
  }
  const qRole = params.get("role");
  const qTab = params.get("tab");
  const qPkg = params.get("pkg");
  if (["traveler", "guide", "provider", "admin"].includes(qRole)) {
    loginAs(qRole);
  } else if (["explore", "nearby", "trips", "forum", "chat", "profile"].includes(qTab) || qPkg) {
    state.tab = ["explore", "nearby", "trips", "forum", "chat", "profile"].includes(qTab) ? qTab : "explore";
    loginAs("traveler");
    if (qPkg) openPackageDetailModal(qPkg);
  } else {
    // Initial Render -> Entry Login Gate
    render();
  }
})();
