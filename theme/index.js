/**
 * DESIGN SYSTEM — Glans Auto Bandung
 * ==================================
 * Karakter: premium automotive detailing — dark, elegant, minimalist.
 * Karena identitas visual logo asli belum dapat diambil (Instagram
 * membatasi akses), palet ini mengikuti arah desain sementara dari brief:
 *
 *   deep charcoal / black  -> latar utama
 *   neutral gray           -> teks sekunder
 *   white                  -> tipografi utama
 *   metallic silver        -> aksen
 *
 * Prinsip:
 *  · Tanpa gradient dekoratif berlebihan, tanpa glassmorphism
 *  · Kontras tinggi, tipografi bersih, layout lapang
 *  · Radius konsisten 4 / 8 / 12 / 16
 */
import { extendTheme } from '@chakra-ui/react';

const colors = {
  // --- teks ---
  white: '#FFFFFF',
  silver: '#C9CED6',     // teks sekunder (metallic silver)
  gray: '#8A9099',       // teks tersier
  mute: '#636B75',       // teks paling redup

  // --- latar ---
  ink: '#0B0D0F',        // hitam pekat — latar utama
  panel: '#121519',      // panel gelap
  panelSoft: '#181C21',  // kartu
  line: '#262C33',       // garis pemisah
  lineSoft: '#1C2229',

  // --- aksen: METALLIC SILVER ---
  accent: '#C9CED6',
  accentBright: '#E8ECF1',
  accentDim: '#8E97A3',

  // --- aksen brand dari LOGO ASLI (merah petir) ---
  // Diekstrak dari logo Glans Auto: merah #E01414 dan emas/coklat.
  red: '#D92B2B',
  redDark: '#A61F1F',
  amber: '#C8862B',

  // --- kontras untuk aksi ---
  action: '#E8ECF1',     // tombol utama (terang di atas gelap)
  actionHover: '#FFFFFF',

  success: '#4ADE80',
  warn: '#F4C15D',
};

const fonts = {
  heading: "'Plus Jakarta Sans', Inter, system-ui, sans-serif",
  body: "'Inter', system-ui, -apple-system, sans-serif",
};

const fontSizes = { '3xs': '0.6875rem', '2xs': '0.75rem' };
const radii = { sm: '4px', md: '8px', lg: '12px', xl: '16px' };

const styles = {
  global: {
    'html, body': {
      bg: 'ink',
      color: 'white',
      fontFamily: 'body',
      scrollBehavior: 'smooth',
      WebkitFontSmoothing: 'antialiased',
    },
    'section[id], [id]:not(body):not(html)': { scrollMarginTop: '88px' },
    '::selection': { bg: 'accent', color: 'ink' },
    'a:focus-visible, button:focus-visible': {
      outline: '2px solid',
      outlineColor: 'accent',
      outlineOffset: '2px',
    },
  },
};

const components = {
  Button: {
    baseStyle: {
      fontWeight: 600,
      borderRadius: 'md',
      letterSpacing: '0.01em',
      transition: 'all .18s ease',
    },
    sizes: {
      lg: { h: '52px', px: '30px', fontSize: 'md' },
      md: { h: '46px', px: '24px', fontSize: 'sm' },
      sm: { h: '38px', px: '18px', fontSize: '2xs' },
    },
    variants: {
      primary: {
        bg: 'action',
        color: 'ink',
        _hover: { bg: 'actionHover', transform: 'translateY(-1px)' },
        _active: { transform: 'translateY(0)' },
      },
      outline: {
        borderColor: 'line',
        color: 'white',
        bg: 'transparent',
        _hover: { bg: 'panel', borderColor: 'accentDim' },
      },
      ghost: { color: 'silver', _hover: { bg: 'panel', color: 'white' } },
    },
    defaultProps: { variant: 'primary', size: 'md' },
  },
  Badge: { baseStyle: { borderRadius: 'sm', fontWeight: 600 } },
};

export default extendTheme({ colors, fonts, fontSizes, radii, styles, components });
