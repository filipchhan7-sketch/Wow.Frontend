import type { Metadata } from 'next';
import InternationalPage from '@/features/franchise/components/InternationalPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "International Franchise",
  description: "Build WOW POTATO in your country as an international franchise partner.",
  path: '/international',
});

export default function Page() {
  return <InternationalPage />;
}
