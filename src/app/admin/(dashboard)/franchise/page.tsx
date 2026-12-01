import type { Metadata } from 'next';
import FranchisePage from '@/features/admin/franchise/FranchisePage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({ title: 'Franchise Applications · Admin', description: 'Review franchise applications.', path: '/admin/franchise', noIndex: true });

export default function Page() {
  return <FranchisePage />;
}
