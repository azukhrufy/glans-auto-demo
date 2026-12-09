import { Html, Head, Main, NextScript } from 'next/document';
import { SITE } from '@/data/site';

export default function Document() {
  const judul = 'Glans Auto Bandung — Auto Detailing, Steam Wash & Nano Ceramic Coating';
  const deskripsi =
    'Glans Auto Bandung melayani auto detailing Bandung, nano ceramic coating Bandung, '
    + 'dan steam wash Bandung untuk mobil dan motor. Buka setiap hari 08.00–20.00 WIB di '
    + 'Jl. Cibogo No. 38B, Sukawarna, Sukajadi, Bandung.';

  // Structured data HANYA informasi terverifikasi.
  // Tanpa aggregateRating, tanpa harga, tanpa klaim garansi.
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'AutomotiveBusiness',
    name: SITE.namaPanjang,
    url: 'https://contoh-glans-auto.vercel.app',
    image: '/images/og.jpg',
    telephone: `+${SITE.whatsapp.nomor}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. Cibogo No. 38B, Sukawarna',
      addressLocality: 'Kota Bandung',
      addressRegion: 'Jawa Barat',
      postalCode: '40164',
      addressCountry: 'ID',
    },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
      opens: '08:00', closes: '20:00',
    }],
    sameAs: [SITE.instagram.url],
  };

  return (
    <Html lang="id">
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{judul}</title>
        <meta name="description" content={deskripsi} />
        <meta name="keywords" content={SITE.kataKunciLokal.join(', ')} />
        <meta name="author" content={SITE.namaPanjang} />
        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#0B0D0F" />

        <meta property="og:type" content="website" />
        <meta property="og:locale" content="id_ID" />
        <meta property="og:site_name" content={SITE.nama} />
        <meta property="og:title" content={judul} />
        <meta property="og:description" content={deskripsi} />
        <meta property="og:image" content="/images/og.jpg" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={judul} />
        <meta name="twitter:description" content={deskripsi} />

        <script type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <a href="#konten-utama"
          style={{ position:'absolute', left:'-9999px', zIndex:999, background:'#E8ECF1',
                   color:'#0B0D0F', padding:'12px 20px' }}
          onFocus={(e)=>{ e.target.style.left='12px'; e.target.style.top='12px'; }}
          onBlur={(e)=>{ e.target.style.left='-9999px'; }}>
          Lompat ke konten utama
        </a>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
