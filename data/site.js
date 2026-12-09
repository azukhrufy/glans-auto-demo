/**
 * KONFIGURASI BISNIS TERPUSAT — GLANS AUTO BANDUNG
 * ================================================
 * Setiap entri ditandai STATUS kejujuran data:
 *   'terverifikasi' = dari sumber resmi (Google Maps listing / Instagram resmi)
 *   'riset'         = dari data riset marketing, perlu konfirmasi
 *   'placeholder'   = belum diketahui, WAJIB diganti sebelum publikasi
 *   'demo'          = data ilustrasi untuk keperluan demo
 *
 * Prinsip: TIDAK mengarang harga, durasi, garansi, sertifikasi,
 * maupun klaim teknis yang belum terverifikasi.
 */

export const SITE = {
  nama: 'Glans Auto Bandung',
  namaPanjang: 'GLANS AUTO BANDUNG',
  tagline: 'Steam Wash · Detailing · Nano Ceramic Coating',
  moto: 'Perawatan detail untuk kilau dan perlindungan maksimal.',

  whatsapp: {
    // STATUS: terverifikasi — dari pengumuman resmi Instagram 16 Apr 2026
    // ("pergantian nomor admin Glans Auto") + listing Google Maps.
    nomor: '6285285822003',
    tampil: '0852-8582-2003',
    // ⚠️ Poster promosi memuat nomor lain: 0813-8838-6157.
    // Keduanya perlu dikonfirmasi mana yang aktif.
    alternatif: '0813-8838-6157',
    alternatifStatus: 'perlu konfirmasi',
  },

  instagram: {
    handle: '@glansautobandung',
    url: 'https://www.instagram.com/glansautobandung/',
    followers: 6048,
    status: 'terverifikasi',
  },

  google: {
    rating: '4,9',
    jumlahUlasan: 124,
    url: 'https://www.google.com/maps/place?q=place_id:ChIJxQmaiQHnaC4RvYBeCSlDMEw',
    urlStatus: 'terverifikasi',
  },

  alamat: {
    teks: 'Jl. Cibogo No. 38B, Sukawarna, Kec. Sukajadi, Kota Bandung, Jawa Barat 40164',
    status: 'terverifikasi',
    mapsQuery: 'Glans Auto Bandung, Jl. Cibogo No.38B, Sukawarna, Sukajadi, Bandung',
  },

  jamOperasional: {
    teks: 'Setiap hari, 08.00 – 20.00 WIB',
    detail: ['Senin – Minggu', '08.00 – 20.00 WIB'],
    status: 'terverifikasi',
  },

  pembayaran: {
    metode: ['Tunai', 'QRIS', 'Debit', 'Kartu Kredit'],
    status: 'terverifikasi',
  },

  kataKunciLokal: [
    'auto detailing Bandung',
    'nano ceramic coating Bandung',
    'steam wash Bandung',
    'car detailing Bandung',
    'coating mobil Bandung',
  ],
};

/**
 * LAYANAN — dari bio resmi Instagram + nama listing Google Maps.
 * Manfaat dijelaskan umum; klaim teknis/teknologi TIDAK dikarang.
 */
export const LAYANAN = [
  {
    id: 'steam-wash',
    nama: 'Steam Wash',
    ringkas: 'Pembersihan kendaraan dengan uap untuk hasil yang bersih menyeluruh.',
    deskripsi:
      'Pembersihan mobil dan motor dengan metode steam wash. Fokus pada kebersihan dan '
      + 'perawatan rutin agar kendaraan selalu tampil prima.',
    manfaat: [
      'Membersihkan kotoran yang menempel pada bodi',
      'Cocok untuk perawatan rutin kendaraan harian',
      'Tersedia untuk mobil dan motor',
    ],
    ikon: 'FaTint',
    status: 'terverifikasi',
  },
  {
    id: 'detailing',
    nama: 'Car Detailing',
    ringkas: 'Perawatan menyeluruh untuk eksterior dan interior kendaraan.',
    deskripsi:
      'Perawatan detail untuk eksterior dan interior kendaraan, mencakup proses detailing, '
      + 'polishing, waterspot remover, interior detailing, hingga wax.',
    manfaat: [
      'Perawatan detail eksterior dan interior',
      'Proses polishing untuk tampilan bodi',
      'Penanganan waterspot dan noda membandel',
    ],
    ikon: 'FaSprayCan',
    status: 'terverifikasi',
  },
  {
    id: 'coating',
    nama: 'Nano Ceramic Coating',
    ringkas: 'Lapisan pelindung untuk permukaan cat kendaraan.',
    deskripsi:
      'Pelapisan permukaan cat kendaraan menggunakan nano ceramic coating untuk membantu '
      + 'menjaga tampilan dan mempermudah perawatan harian.',
    manfaat: [
      'Membantu menjaga tampilan cat kendaraan',
      'Mempermudah perawatan harian',
      'Tersedia pilihan paket berlapis',
    ],
    ikon: 'FaShieldAlt',
    status: 'terverifikasi',
  },
];

