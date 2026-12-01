import type { Metadata } from 'next';
import MenuManagementPage from '@/features/admin/menu/MenuManagementPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({ title: 'Menu Management · Admin', description: 'Manage menu categories.', path: '/admin/menu', noIndex: true });

export default function Page() {
  return <MenuManagementPage />;
}
