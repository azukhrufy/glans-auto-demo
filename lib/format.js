/**
 * Utilitas format — murni, tanpa dependensi ke data bisnis.
 */
import { SITE } from '@/data/site';

export const waLink = (pesan) =>
  `https://wa.me/${SITE.whatsapp.nomor}?text=${encodeURIComponent(pesan)}`;

export const rupiah = (n) => 'Rp' + new Intl.NumberFormat('id-ID').format(n);

export const tanggalPanjang = (iso) => {
  if (!iso) return null;
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
};
