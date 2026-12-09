import { Box, Container, SimpleGrid, Flex, Text, Icon, Button } from '@chakra-ui/react';
import { FaStar, FaMapMarkerAlt, FaClock, FaCreditCard, FaExternalLinkAlt } from 'react-icons/fa';
import { SITE } from '@/data/site';

const POIN = [
  { ikon: FaStar, judul: `${SITE.google.rating}/5`, ket: `Dari ${SITE.google.jumlahUlasan} ulasan Google` },
  { ikon: FaMapMarkerAlt, judul: 'Sukajadi, Bandung', ket: 'Jl. Cibogo No. 38B' },
  { ikon: FaClock, judul: 'Buka setiap hari', ket: SITE.jamOperasional.teks },
  { ikon: FaCreditCard, judul: 'Beragam pembayaran', ket: SITE.pembayaran.metode.join(', ') },
];

export default function Trust() {
  return (
    <Box bg="panel" borderTop="1px solid" borderBottom="1px solid" borderColor="line">
      <Container maxW="1240px" py={{ base: 12, md: 14 }}>
        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 7, md: 10 }}>
          {POIN.map((p) => (
            <Flex key={p.judul} gap={3.5} align="flex-start">
              <Icon as={p.ikon} color="accentDim" mt="3px" flexShrink={0} />
              <Box>
                <Text fontWeight={700} fontSize="sm" color="white" letterSpacing="-0.01em">{p.judul}</Text>
                <Text fontSize="sm" color="gray" mt={1} lineHeight="1.6">{p.ket}</Text>
              </Box>
            </Flex>
          ))}
        </SimpleGrid>

        <Flex justify={{ base: 'flex-start', md: 'flex-end' }} mt={9}>
          <Button as="a" href={SITE.google.url} target="_blank" rel="noopener"
            variant="ghost" size="sm" rightIcon={<FaExternalLinkAlt />}>
            Baca ulasan di Google Maps
          </Button>
        </Flex>
      </Container>
    </Box>
  );
}
