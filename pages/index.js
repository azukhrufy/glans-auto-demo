import { useState, useCallback } from 'react';
import Head from 'next/head';
import { Box, Button, Icon } from '@chakra-ui/react';
import { FaWhatsapp } from 'react-icons/fa';

import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import Trust from '@/components/sections/Trust';
import Services from '@/components/sections/Services';
import Packages from '@/components/sections/Packages';
import WhyChooseUs from '@/components/sections/WhyChooseUs';
import BeforeAfter from '@/components/gallery/BeforeAfter';
import Warranty from '@/components/sections/Warranty';
import BookingForm from '@/components/booking/BookingForm';
import Location from '@/components/sections/Location';
import FAQ from '@/components/sections/FAQ';
import FinalCTA from '@/components/sections/FinalCTA';
import Footer from '@/components/layout/Footer';

import { SITE } from '@/data/site';
import { waLink } from '@/lib/format';

export default function Home() {
  const [paketTerpilih, setPaketTerpilih] = useState(null);

  const pilihPaket = useCallback((p) => {
    setPaketTerpilih(p);
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <>
      <Head><meta name="theme-color" content="#0B0D0F" /></Head>

      <Navbar />

      <Box as="main" id="konten-utama">
        <Hero />
        <Trust />
        <Services />
        <Packages onPilih={pilihPaket} />
        <WhyChooseUs />
        <BeforeAfter />
        <Warranty />
        <BookingForm paketTerpilih={paketTerpilih} />
        <Location />
        <FAQ />
        <FinalCTA />
      </Box>

      <Footer />

      <Button
        as="a"
        href={waLink(`Halo ${SITE.nama}, saya ingin bertanya tentang layanan.`)}
        target="_blank" rel="noopener"
        position="fixed" bottom={{ base: 5, md: 6 }} right={{ base: 5, md: 6 }}
        zIndex="tooltip" bg="#25D366" color="white" borderRadius="full"
        w="52px" h="52px" minW="52px" p={0}
        boxShadow="0 8px 22px rgba(37,211,102,0.32)"
        _hover={{ bg: '#1EBE5A', transform: 'translateY(-2px)' }}
        aria-label="Chat WhatsApp" title="Chat WhatsApp"
      >
        <Icon as={FaWhatsapp} boxSize={6} />
      </Button>
    </>
  );
}
