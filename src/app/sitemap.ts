import type { MetadataRoute } from 'next';
import { NEWS } from '@/features/news/data/news';
import { SITE_URL } from '@/lib/config';

// Public, indexable routes only. "/" redirects to /menu, and /login and /admin are private (noindex).
const STATIC_ROUTES: Array<{ path: string; priority: number }> = [
  { path: '/home', priority: 1 },
  { path: '/menu', priority: 0.9 },
  { path: '/franchise', priority: 0.9 },
  { path: '/franchise/apply', priority: 0.8 },
  { path: '/international', priority: 0.7 },
  { path: '/story', priority: 0.7 },
  { path: '/stores', priority: 0.8 },
  { path: '/events', priority: 0.6 },
  { path: '/news', priority: 0.6 },
  { path: '/contact', priority: 0.5 },
  { path: '/privacy', priority: 0.2 },
  { path: '/terms', priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    priority,
  }));
  const newsEntries: MetadataRoute.Sitemap = NEWS.map((post) => ({
    url: `${SITE_URL}/news/${post.slug}`,
    lastModified: post.date,
    priority: 0.5,
  }));
  return [...staticEntries, ...newsEntries];
}
