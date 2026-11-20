import { Fredoka, Poppins } from 'next/font/google';
import SiteShell from '@/components/layout/SiteShell';
import './globals.css';

const fredoka = Fredoka({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-fredoka', display: 'swap' });
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins', display: 'swap' });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'WOW POTATO — The Longest Fries. The Biggest Smiles.', template: '%s | WOW POTATO' },
  description: 'WOW POTATO: a fun, flavorful potato brand. Explore our menu, find a store, and build WOW POTATO with us as a franchise partner.',
  openGraph: { siteName: 'WOW POTATO', type: 'website', images: ['/images/wow-logo.png'] },
};

export const viewport = { width: 'device-width', initialScale: 1 };

// GA4: add next/script tags here (see README "Analytics").
export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${fredoka.variable} ${poppins.variable}`}>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
