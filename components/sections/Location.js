import { Box, Container, Flex, Heading, Text, Icon, Button, SimpleGrid } from '@chakra-ui/react';
import { FaMapMarkerAlt, FaExternalLinkAlt, FaClock, FaWhatsapp } from 'react-icons/fa';
import { SectionHead, StatusPill } from '@/components/common/primitives';
import { SITE } from '@/data/site';
import { waLink } from '@/lib/format';

export default function Location() {
  return (
    <Box id="lokasi" py={{ base: 20, md: 28 }} bg="ink">
      <Container maxW="1240px">
        <Flex direction={{ base: 'column', lg: 'row' }} gap={12} align="center">
          <Box flex="1">
            <SectionHead
              eyebrow="Lokasi"
              title="Temukan Glans Auto Bandung"
              desc="Berlokasi di kawasan Sukajadi, mudah dijangkau dari berbagai area di Bandung."
            />

            <Box mt={9} bg="panel" border="1px solid" borderColor="line" borderRadius="lg" p={7}>
              <Flex gap={4} align="flex-start">
                <Icon as={FaMapMarkerAlt} color="accent" size="20px" mt="3px" flexShrink={0} />
                <Box>
                  <Text fontSize="2xs" fontWeight={700} letterSpacing="0.18em"
                    textTransform="uppercase" color="accentDim">Alamat</Text>
                  <Text color="white" fontSize="md" mt={2} lineHeight="1.7">{SITE.alamat.teks}</Text>
                  <Box mt={2}><StatusPill status={SITE.alamat.status} /></Box>
                </Box>
              </Flex>

              <Flex gap={4} align="flex-start" mt={7} pt={7} borderTop="1px solid" borderColor="lineSoft">
                <Icon as={FaClock} color="accent" size="18px" mt="3px" flexShrink={0} />
                <Box>
                  <Text fontSize="2xs" fontWeight={700} letterSpacing="0.18em"
                    textTransform="uppercase" color="accentDim">Jam Operasional</Text>
                  {SITE.jamOperasional.detail.map((d) => (
                    <Text key={d} color="silver" fontSize="sm" mt={1}>{d}</Text>
                  ))}
                </Box>
              </Flex>

              <SimpleGrid columns={{ base: 1, sm: 2 }} gap={3} mt={7}>
                <Button as="a" href={SITE.google.url} target="_blank" rel="noopener"
                  variant="outline" rightIcon={<FaExternalLinkAlt />}>
                  Buka di Google Maps
                </Button>
                <Button as="a" href={waLink(`Halo ${SITE.nama}, saya ingin bertanya lokasi dan jadwal.`)}
                  target="_blank" rel="noopener" variant="primary" leftIcon={<FaWhatsapp />}>
                  Hubungi Kami
                </Button>
              </SimpleGrid>
            </Box>
          </Box>

          {/* Peta ilustratif */}
          <Box flex="1" w="100%">
            <Box
              borderRadius="lg" overflow="hidden" border="1px solid" borderColor="line"
              bg="panel" h={{ base: '320px', md: '480px' }} position="relative"
            >
              <Box position="absolute" inset="0"
                bg="repeating-linear-gradient(0deg, transparent 0 38px, rgba(201,206,214,0.05) 38px 39px),
                     repeating-linear-gradient(90deg, transparent 0 38px, rgba(201,206,214,0.05) 38px 39px)" />
              <Box position="absolute" top="34%" left="0" right="0" h="10px"
                bg="rgba(201,206,214,0.09)" transform="rotate(-8deg)" />
              <Box position="absolute" top="0" bottom="0" left="58%" w="10px"
                bg="rgba(201,206,214,0.09)" />
              <Flex position="absolute" top="42%" left="52%" direction="column" align="center">
                <Icon as={FaMapMarkerAlt} color="accent" size="38px" />
                <Text fontSize="2xs" color="white" fontWeight={700} mt={1}
                  bg="rgba(11,13,15,0.85)" px={2} py={1} borderRadius="sm">
                  Glans Auto Bandung
                </Text>
              </Flex>
              <Text position="absolute" bottom={4} right={5} fontSize="2xs" color="mute">
                Peta ilustratif — klik Google Maps untuk navigasi
              </Text>
            </Box>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}
