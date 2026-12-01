import type { Metadata } from 'next';
import LegalPage from '@/features/legal/components/LegalPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: "How WOW POTATO handles franchise inquiry, event booking and analytics data.",
  path: '/privacy',
});

export default function Page() {
  return <LegalPage title="Privacy Policy" />;
}
