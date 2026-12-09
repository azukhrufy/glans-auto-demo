import { useMemo, useState } from 'react';
import {
  Box, Container, SimpleGrid, Text, Flex, Button, Icon,
  FormControl, FormLabel, FormErrorMessage, Input, Select, Textarea,
  Badge, Alert, AlertIcon,
} from '@chakra-ui/react';
import { FaWhatsapp, FaInfoCircle, FaCalendarAlt, FaCar } from 'react-icons/fa';
import { SectionHead } from '@/components/common/primitives';
import { SITE, LAYANAN, PAKET } from '@/data/site';
import { waLink } from '@/lib/format';
import { tanggalPanjang } from '@/lib/format';

const JENIS_KENDARAAN = ['Mobil', 'Motor'];
const SLOT = ['Pagi (08.00–11.00)', 'Siang (11.00–14.00)', 'Sore (14.00–17.00)', 'Malam (17.00–20.00)', 'Bebas'];

const AWAL = {
  nama: '', wa: '', jenis: 'Mobil', model: '', layanan: LAYANAN[0].nama,
  paket: '', tanggal: '', waktu: SLOT[0], catatan: '',
};

export default function BookingForm({ paketTerpilih }) {
  const [form, setForm] = useState(AWAL);
  const [sentuh, setSentuh] = useState({});
  const [terkirim, setTerkirim] = useState(false);

  useMemo(() => {
    if (paketTerpilih && paketTerpilih.nama !== form.paket) {
      setForm((f) => ({ ...f, paket: paketTerpilih.nama, layanan: paketTerpilih.layanan }));
    }
  }, [paketTerpilih]);

  const ubah = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setTerkirim(false);
  };
  const blur = (e) => setSentuh((s) => ({ ...s, [e.target.name]: true }));
  const hariIni = new Date().toISOString().split('T')[0];

  const error = useMemo(() => {
    const e = {};
    if (!form.nama.trim()) e.nama = 'Nama wajib diisi.';
    else if (form.nama.trim().length < 3) e.nama = 'Nama terlalu pendek.';
    if (!form.wa.trim()) e.wa = 'Nomor WhatsApp wajib diisi.';
    else if (!/^[0-9+\-\s()]{8,20}$/.test(form.wa.trim())) e.wa = 'Format nomor tidak valid.';
    if (!form.model.trim()) e.model = 'Model kendaraan wajib diisi.';
    if (!form.tanggal) e.tanggal = 'Tanggal booking wajib diisi.';
    else if (form.tanggal < hariIni) e.tanggal = 'Tanggal tidak boleh di masa lalu.';
    return e;
  }, [form, hariIni]);

  const valid = Object.keys(error).length === 0;

  const ringkasan = useMemo(() => [
    { label: 'Nama', nilai: form.nama || '—' },
    { label: 'Kendaraan', nilai: form.model ? `${form.jenis} — ${form.model}` : '—' },
    { label: 'Layanan', nilai: form.layanan || '—' },
    { label: 'Paket', nilai: form.paket || 'Belum dipilih' },
    { label: 'Tanggal', nilai: tanggalPanjang(form.tanggal) || '—' },
    { label: 'Waktu', nilai: form.waktu },
  ], [form]);

  const kirim = (e) => {
    e.preventDefault();
    setSentuh({ nama: true, wa: true, model: true, tanggal: true });
    if (!valid) return;

    const pesan =
      `Halo *${SITE.nama}* \u{1F44B}\n` +
      `Saya ingin meminta jadwal perawatan kendaraan:\n\n` +
      `Nama      : ${form.nama}\n` +
      `WhatsApp  : ${form.wa}\n` +
      `Kendaraan : ${form.jenis} — ${form.model}\n` +
      `Layanan   : ${form.layanan}\n` +
      `Paket     : ${form.paket || '-'}\n` +
      `Tanggal   : ${tanggalPanjang(form.tanggal)}\n` +
      `Waktu     : ${form.waktu}\n` +
      (form.catatan ? `Catatan   : ${form.catatan}\n` : '') +
      `\nMohon informasi ketersediaan jadwalnya. Terima kasih.`;

    window.open(waLink(pesan), '_blank', 'noopener');
    setTerkirim(true);
  };

  const lihat = (n) => sentuh[n] && error[n];

  return (
    <Box id="booking" py={{ base: 20, md: 28 }} bg="panel" borderTop="1px solid" borderColor="line">
      <Container maxW="1240px">
        <SectionHead
          eyebrow="Booking"
          title="Minta jadwal perawatan kendaraanmu"
          desc="Isi data di bawah, lalu sistem akan menyusun pesan WhatsApp. Tim kami akan mengonfirmasi ketersediaan slot pengerjaan."
        />

        <Flex direction={{ base: 'column', lg: 'row' }} gap={8} align="flex-start" mt={12}>
          <Box as="form" onSubmit={kirim} flex="1.55" bg="ink" border="1px solid"
            borderColor="line" borderRadius="lg" p={{ base: 7, md: 9 }} w="100%">
            {terkirim && (
              <Alert status="info" borderRadius="md" mb={7}
                bg="rgba(201,206,214,0.1)" color="white">
                <AlertIcon color="accent" />
                <Text fontSize="sm">
                  Permintaan Anda sudah disiapkan di WhatsApp. Periksa tab baru pada peramban.
                </Text>
              </Alert>
            )}

            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
              <FormControl isRequired isInvalid={!!lihat('nama')}>
                <FormLabel fontSize="sm" fontWeight={600} color="silver">Nama pelanggan</FormLabel>
                <Input name="nama" value={form.nama} onChange={ubah} onBlur={blur}
                  placeholder="Nama Anda" size="lg" bg="panel" borderColor="line" color="white"
                  _placeholder={{ color: 'mute' }}
                  _focus={{ borderColor: 'accent', boxShadow: '0 0 0 3px rgba(201,206,214,0.14)' }} />
                <FormErrorMessage>{error.nama}</FormErrorMessage>
              </FormControl>

              <FormControl isRequired isInvalid={!!lihat('wa')}>
                <FormLabel fontSize="sm" fontWeight={600} color="silver">Nomor WhatsApp</FormLabel>
                <Input name="wa" value={form.wa} onChange={ubah} onBlur={blur}
                  placeholder="08xxxxxxxxxx" type="tel" size="lg" bg="panel" borderColor="line" color="white"
                  _placeholder={{ color: 'mute' }}
                  _focus={{ borderColor: 'accent', boxShadow: '0 0 0 3px rgba(201,206,214,0.14)' }} />
                <FormErrorMessage>{error.wa}</FormErrorMessage>
              </FormControl>

              <FormControl isRequired>
                <FormLabel fontSize="sm" fontWeight={600} color="silver">Jenis kendaraan</FormLabel>
                <Select name="jenis" value={form.jenis} onChange={ubah} size="lg"
                  bg="panel" borderColor="line" color="white"
                  _focus={{ borderColor: 'accent', boxShadow: '0 0 0 3px rgba(201,206,214,0.14)' }}>
                  {JENIS_KENDARAAN.map((j) => <option key={j} value={j}>{j}</option>)}
                </Select>
              </FormControl>

              <FormControl isRequired isInvalid={!!lihat('model')}>
                <FormLabel fontSize="sm" fontWeight={600} color="silver">Model kendaraan</FormLabel>
                <Input name="model" value={form.model} onChange={ubah} onBlur={blur}
                  placeholder="Contoh: Toyota Avanza 1.5" size="lg" bg="panel" borderColor="line" color="white"
                  _placeholder={{ color: 'mute' }}
                  _focus={{ borderColor: 'accent', boxShadow: '0 0 0 3px rgba(201,206,214,0.14)' }} />
                <FormErrorMessage>{error.model}</FormErrorMessage>
              </FormControl>

              <FormControl isRequired>
                <FormLabel fontSize="sm" fontWeight={600} color="silver">Layanan</FormLabel>
                <Select name="layanan" value={form.layanan} onChange={ubah} size="lg"
                  bg="panel" borderColor="line" color="white"
                  _focus={{ borderColor: 'accent', boxShadow: '0 0 0 3px rgba(201,206,214,0.14)' }}>
                  {LAYANAN.map((l) => <option key={l.id} value={l.nama}>{l.nama}</option>)}
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel fontSize="sm" fontWeight={600} color="silver">Pilihan paket</FormLabel>
                <Select name="paket" value={form.paket} onChange={ubah} size="lg"
                  bg="panel" borderColor="line" color="white"
                  _focus={{ borderColor: 'accent', boxShadow: '0 0 0 3px rgba(201,206,214,0.14)' }}>
                  <option value="">Belum memilih paket</option>
                  {PAKET.map((p) => <option key={p.id} value={p.nama}>{p.nama}</option>)}
                </Select>
              </FormControl>

              <FormControl isRequired isInvalid={!!lihat('tanggal')}>
                <FormLabel fontSize="sm" fontWeight={600} color="silver">Tanggal booking</FormLabel>
                <Input name="tanggal" type="date" value={form.tanggal} onChange={ubah} onBlur={blur}
                  min={hariIni} size="lg" bg="panel" borderColor="line" color="white"
                  _focus={{ borderColor: 'accent', boxShadow: '0 0 0 3px rgba(201,206,214,0.14)' }} />
                <FormErrorMessage>{error.tanggal}</FormErrorMessage>
              </FormControl>

              <FormControl>
                <FormLabel fontSize="sm" fontWeight={600} color="silver">Preferensi waktu</FormLabel>
                <Select name="waktu" value={form.waktu} onChange={ubah} size="lg"
                  bg="panel" borderColor="line" color="white"
                  _focus={{ borderColor: 'accent', boxShadow: '0 0 0 3px rgba(201,206,214,0.14)' }}>
                  {SLOT.map((s) => <option key={s} value={s}>{s}</option>)}
                </Select>
              </FormControl>
            </SimpleGrid>

            <FormControl mt={6}>
              <FormLabel fontSize="sm" fontWeight={600} color="silver">Catatan tambahan</FormLabel>
              <Textarea name="catatan" value={form.catatan} onChange={ubah}
                placeholder="Contoh: ada bercak air di atap, ingin sekalian interior"
                rows={3} size="lg" bg="panel" borderColor="line" color="white"
                _placeholder={{ color: 'mute' }} resize="vertical"
                _focus={{ borderColor: 'accent', boxShadow: '0 0 0 3px rgba(201,206,214,0.14)' }} />
            </FormControl>

            <Button type="submit" variant="primary" size="lg" w="100%" mt={8}
              leftIcon={<FaWhatsapp />} isDisabled={!valid}
              _disabled={{ opacity: 0.45, cursor: 'not-allowed' }}>
              Kirim Permintaan Jadwal via WhatsApp
            </Button>

            <Flex align="flex-start" gap={2.5} mt={5}>
              <Icon as={FaInfoCircle} color="mute" size="14px" mt="3px" />
              <Text fontSize="2xs" color="mute" lineHeight="1.75">
                Form ini adalah <strong>permintaan jadwal</strong>, bukan konfirmasi slot otomatis.
                Data Anda hanya dipakai untuk menyusun pesan WhatsApp dan tidak disimpan di website ini.
              </Text>
            </Flex>
          </Box>

          {/* Ringkasan dinamis */}
          <Box flex="1" bg="ink" border="1px solid" borderColor="line" borderRadius="lg"
            p={8} position="sticky" top="104px" w="100%">
            <Flex align="center" gap={2.5} mb={6}>
              <Icon as={FaCalendarAlt} color="accent" />
              <Text fontSize="sm" fontWeight={700} color="white">Ringkasan Permintaan</Text>
            </Flex>

            <Box>
              {ringkasan.map((r) => (
                <Flex key={r.label} justify="space-between" align="baseline" py={3}
                  borderBottom="1px solid" borderColor="lineSoft" gap={4}>
                  <Text fontSize="sm" color="gray" flexShrink={0}>{r.label}</Text>
                  <Text fontSize="sm" fontWeight={600} color="white" textAlign="right" noOfLines={2}>
                    {r.nilai}
                  </Text>
                </Flex>
              ))}
            </Box>

            <Box mt={7} bg="panel" borderRadius="md" p={5}>
              <Text fontSize="2xs" color="accentDim" textTransform="uppercase" letterSpacing="0.16em">
                Catatan
              </Text>
              <Text fontSize="sm" color="silver" mt={2} lineHeight="1.75">
                Slot pengerjaan harian terbatas. Tim kami akan mengonfirmasi ketersediaan
                setelah permintaan Anda masuk.
              </Text>
            </Box>

            <Flex mt={5} gap={2} align="flex-start">
              <Badge bg="rgba(201,206,214,0.12)" color="accent" fontSize="3xs" flexShrink={0}>
                Permintaan
              </Badge>
              <Text fontSize="2xs" color="gray" lineHeight="1.75">
                Belum ada pembayaran atau penguncian jadwal pada tahap ini.
              </Text>
            </Flex>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}
