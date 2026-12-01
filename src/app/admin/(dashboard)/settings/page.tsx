import type { Metadata } from 'next';
import SettingsPage from '@/features/admin/settings/SettingsPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({ title: 'Settings · Admin', description: 'Admin settings.', path: '/admin/settings', noIndex: true });

export default function Page() {
  return <SettingsPage />;
}
