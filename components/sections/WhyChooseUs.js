import { Box, Container, SimpleGrid, Heading, Text, Flex, Icon } from '@chakra-ui/react';
import { FaGem, FaListUl, FaHandshake, FaClock, FaCamera } from 'react-icons/fa';
import { SectionHead } from '@/components/common/primitives';

const ALASAN = [
  {
    ikon: FaGem,
    judul: 'Perawatan menyeluruh',
    isi: 'Dari steam wash hingga nano ceramic coating, semua kebutuhan perawatan kendaraan dapat dilakukan di satu tempat.',
  },
  {
    ikon: FaListUl,
    judul: 'Melayani mobil dan motor',
    isi: 'Selain mobil, Glans Auto juga melayani moto wash dan perawatan motor.',
  },
  {
    ikon: FaCamera,
    judul: 'Hasil pekerjaan didokumentasikan',
    isi: 'Proses dan hasil pengerjaan didokumentasikan sehingga Anda dapat melihat perkembangannya.',
  },
  {
    ikon: FaClock,
    judul: 'Buka setiap hari',
    isi: 'Kami buka setiap hari pukul 08.00–20.00 WIB untuk memberi fleksibilitas waktu kunjungan.',
  },
];

export default function WhyChooseUs() {
  return (
    <Box id="keunggulan" py={{ base: 20, md: 28 }} bg="ink">
      <Container maxW="1240px">
        <SectionHead
          eyebrow="Mengapa Glans Auto"
          title="Perawatan kendaraan yang dikerjakan dengan serius"
          desc="Kami menjaga setiap detail agar kendaraan Anda selalu tampil terbaik."
        />

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} mt={12}>
          {ALASAN.map((a) => (
            <Flex
              key={a.judul} gap={5} align="flex-start"
              bg="panel" border="1px solid" borderColor="line" borderRadius="lg" p={8}
              transition="all .24s ease"
              _hover={{ borderColor: 'accentDim', transform: 'translateY(-3px)' }}
            >
              <Box flexShrink={0} w="46px" h="46px" borderRadius="md"
                border="1px solid" borderColor="line"
                display="flex" alignItems="center" justifyContent="center">
                <Icon as={a.ikon} color="accent" size="18px" />
              </Box>
              <Box>
                <Heading as="h3" fontSize="lg" fontWeight={700} letterSpacing="-0.025em" color="white">
                  {a.judul}
                </Heading>
                <Text mt={2.5} color="silver" lineHeight="1.75" fontSize="sm">{a.isi}</Text>
              </Box>
            </Flex>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
