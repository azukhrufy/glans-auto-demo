import { Box, Container, Flex, Heading, Text, Button, Icon } from '@chakra-ui/react';
import { FaWhatsapp, FaArrowRight } from 'react-icons/fa';
import { Eyebrow } from '@/components/common/primitives';
import { SITE } from '@/data/site';
import { waLink } from '@/lib/format';

export default function FinalCTA() {
  return (
    <Box py={{ base: 20, md: 28 }} bg="ink" position="relative" overflow="hidden">
      <Box position="absolute" inset="0"
        bg="radial-gradient(70% 120% at 50% 0%, rgba(201,206,214,0.10) 0%, rgba(11,13,15,0) 70%)"
        pointerEvents="none" />
      <Container maxW="1240px" position="relative">
        <Flex direction={{ base: 'column', lg: 'row' }} align="center"
          justify="space-between" gap={10}>
          <Box maxW="640px">
            <Eyebrow>Siap Merawat Kendaraanmu?</Eyebrow>
            <Heading as="h2" fontSize={{ base: '2.15rem', md: '3.15rem' }}
              fontWeight={800} letterSpacing="-0.042em" lineHeight="1.05" color="white">
              Give Your Car the Care It Deserves.
            </Heading>
            <Text mt={6} fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.8" color="silver">
              Jadwalkan perawatan kendaraanmu bersama Glans Auto Bandung.
            </Text>
          </Box>

          <Flex direction="column" gap={4} flexShrink={0} w={{ base: '100%', lg: 'auto' }}>
            <Button as="a" href={waLink(`Halo ${SITE.nama}, saya ingin booking perawatan kendaraan.`)}
              target="_blank" rel="noopener" variant="primary" size="lg" px={10}
              leftIcon={<FaWhatsapp />} rightIcon={<FaArrowRight />}>
              Booking via WhatsApp
            </Button>
            <Button as="a" href="#booking" variant="outline" size="lg" px={10}>
              Isi Form Permintaan
            </Button>
          </Flex>
        </Flex>
      </Container>
    </Box>
  );
}
