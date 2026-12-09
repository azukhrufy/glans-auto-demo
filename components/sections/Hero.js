import {
  Box, Container, Flex, Heading, Text, Button, Stack, SimpleGrid,
Icon,
} from '@chakra-ui/react';
import { FaWhatsapp, FaArrowRight, FaStar, FaMapMarkerAlt } from 'react-icons/fa';
import { SITE } from '@/data/site';
import { waLink } from '@/lib/format';

export default function Hero() {
  return (
    <Box
      id="beranda"
      bg="ink"
      pt={{ base: '118px', md: '152px' }}
      pb={{ base: 20, md: 28 }}
      position="relative"
      overflow="hidden"
    >
      {/* Aksen pencahayaan halus — bukan gradient dekoratif, hanya pemisah kedalaman */}
      <Box
        position="absolute" top="0" right="0" w="46%" h="100%"
        borderLeft="1px solid" borderColor="lineSoft"
        bg="linear-gradient(180deg, #121519 0%, #0B0D0F 100%)"
        pointerEvents="none"
      />

      <Container maxW="1240px" position="relative">
        <Flex direction={{ base: 'column', lg: 'row' }} align="center" gap={{ base: 12, lg: 16 }}>
          <Box flex="1" maxW={{ lg: '640px' }}>
            <Text
              fontSize="2xs" fontWeight={700} letterSpacing="0.24em"
              textTransform="uppercase" color="accentDim" mb={7}
            >
              Auto Detailing Studio · Bandung
            </Text>

            <Heading
              as="h1"
              fontSize={{ base: '2.3rem', md: '3.35rem', lg: '3.85rem' }}
              fontWeight={800} letterSpacing="-0.042em" lineHeight="1.02" color="white"
            >
              Restore the Shine.{' '}
              <Box as="span" color="accentDim" fontStyle="italic" fontFamily="heading">
                Protect the Beauty.
              </Box>
            </Heading>

            <Text mt={7} fontSize={{ base: 'md', md: 'xl' }} lineHeight="1.75" color="silver" maxW="540px">
              Rawat kendaraanmu dengan layanan steam wash, detailing, dan nano ceramic
              coating bersama Glans Auto Bandung.
            </Text>

            <Stack direction={{ base: 'column', sm: 'row' }} spacing={4} mt={9}>
              <Button as="a" href="#booking" variant="primary" size="lg" rightIcon={<FaArrowRight />}>
                Booking Sekarang
              </Button>
              <Button as="a" href="#layanan" variant="outline" size="lg">
                Lihat Layanan
              </Button>
            </Stack>

            <SimpleGrid columns={3} spacing={5} mt={12}>
              {[
                { angka: SITE.google.rating, label: 'Rating Google' },
                { angka: `${SITE.google.jumlahUlasan}`, label: 'Ulasan pelanggan' },
                { angka: 'Bandung', label: 'Lokasi' },
              ].map((s) => (
                <Box key={s.label} borderLeft="1px solid" borderColor="line" pl={4}>
                  <Flex align="center" gap={1.5}>
                    {s.label === 'Rating Google' && <Icon as={FaStar} color="accent" size="13px" />}
                    <Text fontSize="xl" fontWeight={700} color="white" letterSpacing="-0.02em">
                      {s.angka}
                    </Text>
                  </Flex>
                  <Text fontSize="2xs" color="gray" mt={1}>{s.label}</Text>
                </Box>
              ))}
            </SimpleGrid>
          </Box>

          {/* Visual mobil — panel dramatis dengan kontras tinggi */}
          <Box flex="1" w="100%">
            <Box
              borderRadius="lg" overflow="hidden" position="relative"
              border="1px solid" borderColor="line"
              bg="panel"
              h={{ base: '300px', md: '420px', lg: '480px' }}
            >
              <Box
                position="absolute" inset="0"
                bg="radial-gradient(120% 90% at 25% 25%, rgba(201,206,214,0.16) 0%, rgba(11,13,15,0) 62%)"
              />
              <Flex
                position="absolute" inset="0" align="center" justify="center"
                direction="column" gap={4}
              >
                <Text fontSize="2xs" letterSpacing="0.32em" textTransform="uppercase" color="accentDim">
                  Premium Automotive
                </Text>
                <Text
                  fontSize={{ base: '3.6rem', md: '5.4rem' }} fontWeight={800}
                  letterSpacing="-0.06em" color="white" lineHeight="1"
                >
                  GLANS
                </Text>
                <Text fontSize="2xs" letterSpacing="0.42em" textTransform="uppercase" color="accentDim">
                  Detailing · Coating · Steam Wash
                </Text>
              </Flex>
            </Box>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}
