import type { Metadata } from 'next';
import NewsPage from '@/features/news/components/NewsPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "News & Media",
  description: "New stores, new flavors, campaigns, events and franchise news from WOW POTATO.",
  path: '/news',
});

export default function Page() {
  return <NewsPage />;
}
