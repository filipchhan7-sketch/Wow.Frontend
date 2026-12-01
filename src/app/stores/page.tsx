import type { Metadata } from 'next';
import StoresPage from '@/features/stores/components/StoresPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "Store Locator",
  description: "Find a WOW POTATO store near you, with addresses and opening hours.",
  path: '/stores',
});

export default function Page() {
  return <StoresPage />;
}
