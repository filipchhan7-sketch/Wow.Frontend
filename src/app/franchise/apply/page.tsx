import type { Metadata } from 'next';
import ApplyPage from '@/features/franchise/components/ApplyPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "Franchise Application",
  description: "Share a few details and the WOW POTATO franchise team will get in touch.",
  path: '/franchise/apply',
});

export default function Page() {
  return <ApplyPage />;
}
