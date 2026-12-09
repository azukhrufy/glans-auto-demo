import { useState } from 'react';
import {
  Box, Container, SimpleGrid, Heading, Text, Flex, Button, Badge, Icon,
  Modal, ModalOverlay, ModalContent, ModalBody, ModalCloseButton, useDisclosure,
} from '@chakra-ui/react';
import { FaExpandAlt, FaArrowLeft, FaArrowRight, FaCar } from 'react-icons/fa';
import { SectionHead, StatusPill } from '@/components/common/primitives';
import { GALERI, KATEGORI_GALERI, DISCLAIMER_GALERI } from '@/data/gallery';

export default function BeforeAfter() {
  const [kategori, setKategori] = useState('Semua');
  const [aktif, setAktif] = useState(null);
  const [banding, setBanding] = useState(50);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const tersaring = GALERI.filter((g) => kategori === 'Semua' || g.layanan === kategori);

  const buka = (g) => { setAktif(g); setBanding(50); onOpen(); };

  return (
    <Box id="gallery" py={{ base: 20, md: 28 }} bg="panel" borderTop="1px solid" borderColor="line">
      <Container maxW="1240px">
        <Flex direction={{ base: 'column', lg: 'row' }} justify="space-between"
          align={{ base: 'flex-start', lg: 'flex-end' }} gap={8} mb={10}>
          <SectionHead
            eyebrow="Before & After"
            title="Lihat hasil pekerjaan kami"
            desc="Setiap kendaraan ditangani dengan perhatian pada detail. Pilih layanan untuk melihat contoh pengerjaannya."
          />
          <Box flexShrink={0}><StatusPill status="demo" /></Box>
        </Flex>

        {/* Filter layanan */}
        <Flex gap={2} flexWrap="wrap" mb={10}>
          {KATEGORI_GALERI.map((k) => (
            <Button key={k} size="sm" borderRadius="full" px={5}
              variant={kategori === k ? 'primary' : 'outline'}
              onClick={() => setKategori(k)} aria-pressed={kategori === k}>
              {k}
            </Button>
          ))}
        </Flex>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
          {tersaring.map((g) => (
            <Box key={g.id} borderRadius="lg" overflow="hidden"
              border="1px solid" borderColor="line" bg="ink"
              transition="all .24s ease"
              _hover={{ borderColor: 'accentDim', transform: 'translateY(-4px)' }}>
              <Box h="210px" position="relative" bg={g.warna}>
                {/* Simulasi perbandingan before/after */}
                <Box position="absolute" inset="0"
                  bg={`linear-gradient(105deg, rgba(255,255,255,0.03) 0 48%, rgba(201,206,214,0.16) 48% 100%)`} />
                <Flex position="absolute" inset="0" align="center" justify="center" direction="column" gap={2}>
                  <Icon as={FaCar} color="accentDim" size="26px" />
                  <Text fontSize="2xs" letterSpacing="0.22em" textTransform="uppercase" color="accentDim">
                    Visual demo
                  </Text>
                </Flex>
                <Badge position="absolute" top={3} left={3} bg="rgba(11,13,15,0.7)"
                  color="silver" fontSize="3xs">{g.layanan}</Badge>
                <Button position="absolute" bottom={3} right={3} size="sm"
                  variant="primary" onClick={() => buka(g)}
                  leftIcon={<Icon as={FaExpandAlt} size="12px" />}>
                  Bandingkan
                </Button>
              </Box>
              <Box p={5}>
                <Text fontSize="2xs" letterSpacing="0.16em" textTransform="uppercase" color="accentDim">
                  {g.pekerjaan}
                </Text>
                <Heading as="h3" fontSize="md" fontWeight={700} color="white" mt={2} letterSpacing="-0.02em">
                  {g.kendaraan}
                </Heading>
              </Box>
            </Box>
          ))}
        </SimpleGrid>

        <Box mt={10} border="1px solid" borderColor="line" borderRadius="lg" p={7} bg="ink">
          <Flex gap={3} align="flex-start">
            <Box flexShrink={0}><StatusPill status="demo" /></Box>
            <Text fontSize="sm" color="silver" lineHeight="1.85">{DISCLAIMER_GALERI}</Text>
          </Flex>
        </Box>
      </Container>

      {/* Modal perbandingan before/after */}
      <Modal isOpen={isOpen} onClose={onClose} size="4xl" isCentered>
        <ModalOverlay bg="rgba(11,13,15,0.85)" />
        <ModalContent bg="panel" borderRadius="lg" overflow="hidden" border="1px solid" borderColor="line">
          <ModalCloseButton color="silver" />
          <ModalBody p={0}>
            <Box position="relative" h={{ base: '320px', md: '460px' }} bg={aktif?.warna}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setBanding(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
              }}>
              {/* AFTER */}
              <Box position="absolute" inset="0" bg="rgba(201,206,214,0.14)" />
              {/* BEFORE (tertutup sebagian) */}
              <Box position="absolute" top="0" left="0" bottom="0"
                w={`${banding}%`} bg="rgba(11,13,15,0.6)" overflow="hidden">
                <Box position="absolute" inset="0" w="100vw" opacity={0.35} />
              </Box>
              {/* garis pembatas */}
              <Box position="absolute" top="0" bottom="0" left={`${banding}%`}
                w="2px" bg="accent" boxShadow="0 0 18px rgba(201,206,214,0.65)" />
              <Box position="absolute" top="50%" left={`${banding}%`}
                transform="translate(-50%,-50%)"
                w="40px" h="40px" borderRadius="full" bg="accent"
                display="flex" alignItems="center" justifyContent="center">
                <Flex gap={1}>
                  <Icon as={FaArrowLeft} color="ink" size="11px" />
                  <Icon as={FaArrowRight} color="ink" size="11px" />
                </Flex>
              </Box>

              <Badge position="absolute" top={4} left={4} bg="rgba(11,13,15,0.75)" color="silver">Sebelum</Badge>
              <Badge position="absolute" top={4} right={4} bg="rgba(201,206,214,0.9)" color="ink">Sesudah</Badge>

              <Flex position="absolute" bottom={0} left={0} right={0} p={5}
                bg="linear-gradient(to top, rgba(11,13,15,0.9), rgba(11,13,15,0))"
                justify="space-between" align="flex-end">
                <Box>
                  <Text fontSize="2xs" letterSpacing="0.18em" textTransform="uppercase" color="accentDim">
                    {aktif?.pekerjaan}
                  </Text>
                  <Heading as="h3" fontSize="lg" color="white" mt={1}>{aktif?.kendaraan}</Heading>
                </Box>
                <Text fontSize="2xs" color="gray">Geser untuk membandingkan</Text>
              </Flex>
            </Box>
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  );
}
