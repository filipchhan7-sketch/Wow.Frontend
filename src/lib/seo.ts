import type { Metadata } from 'next';

const SITE_NAME = 'WOW POTATO';
const OG_IMAGE = { url: '/images/wow-logo.png', width: 1534, height: 1441, alt: 'WOW POTATO logo' };

interface PageSeo {
  /** Page title without the site name (the root layout adds " | WOW POTATO"). */
  title: string;
  description: string;
  /** Path starting with "/", used for the canonical URL and Open Graph URL. */
  path: string;
  type?: 'website' | 'article';
  /** ISO date, for articles. */
  publishedTime?: string;
  /** Keep private pages (login, admin) out of search results. */
  noIndex?: boolean;
}

/** Builds unique title, description, canonical, Open Graph and Twitter metadata for a page. */
export function createMetadata({ title, description, path, type = 'website', publishedTime, noIndex = false }: PageSeo): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      type,
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      images: [OG_IMAGE],
    },
    twitter: { card: 'summary', title: fullTitle, description, images: [OG_IMAGE.url] },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
