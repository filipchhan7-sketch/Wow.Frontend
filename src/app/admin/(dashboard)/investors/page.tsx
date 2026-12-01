import type { Metadata } from 'next';
import InvestorsPage from '@/features/admin/investors/InvestorsPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({ title: 'Investors · Admin', description: 'Manage franchise investors.', path: '/admin/investors', noIndex: true });

export default function Page() {
  return <InvestorsPage />;
}
