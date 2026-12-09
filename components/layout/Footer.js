import { Box, Container, Flex, Text, Link, Stack, Icon, SimpleGrid } from '@chakra-ui/react';
import { FaWhatsapp, FaInstagram, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { SITE, LAYANAN } from '@/data/site';
import { waLink } from '@/lib/format';
import Logo from '@/components/common/Logo';

const NAVIGASI = [
  { l: 'Beranda', h: '#beranda' }, { l: 'Layanan', h: '#layanan' },
  { l: 'Paket & Harga', h: '#paket' }, { l: 'Gallery', h: '#gallery' },
  { l: 'Garansi', h: '#garansi' }, { l: 'Lokasi', h: '#lokasi' },
  { l: 'Booking', h: '#booking' }, { l: 'FAQ', h: '#faq' },
];

export default function Footer() {
  return (
    <Box as="footer" bg="panel" color="silver"
      pt={{ base: 16, md: 20 }} pb={10} borderTop="1px solid" borderColor="line">
      <Container maxW="1240px">
        <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={{ base: 10, lg: 8 }}>
          <Box>
            <Logo size="md" />
            <Text mt={6} fontSize="sm" color="gray" lineHeight="1.85" maxW="320px">
              Studio perawatan kendaraan di Bandung — steam wash, car detailing, dan
              nano ceramic coating untuk mobil maupun motor.
            </Text>
          </Box>

          <Box>
            <Text fontSize="2xs" fontWeight={700} letterSpacing="0.2em"
              textTransform="uppercase" color="accentDim" mb={5}>Kontak</Text>
            <Stack spacing={4}>
              <Link href={waLink(`Halo ${SITE.nama}, saya ingin bertanya.`)} target="_blank" rel="noopener"
                display="flex" alignItems="center" gap={3} _hover={{ textDecoration: 'none', color: 'white' }}>
                <Icon as={FaWhatsapp} color="accentDim" />
                <Text fontSize="sm">{SITE.whatsapp.tampil}</Text>
              </Link>
              <Link href={SITE.instagram.url} target="_blank" rel="noopener"
                display="flex" alignItems="center" gap={3} _hover={{ textDecoration: 'none', color: 'white' }}>
                <Icon as={FaInstagram} color="accentDim" />
                <Text fontSize="sm">{SITE.instagram.handle}</Text>
              </Link>
              <Flex align="flex-start" gap={3}>
                <Icon as={FaMapMarkerAlt} color="accentDim" mt="3px" />
                <Text fontSize="sm" color="gray" lineHeight="1.75">{SITE.alamat.teks}</Text>
              </Flex>
              <Flex align="center" gap={3}>
                <Icon as={FaClock} color="accentDim" />
                <Text fontSize="sm" color="gray">{SITE.jamOperasional.teks}</Text>
              </Flex>
            </Stack>
          </Box>

          <Box>
            <Text fontSize="2xs" fontWeight={700} letterSpacing="0.2em"
              textTransform="uppercase" color="accentDim" mb={5}>Layanan</Text>
            <Stack spacing={3}>
              {LAYANAN.map((l) => (
                <Link key={l.id} href="#layanan" fontSize="sm" color="gray"
                  _hover={{ color: 'white', textDecoration: 'none' }}>{l.nama}</Link>
              ))}
            </Stack>
          </Box>

          <Box>
            <Text fontSize="2xs" fontWeight={700} letterSpacing="0.2em"
              textTransform="uppercase" color="accentDim" mb={5}>Navigasi</Text>
            <Stack spacing={3}>
              {NAVIGASI.map((t) => (
                <Link key={t.h} href={t.h} fontSize="sm" color="gray"
                  _hover={{ color: 'white', textDecoration: 'none' }}>{t.l}</Link>
              ))}
            </Stack>
          </Box>
        </SimpleGrid>

        <Box borderTop="1px solid" borderColor="line" mt={14} pt={8}>
          <Flex direction={{ base: 'column', sm: 'row' }} justify="space-between"
            align="center" gap={4} fontSize="xs" color="mute">
            <Text>© {new Date().getFullYear()} {SITE.namaPanjang}. Seluruh hak cipta dilindungi.</Text>
            <Text>Website demo — informasi bersifat indikatif dan dikonfirmasi oleh tim kami.</Text>
          </Flex>
        </Box>
      </Container>
    </Box>
  );
}
