import type { Metadata, Viewport } from 'next';
import { Fredoka, Poppins } from 'next/font/google';
import SiteShell from '@/components/layout/SiteShell';
import Footer from '@/components/layout/Footer';
import JsonLd from '@/components/common/JsonLd';
import { SITE } from '@/constants/content';
import { SITE_URL } from '@/lib/config';
import '@/styles/variables.css';
import './globals.css';

// Self-hosted by next/font (same families/weights as the old Google Fonts <link>).
const fredoka = Fredoka({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-fredoka', display: 'swap' });
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins', display: 'swap' });

const DEFAULT_TITLE = 'WOW POTATO — The Longest Fries. The Biggest Smiles.';
const DEFAULT_DESCRIPTION = 'WOW POTATO: a fun, flavorful potato brand. Explore our menu, find a store, and build WOW POTATO with us as a franchise partner.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: '%s | WOW POTATO' },
  description: DEFAULT_DESCRIPTION,
  applicationName: 'WOW POTATO',
  openGraph: {
    siteName: 'WOW POTATO',
    type: 'website',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: '/images/wow-logo.png', width: 1534, height: 1441, alt: 'WOW POTATO logo' }],
  },
  twitter: {
    card: 'summary',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ['/images/wow-logo.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

// GA4: to enable, add next/script tags here (see README "Analytics").
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const socialLinks = Object.values(SITE.social).filter((url) => url && url !== '#');
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${fredoka.variable} ${poppins.variable}`}>
      <body>
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: SITE.name,
            url: SITE_URL,
            logo: `${SITE_URL}/images/wow-logo.png`,
            slogan: SITE.tagline,
            sameAs: socialLinks,
          }}
        />
        <SiteShell footer={<Footer />}>{children}</SiteShell>
      </body>
    </html>
  );
}
