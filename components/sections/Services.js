import {
  Box, Container, SimpleGrid, Heading, Text, Flex, Icon, Button, Stack,
} from '@chakra-ui/react';
import { FaTint, FaSprayCan, FaShieldAlt, FaArrowRight, FaCheck } from 'react-icons/fa';
import { SectionHead } from '@/components/common/primitives';
import { LAYANAN, SITE } from '@/data/site';
import { waLink } from '@/lib/format';

const IKON = { FaTint, FaSprayCan, FaShieldAlt };

export default function Services() {
  return (
    <Box id="layanan" py={{ base: 20, md: 28 }} bg="ink">
      <Container maxW="1240px">
        <SectionHead
          eyebrow="Layanan Kami"
          title="Tiga fokus perawatan kendaraan"
          desc="Dari pembersihan rutin hingga perlindungan menyeluruh — setiap layanan dikerjakan dengan perhatian pada detail."
        />

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mt={12}>
          {LAYANAN.map((l) => {
            const Ikon = IKON[l.ikon];
            return (
              <Box
                key={l.id}
                bg="panel" border="1px solid" borderColor="line" borderRadius="lg"
                p={8} display="flex" flexDirection="column"
                transition="all .24s ease"
                _hover={{ borderColor: 'accentDim', transform: 'translateY(-4px)' }}
              >
                <Box
                  w="52px" h="52px" borderRadius="md" border="1px solid" borderColor="line"
                  display="flex" alignItems="center" justifyContent="center" mb={7}
                >
                  <Icon as={Ikon} color="accent" size="21px" />
                </Box>

                <Heading as="h3" fontSize="xl" fontWeight={700} letterSpacing="-0.025em" color="white">
                  {l.nama}
                </Heading>
                <Text mt={3} color="silver" lineHeight="1.75" fontSize="sm" flex="1">
                  {l.deskripsi}
                </Text>

                <Stack spacing={2.5} mt={6}>
                  {l.manfaat.map((m) => (
                    <Flex key={m} align="flex-start" gap={2.5}>
                      <Icon as={FaCheck} color="accentDim" size="11px" mt="5px" />
                      <Text fontSize="sm" color="gray" lineHeight="1.6">{m}</Text>
                    </Flex>
                  ))}
                </Stack>

                <Button
                  as="a" href="#paket" variant="outline" size="sm" mt={8}
                  rightIcon={<FaArrowRight />}
                >
                  Lihat Paket
                </Button>
              </Box>
            );
          })}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
