import type { Metadata } from 'next';
import StoresPage from '@/features/admin/stores/StoresPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({ title: 'Stores · Admin', description: 'Manage WOW POTATO stores.', path: '/admin/stores', noIndex: true });

export default function Page() {
  return <StoresPage />;
}
