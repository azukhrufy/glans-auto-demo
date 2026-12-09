import {
  Box, Container, SimpleGrid, Heading, Text, Flex, Button, Stack, Icon, Badge,
} from '@chakra-ui/react';
import { FaCheck, FaWhatsapp, FaArrowRight } from 'react-icons/fa';
import { SectionHead, StatusPill } from '@/components/common/primitives';
import { PAKET, KETERANGAN_HARGA, SITE } from '@/data/site';
import { waLink } from '@/lib/format';

export default function Packages({ onPilih }) {
  return (
    <Box id="paket" py={{ base: 20, md: 28 }} bg="panel" borderTop="1px solid" borderColor="line">
      <Container maxW="1240px">
        <Flex
          direction={{ base: 'column', lg: 'row' }} justify="space-between"
          align={{ base: 'flex-start', lg: 'flex-end' }} gap={8} mb={12}
        >
          <SectionHead
            eyebrow="Paket & Harga"
            title="Pilih paket sesuai kebutuhan kendaraanmu"
            desc="Setiap paket dikelompokkan berdasarkan layanan agar mudah dibandingkan."
          />
          <Box flexShrink={0}><StatusPill status="placeholder" /></Box>
        </Flex>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
          {PAKET.map((p) => (
            <Box
              key={p.id}
              bg="ink" border="1px solid" borderColor="line" borderRadius="lg"
              p={8} display="flex" flexDirection="column"
              transition="all .24s ease"
              _hover={{ borderColor: 'accentDim', transform: 'translateY(-4px)' }}
            >
              <Text fontSize="2xs" fontWeight={700} letterSpacing="0.18em"
                textTransform="uppercase" color="accentDim">
                {p.layanan}
              </Text>
              <Heading as="h3" fontSize="lg" fontWeight={700}
                letterSpacing="-0.025em" color="white" mt={3}>
                {p.nama}
              </Heading>
              <Text fontSize="sm" color="gray" mt={2.5} lineHeight="1.7">{p.deskripsi}</Text>

              <Box mt={6} pt={6} borderTop="1px solid" borderColor="line">
                <Flex align="baseline" gap={3}>
                  <Text fontSize="2rem" fontWeight={800} color="white" letterSpacing="-0.03em">
                    {p.hargaDemo}
                  </Text>
                  <StatusPill status="placeholder" />
                </Flex>
                <Text fontSize="2xs" color="mute" mt={2} lineHeight="1.6">
                  Harga resmi belum tersedia — akan dikonfirmasi tim kami.
                </Text>
              </Box>

              <Stack spacing={2.5} mt={6} flex="1">
                {p.isi.map((i) => (
                  <Flex key={i} align="flex-start" gap={2.5}>
                    <Icon as={FaCheck} color="accentDim" size="11px" mt="5px" />
                    <Text fontSize="sm" color="silver" lineHeight="1.6">{i}</Text>
                  </Flex>
                ))}
              </Stack>

              <Button
                as="a" href={waLink(`Halo ${SITE.nama}, saya ingin menanyakan paket ${p.nama}.`)}
                target="_blank" rel="noopener"
                variant="primary" size="sm" mt={8} w="100%" leftIcon={<FaWhatsapp />}
              >
                Booking Paket Ini
              </Button>
            </Box>
          ))}
        </SimpleGrid>

        <Box mt={10} border="1px solid" borderColor="line" borderRadius="lg" p={7} bg="ink">
          <Flex gap={3} align="flex-start" direction={{ base: 'column', md: 'row' }}>
            <Box flexShrink={0}><StatusPill status="placeholder" /></Box>
            <Text fontSize="sm" color="silver" lineHeight="1.85" flex="1">{KETERANGAN_HARGA}</Text>
          </Flex>
        </Box>
      </Container>
    </Box>
  );
}