/**
 * PAKET & HARGA RESMI
 * ===================
 * Sumber: poster "GLOSS SHINE — BEST DEALS PROMO" milik Glans Auto Bandung.
 * Harga ASLI, bukan placeholder.
 *
 * CATATAN: poster tidak memuat harga untuk Nano Ceramic Coating.
 * Paket coating tetap ditandai 'placeholder'.
 */
export const PAKET = [
  // ---- Gloss Shine Promo (mobil) ----
  {
    id: 'fogging',
    layanan: 'Steam Wash & Detailing',
    nama: 'Fogging',
    harga: 65000,
    hargaTampil: 'Rp65.000',
    status: 'terverifikasi',
    unggulan: false,
    deskripsi: 'Paket perawatan lengkap dengan fogging interior.',
    isi: ['Steam Wash Car', 'Fogging Interior', 'Interior Cleaning', 'Tire Gel'],
  },
  {
    id: 'wax-car',
    layanan: 'Car Detailing',
    nama: 'Wax Car',
    harga: 75000,
    hargaTampil: 'Rp75.000',
    status: 'terverifikasi',
    unggulan: false,
    deskripsi: 'Perawatan bodi dengan wax full body.',
    isi: ['Steam Wash Car', 'Interior Cleaning', 'Wax Full Body', 'Tire Gel'],
  },
  {
    id: 'steam-wax-fogging',
    layanan: 'Steam Wash & Detailing',
    nama: 'Steam Wash + Wax + Fogging',
    harga: 100000,
    hargaTampil: 'Rp100.000',
    status: 'terverifikasi',
    unggulan: false,
    deskripsi: 'Kombinasi steam wash, wax, dan fogging dalam satu paket.',
    isi: ['Steam Wash', 'Wax', 'Fogging'],
  },
  {
    id: 'steam-wax-sealant',
    layanan: 'Steam Wash & Detailing',
    nama: 'Steam Wash + Wax & Front Glass Sealant',
    harga: 100000,
    hargaTampil: 'Rp100.000',
    status: 'terverifikasi',
    unggulan: false,
    deskripsi: 'Steam wash dan wax dengan perlindungan kaca depan.',
    isi: ['Steam Wash', 'Wax', 'Front Glass Sealant'],
  },
  {
    id: 'combomax',
    layanan: 'Steam Wash & Detailing',
    nama: 'Combomax',
    harga: 150000,
    hargaTampil: 'Rp150.000',
    status: 'terverifikasi',
    unggulan: true,
    deskripsi: 'Paket terlengkap untuk perawatan menyeluruh kendaraan.',
    isi: [
      'Steam Wash Car', 'Fogging Interior', 'Interior Cleaning',
      'Tire Gel', 'Front Glass Sealant', 'Sealant Full Body',
    ],
  },
];

