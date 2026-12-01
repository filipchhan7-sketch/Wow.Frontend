import type { Metadata } from 'next';
import ContactPage from '@/features/contact/components/ContactPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description: "Get in touch with WOW POTATO for general questions and franchise inquiries.",
  path: '/contact',
});

export default function Page() {
  return <ContactPage />;
}
