import {
  Box, Container, Heading, Text, Flex, Icon, Stack, Grid, GridItem,
} from '@chakra-ui/react';
import { FaShieldAlt, FaInfoCircle, FaRegCircle } from 'react-icons/fa';
import { SectionHead, StatusPill } from '@/components/common/primitives';
import { GARANSI } from '@/data/warranty';

export default function Warranty() {
  return (
    <Box id="garansi" py={{ base: 20, md: 28 }} bg="ink">
      <Container maxW="1000px">
        <Box textAlign="center" mb={12}>
          <SectionHead
            center
            eyebrow="Garansi & Perlindungan"
            title="Nano Ceramic Coating Warranty"
            desc="Kami ingin Anda mendapat informasi garansi yang akurat dan dapat dipertanggungjawabkan."
          />
        </Box>

        <Box bg="panel" border="1px solid" borderColor="line" borderRadius="lg" p={{ base: 7, md: 10 }}>
          <Flex gap={4} align="flex-start" mb={9}>
            <Box flexShrink={0} w="48px" h="48px" borderRadius="md"
              border="1px solid" borderColor="line"
              display="flex" alignItems="center" justifyContent="center">
              <Icon as={FaShieldAlt} color="accent" size="20px" />
            </Box>
            <Box>
              <Flex align="center" gap={3} flexWrap="wrap">
                <Heading as="h3" fontSize="lg" fontWeight={700} color="white" letterSpacing="-0.02em">
                  Informasi garansi sedang disiapkan
                </Heading>
                <StatusPill status="placeholder" />
              </Flex>
              <Text mt={3} color="silver" lineHeight="1.85" fontSize="sm">{GARANSI.catatan}</Text>
            </Box>
          </Flex>

          <Box borderTop="1px solid" borderColor="line" pt={8}>
            <Text fontSize="2xs" fontWeight={700} letterSpacing="0.2em"
              textTransform="uppercase" color="accentDim" mb={6}>
              Informasi yang akan ditampilkan
            </Text>
            <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
              {GARANSI.butuhKonfirmasi.map((b) => (
                <GridItem key={b}>
                  <Flex gap={3} align="flex-start" bg="ink" borderRadius="md" p={4}
                    border="1px solid" borderColor="lineSoft">
                    <Icon as={FaRegCircle} color="accentDim" size="9px" mt="6px" flexShrink={0} />
                    <Text fontSize="sm" color="silver" lineHeight="1.65">{b}</Text>
                  </Flex>
                </GridItem>
              ))}
            </Grid>
          </Box>

          <Flex gap={3} align="flex-start" mt={8} p={5}
            bg="rgba(244,193,93,0.08)" border="1px solid" borderColor="rgba(244,193,93,0.22)"
            borderRadius="md">
            <Icon as={FaInfoCircle} color="warn" mt="3px" flexShrink={0} />
            <Text fontSize="sm" color="silver" lineHeight="1.8">
              Untuk informasi garansi yang berlaku saat ini, silakan tanyakan langsung
              kepada tim Glans Auto Bandung melalui WhatsApp.
            </Text>
          </Flex>
        </Box>
      </Container>
    </Box>
  );
}
