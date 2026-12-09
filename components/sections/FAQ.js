import {
  Box, Container, Accordion, AccordionItem, AccordionButton,
  AccordionPanel, AccordionIcon, Text,
} from '@chakra-ui/react';
import { SectionHead, StatusPill } from '@/components/common/primitives';
import { FAQ as DATA_FAQ } from '@/data/faq';

export default function FAQ() {
  return (
    <Box id="faq" py={{ base: 20, md: 28 }} bg="panel" borderTop="1px solid" borderColor="line">
      <Container maxW="880px">
        <Box textAlign="center" mb={12}>
          <SectionHead center
            eyebrow="Pertanyaan Umum"
            title="Hal yang sering ditanyakan"
            desc="Jika pertanyaan Anda belum terjawab, silakan hubungi kami langsung."
          />
        </Box>

        <Accordion allowMultiple>
          {DATA_FAQ.map((item) => (
            <AccordionItem key={item.tanya} border="1px solid" borderColor="line"
              borderRadius="md" mb={3} overflow="hidden" bg="ink">
              {({ isExpanded }) => (
                <>
                  <AccordionButton py={5} px={6} _hover={{ bg: 'panelSoft' }}
                    _expanded={{ bg: 'panelSoft', color: 'white' }}>
                    <Box flex="1" textAlign="left" fontWeight={600} fontSize="md" color="white">
                      {item.tanya}
                    </Box>
                    <AccordionIcon color="accentDim" />
                  </AccordionButton>
                  <AccordionPanel pb={6} px={6}>
                    <Text fontSize="sm" color="silver" lineHeight="1.85">{item.jawab}</Text>
                    {item.status !== 'terverifikasi' && (
                      <Box mt={4}><StatusPill status={item.status} /></Box>
                    )}
                  </AccordionPanel>
                </>
              )}
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </Box>
  );
}
