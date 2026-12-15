(() => {
  'use strict';

  const BRAND_LOGO = 'logo.png';

  const MOOD_OPTIONS = [
    {
      id: 'sleep',
      label: 'Sulit Tidur',
      shortDesc: 'Menenangkan pikiran sebelum istirahat malam',
      recommendedAroma: 'Lavender & Marjoram',
      breathingGuide: 'Tarik napas 4 detik · Tahan 7 detik · Hembuskan 8 detik',
    },
    {
      id: 'stress',
      label: 'Stres & Lelah',
      shortDesc: 'Melepas ketegangan setelah aktivitas padat',
      recommendedAroma: 'Clean Linen & Chamomile',
      breathingGuide: 'Tarik napas perlahan 5 detik · Hembuskan lembut 5 detik',
    },
    {
      id: 'focus',
      label: 'Butuh Fokus',
      shortDesc: 'Menyegarkan napas dan menjernihkan konsentrasi',
      recommendedAroma: 'Peppermint & Eucalyptus',
      breathingGuide: 'Box Breathing: 4 detik tarik · 4 tahan · 4 buang · 4 jeda',
    },
    {
      id: 'anxiety',
      label: 'Cemas & Overthinking',
      shortDesc: 'Membantu grounding saat hati terasa gelisah',
      recommendedAroma: 'Bergamot & Ylang Ylang',
      breathingGuide: 'Tarik napas dalam lewat hidung 4 detik · Hembuskan 6 detik',
    },
  ];

  const CATEGORIES = [
    { key: 'Essential Oil', label: 'Essential Oil', desc: 'Minyak murni 100%' },
    { key: 'Diffuser', label: 'Diffuser', desc: 'Aroma ruangan tahan lama' },
    { key: 'Aromatherapy Roll On', label: 'Aromatherapy Roll On', desc: 'Praktis dibawa harian' },
    { key: 'Others', label: 'Others', desc: 'Soy candle & gift box' },
  ];

  const PRODUCTS = [
    {
      id: 'lavender-essential-oil',
      name: 'Lavender Essential Oil',
      subtitle: 'Calming · Soothing · Restful',
      category: 'Essential Oil',
      image: '2.jpeg',
      rating: 4.8,
      reviewCountText: '2.5k ulasan',
      description:
        'Minyak esensial lavender murni 100% dalam botol kaca amber pelindung UV. Diformulasikan untuk menenangkan sistem saraf, meredakan ketegangan pikiran, dan membantu kualitas tidur lebih nyenyak.',
      benefits: [
        'Membantu menurunkan ketegangan dan kecemasan ringan',
        'Mendukung kualitas tidur yang lebih dalam dan restoratif',
        'Aman digunakan untuk diffuser maupun dicampur carrier oil',
      ],
      aromaNotes: ['Soft Lavender Buds', 'Warm Herbal', 'Gentle Woody Base'],
      usageGuide:
        'Teteskan 3–5 tetes ke dalam diffuser berisi air, atau campurkan 2 tetes dengan carrier oil untuk pijat ringan di pelipis dan leher sebelum tidur.',
      moodTags: ['sleep', 'anxiety', 'stress'],
      variants: [
        { id: 'lav-10', label: '10 ml', price: 149000, stock: 24 },
        { id: 'lav-30', label: '30 ml', price: 289000, stock: 14 },
        { id: 'lav-50', label: '50 ml', price: 419000, stock: 8 },
      ],
    },
    {
      id: 'aromatherapy-roll-on',
      name: 'Botanical Relief Roll-On',
      subtitle: 'Portable Calm · Pocket Ritual',
      category: 'Aromatherapy Roll On',
      image: '1.jpeg',
      rating: 4.9,
      reviewCountText: '1.8k ulasan',
      description:
        'Koleksi roll-on siap pakai dengan empat varian suasana hati: Deep Breath (melegakan napas & fokus), Mellow Head (meredakan pusing), Liquid Sleep (tidur tenang), dan Moon Child (meredakan cemas).',
      benefits: [
        'Praktis dibawa ke kampus, kantor, atau saat perjalanan',
        'Siap oles langsung di pergelangan tangan dan belakang telinga',
        'Perpaduan Lavender, Peppermint, Bergamot, dan Ylang Ylang',
      ],
      aromaNotes: ['Bergamot & Ylang Ylang', 'Peppermint & Eucalyptus', 'Lavender & Marjoram'],
      usageGuide:
        'Oleskan pada titik nadi pergelangan tangan, pelipis, atau tengkuk, lalu hirup aromanya perlahan selama 3 tarikan napas dalam.',
      moodTags: ['focus', 'anxiety', 'sleep'],
      variants: [
        { id: 'ro-moon', label: 'Moon Child (10 ml)', price: 115000, stock: 18 },
        { id: 'ro-sleep', label: 'Liquid Sleep (10 ml)', price: 115000, stock: 21 },
        { id: 'ro-breath', label: 'Deep Breath (10 ml)', price: 115000, stock: 15 },
        { id: 'ro-mellow', label: 'Mellow Head (10 ml)', price: 115000, stock: 12 },
        { id: 'ro-set', label: 'Discovery Set (4×10 ml)', price: 395000, stock: 9 },
      ],
    },
    {
      id: 'clean-linen-diffuser',
      name: 'Clean Linen Reed Diffuser',
      subtitle: 'Fresh Cotton · Minimalist Sanctuary',
      category: 'Diffuser',
      image: '5.jpeg',
      rating: 4.7,
      reviewCountText: '940 ulasan',
      description:
        'Reed diffuser berbotol kaca frosted elegan dengan aroma linen bersih yang lembut. Menghadirkan suasana kamar atau ruang kerja yang rapi, segar, dan menenangkan tanpa perlu listrik atau api.',
      benefits: [
        'Menjaga kesegaran ruangan secara konsisten hingga 8–10 minggu',
        'Membantu mengurangi rasa penat saat bekerja atau belajar di kamar',
        'Estetika botol minimalis yang mempercantik meja belajar & nakas',
      ],
      aromaNotes: ['Crisp Cotton', 'White Tea Blossom', 'Soft Musk'],
      usageGuide:
        'Masukkan 5–7 batang stik fiber ke dalam botol. Balik stik seminggu sekali untuk menyegarkan intensitas aroma ruangan.',
      moodTags: ['focus', 'stress'],
      variants: [
        { id: 'dif-100', label: '100 ml', price: 185000, stock: 19 },
        { id: 'dif-200', label: '200 ml', price: 279000, stock: 11 },
        { id: 'dif-refill', label: 'Refill 250 ml', price: 229000, stock: 16 },
      ],
    },
    {
      id: 'spring-linen-candle',
      name: 'Spring Linen Soy Candle',
      subtitle: 'Hand-Poured · Chamomile & Eucalyptus',
      category: 'Others',
      image: '6.jpeg',
      rating: 4.9,
      reviewCountText: '1.2k ulasan',
      description:
        'Lilin aromaterapi berbahan dasar 100% soy wax alami yang dituang manual dengan sumbu katun bebas timbal. Cahaya hangatnya menciptakan momen jeda sore yang damai setelah hari yang panjang.',
      benefits: [
        'Pembakaran bersih dan tahan hingga 45 jam pemakaian',
        'Cahaya hangat membantu transisi relaksasi sore menuju malam',
        'Memadukan kesegaran daun eucalyptus dan chamomile yang lembut',
      ],
      aromaNotes: ['Spring Linen', 'Wild Chamomile', 'Fresh Eucalyptus'],
      usageGuide:
        'Nyalakan lilin selama 1–2 jam untuk menciptakan kolam lelehan merata. Potong sumbu menjadi 5 mm sebelum menyalakan kembali.',
      moodTags: ['stress', 'sleep'],
      variants: [
        { id: 'can-120', label: '120 g', price: 135000, stock: 22 },
        { id: 'can-220', label: '220 g', price: 215000, stock: 15 },
        { id: 'can-350', label: '350 g', price: 299000, stock: 7 },
      ],
    },
    {
      id: 'lavender-ritual-box',
      name: 'Chic & Cozy Relaxation Box',
      subtitle: 'Complete Self-Care Gift Set',
      category: 'Others',
      image: '3.jpeg',
      rating: 5.0,
      reviewCountText: '680 ulasan',
      description:
        'Paket ritual relaksasi lengkap dalam kotak eksklusif: bantal mata linen lavender, Zen Spray linen mist, shower steamer aromatik, lilin Vanilla & Honey, essential oil roller, dan korek kayu estetik.',
      benefits: [
        'Solusi menyeluruh untuk reset mental akhir pekan di rumah',
        'Ideal sebagai hadiah self-care untuk sahabat maupun diri sendiri',
        'Menggabungkan terapi aroma, cahaya hangat, dan relaksasi mata',
      ],
      aromaNotes: ['Organic Lavender Buds', 'Vanilla & Honey', 'Eucalyptus Mist'],
      usageGuide:
        'Mulai dengan mandi air hangat bersama shower steamer, semprotkan Zen Spray ke bantal, lalu gunakan relaxation pillow selama 15 menit.',
      moodTags: ['stress', 'sleep', 'anxiety'],
      variants: [
        { id: 'box-std', label: 'Standard Box', price: 389000, stock: 10 },
        { id: 'box-dlx', label: 'Deluxe Box + Pouch', price: 469000, stock: 6 },
      ],
    },
  ];

  const DEFAULT_NOTIFICATIONS = [
    {
      id: 'notif-1',
      title: 'Promo Akhir Pekan: Kode CALM15',
      message: 'Nikmati potongan 15% untuk pembelian Essential Oil & Gift Box.',
      timeLabel: 'Baru saja',
      unread: true,
      type: 'promo',
      targetProductId: 'lavender-essential-oil',
    },
    {
      id: 'notif-2',
      title: 'Waktunya Evening Wind-Down',
      message: 'Nyalakan diffuser atau oleskan Liquid Sleep Roll-On 30 menit sebelum tidur.',
      timeLabel: '2 jam lalu',
      unread: true,
      type: 'routine',
    },
  ];

  const DEFAULT_ROUTINES = [
    {
      id: 'rt-morning',
      title: 'Morning Clarity & Focus',
      time: '07:30',
      aromaTip: 'Oles Deep Breath Roll-On sebelum mulai aktivitas',
      durationMinutes: 3,
      enabled: true,
      completedToday: true,
    },
    {
      id: 'rt-afternoon',
      title: 'Afternoon Mind Reset',
      time: '14:30',
      aromaTip: 'Napas dalam 1 menit di dekat Clean Linen Diffuser',
      durationMinutes: 5,
      enabled: true,
      completedToday: false,
    },
    {
      id: 'rt-evening',
      title: 'Evening Sleep Ritual',
      time: '21:30',
      aromaTip: 'Teteskan 3 tetes Lavender Essential Oil sebelum tidur',
      durationMinutes: 10,
      enabled: true,
      completedToday: false,
    },
  ];

  const DEFAULT_JOURNAL = [
    {
      id: 'jr-1',
      dateLabel: 'Hari ini · 08:15',
      mood: 'focus',
      moodLabel: 'Butuh Fokus',
      aromaUsed: 'Deep Breath Roll-On',
      note: 'Memulai pagi dengan 3 menit pernapasan sadar sebelum beraktivitas. Kepala terasa jauh lebih ringan.',
      stressBefore: 6,
      stressAfter: 3,
    },
  ];

  const DEFAULT_PROFILE = {
    name: 'Alya Rahmadini',
    ageGroup: '22 tahun · Gen Z',
    email: 'alya.calm@veranne.id',
    primaryGoal: 'sleep',
    preferredTime: '21:30 WIB',
  };

  function loadStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStore(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Abaikan jika penyimpanan penuh
    }
  }

  const state = {
    activeTab: 'home',
    overlay: { type: 'none' },
    activeCategory: 'all',
    searchQuery: '',
    sortBy: 'popular',
    selectedMood: loadStore('veranne_mood', 'sleep'),
    cart: loadStore('veranne_cart', [
      { productId: 'lavender-essential-oil', variantId: 'lav-10', quantity: 1 },
    ]),
    promoCode: loadStore('veranne_promo', ''),
    wishlistIds: loadStore('veranne_wishlist', ['lavender-essential-oil']),
    notifications: loadStore('veranne_notifications', DEFAULT_NOTIFICATIONS),
    routines: loadStore('veranne_routines', DEFAULT_ROUTINES),
    journalEntries: loadStore('veranne_journal', DEFAULT_JOURNAL),
    orders: loadStore('veranne_orders', []),
    profile: loadStore('veranne_profile', DEFAULT_PROFILE),
    selectedVariantId: null,
    pdpQuantity: 1,
    shippingOption: 'regular',
    paymentMethod: 'QRIS',
    confirmedOrder: null,
    breathingActive: false,
    breathSeconds: 0,
    breathTimerId: null,
    showAddRoutine: false,
    editingProfile: false,
  };

  function persistAll() {
    saveStore('veranne_mood', state.selectedMood);
    saveStore('veranne_cart', state.cart);
    saveStore('veranne_promo', state.promoCode);
    saveStore('veranne_wishlist', state.wishlistIds);
    saveStore('veranne_notifications', state.notifications);
    saveStore('veranne_routines', state.routines);
    saveStore('veranne_journal', state.journalEntries);
    saveStore('veranne_orders', state.orders);
    saveStore('veranne_profile', state.profile);
  }

  function formatRupiah(amount) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
      .format(amount)
      .replace('IDR', 'Rp')
      .trim();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getCategorySvg(catKey) {
    if (catKey === 'Essential Oil') {
      return `
        <svg viewBox="0 0 40 40" fill="none" class="category-icon-svg" aria-hidden="true">
          <path d="M12 27C10.5 21 10.5 14 14 8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M11.5 19.5C8.5 18.5 7 16 8.5 14C10.5 14.5 11.5 17 11.5 19.5Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
          <path d="M12.5 13.5C10 12 9.5 9.5 11 8C12.8 8.8 13.2 11.2 12.5 13.5Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
          <rect x="20.5" y="7" width="5" height="4.5" rx="1.2" stroke="currentColor" stroke-width="1.5"/>
          <path d="M19 11.5H27" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M20 11.5H26L28 15.5V30.5C28 31.6 27.1 32.5 26 32.5H20C18.9 32.5 18 31.6 18 30.5V15.5L20 11.5Z" fill="#F6F0E6" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
          <rect x="20" y="18.5" width="6" height="9" rx="0.8" stroke="currentColor" stroke-width="1.2"/>
          <path d="M23 21.2C23 21.2 21.6 22.8 21.6 23.7C21.6 24.5 22.2 25.1 23 25.1C23.8 25.1 24.4 24.5 24.4 23.7C24.4 22.8 23 21.2 23 21.2Z" fill="currentColor"/>
        </svg>`;
    }
    if (catKey === 'Diffuser') {
      return `
        <svg viewBox="0 0 40 40" fill="none" class="category-icon-svg" aria-hidden="true">
          <path d="M18 16L11 6.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M19.5 16L16.5 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M20.5 16L23.5 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M22 16L29 6.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M26 11C28.5 9.5 31 10 31.5 12C29.5 13 27 12.5 26 11Z" stroke="currentColor" stroke-width="1.2"/>
          <rect x="16.5" y="15.5" width="7" height="3" rx="0.8" stroke="currentColor" stroke-width="1.4"/>
          <path d="M13 23C13 20.2 15.2 18.5 18 18.5H22C24.8 18.5 27 20.2 27 23V29.5C27 31.4 25.4 33 23.5 33H16.5C14.6 33 13 31.4 13 29.5V23Z" fill="#F6F0E6" stroke="currentColor" stroke-width="1.5"/>
          <path d="M16 24.5H24M17 27.5H23" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
        </svg>`;
    }
    if (catKey === 'Aromatherapy Roll On') {
      return `
        <svg viewBox="0 0 40 40" fill="none" class="category-icon-svg" aria-hidden="true">
          <rect x="15.5" y="12.5" width="9" height="21" rx="2.2" fill="#F6F0E6" stroke="currentColor" stroke-width="1.5"/>
          <path d="M17 12.5V9.5C17 7.8 18.3 6.5 20 6.5C21.7 6.5 23 7.8 23 9.5V12.5" stroke="currentColor" stroke-width="1.5"/>
          <circle cx="20" cy="6.8" r="2.2" fill="currentColor"/>
          <rect x="17.5" y="17.5" width="5" height="10" rx="0.8" stroke="currentColor" stroke-width="1.2"/>
        </svg>`;
    }
    return `
      <svg viewBox="0 0 40 40" fill="none" class="category-icon-svg" aria-hidden="true">
        <circle cx="10.5" cy="20" r="2.2" fill="currentColor"/>
        <circle cx="16.8" cy="20" r="2.2" fill="currentColor"/>
        <circle cx="23.2" cy="20" r="2.2" fill="currentColor"/>
        <circle cx="29.5" cy="20" r="2.2" fill="currentColor"/>
      </svg>`;
  }

  let toastTimer = null;
  function showToast(message, showCartLink = false) {
    const toastEl = document.getElementById('toast');
    const msgEl = document.getElementById('toast-message');
    const actionEl = document.getElementById('toast-action');
    msgEl.textContent = message;
    actionEl.classList.toggle('hidden', !showCartLink);
    toastEl.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, 2800);
  }

  function updateChrome() {
    const cartTotal = state.cart.reduce((s, item) => s + item.quantity, 0);
    const unreadCount = state.notifications.filter((n) => n.unread).length;

    const desktopCartCount = document.getElementById('desktop-cart-count');
    if (desktopCartCount) desktopCartCount.textContent = `(${cartTotal})`;

    const desktopNotifBadge = document.getElementById('desktop-notif-badge');
    if (desktopNotifBadge) {
      desktopNotifBadge.textContent = String(unreadCount);
      desktopNotifBadge.classList.toggle('hidden', unreadCount === 0);
    }

    document.querySelectorAll('.desktop-nav-link').forEach((btn) => {
      const isCurrent = state.overlay.type === 'none' && btn.dataset.nav === state.activeTab;
      btn.classList.toggle('is-active', isCurrent);
    });

    const mobileNav = document.getElementById('mobile-bottom-nav');
    if (mobileNav) {
      mobileNav.classList.toggle('hidden', state.overlay.type !== 'none');
      mobileNav.querySelectorAll('.mobile-tab-btn').forEach((btn) => {
        const isCurrent = btn.dataset.nav === state.activeTab;
        btn.classList.toggle('is-active', isCurrent);
        if (isCurrent) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
      });
    }
  }

  function renderProductCard(product) {
    const saved = state.wishlistIds.includes(product.id);
    const basePrice = product.variants[0].price;
    return `
      <article class="product-card">
        <div>
          <div class="product-media">
            <button type="button" data-open-product="${product.id}" style="width:100%;height:100%;display:block;" aria-label="Lihat detail ${escapeHtml(product.name)}">
              <img src="${product.image}" alt="${escapeHtml(product.name)}" referrerpolicy="no-referrer" />
            </button>
            <button type="button" class="wishlist-float-btn ${saved ? 'is-saved' : ''}" data-toggle-wishlist="${product.id}" aria-label="Simpan ${escapeHtml(product.name)}">
              ${saved ? '♥' : '♡'}
            </button>
          </div>
          <button type="button" class="product-body" data-open-product="${product.id}">
            <div class="product-cat">${escapeHtml(product.category)}</div>
            <h3 class="product-name">${escapeHtml(product.name)}</h3>
            <div class="product-meta tabular-nums">
              <span style="color:var(--gold)">★</span>
              <strong style="color:var(--espresso)">${product.rating.toFixed(1)}</strong>
              <span>·</span>
              <span>${escapeHtml(product.reviewCountText)}</span>
            </div>
          </button>
        </div>
        <div class="product-foot">
          <span class="product-price tabular-nums">${formatRupiah(basePrice)}</span>
          <button type="button" class="btn-quick-add" data-quick-add="${product.id}">
            <span class="label-mobile">+ Beli</span>
            <span class="label-desktop">+ Keranjang</span>
          </button>
        </div>
      </article>
    `;
  }

  function renderHome() {
    const cartTotal = state.cart.reduce((s, i) => s + i.quantity, 0);
    const unreadCount = state.notifications.filter((n) => n.unread).length;
    const activeMood = MOOD_OPTIONS.find((m) => m.id === state.selectedMood) || MOOD_OPTIONS[0];
    const recommended = PRODUCTS.filter((p) => p.moodTags.includes(state.selectedMood));
    const nextRoutine =
      state.routines.find((r) => r.enabled && !r.completedToday) || state.routines[0];

    return `
      <header class="mobile-brand-header">
        <button type="button" id="mobile-cart-btn" class="icon-circle-btn" aria-label="Buka keranjang belanja">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="icon-22" aria-hidden="true">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          ${cartTotal > 0 ? `<span class="badge-count tabular-nums">${cartTotal}</span>` : ''}
        </button>
        <button type="button" class="mobile-logo-btn" data-scroll-top aria-label="Véranne Aromatherapy">
          <img src="${BRAND_LOGO}" alt="Véranne Aromatherapy" class="mobile-logo-img" />
        </button>
        <button type="button" id="mobile-notif-btn" class="icon-circle-btn" aria-label="Buka notifikasi">
          <svg viewBox="0 0 24 24" fill="currentColor" class="icon-22" aria-hidden="true">
            <path d="M12 2.5a1.5 1.5 0 0 0-1.5 1.5v.44A6.5 6.5 0 0 0 5.5 10.75V15l-1.65 2.2A1 1 0 0 0 4.65 18.8h14.7a1 1 0 0 0 .8-1.6L18.5 15v-4.25a6.5 6.5 0 0 0-5-6.31V4A1.5 1.5 0 0 0 12 2.5Zm-2.5 17.5a2.5 2.5 0 0 0 5 0h-5Z"/>
          </svg>
          ${unreadCount > 0 ? `<span class="badge-count tabular-nums">${unreadCount}</span>` : ''}
        </button>
      </header>

      <div class="container page-wrap">
        <form id="home-search-form" class="search-form">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="icon-16 search-icon-left" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input type="search" id="home-search-input" class="search-input" value="${escapeHtml(state.searchQuery)}" placeholder="Cari Aromatherapy..." aria-label="Cari produk aromatherapy" />
          <button type="submit" class="search-right-btn" aria-label="Cari">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="icon-16" aria-hidden="true">
              <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>
            </svg>
          </button>
        </form>

        <section class="hero-banner" aria-label="Sorotan Utama Véranne">
          <div class="hero-grid">
            <div>
              <p class="hero-kicker">Koleksi Relaksasi Harian · Gen Z Wellness</p>
              <h1 class="hero-title">Find Your Calm with Veranne</h1>
              <p class="hero-desc">
                Aroma botani murni untuk membantu tidur lebih nyenyak, meredakan stres harian, dan menjaga ketenangan pikiran.
              </p>
              <div class="hero-cta-row">
                <button type="button" class="btn-primary-pill" data-select-category="all">
                  <span>Explore</span>
                  <span>→</span>
                </button>
                <button type="button" class="btn-secondary-pill" data-nav="journal">
                  Mulai Rutinitas Napas
                </button>
              </div>
            </div>
            <button type="button" class="hero-visual-btn" data-open-product="spring-linen-candle" aria-label="Lihat Spring Linen Soy Candle">
              <img src="6.jpeg" alt="Spring Linen Soy Candle Véranne" />
              <div class="hero-visual-caption">
                <strong style="display:block;font-size:13px;">Spring Linen Soy Candle</strong>
                <span style="font-size:11px;opacity:0.85;">Hand-Poured · Chamomile &amp; Eucalyptus</span>
              </div>
            </button>
          </div>
        </section>

        <section aria-labelledby="h-kat">
          <div class="section-head">
            <h2 id="h-kat" class="section-title">Kategori</h2>
            <button type="button" class="text-link-btn" data-select-category="all">Lihat semua</button>
          </div>
          <div class="category-grid">
            ${CATEGORIES.map(
              (c) => `
              <button type="button" class="category-card-btn" data-select-category="${c.key}">
                <span class="category-icon-circle">${getCategorySvg(c.key)}</span>
                <div>
                  <span class="category-label">${c.label}</span>
                  <span class="category-desc">${c.desc}</span>
                </div>
              </button>
            `
            ).join('')}
          </div>
        </section>

        <section aria-labelledby="h-rek" style="display:flex;flex-direction:column;gap:14px;">
          <div class="section-head" style="margin-bottom:0;flex-wrap:wrap;">
            <div>
              <h2 id="h-rek" class="section-title">Rekomendasi Untukmu</h2>
              <p style="font-size:12px;color:var(--taupe);margin-top:2px;">
                Pilih kondisi yang kamu rasakan hari ini untuk saran aroma personal
              </p>
            </div>
            <div class="tabs-scroll" role="tablist">
              ${MOOD_OPTIONS.map(
                (m) => `
                <button type="button" class="tab-btn ${m.id === state.selectedMood ? 'is-active' : ''}" data-select-mood="${m.id}">
                  ${m.label}
                </button>`
              ).join('')}
            </div>
          </div>

          <div class="insight-grid">
            <div class="insight-card">
              <div>
                <p style="font-size:13px;font-weight:600;color:var(--espresso);">
                  Aroma Disarankan: ${activeMood.recommendedAroma}
                </p>
                <p style="font-size:12px;color:var(--taupe);margin-top:4px;">${activeMood.shortDesc}</p>
              </div>
              <button type="button" class="btn-outline-sm" data-nav="journal">Latihan Napas</button>
            </div>

            ${
              nextRoutine
                ? `
              <button type="button" class="routine-preview-card" data-nav="journal">
                <div style="display:flex;align-items:center;gap:12px;min-width:0;">
                  <div class="routine-icon-box">${nextRoutine.completedToday ? '✓' : '◷'}</div>
                  <div style="min-width:0;">
                    <div style="font-size:12px;color:var(--sage);font-weight:600;" class="tabular-nums">
                      Pengingat ${nextRoutine.time} WIB · ${nextRoutine.durationMinutes} menit
                    </div>
                    <p style="font-size:14px;font-weight:600;color:var(--espresso);">${escapeHtml(nextRoutine.title)}</p>
                    <p style="font-size:12px;color:var(--taupe);">${escapeHtml(nextRoutine.aromaTip)}</p>
                  </div>
                </div>
                <span style="color:var(--bronze);font-weight:700;">→</span>
              </button>`
                : ''
            }
          </div>

          <div class="product-grid">
            ${recommended.map(renderProductCard).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function renderShop() {
    const cartTotal = state.cart.reduce((s, i) => s + i.quantity, 0);
    const q = state.searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catOk = state.activeCategory === 'all' || p.category === state.activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return [p.name, p.subtitle, p.category, p.description, ...p.aromaNotes]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    if (state.sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.variants[0].price - b.variants[0].price);
    } else if (state.sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.variants[0].price - a.variants[0].price);
    } else {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    const tabs = ['all', 'Essential Oil', 'Diffuser', 'Aromatherapy Roll On', 'Others'];

    return `
      <header class="mobile-sticky-header">
        <button type="button" class="icon-circle-btn" data-nav="home" aria-label="Kembali">←</button>
        <h1 class="mobile-sticky-title">Katalog &amp; Cari Aroma</h1>
        <button type="button" id="shop-mobile-cart-btn" class="icon-circle-btn" aria-label="Keranjang">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="icon-22">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
          ${cartTotal > 0 ? `<span class="badge-count tabular-nums">${cartTotal}</span>` : ''}
        </button>
      </header>

      <div class="container page-wrap">
        <div class="desktop-page-head">
          <div>
            <h1 class="page-title-lg">Katalog Aromatherapy</h1>
            <p class="page-subtitle">Temukan essential oil, diffuser, roll-on, dan paket relaksasi pilihan</p>
          </div>
          <div style="width:360px;">
            <input type="search" id="shop-search-input-desktop" class="search-input" style="padding-left:16px;padding-right:16px;" value="${escapeHtml(state.searchQuery)}" placeholder="Cari produk atau aroma..." />
          </div>
        </div>

        <div class="search-form label-mobile" style="margin:0;">
          <input type="search" id="shop-search-input-mobile" class="search-input" style="padding-left:16px;" value="${escapeHtml(state.searchQuery)}" placeholder="Cari produk atau aroma..." />
        </div>

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
          <div class="tabs-scroll" role="tablist">
            ${tabs
              .map(
                (t) => `
              <button type="button" class="tab-btn ${state.activeCategory === t ? 'is-dark-active' : ''}" data-filter-category="${t}">
                ${t === 'all' ? 'Semua' : t === 'Aromatherapy Roll On' ? 'Roll On' : t}
              </button>`
              )
              .join('')}
          </div>
          <div style="display:flex;align-items:center;gap:12px;font-size:12px;color:var(--taupe);">
            <span class="tabular-nums">Menampilkan ${list.length} produk</span>
            <select id="shop-sort-select" class="form-select" style="width:auto;padding:6px 10px;">
              <option value="popular" ${state.sortBy === 'popular' ? 'selected' : ''}>Rating Tertinggi</option>
              <option value="price-asc" ${state.sortBy === 'price-asc' ? 'selected' : ''}>Harga Terendah</option>
              <option value="price-desc" ${state.sortBy === 'price-desc' ? 'selected' : ''}>Harga Tertinggi</option>
            </select>
          </div>
        </div>

        ${
          list.length === 0
            ? `<div class="surface-card" style="text-align:center;padding:36px;max-width:460px;margin:0 auto;">
                 <h2 class="font-display" style="font-size:24px;">Aroma tidak ditemukan</h2>
                 <p style="font-size:13px;color:var(--taupe);margin:8px 0 16px;">Coba kata kunci lain atau tampilkan semua kategori.</p>
                 <button type="button" id="reset-shop-btn" class="btn-primary-pill">Tampilkan Semua</button>
               </div>`
            : `<div class="product-grid">${list.map(renderProductCard).join('')}</div>`
        }
      </div>
    `;
  }

  function renderProductDetail() {
    const product = PRODUCTS.find((p) => p.id === state.overlay.productId);
    if (!product) return '';
    const variant =
      product.variants.find((v) => v.id === state.selectedVariantId) || product.variants[0];
    const saved = state.wishlistIds.includes(product.id);

    return `
      <header class="mobile-sticky-header" style="grid-template-columns:44px 1fr 88px;">
        <button type="button" class="icon-circle-btn" data-close-overlay aria-label="Kembali">←</button>
        <span style="font-size:12px;color:var(--taupe);text-align:center;">${escapeHtml(product.category)}</span>
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" class="icon-circle-btn" data-toggle-wishlist="${product.id}" aria-label="Simpan">
            <span style="font-size:18px;color:${saved ? 'var(--danger)' : 'var(--umber)'}">${saved ? '♥' : '♡'}</span>
          </button>
          <button type="button" id="pdp-share-btn" class="icon-circle-btn" aria-label="Bagikan">↗</button>
        </div>
      </header>

      <div class="container page-wrap">
        <div class="desktop-page-head" style="border-bottom:none;padding-bottom:0;">
          <button type="button" class="text-link-btn" data-close-overlay style="font-size:14px;">← Kembali ke katalog</button>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn-outline-sm" data-toggle-wishlist="${product.id}">${saved ? '♥ Tersimpan' : '♡ Simpan'}</button>
            <button type="button" id="pdp-share-desktop-btn" class="btn-outline-sm">Bagikan</button>
          </div>
        </div>

        <div class="pdp-grid">
          <div class="pdp-image-box">
            <img src="${product.image}" alt="${escapeHtml(product.name)}" />
          </div>

          <div style="display:flex;flex-direction:column;gap:18px;">
            <div>
              <div style="font-size:12px;font-weight:600;color:var(--bronze);">${escapeHtml(product.category)} · ${escapeHtml(product.subtitle)}</div>
              <h1 class="pdp-title" style="margin-top:4px;">${escapeHtml(product.name)}</h1>
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:8px;">
                <span class="pdp-price tabular-nums">${formatRupiah(variant.price)}</span>
                <span style="font-size:13px;color:var(--taupe);" class="tabular-nums">
                  <span style="color:var(--gold);">★★★★★</span> <strong>${product.rating.toFixed(1)}</strong> | ${product.reviewCountText}
                </span>
              </div>
            </div>

            <div>
              <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px;">
                <strong>Size / Varian</strong>
                <span style="color:var(--taupe);" class="tabular-nums">Stok: ${variant.stock}</span>
              </div>
              <div class="variant-list">
                ${product.variants
                  .map(
                    (v) => `
                  <button type="button" class="variant-btn ${v.id === variant.id ? 'is-active' : ''}" data-select-variant="${v.id}">
                    ${escapeHtml(v.label)}
                  </button>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="pdp-inline-buy">
              <div class="qty-stepper">
                <button type="button" class="qty-btn" data-pdp-qty="-1">−</button>
                <span class="qty-val tabular-nums">${state.pdpQuantity}</span>
                <button type="button" class="qty-btn" data-pdp-qty="1">+</button>
              </div>
              <button type="button" id="pdp-add-desktop" class="btn-full-cta">
                <span>Tambah ke keranjang</span>
                <span class="tabular-nums">· ${formatRupiah(variant.price * state.pdpQuantity)}</span>
              </button>
            </div>

            <div style="padding:14px 0;border-top:1px solid var(--border-soft);border-bottom:1px solid var(--border-soft);">
              <strong style="font-size:13px;">Karakter Aroma</strong>
              <p style="font-size:13px;color:var(--taupe);margin-top:4px;">${product.aromaNotes.join(' · ')}</p>
            </div>

            <div>
              <strong style="font-size:14px;">Informasi &amp; Manfaat</strong>
              <p style="font-size:14px;color:var(--umber);line-height:1.6;margin-top:6px;">${escapeHtml(product.description)}</p>
              <ul style="padding-left:18px;margin:10px 0 0;font-size:13px;line-height:1.6;">
                ${product.benefits.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
              </ul>
            </div>

            <div class="linen-card">
              <strong style="font-size:13px;">Cara Penggunaan</strong>
              <p style="font-size:13px;color:var(--umber);line-height:1.55;margin-top:4px;">${escapeHtml(product.usageGuide)}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="sticky-bottom-cta">
        <div class="qty-stepper">
          <button type="button" class="qty-btn" data-pdp-qty="-1">−</button>
          <span class="qty-val tabular-nums">${state.pdpQuantity}</span>
          <button type="button" class="qty-btn" data-pdp-qty="1">+</button>
        </div>
        <button type="button" id="pdp-add-mobile" class="btn-full-cta">
          Tambah ke keranjang
        </button>
      </div>
    `;
  }

  function calcCartTotals() {
    const detailed = state.cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        const variant = product?.variants.find((v) => v.id === item.variantId);
        return product && variant ? { ...item, product, variant } : null;
      })
      .filter(Boolean);

    const subtotal = detailed.reduce((s, i) => s + i.variant.price * i.quantity, 0);
    const code = state.promoCode.trim().toUpperCase();
    const rate = code === 'CALM15' ? 0.15 : code === 'VERANNE10' ? 0.1 : 0;
    const discount = Math.round(subtotal * rate);
    const baseShipping = subtotal >= 250000 || subtotal === 0 ? 0 : 15000;
    const shippingCost = state.shippingOption === 'express' ? 25000 : baseShipping;
    const total = Math.max(0, subtotal - discount + shippingCost);
    return { detailed, subtotal, discount, baseShipping, shippingCost, total, code };
  }

  function renderCart() {
    const { detailed, subtotal, discount, baseShipping, total, code } = calcCartTotals();
    const count = detailed.reduce((s, i) => s + i.quantity, 0);
    const remaining = Math.max(0, 250000 - subtotal);
    const pct = Math.min(100, Math.round((subtotal / 250000) * 100));

    return `
      <header class="mobile-sticky-header" style="grid-template-columns:44px 1fr 56px;">
        <button type="button" class="icon-circle-btn" data-close-overlay aria-label="Kembali">←</button>
        <h1 class="mobile-sticky-title">Keranjang Belanja</h1>
        <span style="font-size:12px;color:var(--taupe);text-align:right;" class="tabular-nums">${count} item</span>
      </header>

      <div class="container page-wrap">
        <div class="desktop-page-head" style="border-bottom:none;padding-bottom:0;">
          <div>
            <button type="button" class="text-link-btn" data-close-overlay>← Lanjutkan Belanja</button>
            <h1 class="page-title-lg" style="margin-top:4px;">Keranjang Belanja (${count} item)</h1>
          </div>
        </div>

        ${
          detailed.length === 0
            ? `<div class="surface-card" style="max-width:440px;margin:24px auto;text-align:center;padding:36px;">
                 <h2 class="font-display" style="font-size:26px;">Keranjang masih kosong</h2>
                 <p style="font-size:13px;color:var(--taupe);margin:8px 0 18px;">Temukan essential oil, diffuser, atau roll-on favoritmu.</p>
                 <button type="button" class="btn-primary-pill" data-nav="shop">Jelajahi Produk</button>
               </div>`
            : `
          <div class="two-col-split">
            <div style="display:flex;flex-direction:column;gap:14px;">
              <div class="linen-card">
                <div style="display:flex;justify-content:space-between;font-size:12px;">
                  <span>${remaining === 0 ? '<strong style="color:var(--sage);">Gratis Ongkir Reguler Aktif!</strong>' : `Tambah <strong>${formatRupiah(remaining)}</strong> lagi untuk Gratis Ongkir`}</span>
                  <span class="tabular-nums">${pct}%</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
              </div>

              ${detailed
                .map(
                  (item) => `
                <div class="surface-card" style="display:flex;gap:14px;align-items:center;">
                  <img src="${item.product.image}" alt="${escapeHtml(item.product.name)}" style="width:84px;height:84px;border-radius:12px;object-fit:cover;flex-shrink:0;" />
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;justify-content:space-between;gap:8px;">
                      <div>
                        <strong style="font-size:14px;">${escapeHtml(item.product.name)}</strong>
                        <p style="font-size:12px;color:var(--taupe);margin-top:2px;">${escapeHtml(item.variant.label)}</p>
                      </div>
                      <button type="button" data-remove-cart="${item.productId}::${item.variantId}" style="color:var(--muted);padding:4px;" aria-label="Hapus">✕</button>
                    </div>
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;">
                      <strong class="tabular-nums">${formatRupiah(item.variant.price * item.quantity)}</strong>
                      <div class="qty-stepper" style="height:34px;">
                        <button type="button" class="qty-btn" style="width:28px;height:28px;" data-cart-qty="${item.productId}::${item.variantId}::-1">−</button>
                        <span class="qty-val tabular-nums">${item.quantity}</span>
                        <button type="button" class="qty-btn" style="width:28px;height:28px;" data-cart-qty="${item.productId}::${item.variantId}::1">+</button>
                      </div>
                    </div>
                  </div>
                </div>`
                )
                .join('')}
            </div>

            <div style="display:flex;flex-direction:column;gap:14px;">
              <form id="promo-form" class="surface-card" style="display:flex;flex-direction:column;gap:10px;">
                <label for="promo-input" style="font-size:13px;font-weight:600;">Kode Promo (Coba: CALM15)</label>
                <div style="display:flex;gap:8px;">
                  <input id="promo-input" type="text" class="form-input" value="${escapeHtml(state.promoCode)}" placeholder="Masukkan kode promo" />
                  <button type="submit" class="btn-primary-pill" style="border-radius:12px;background-color:var(--umber);">Pakai</button>
                </div>
              </form>

              <div class="surface-card" style="display:flex;flex-direction:column;gap:10px;font-size:13px;">
                <h2 class="font-display" style="font-size:22px;">Ringkasan Belanja</h2>
                <div style="display:flex;justify-content:space-between;color:var(--taupe);">
                  <span>Subtotal</span><span class="tabular-nums">${formatRupiah(subtotal)}</span>
                </div>
                ${
                  discount > 0
                    ? `<div style="display:flex;justify-content:space-between;color:var(--sage);"><span>Diskon (${code})</span><span class="tabular-nums">-${formatRupiah(discount)}</span></div>`
                    : ''
                }
                <div style="display:flex;justify-content:space-between;color:var(--taupe);">
                  <span>Ongkos Kirim</span><span class="tabular-nums">${baseShipping === 0 ? 'Gratis' : formatRupiah(baseShipping)}</span>
                </div>
                <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:700;padding-top:10px;border-top:1px solid var(--border-soft);">
                  <span>Total</span><span class="tabular-nums">${formatRupiah(subtotal - discount + baseShipping)}</span>
                </div>
                <button type="button" id="go-checkout-desktop" class="btn-full-cta pdp-inline-buy" style="justify-content:space-between;">
                  <span>Lanjut ke Checkout</span>
                  <span class="tabular-nums">${formatRupiah(subtotal - discount + baseShipping)}</span>
                </button>
              </div>
            </div>
          </div>
          <div class="sticky-bottom-cta">
            <button type="button" id="go-checkout-mobile" class="btn-full-cta" style="justify-content:space-between;">
              <span>Lanjut ke Checkout</span>
              <span class="tabular-nums">${formatRupiah(subtotal - discount + baseShipping)}</span>
            </button>
          </div>`
        }
      </div>
    `;
  }

  function renderCheckout() {
    if (state.confirmedOrder) {
      const o = state.confirmedOrder;
      return `
        <div class="container page-wrap" style="max-width:600px;">
          <div class="surface-card" style="text-align:center;padding:28px;">
            <div style="width:52px;height:52px;border-radius:999px;background:var(--sage-bg);color:var(--sage);display:flex;align-items:center;justify-content:center;margin:0 auto 12px;font-size:24px;">✓</div>
            <p style="font-size:12px;font-weight:600;color:var(--sage);">Pembayaran &amp; Konfirmasi Berhasil</p>
            <h1 class="font-display" style="font-size:32px;margin:4px 0;">Pesanan #${o.id}</h1>
            <p style="font-size:13px;color:var(--taupe);">Terima kasih, ${escapeHtml(o.recipientName)}. Paket aromatherapy kamu sedang disiapkan.</p>
          </div>
          <div class="surface-card" style="display:flex;flex-direction:column;gap:10px;font-size:13px;">
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--taupe);">Status</span><strong style="color:var(--sage);">${o.status}</strong></div>
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--taupe);">Metode</span><strong>${o.paymentMethod}</strong></div>
            <div style="display:flex;justify-content:space-between;gap:12px;"><span style="color:var(--taupe);">Alamat</span><span style="text-align:right;">${escapeHtml(o.address)}</span></div>
            <div style="border-top:1px solid var(--border-soft);padding-top:10px;display:flex;justify-content:space-between;font-size:15px;font-weight:700;">
              <span>Total Dibayar</span><span class="tabular-nums">${formatRupiah(o.total)}</span>
            </div>
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <button type="button" class="btn-full-cta" data-nav="profile">Lihat Riwayat Pesanan</button>
            <button type="button" class="btn-full-cta" style="background:var(--bg-card);color:var(--espresso);border:1px solid var(--border-strong);" data-nav="home">Kembali ke Beranda</button>
          </div>
        </div>`;
    }

    const { detailed, subtotal, discount, baseShipping, shippingCost, total } = calcCartTotals();
    const methods = ['QRIS', 'E-Wallet', 'Transfer VA', 'COD'];

    return `
      <header class="mobile-sticky-header">
        <button type="button" class="icon-circle-btn" data-open-cart aria-label="Kembali">←</button>
        <h1 class="mobile-sticky-title">Pembayaran &amp; Konfirmasi</h1>
        <span></span>
      </header>

      <div class="container page-wrap">
        <div class="desktop-page-head" style="border-bottom:none;padding-bottom:0;">
          <div>
            <button type="button" class="text-link-btn" data-open-cart>← Kembali ke Keranjang</button>
            <h1 class="page-title-lg" style="margin-top:4px;">Pembayaran &amp; Konfirmasi</h1>
          </div>
        </div>

        <form id="checkout-form" class="two-col-split">
          <div style="display:flex;flex-direction:column;gap:16px;">
            <section class="surface-card" style="display:flex;flex-direction:column;gap:12px;">
              <h2 style="font-size:15px;font-weight:600;">Alamat Pengiriman</h2>
              <input id="chk-name" type="text" class="form-input" value="${escapeHtml(state.profile.name)}" placeholder="Nama Penerima" required />
              <input id="chk-phone" type="tel" class="form-input" value="0812-3456-7890" placeholder="Nomor WhatsApp" required />
              <textarea id="chk-address" rows="2" class="form-textarea" required>Jl. Kemang Raya No. 42, Jakarta Selatan, 12730</textarea>
            </section>

            <section class="surface-card" style="display:flex;flex-direction:column;gap:10px;">
              <h2 style="font-size:15px;font-weight:600;">Layanan Pengiriman</h2>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <button type="button" class="choice-card ${state.shippingOption === 'regular' ? 'is-selected' : ''}" data-ship="regular">
                  <div><strong style="font-size:13px;">Reguler</strong><div style="font-size:12px;color:var(--taupe);">${baseShipping === 0 ? 'Gratis' : formatRupiah(baseShipping)}</div></div>
                </button>
                <button type="button" class="choice-card ${state.shippingOption === 'express' ? 'is-selected' : ''}" data-ship="express">
                  <div><strong style="font-size:13px;">Same-Day</strong><div style="font-size:12px;color:var(--taupe);">${formatRupiah(25000)}</div></div>
                </button>
              </div>
            </section>

            <section class="surface-card" style="display:flex;flex-direction:column;gap:10px;">
              <h2 style="font-size:15px;font-weight:600;">Metode Pembayaran</h2>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                ${methods
                  .map(
                    (pm) => `
                  <button type="button" class="choice-card ${state.paymentMethod === pm ? 'is-selected' : ''}" data-pay="${pm}">
                    <strong style="font-size:13px;">${pm}</strong>
                    <span>${state.paymentMethod === pm ? '●' : '○'}</span>
                  </button>`
                  )
                  .join('')}
              </div>
            </section>
          </div>

          <section class="surface-card" style="display:flex;flex-direction:column;gap:10px;font-size:13px;">
            <h2 class="font-display" style="font-size:22px;">Ringkasan Pesanan</h2>
            ${detailed.map((i) => `<div style="display:flex;justify-content:space-between;"><span>${i.quantity}× ${escapeHtml(i.product.name)}</span><span class="tabular-nums">${formatRupiah(i.variant.price * i.quantity)}</span></div>`).join('')}
            <div style="display:flex;justify-content:space-between;color:var(--taupe);padding-top:8px;border-top:1px solid var(--border-soft);">
              <span>Subtotal</span><span class="tabular-nums">${formatRupiah(subtotal)}</span>
            </div>
            ${discount > 0 ? `<div style="display:flex;justify-content:space-between;color:var(--sage);"><span>Diskon</span><span class="tabular-nums">-${formatRupiah(discount)}</span></div>` : ''}
            <div style="display:flex;justify-content:space-between;color:var(--taupe);">
              <span>Ongkir</span><span class="tabular-nums">${shippingCost === 0 ? 'Gratis' : formatRupiah(shippingCost)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:700;padding-top:10px;border-top:1px solid var(--border-soft);">
              <span>Total</span><span class="tabular-nums">${formatRupiah(total)}</span>
            </div>
            <button type="submit" class="btn-full-cta pdp-inline-buy" style="justify-content:space-between;">
              <span>Konfirmasi &amp; Bayar</span><span class="tabular-nums">${formatRupiah(total)}</span>
            </button>
          </section>
        </form>
      </div>

      <div class="sticky-bottom-cta">
        <button type="submit" form="checkout-form" class="btn-full-cta" style="justify-content:space-between;">
          <span>Konfirmasi &amp; Bayar</span><span class="tabular-nums">${formatRupiah(total)}</span>
        </button>
      </div>
    `;
  }

  function renderJournal() {
    const activeMood = MOOD_OPTIONS.find((m) => m.id === state.selectedMood) || MOOD_OPTIONS[0];
    const doneCount = state.routines.filter((r) => r.completedToday).length;
    const pos = state.breathSeconds % 14;
    const phaseText = !state.breathingActive
      ? `Rekomendasi: ${activeMood.recommendedAroma}`
      : pos < 4
      ? 'Tarik napas perlahan...'
      : pos < 8
      ? 'Tahan sejenak...'
      : 'Hembuskan lembut...';
    const circleClass =
      state.breathingActive && pos < 4 ? 'inhale' : state.breathingActive && pos >= 8 ? 'exhale' : '';
    const mm = Math.floor(state.breathSeconds / 60);
    const ss = String(state.breathSeconds % 60).padStart(2, '0');

    return `
      <header class="mobile-sticky-header" style="grid-template-columns:1fr auto;">
        <h1 class="mobile-sticky-title" style="text-align:left;">Jurnal &amp; Rutinitas</h1>
        <span style="font-size:12px;font-weight:600;color:var(--sage);" class="tabular-nums">${doneCount}/${state.routines.length} selesai</span>
      </header>

      <div class="container page-wrap">
        <div class="desktop-page-head">
          <div>
            <h1 class="page-title-lg">Jurnal &amp; Rutinitas Relaksasi</h1>
            <p class="page-subtitle">Latihan napas terpandu, pengingat jadwal harian, dan refleksi mood</p>
          </div>
          <span style="font-size:14px;font-weight:600;color:var(--sage);" class="tabular-nums">${doneCount}/${state.routines.length} rutinitas selesai hari ini</span>
        </div>

        <div class="two-col-split">
          <div style="display:flex;flex-direction:column;gap:20px;">
            <section class="breathing-card">
              <div>
                <p style="font-size:12px;color:var(--umber);">Sesi Relaksasi Singkat</p>
                <h2 class="font-display" style="font-size:26px;">Latihan Napas &amp; Aroma</h2>
              </div>
              <div style="display:flex;align-items:center;gap:16px;">
                <div class="breath-circle ${circleClass}">
                  <strong style="font-size:18px;" class="tabular-nums">${mm}:${ss}</strong>
                  <span style="font-size:10px;color:var(--taupe);">durasi</span>
                </div>
                <div>
                  <strong style="font-size:14px;">${phaseText}</strong>
                  <p style="font-size:12px;color:var(--umber);margin-top:4px;">${activeMood.breathingGuide}</p>
                </div>
              </div>
              <div style="display:flex;gap:8px;">
                <button type="button" id="breath-toggle-btn" class="btn-full-cta" style="height:42px;">
                  ${state.breathingActive ? '⏸ Jeda Sesi' : '▶ Mulai Bernapas'}
                </button>
                <button type="button" id="breath-reset-btn" class="btn-outline-sm" style="height:42px;border-radius:999px;">↺</button>
              </div>
            </section>

            <form id="journal-form" class="surface-card" style="display:flex;flex-direction:column;gap:12px;">
              <h2 class="font-display" style="font-size:22px;">Catatan Refleksi Mood</h2>
              <div class="tabs-scroll">
                ${MOOD_OPTIONS.map((m) => `<button type="button" class="tab-btn ${m.id === state.selectedMood ? 'is-dark-active' : ''}" data-select-mood="${m.id}">${m.label}</button>`).join('')}
              </div>
              <input id="jr-aroma" type="text" class="form-input" value="Lavender Essential Oil" placeholder="Aroma yang digunakan" />
              <textarea id="jr-note" rows="3" class="form-textarea" placeholder="Bagaimana perasaanmu setelah sesi relaksasi hari ini?" required></textarea>
              <button type="submit" class="btn-full-cta" style="height:42px;">Simpan ke Jurnal</button>
            </form>
          </div>

          <div style="display:flex;flex-direction:column;gap:20px;">
            <section style="display:flex;flex-direction:column;gap:10px;">
              <div class="section-head" style="margin-bottom:0;">
                <h2 class="section-title">Pengingat Rutinitas Harian</h2>
                <button type="button" id="toggle-add-routine-btn" class="text-link-btn">+ Tambah</button>
              </div>
              ${
                state.showAddRoutine
                  ? `<form id="add-routine-form" class="surface-card" style="display:flex;flex-direction:column;gap:8px;">
                       <div style="display:grid;grid-template-columns:1fr 110px;gap:8px;">
                         <input id="rt-title" type="text" class="form-input" placeholder="Nama rutinitas" required />
                         <input id="rt-time" type="time" class="form-input" value="20:00" required />
                       </div>
                       <input id="rt-tip" type="text" class="form-input" placeholder="Catatan aroma (opsional)" />
                       <button type="submit" class="btn-primary-pill">Simpan Pengingat</button>
                     </form>`
                  : ''
              }
              ${state.routines
                .map(
                  (r) => `
                <div class="surface-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
                  <button type="button" data-complete-routine="${r.id}" style="width:36px;height:36px;border-radius:999px;background:${r.completedToday ? 'var(--sage)' : 'var(--bg-linen)'};color:${r.completedToday ? '#fff' : 'var(--bronze)'};flex-shrink:0;">✓</button>
                  <div style="flex:1;min-width:0;">
                    <div style="font-size:11px;color:var(--bronze);font-weight:600;" class="tabular-nums">${r.time} WIB · ${r.durationMinutes} menit</div>
                    <strong style="font-size:14px;${r.completedToday ? 'text-decoration:line-through;color:var(--muted);' : ''}">${escapeHtml(r.title)}</strong>
                    <p style="font-size:12px;color:var(--taupe);">${escapeHtml(r.aromaTip)}</p>
                  </div>
                  <button type="button" class="switch-btn ${r.enabled ? 'is-on' : ''}" data-enable-routine="${r.id}" role="switch" aria-checked="${r.enabled}">
                    <span class="switch-knob"></span>
                  </button>
                </div>`
                )
                .join('')}
            </section>

            <section style="display:flex;flex-direction:column;gap:10px;">
              <h2 class="section-title">Riwayat Refleksi (${state.journalEntries.length})</h2>
              ${state.journalEntries
                .map(
                  (e) => `
                <article class="surface-card">
                  <div style="font-size:11px;color:var(--taupe);display:flex;justify-content:space-between;">
                    <span>${escapeHtml(e.dateLabel)}</span>
                    <span style="color:var(--sage);">Stres ${e.stressBefore} → ${e.stressAfter}</span>
                  </div>
                  <strong style="display:block;font-size:13px;margin:4px 0;">${escapeHtml(e.moodLabel)} · ${escapeHtml(e.aromaUsed)}</strong>
                  <p style="font-size:13px;color:var(--umber);line-height:1.5;">${escapeHtml(e.note)}</p>
                </article>`
                )
                .join('')}
            </section>
          </div>
        </div>
      </div>
    `;
  }

  function renderProfile() {
    const savedProducts = PRODUCTS.filter((p) => state.wishlistIds.includes(p.id));
    const goalLabel = (MOOD_OPTIONS.find((m) => m.id === state.profile.primaryGoal) || MOOD_OPTIONS[0]).label;
    const doneRoutines = state.routines.filter((r) => r.completedToday).length;

    return `
      <header class="mobile-sticky-header" style="grid-template-columns:1fr auto;">
        <h1 class="mobile-sticky-title" style="text-align:left;">Profil Saya</h1>
        <button type="button" id="toggle-edit-profile-mobile" class="text-link-btn">${state.editingProfile ? 'Tutup' : 'Ubah Profil'}</button>
      </header>

      <div class="container page-wrap">
        <div class="desktop-page-head">
          <div>
            <h1 class="page-title-lg">Profil &amp; Personalisasi</h1>
            <p class="page-subtitle">Kelola preferensi aroma, produk tersimpan, dan riwayat pesanan</p>
          </div>
          <button type="button" id="toggle-edit-profile-desktop" class="btn-outline-sm">${state.editingProfile ? 'Tutup Edit' : 'Ubah Personalisasi'}</button>
        </div>

        <div class="two-col-split two-col-profile">
          <section class="surface-card" style="display:flex;flex-direction:column;gap:14px;">
            <div>
              <h2 class="font-display" style="font-size:26px;">${escapeHtml(state.profile.name)}</h2>
              <p style="font-size:12px;color:var(--taupe);">${escapeHtml(state.profile.ageGroup)} · ${escapeHtml(state.profile.email)}</p>
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);text-align:center;padding-top:12px;border-top:1px solid var(--border-soft);">
              <div><strong class="tabular-nums">${doneRoutines}</strong><div style="font-size:11px;color:var(--taupe);">Rutinitas</div></div>
              <div><strong class="tabular-nums">${state.journalEntries.length}</strong><div style="font-size:11px;color:var(--taupe);">Jurnal</div></div>
              <div><strong class="tabular-nums">${state.orders.length}</strong><div style="font-size:11px;color:var(--taupe);">Pesanan</div></div>
            </div>
            <div class="linen-card" style="display:flex;justify-content:space-between;font-size:12px;">
              <span>Fokus: <strong>${goalLabel}</strong></span>
              <span class="tabular-nums">${escapeHtml(state.profile.preferredTime)}</span>
            </div>
            ${
              state.editingProfile
                ? `<form id="edit-profile-form" style="display:flex;flex-direction:column;gap:8px;padding-top:8px;border-top:1px solid var(--border-soft);">
                     <input id="prof-name" type="text" class="form-input" value="${escapeHtml(state.profile.name)}" required />
                     <select id="prof-goal" class="form-select">
                       ${MOOD_OPTIONS.map((m) => `<option value="${m.id}" ${m.id === state.profile.primaryGoal ? 'selected' : ''}>${m.label}</option>`).join('')}
                     </select>
                     <input id="prof-time" type="text" class="form-input" value="${escapeHtml(state.profile.preferredTime)}" />
                     <button type="submit" class="btn-primary-pill">Simpan Personalisasi</button>
                   </form>`
                : ''
            }
          </section>

          <div style="display:flex;flex-direction:column;gap:20px;">
            <section style="display:flex;flex-direction:column;gap:10px;">
              <h2 class="section-title">Produk Tersimpan (${savedProducts.length})</h2>
              ${
                savedProducts.length === 0
                  ? `<div class="surface-card" style="font-size:13px;color:var(--taupe);">Belum ada produk tersimpan.</div>`
                  : savedProducts
                      .map(
                        (p) => `
                      <div class="surface-card" style="display:flex;align-items:center;gap:12px;">
                        <button type="button" data-open-product="${p.id}" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left;">
                          <img src="${p.image}" alt="${escapeHtml(p.name)}" style="width:56px;height:56px;border-radius:10px;object-fit:cover;" />
                          <div><strong style="font-size:14px;">${escapeHtml(p.name)}</strong><div style="font-size:12px;color:var(--bronze);" class="tabular-nums">${formatRupiah(p.variants[0].price)}</div></div>
                        </button>
                        <button type="button" data-toggle-wishlist="${p.id}" style="color:var(--danger);font-size:18px;padding:6px;">♥</button>
                      </div>`
                      )
                      .join('')
              }
            </section>

            <section style="display:flex;flex-direction:column;gap:10px;">
              <h2 class="section-title">Riwayat Pesanan (${state.orders.length})</h2>
              ${
                state.orders.length === 0
                  ? `<div class="surface-card" style="font-size:13px;color:var(--taupe);">Belum ada pesanan yang diselesaikan.</div>`
                  : state.orders
                      .map(
                        (o) => `
                      <article class="surface-card" style="font-size:13px;display:flex;flex-direction:column;gap:6px;">
                        <div style="display:flex;justify-content:space-between;"><strong>#${o.id}</strong><span style="color:var(--taupe);">${o.dateLabel}</span></div>
                        <div style="color:var(--sage);font-size:12px;">${o.status}</div>
                        <div style="display:flex;justify-content:space-between;font-weight:700;padding-top:6px;border-top:1px solid var(--border-soft);">
                          <span>Total (${o.paymentMethod})</span><span class="tabular-nums">${formatRupiah(o.total)}</span>
                        </div>
                      </article>`
                      )
                      .join('')
              }
            </section>
          </div>
        </div>
      </div>
    `;
  }

  function renderNotifications() {
    const listEl = document.getElementById('notif-list');
    listEl.innerHTML = state.notifications
      .map(
        (n) => `
      <button type="button" class="surface-card" data-notif-id="${n.id}" style="text-align:left;width:100%;background:${n.unread ? 'var(--bg-card)' : 'var(--bg-linen)'};">
        <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px;">
          <strong style="font-size:12px;">${escapeHtml(n.title)}</strong>
          <span style="font-size:11px;color:var(--taupe);">${escapeHtml(n.timeLabel)}</span>
        </div>
        <p style="font-size:12px;color:var(--umber);line-height:1.45;">${escapeHtml(n.message)}</p>
      </button>`
      )
      .join('');
  }

  function render() {
    const main = document.getElementById('app-main');
    if (state.overlay.type === 'product') main.innerHTML = renderProductDetail();
    else if (state.overlay.type === 'cart') main.innerHTML = renderCart();
    else if (state.overlay.type === 'checkout') main.innerHTML = renderCheckout();
    else if (state.activeTab === 'shop') main.innerHTML = renderShop();
    else if (state.activeTab === 'journal') main.innerHTML = renderJournal();
    else if (state.activeTab === 'profile') main.innerHTML = renderProfile();
    else main.innerHTML = renderHome();

    updateChrome();
    bindViewEvents();
  }

  function addToCart(productId, variantId, qty) {
    const existing = state.cart.find((c) => c.productId === productId && c.variantId === variantId);
    if (existing) existing.quantity += qty;
    else state.cart.push({ productId, variantId, quantity: qty });
    persistAll();
    const p = PRODUCTS.find((x) => x.id === productId);
    showToast(`${p ? p.name : 'Produk'} ditambahkan ke keranjang`, true);
    render();
  }

  function bindViewEvents() {
    const main = document.getElementById('app-main');

    main.querySelectorAll('[data-scroll-top]').forEach((el) =>
      el.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))
    );

    main.querySelector('#mobile-cart-btn')?.addEventListener('click', () => {
      state.overlay = { type: 'cart' };
      render();
    });
    main.querySelector('#shop-mobile-cart-btn')?.addEventListener('click', () => {
      state.overlay = { type: 'cart' };
      render();
    });
    main.querySelector('#mobile-notif-btn')?.addEventListener('click', () => {
      renderNotifications();
      document.getElementById('notif-modal').classList.remove('hidden');
    });

    main.querySelector('#home-search-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.searchQuery = main.querySelector('#home-search-input').value;
      state.activeCategory = 'all';
      state.activeTab = 'shop';
      render();
    });

    ['#shop-search-input-desktop', '#shop-search-input-mobile'].forEach((sel) => {
      const inp = main.querySelector(sel);
      if (inp) {
        inp.addEventListener('input', (e) => {
          state.searchQuery = e.target.value;
          render();
          const refreshed = document.getElementById(inp.id);
          if (refreshed) {
            refreshed.focus();
            refreshed.setSelectionRange(refreshed.value.length, refreshed.value.length);
          }
        });
      }
    });

    main.querySelector('#shop-sort-select')?.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      render();
    });

    main.querySelector('#reset-shop-btn')?.addEventListener('click', () => {
      state.searchQuery = '';
      state.activeCategory = 'all';
      render();
    });

    main.querySelectorAll('[data-select-category]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.activeCategory = btn.dataset.selectCategory;
        state.activeTab = 'shop';
        state.overlay = { type: 'none' };
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
      })
    );

    main.querySelectorAll('[data-filter-category]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.activeCategory = btn.dataset.filterCategory;
        render();
      })
    );

    main.querySelectorAll('[data-select-mood]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.selectedMood = btn.dataset.selectMood;
        persistAll();
        render();
      })
    );

    main.querySelectorAll('[data-open-product]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const p = PRODUCTS.find((x) => x.id === btn.dataset.openProduct);
        if (p) {
          state.overlay = { type: 'product', productId: p.id };
          state.selectedVariantId = p.variants[0].id;
          state.pdpQuantity = 1;
          window.scrollTo({ top: 0, behavior: 'smooth' });
          render();
        }
      })
    );

    main.querySelectorAll('[data-toggle-wishlist]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleWishlist;
        const exists = state.wishlistIds.includes(id);
        state.wishlistIds = exists
          ? state.wishlistIds.filter((x) => x !== id)
          : [...state.wishlistIds, id];
        persistAll();
        showToast(exists ? 'Dihapus dari favorit' : 'Disimpan ke favorit');
        render();
      })
    );

    main.querySelectorAll('[data-quick-add]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const p = PRODUCTS.find((x) => x.id === btn.dataset.quickAdd);
        if (p) addToCart(p.id, p.variants[0].id, 1);
      })
    );

    main.querySelectorAll('[data-close-overlay]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.overlay = { type: 'none' };
        render();
      })
    );

    main.querySelectorAll('[data-open-cart]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.overlay = { type: 'cart' };
        render();
      })
    );

    main.querySelectorAll('[data-select-variant]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.selectedVariantId = btn.dataset.selectVariant;
        render();
      })
    );

    main.querySelectorAll('[data-pdp-qty]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const delta = Number(btn.dataset.pdpQty);
        state.pdpQuantity = Math.max(1, state.pdpQuantity + delta);
        render();
      })
    );

    ['#pdp-add-desktop', '#pdp-add-mobile'].forEach((sel) =>
      main.querySelector(sel)?.addEventListener('click', () => {
        const p = PRODUCTS.find((x) => x.id === state.overlay.productId);
        if (p) addToCart(p.id, state.selectedVariantId || p.variants[0].id, state.pdpQuantity);
      })
    );

    ['#pdp-share-btn', '#pdp-share-desktop-btn'].forEach((sel) =>
      main.querySelector(sel)?.addEventListener('click', () => {
        showToast('Tautan produk disalin untuk dibagikan');
      })
    );

    main.querySelectorAll('[data-cart-qty]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const [productId, variantId, d] = btn.dataset.cartQty.split('::');
        const delta = Number(d);
        state.cart = state.cart
          .map((c) =>
            c.productId === productId && c.variantId === variantId
              ? { ...c, quantity: c.quantity + delta }
              : c
          )
          .filter((c) => c.quantity > 0);
        persistAll();
        render();
      })
    );

    main.querySelectorAll('[data-remove-cart]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const [productId, variantId] = btn.dataset.removeCart.split('::');
        state.cart = state.cart.filter(
          (c) => !(c.productId === productId && c.variantId === variantId)
        );
        persistAll();
        render();
      })
    );

    main.querySelector('#promo-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = main.querySelector('#promo-input').value.trim().toUpperCase();
      if (!code || code === 'CALM15' || code === 'VERANNE10') {
        state.promoCode = code;
        persistAll();
        showToast(code ? `Promo ${code} diterapkan` : 'Promo dihapus');
        render();
      } else {
        showToast('Kode tidak valid. Coba CALM15');
      }
    });

    ['#go-checkout-desktop', '#go-checkout-mobile'].forEach((sel) =>
      main.querySelector(sel)?.addEventListener('click', () => {
        state.confirmedOrder = null;
        state.overlay = { type: 'checkout' };
        render();
      })
    );

    main.querySelectorAll('[data-ship]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.shippingOption = btn.dataset.ship;
        render();
      })
    );

    main.querySelectorAll('[data-pay]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.paymentMethod = btn.dataset.pay;
        render();
      })
    );

    main.querySelector('#checkout-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const { detailed, total } = calcCartTotals();
      const newOrder = {
        id: `VR-${Math.floor(1000 + Math.random() * 9000)}`,
        dateLabel: new Date().toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
        items: detailed.map((i) => ({
          productName: i.product.name,
          variantLabel: i.variant.label,
          quantity: i.quantity,
          price: i.variant.price,
        })),
        total,
        paymentMethod: state.paymentMethod,
        recipientName: main.querySelector('#chk-name').value.trim(),
        address: main.querySelector('#chk-address').value.trim(),
        status: 'Pesanan Dikonfirmasi · Sedang Dikemas',
      };
      state.orders.unshift(newOrder);
      state.cart = [];
      state.promoCode = '';
      state.confirmedOrder = newOrder;
      persistAll();
      render();
    });

    main.querySelector('#breath-toggle-btn')?.addEventListener('click', () => {
      state.breathingActive = !state.breathingActive;
      if (state.breathingActive && !state.breathTimerId) {
        state.breathTimerId = setInterval(() => {
          state.breathSeconds += 1;
          if (state.activeTab === 'journal' && state.overlay.type === 'none') render();
        }, 1000);
      } else if (!state.breathingActive && state.breathTimerId) {
        clearInterval(state.breathTimerId);
        state.breathTimerId = null;
      }
      render();
    });

    main.querySelector('#breath-reset-btn')?.addEventListener('click', () => {
      state.breathingActive = false;
      state.breathSeconds = 0;
      if (state.breathTimerId) {
        clearInterval(state.breathTimerId);
        state.breathTimerId = null;
      }
      render();
    });

    main.querySelector('#toggle-add-routine-btn')?.addEventListener('click', () => {
      state.showAddRoutine = !state.showAddRoutine;
      render();
    });

    main.querySelector('#add-routine-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.routines.push({
        id: `rt-${Date.now()}`,
        title: main.querySelector('#rt-title').value.trim(),
        time: main.querySelector('#rt-time').value,
        aromaTip: main.querySelector('#rt-tip').value.trim() || 'Hirup aroma selama 3 menit',
        durationMinutes: 5,
        enabled: true,
        completedToday: false,
      });
      state.showAddRoutine = false;
      persistAll();
      render();
    });

    main.querySelectorAll('[data-complete-routine]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const r = state.routines.find((x) => x.id === btn.dataset.completeRoutine);
        if (r) r.completedToday = !r.completedToday;
        persistAll();
        render();
      })
    );

    main.querySelectorAll('[data-enable-routine]').forEach((btn) =>
      btn.addEventListener('click', () => {
        const r = state.routines.find((x) => x.id === btn.dataset.enableRoutine);
        if (r) r.enabled = !r.enabled;
        persistAll();
        render();
      })
    );

    main.querySelector('#journal-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const mood = MOOD_OPTIONS.find((m) => m.id === state.selectedMood) || MOOD_OPTIONS[0];
      state.journalEntries.unshift({
        id: `jr-${Date.now()}`,
        dateLabel: 'Hari ini · Baru saja',
        mood: state.selectedMood,
        moodLabel: mood.label,
        aromaUsed: main.querySelector('#jr-aroma').value.trim() || mood.recommendedAroma,
        note: main.querySelector('#jr-note').value.trim(),
        stressBefore: 6,
        stressAfter: 3,
      });
      persistAll();
      showToast('Catatan refleksi tersimpan');
      render();
    });

    ['#toggle-edit-profile-mobile', '#toggle-edit-profile-desktop'].forEach((sel) =>
      main.querySelector(sel)?.addEventListener('click', () => {
        state.editingProfile = !state.editingProfile;
        render();
      })
    );

    main.querySelector('#edit-profile-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.profile.name = main.querySelector('#prof-name').value.trim() || state.profile.name;
      state.profile.primaryGoal = main.querySelector('#prof-goal').value;
      state.profile.preferredTime = main.querySelector('#prof-time').value.trim();
      state.selectedMood = state.profile.primaryGoal;
      state.editingProfile = false;
      persistAll();
      showToast('Preferensi profil diperbarui');
      render();
    });

    main.querySelectorAll('[data-nav]').forEach((btn) =>
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.nav;
        state.overlay = { type: 'none' };
        state.confirmedOrder = null;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        render();
      })
    );
  }

  // Global Shell Events
  document.querySelectorAll('.desktop-nav-link, .brand-logo-btn, .footer-links button, .mobile-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.nav;
      state.overlay = { type: 'none' };
      state.confirmedOrder = null;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
    });
  });

  document.getElementById('desktop-cart-btn')?.addEventListener('click', () => {
    state.overlay = { type: 'cart' };
    render();
  });

  document.getElementById('desktop-notif-btn')?.addEventListener('click', () => {
    renderNotifications();
    document.getElementById('notif-modal').classList.remove('hidden');
  });

  document.getElementById('close-notif-btn')?.addEventListener('click', () => {
    document.getElementById('notif-modal').classList.add('hidden');
  });

  document.getElementById('notif-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'notif-modal') {
      document.getElementById('notif-modal').classList.add('hidden');
    }
  });

  document.getElementById('mark-all-read-btn')?.addEventListener('click', () => {
    state.notifications.forEach((n) => (n.unread = false));
    persistAll();
    renderNotifications();
    updateChrome();
  });

  document.getElementById('notif-list')?.addEventListener('click', (e) => {
    const card = e.target.closest('[data-notif-id]');
    if (!card) return;
    const notif = state.notifications.find((n) => n.id === card.dataset.notifId);
    if (!notif) return;
    notif.unread = false;
    persistAll();
    document.getElementById('notif-modal').classList.add('hidden');
    if (notif.targetProductId) {
      const p = PRODUCTS.find((x) => x.id === notif.targetProductId);
      if (p) {
        state.overlay = { type: 'product', productId: p.id };
        state.selectedVariantId = p.variants[0].id;
        state.pdpQuantity = 1;
      }
    } else if (notif.type === 'routine') {
      state.overlay = { type: 'none' };
      state.activeTab = 'journal';
    }
    render();
  });

  document.getElementById('toast-action')?.addEventListener('click', () => {
    document.getElementById('toast').classList.add('hidden');
    state.overlay = { type: 'cart' };
    render();
  });

  render();
})();