import type { Metadata } from 'next';
import NewsPage from '@/features/admin/news/NewsPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({ title: 'News & Articles · Admin', description: 'Manage news and articles.', path: '/admin/news', noIndex: true });

export default function Page() {
  return <NewsPage />;
}
