import { Box, Heading, Text, Flex, Badge } from '@chakra-ui/react';

export function StatusPill({ status }) {
  const peta = {
    terverifikasi: { label: 'Terverifikasi', bg: 'rgba(74,222,128,0.14)', color: '#4ADE80' },
    riset: { label: 'Perlu konfirmasi', bg: 'rgba(244,193,93,0.14)', color: '#F4C15D' },
    placeholder: { label: 'Belum tersedia', bg: 'rgba(138,144,153,0.16)', color: '#8A9099' },
    demo: { label: 'Visual demo', bg: 'rgba(201,206,214,0.14)', color: '#C9CED6' },
  };
  const t = peta[status] || peta.placeholder;
  return (
    <Badge bg={t.bg} color={t.color} fontSize="3xs" px={2.5} py={1}>{t.label}</Badge>
  );
}

export function Eyebrow({ children, center = false }) {
  return (
    <Text
      fontSize="2xs" fontWeight={700} letterSpacing="0.22em" textTransform="uppercase"
      color="accentDim" mb={5} textAlign={center ? 'center' : 'left'}
    >
      {children}
    </Text>
  );
}

export function SectionTitle({ children, center = false, size = 'lg' }) {
  const ukuran = { lg: { base: '1.85rem', md: '2.65rem' }, md: { base: '1.55rem', md: '2.1rem' } };
  return (
    <Heading
      as="h2" fontSize={ukuran[size]} fontWeight={700} letterSpacing="-0.035em"
      lineHeight="1.08" color="white" textAlign={center ? 'center' : 'left'}
    >
      {children}
    </Heading>
  );
}

export function SectionHead({ eyebrow, title, desc, center = false, maxW = '640px' }) {
  return (
    <Box maxW={maxW} mx={center ? 'auto' : undefined} textAlign={center ? 'center' : 'left'}>
      {eyebrow && <Eyebrow center={center}>{eyebrow}</Eyebrow>}
      <SectionTitle center={center}>{title}</SectionTitle>
      {desc && (
        <Text mt={6} fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.8" color="silver">
          {desc}
        </Text>
      )}
    </Box>
  );
}
