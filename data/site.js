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
 * PAKET — nama paket ditemukan di postingan Instagram resmi.
 * ⚠️ HARGA TIDAK DITEMUKAN di sumber mana pun.
 * Angka di bawah adalah PLACEHOLDER DEMO dan harus diganti
 * sebelum website dipublikasikan.
 */
export const PAKET = [
  {
    id: 'steam-wash-basic',
    layanan: 'Steam Wash',
    nama: 'Steam Wash Mobil',
    harga: 'Rp—',
    hargaDemo: 'Hubungi kami',
    durasi: null,
    status: 'placeholder',
    deskripsi: 'Pembersihan kendaraan dengan metode steam wash.',
    isi: ['Steam wash bodi', 'Pembersihan kabin dasar'],
  },
  {
    id: 'detailing-polishing',
    layanan: 'Car Detailing',
    nama: 'Polishing Full Body',
    harga: 'Rp—',
    hargaDemo: 'Hubungi kami',
    durasi: null,
    status: 'placeholder',
    deskripsi: 'Proses polishing menyeluruh pada bodi kendaraan.',
    isi: ['Polishing full body', 'Pembersihan menyeluruh'],
  },
  {
    id: 'detailing-interior',
    layanan: 'Car Detailing',
    nama: 'Interior Detailing',
    harga: 'Rp—',
    hargaDemo: 'Hubungi kami',
    durasi: null,
    status: 'placeholder',
    deskripsi: 'Perawatan detail bagian interior kendaraan.',
    isi: ['Deep clean interior', 'Perawatan permukaan interior'],
  },
  {
    id: 'coating-2-layer',
    layanan: 'Nano Ceramic Coating',
    nama: 'Nano Ceramic Coating — 2 Layer',
    harga: 'Rp—',
    hargaDemo: 'Hubungi kami',
    durasi: null,
    status: 'placeholder',
    deskripsi: 'Paket nano ceramic coating 2 lapis.',
    isi: ['Nano ceramic coating 2 layer', 'Dapat dikombinasikan dengan interior detailing'],
  },
  {
    id: 'coating-4-layer',
    layanan: 'Nano Ceramic Coating',
    nama: 'Platinum Quartz — 4 Layer',
    harga: 'Rp—',
    hargaDemo: 'Hubungi kami',
    durasi: null,
    status: 'placeholder',
    deskripsi: 'Paket platinum quartz nano ceramic coating 4 lapis.',
    isi: ['Nano ceramic coating 4 layer', 'Paket perlindungan menyeluruh'],
  },
];

export const KETERANGAN_HARGA =
  'Harga paket BELUM tersedia dari sumber resmi. Angka yang tampil adalah '
  + 'placeholder untuk keperluan demo dan akan diganti setelah mendapat '
  + 'daftar harga resmi dari Glans Auto Bandung.';
