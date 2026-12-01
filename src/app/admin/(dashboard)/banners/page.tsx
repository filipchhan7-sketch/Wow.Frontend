import type { Metadata } from 'next';
import BannersPage from '@/features/admin/banners/BannersPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({ title: 'Banners · Admin', description: 'Manage homepage banners.', path: '/admin/banners', noIndex: true });

export default function Page() {
  return <BannersPage />;
}
