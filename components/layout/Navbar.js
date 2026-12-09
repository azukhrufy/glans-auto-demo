import { useEffect, useState } from 'react';
import {
  Box, Flex, Link, Button, IconButton, Stack, Container, Text,
} from '@chakra-ui/react';
import { CloseIcon, HamburgerIcon } from '@chakra-ui/icons';
import { FaWhatsapp } from 'react-icons/fa';
import { SITE } from '@/data/site';
import { waLink } from '@/lib/format';
import Logo from '@/components/common/Logo';

const TAUTAN = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Paket & Harga', href: '#paket' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Garansi', href: '#garansi' },
  { label: 'Lokasi', href: '#lokasi' },
];

export default function Navbar() {
  const [buka, setBuka] = useState(false);
  const [padat, setPadat] = useState(false);

  useEffect(() => {
    const onScroll = () => setPadat(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Box
      as="header" position="fixed" top="0" left="0" right="0" zIndex="sticky"
      bg={padat ? 'rgba(11,13,15,0.94)' : 'transparent'}
      backdropFilter={padat ? 'blur(12px)' : 'none'}
      borderBottom="1px solid" borderColor={padat ? 'line' : 'transparent'}
      transition="all .22s ease"
    >
      <Container maxW="1240px">
        <Flex h={{ base: '68px', md: '84px' }} align="center" justify="space-between" gap={6}>
          <Link href="#beranda" _hover={{ textDecoration: 'none' }}>
            <Logo size="md" />
          </Link>

          <Flex display={{ base: 'none', lg: 'flex' }} align="center" gap={8}>
            {TAUTAN.map((t) => (
              <Link key={t.href} href={t.href} fontSize="sm" fontWeight={500}
                color="silver" _hover={{ color: 'white', textDecoration: 'none' }}>
                {t.label}
              </Link>
            ))}
          </Flex>

          <Flex align="center" gap={2}>
            <Button as="a" href="#booking" variant="primary" size="sm"
              leftIcon={<FaWhatsapp />} display={{ base: 'none', sm: 'inline-flex' }}>
              Booking
            </Button>
            <IconButton
              display={{ base: 'inline-flex', lg: 'none' }}
              onClick={() => setBuka((v) => !v)}
              icon={buka ? <CloseIcon /> : <HamburgerIcon />}
              variant="ghost" aria-label={buka ? 'Tutup menu' : 'Buka menu'} size="sm"
            />
          </Flex>
        </Flex>

        {buka && (
          <Box display={{ base: 'block', lg: 'none' }} pb={5}>
            <Stack as="nav" spacing={0} borderTop="1px solid" borderColor="line">
              {TAUTAN.map((t) => (
                <Link key={t.href} href={t.href} onClick={() => setBuka(false)}
                  py={3.5} fontSize="md" fontWeight={500} color="silver"
                  borderBottom="1px solid" borderColor="lineSoft"
                  _hover={{ textDecoration: 'none', color: 'white' }}>
                  {t.label}
                </Link>
              ))}
              <Button as="a" href="#booking" variant="primary" size="lg" mt={4} w="100%"
                leftIcon={<FaWhatsapp />} onClick={() => setBuka(false)}>
                Booking Sekarang
              </Button>
            </Stack>
          </Box>
        )}
      </Container>
    </Box>
  );
}