/** Paket motor — MOTOWASH PROMO PACKAGE (harga resmi). */
export const PAKET_MOTOR = [
  { nama: 'Cuci + Helm', hargaTampil: 'Rp50.000' },
  { nama: 'Cuci + Wax + Helm (R)', hargaTampil: 'Rp70.000' },
  { nama: 'Cuci + Doff + Helm (R)', hargaTampil: 'Rp70.000' },
  { nama: 'Cuci + Wax + Helm (E)', hargaTampil: 'Rp85.000' },
  { nama: 'Cuci + Doff + Helm (E)', hargaTampil: 'Rp85.000' },
  { nama: 'Cuci + Oil Spot Remover', hargaTampil: 'Rp105.000' },
];

/** Perawatan helm & riding equipment (harga resmi). */
export const PERAWATAN_HELM = [
  { nama: 'Helmet Laundry Reg', hargaTampil: 'Rp40.000' },
  { nama: 'Helmet Laundry 24H', hargaTampil: 'Rp60.000' },
  { nama: 'Helmet Laundry SH', hargaTampil: 'Rp80.000' },
  { nama: 'Riding Bag', hargaTampil: 'Rp60.000' },
  { nama: 'Riding Shoes', hargaTampil: 'Rp50.000' },
  { nama: 'Riding Boots', hargaTampil: 'Rp60.000' },
];

/**
 * Produk perawatan VIRGONIX AUTO CLEAN (harga resmi per unit).
 */
export const PRODUK = [
  { nama: 'Lemoneone Shampoo 1L', hargaTampil: 'Rp15.000' },
  { nama: 'Bish Tire Gel 250ml', hargaTampil: 'Rp35.000' },
  { nama: 'Interior Detailing 250ml', hargaTampil: 'Rp60.000' },
  { nama: 'Waterspot Remover 250ml', hargaTampil: 'Rp23.000' },
  { nama: 'Rust Remover 250ml', hargaTampil: 'Rp50.000' },
  { nama: 'Engine Oil Degreaser 250ml', hargaTampil: 'Rp50.000' },
  { nama: 'Wax Formula 250ml', hargaTampil: 'Rp80.000' },
  { nama: 'Doff Matte Formula 250ml', hargaTampil: 'Rp90.000' },
  { nama: 'Tar Remover 500ml', hargaTampil: 'Rp80.000' },
  { nama: 'Waterless Wash & Wax 1L', hargaTampil: 'Rp100.000' },
];

/**
 * HARGA RESMI — poster "SHINE & CLEAN (SIMPLE PRICING, BEAUTIFUL SHINE)"
 * =====================================================================
 * Berlaku mulai 10 Juli 2026.
 * Kelas ukuran berbeda per tingkat paket:
 *   - Polishing & Silver : Small/Medium dan Large/XL
 *   - Gold & Platinum    : Small, Medium, Sport(Large), Large/XL(Extra Large)
 */

/** BIKE & CAR POLISHING FULL BODY (harga resmi). */
export const PAKET_POLISHING = {
  judul: 'Bike & Car Polishing Full Body',
  garansi: null,
  isi: [
    'Steam Car / Bike Wash', 'Interior Cleaning (Car)', 'Tar Remover',
    'Polishing Full Body 2 Step', 'Premium Tire Gel',
  ],
  harga: [
    { ukuran: 'Small & Medium Bike', hargaTampil: 'Rp350.000' },
    { ukuran: 'Large & XL Bike', hargaTampil: 'Rp450.000' },
    { ukuran: 'Small & Medium Car', hargaTampil: 'Rp550.000' },
    { ukuran: 'Large & XL Car', hargaTampil: 'Rp650.000' },
  ],
};

/**
 * ⚠️ NANO CERAMIC COATING — HARGA RESMI dari poster Shine & Clean.
 * Garansi kini TERSEDIA dan tercantum di setiap paket.
 */
