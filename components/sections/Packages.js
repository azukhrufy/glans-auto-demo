import {
  Box,
  Container,
  SimpleGrid,
  Heading,
  Text,
  Flex,
  Button,
  Stack,
  Icon,
  Badge,
} from '@chakra-ui/react';
import { FaCheck, FaWhatsapp, FaArrowRight, FaShieldAlt } from 'react-icons/fa';
import { SectionHead, StatusPill } from '@/components/common/primitives';
import {
  PAKET, PAKET_MOTOR, PERAWATAN_HELM, PAKET_COATING, PAKET_POLISHING,
  KETERANGAN_HARGA, SITE,
} from '@/data/site';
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
              <Flex justify="space-between" align="center" gap={3}>
                <Text fontSize="2xs" fontWeight={700} letterSpacing="0.18em"
                  textTransform="uppercase" color="accentDim">
                  {p.layanan}
                </Text>
                {p.unggulan && (
                  <Badge bg="rgba(217,43,43,0.18)" color="#FF6B6B" fontSize="3xs" px={2.5} py={1}>
                    Paling Lengkap
                  </Badge>
                )}
              </Flex>
              <Heading as="h3" fontSize="lg" fontWeight={700}
                letterSpacing="-0.025em" color="white" mt={3}>
                {p.nama}
              </Heading>
              <Text fontSize="sm" color="gray" mt={2.5} lineHeight="1.7">{p.deskripsi}</Text>

              <Box mt={6} pt={6} borderTop="1px solid" borderColor="line">
                <Flex align="baseline" gap={3}>
                  <Text fontSize="2.15rem" fontWeight={800} color="white" letterSpacing="-0.035em">
                    {p.hargaTampil}
                  </Text>
                  <StatusPill status={p.status} />
                </Flex>
                <Text fontSize="2xs" color="mute" mt={2} lineHeight="1.6">
                  {p.status === 'terverifikasi'
                    ? 'Harga resmi dari materi promosi Glans Auto.'
                    : 'Harga belum tercantum — akan dikonfirmasi tim kami.'}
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


        {/* ---- Nano Ceramic Coating & Polishing (harga resmi) ---- */}
        <Box mt={16}>
          <Text fontSize="2xs" fontWeight={700} letterSpacing="0.18em"
            textTransform="uppercase" color="accentDim">Shine &amp; Clean</Text>
          <Heading as="h3" fontSize="xl" fontWeight={700} color="white"
            letterSpacing="-0.025em" mt={2} mb={6}>
            Nano Ceramic Coating &amp; Polishing Full Body
          </Heading>

          <SimpleGrid columns={{ base: 1, lg: 3 }} spacing={6}>
            {PAKET_COATING.map((c) => (
              <Box key={c.id} bg="ink" border="1px solid"
                borderColor={c.unggulan ? 'accentDim' : 'line'} borderRadius="lg" p={7}
                display="flex" flexDirection="column"
                transition="all .24s ease"
                _hover={{ borderColor: 'accentDim', transform: 'translateY(-4px)' }}>
                <Flex justify="space-between" align="flex-start" gap={3}>
                  <Box>
                    <Text fontSize="2xs" fontWeight={700} letterSpacing="0.16em"
                      textTransform="uppercase" color="accentDim">{c.lapisan}</Text>
                    <Heading as="h4" fontSize="lg" fontWeight={700} color="white"
                      letterSpacing="-0.025em" mt={2.5}>{c.nama}</Heading>
                  </Box>
                  {c.unggulan && (
                    <Badge bg="rgba(217,43,43,0.18)" color="#FF6B6B" fontSize="3xs" px={2.5} py={1} flexShrink={0}>
                      Rekomendasi
                    </Badge>
                  )}
                </Flex>

                <Flex align="center" gap={2} mt={4}>
                  <Icon as={FaShieldAlt} color="success" size="13px" />
                  <Text fontSize="sm" fontWeight={700} color="success">{c.garansi}</Text>
                </Flex>

                <Box mt={6} flex="1">
                  {c.harga.map((h) => (
                    <Flex key={h.ukuran} justify="space-between" align="baseline" py={2}
                      borderBottom="1px solid" borderColor="lineSoft" gap={3}>
                      <Text fontSize="sm" color="silver">{h.ukuran}</Text>
                      <Text fontSize="sm" fontWeight={700} color="white" whiteSpace="nowrap">
                        {h.hargaTampil}
                      </Text>
                    </Flex>
                  ))}
                </Box>

                <Button as="a" href="#booking" variant="outline" size="sm" mt={7}
                  onClick={() => onPilih && onPilih({ nama: c.nama, layanan: 'Nano Ceramic Coating' })}>
                  Booking Paket Ini
                </Button>
              </Box>
            ))}
          </SimpleGrid>

          <Box bg="ink" border="1px solid" borderColor="line" borderRadius="lg" p={7} mt={6}>
            <Text fontSize="2xs" fontWeight={700} letterSpacing="0.18em"
              textTransform="uppercase" color="accentDim">
              {PAKET_POLISHING.judul}
            </Text>
            <SimpleGrid columns={{ base: 2, md: 4 }} gap={5} mt={5}>
              {PAKET_POLISHING.harga.map((h) => (
                <Box key={h.ukuran}>
                  <Text fontSize="2xs" color="gray">{h.ukuran}</Text>
                  <Text fontSize="lg" fontWeight={700} color="white" mt={1}>{h.hargaTampil}</Text>
                </Box>
              ))}
            </SimpleGrid>
            <Text fontSize="2xs" color="mute" mt={5} lineHeight="1.75">
              Termasuk: {PAKET_POLISHING.isi.join(' · ')}
            </Text>
          </Box>
        </Box>

        {/* ---- Layanan motor, helm, & riding equipment (harga resmi) ---- */}
        <Box mt={16}>
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
            <Box bg="ink" border="1px solid" borderColor="line" borderRadius="lg" p={8}>
              <Text fontSize="2xs" fontWeight={700} letterSpacing="0.18em"
                textTransform="uppercase" color="accentDim">Motowash Promo</Text>
              <Heading as="h3" fontSize="xl" fontWeight={700} color="white"
                letterSpacing="-0.025em" mt={3}>Paket Motor & Helm</Heading>
              <Text fontSize="sm" color="gray" mt={2} lineHeight="1.7">
                Termasuk layanan cuci motor dengan pilihan tambahan.
              </Text>
              <Box mt={6}>
                {PAKET_MOTOR.map((m) => (
                  <Flex key={m.nama} justify="space-between" align="baseline" py={3}
                    borderBottom="1px solid" borderColor="lineSoft" gap={4}>
                    <Text fontSize="sm" color="silver">{m.nama}</Text>
                    <Text fontSize="sm" fontWeight={700} color="white" whiteSpace="nowrap">
                      {m.hargaTampil}
                    </Text>
                  </Flex>
                ))}
              </Box>
            </Box>

            <Box bg="ink" border="1px solid" borderColor="line" borderRadius="lg" p={8}>
              <Text fontSize="2xs" fontWeight={700} letterSpacing="0.18em"
                textTransform="uppercase" color="accentDim">Riding Care</Text>
              <Heading as="h3" fontSize="xl" fontWeight={700} color="white"
                letterSpacing="-0.025em" mt={3}>Perawatan Helm & Perlengkapan</Heading>
              <Text fontSize="sm" color="gray" mt={2} lineHeight="1.7">
                Laundry helm hingga perawatan riding gear Anda.
              </Text>
              <Box mt={6}>
                {PERAWATAN_HELM.map((m) => (
                  <Flex key={m.nama} justify="space-between" align="baseline" py={3}
                    borderBottom="1px solid" borderColor="lineSoft" gap={4}>
                    <Text fontSize="sm" color="silver">{m.nama}</Text>
                    <Text fontSize="sm" fontWeight={700} color="white" whiteSpace="nowrap">
                      {m.hargaTampil}
                    </Text>
                  </Flex>
                ))}
              </Box>
            </Box>
          </SimpleGrid>

          <Flex align="center" gap={2.5} mt={6}>
            <Box w="4px" h="4px" borderRadius="full" bg="success" />
            <Text fontSize="2xs" color="gray">
              Seluruh harga pada bagian ini adalah harga resmi dari materi promosi Glans Auto Bandung.
            </Text>
          </Flex>
        </Box>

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
