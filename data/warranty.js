/**
 * DATA GARANSI
 * ============
 * ✅ STATUS: TERSEDIA — dari materi promosi resmi "SHINE & CLEAN".
 *
 * Sebelumnya tidak ada informasi garansi sama sekali. Poster Shine & Clean
 * memuat ketentuan garansi per paket, sehingga bagian ini kini dapat
 * menampilkan informasi nyata.
 */

export const GARANSI = {
  status: 'terverifikasi',
  catatan:
    'Setiap paket nano ceramic coating dilengkapi garansi sesuai tingkatannya. '
    + 'Berikut ketentuan garansi yang berlaku berdasarkan materi resmi Glans Auto Bandung.',

  /** Ketentuan garansi per paket (harga & masa berlaku dari poster resmi). */
  daftar: [
    {
      paket: 'Silver Package Coating',
      lapisan: 'Nano Ceramic Coating 4 Layers',
      masa: '1 tahun',
      tambahan: 'Termasuk ceramic wash.',
    },
    {
      paket: 'Gold Package Coating',
      lapisan: 'Nano Ceramic Coating 5 Layers',
      masa: '1 tahun',
      tambahan: 'Termasuk ceramic wash dan free maintenance 1x.',
    },
    {
      paket: 'Platinum Quartz Shine Coating',
      lapisan: 'Nano Ceramic Coating Quartz 4 Layers',
      masa: '3 tahun',
      tambahan: 'Termasuk ceramic wash dan free maintenance 1x.',
    },
  ],

  /**
   * ⚠️ Detail teknis garansi tetap perlu dikonfirmasi langsung ke tim
   * Glans Auto Bandung sebelum dipublikasikan secara luas.
   */
  butuhKonfirmasi: [
    'Cakupan garansi — bagian kendaraan yang termasuk dan yang tidak',
    'Syarat klaim garansi dan prosedur pengajuan',
    'Perawatan berkala yang wajib dilakukan selama masa garansi',
    'Apakah garansi dapat berpindah tangan jika kendaraan dijual',
    'Jenis kerusakan yang dikecualikan dari garansi',
    'Syarat free maintenance: periode dan cara klaimnya',
  ],

  catatanHukum:
    'Masa garansi tercantum adalah informasi resmi dari materi promosi Glans Auto Bandung. '
    + 'Detail teknis dan ketentuan klaim berlaku sesuai penjelasan tim kami.',
};
