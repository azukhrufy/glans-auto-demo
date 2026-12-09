import { Image, Box, Flex, Text } from '@chakra-ui/react';

/**
 * Logo asli Glans Auto Bandung.
 * Sumber: foto profil Instagram resmi @glansautobandung.
 * File tersimpan lokal di public/images/logo-glans.jpg (150x150, latar hitam).
 *
 * Logo memiliki latar hitam solid, sehingga paling baik ditampilkan
 * di atas latar gelap — yang memang menjadi karakter website ini.
 */
export default function Logo({ size = 'md' }) {
  const ukuran = { sm: 32, md: 40, lg: 52 };
  const h = ukuran[size] || ukuran.md;

  return (
    <Flex align="center" gap={3}>
      <Image
        src="/images/logo-glans.jpg"
        alt="Logo Glans Auto Bandung — mobil & car service, body repair & jasa cat"
        h={`${h}px`}
        w={`${h}px`}
        borderRadius="sm"
        objectFit="cover"
        loading="eager"
        decoding="async"
      />
      {size !== 'sm' && (
        <Box display={{ base: 'none', sm: 'block' }}>
          <Text
            fontSize={size === 'lg' ? '17px' : '15px'}
            fontWeight={800} color="white" letterSpacing="0.14em" lineHeight="1"
          >
            GLANS AUTO
          </Text>
          <Text fontSize="3xs" color="accentDim" letterSpacing="0.26em" mt={1}>
            BANDUNG
          </Text>
        </Box>
      )}
    </Flex>
  );
}
