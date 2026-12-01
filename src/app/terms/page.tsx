import type { Metadata } from 'next';
import LegalPage from '@/features/legal/components/LegalPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "Terms & Conditions",
  description: "The terms and conditions for using the WOW POTATO website.",
  path: '/terms',
});

export default function Page() {
  return <LegalPage title="Terms & Conditions" />;
}
