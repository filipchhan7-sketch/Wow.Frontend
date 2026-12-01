import type { Metadata } from 'next';
import DashboardPage from '@/features/admin/dashboard/DashboardPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({ title: 'Dashboard · Admin', description: 'WOW POTATO admin dashboard overview.', path: '/admin/dashboard', noIndex: true });

export default function Page() {
  return <DashboardPage />;
}