export const PAKET_COATING = [
  {
    id: 'silver',
    nama: 'Silver Package Coating',
    lapisan: 'Nano Ceramic Coating 4 Layers',
    garansi: 'Garansi 1 tahun',
    garansiTahun: 1,
    status: 'terverifikasi',
    unggulan: false,
    deskripsi: 'Nano ceramic coating 4 lapis dengan ceramic wash dan garansi 1 tahun.',
    isi: [
      'Steam Car / Bike Wash', 'Interior Cleaning (Car)', 'Tar Remover',
      'Polishing Full Body All Step', 'Wiping', 'Glass Coating (Exterior)',
      'Nano Ceramic Coating 4 Layer', 'Water Spot Remover (Front Glass)',
      'Premium Tire Gel',
    ],
    harga: [
      { ukuran: 'Small & Medium Bike', hargaTampil: 'Rp500.000' },
      { ukuran: 'Large & XL Bike', hargaTampil: 'Rp650.000' },
      { ukuran: 'Small & Medium Car', hargaTampil: 'Rp899.000' },
      { ukuran: 'Large & XL Car', hargaTampil: 'Rp999.000' },
    ],
  },
  {
    id: 'gold',
    nama: 'Gold Package Coating',
    lapisan: 'Nano Ceramic Coating 5 Layers',
    garansi: 'Garansi 1 tahun',
    garansiTahun: 1,
    status: 'terverifikasi',
    unggulan: false,
    deskripsi: 'Nano ceramic coating 5 lapis dengan free maintenance 1 kali.',
    isi: [
      'Steam Car / Bike Wash', 'Interior Cleaning (Car)', 'Tar Remover',
      'Polishing Full Body All Step', 'Wiping', 'Glass Coating (Exterior)',
      'Nano Ceramic Coating 5 Layers', 'Water Spot Remover (Front Glass)',
      'Premium Tire Gel', 'Free Maintenance 1x',
    ],
    harga: [
      { ukuran: 'Small Bike', hargaTampil: 'Rp650.000' },
      { ukuran: 'Medium Bike', hargaTampil: 'Rp750.000' },
      { ukuran: 'Sport Bike', hargaTampil: 'Rp850.000' },
      { ukuran: 'Large / Big Bike', hargaTampil: 'Rp950.000' },
      { ukuran: 'Small Car', hargaTampil: 'Rp1.499.000' },
      { ukuran: 'Medium Car', hargaTampil: 'Rp1.599.000' },
      { ukuran: 'Large Car', hargaTampil: 'Rp1.699.000' },
      { ukuran: 'Extra Large Car', hargaTampil: 'Rp1.799.000' },
    ],
  },
  {
    id: 'platinum-quartz',
    nama: 'Platinum Quartz Shine Coating',
    lapisan: 'Nano Ceramic Coating Quartz 4 Layers',
    garansi: 'Garansi 3 tahun',
    garansiTahun: 3,
    status: 'terverifikasi',
    unggulan: true,
    deskripsi: 'Nano ceramic coating quartz 4 lapis dengan garansi 3 tahun dan free maintenance 1 kali.',
    isi: [
      'Steam Car / Bike Wash', 'Interior Cleaning (Car)', 'Tar Remover',
      'Polishing Full Body All Step', 'Wiping', 'Glass Coating (Exterior)',
      'Nano Ceramic Coating Quartz 4 Layer', 'Water Spot Remover (Front Glass)',
      'Premium Tire Gel', 'Free Maintenance 1x',
    ],
    harga: [
      { ukuran: 'Small Bike', hargaTampil: 'Rp999.000' },
      { ukuran: 'Medium Bike', hargaTampil: 'Rp1.099.000' },
      { ukuran: 'Sport Bike', hargaTampil: 'Rp1.199.000' },
      { ukuran: 'Large / Big Bike', hargaTampil: 'Rp1.299.000' },
      { ukuran: 'Small Car', hargaTampil: 'Rp2.399.000' },
      { ukuran: 'Medium Car', hargaTampil: 'Rp2.499.000' },
      { ukuran: 'Large Car', hargaTampil: 'Rp2.599.000' },
      { ukuran: 'Extra Large Car', hargaTampil: 'Rp2.799.000' },
    ],
  },
];

/** Info harga resmi — berlaku mulai 10 Juli 2026. */
export const KETERANGAN_HARGA =
  'Seluruh harga pada halaman ini adalah harga resmi dari materi promosi Glans Auto '
  + 'Bandung (poster Gloss Shine dan Shine & Clean). Paket coating berlaku mulai '
  + '10 Juli 2026, dengan kelengkapan dan garansi sesuai masing-masing paket.';
