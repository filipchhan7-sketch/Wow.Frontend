import type { Metadata } from 'next';
import ReportsPage from '@/features/admin/reports/ReportsPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({ title: 'Reports & Analytics · Admin', description: 'Business reports and analytics.', path: '/admin/reports', noIndex: true });

export default function Page() {
  return <ReportsPage />;
}
