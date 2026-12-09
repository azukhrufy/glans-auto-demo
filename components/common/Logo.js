import { Flex, Text, Box } from '@chakra-ui/react';

/**
 * Wordmark GLANS AUTO.
 * ⚠️ PLACEHOLDER — logo asli Glans Auto belum dapat diunduh
 * (Instagram membatasi akses). Ganti dengan file logo asli
 * saat tersedia: letakkan di public/images/logo.png lalu
 * tampilkan dengan <Image src="/images/logo.png" />.
 */
export default function Logo({ size = 'md' }) {
  const ukuran = { sm: { h: '28px', f: '15px' }, md: { h: '34px', f: '19px' }, lg: { h: '44px', f: '25px' } };
  const u = ukuran[size] || ukuran.md;
  return (
    <Flex align="center" gap={2.5}>
      <Box
        h={u.h} w={u.h} borderRadius="sm"
        border="1.5px solid" borderColor="accent"
        display="flex" alignItems="center" justifyContent="center"
      >
        <Text fontSize={u.f} fontWeight={800} color="white" letterSpacing="-0.05em" lineHeight="1">
          G
        </Text>
      </Box>
      <Box>
        <Text
          fontSize={u.f} fontWeight={800} color="white"
          letterSpacing="0.12em" lineHeight="1"
        >
          GLANS AUTO
        </Text>
        <Text fontSize="3xs" color="accentDim" letterSpacing="0.24em" mt={1}>
          BANDUNG
        </Text>
      </Box>
    </Flex>
  );
}
