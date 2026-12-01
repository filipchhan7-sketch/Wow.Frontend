import type { Metadata } from 'next';
import AdminLogin from '@/features/admin/auth/AdminLogin';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({ title: 'Admin Login', description: 'WOW POTATO admin sign in (demo).', path: '/admin/login', noIndex: true });

export default function Page() {
  return <AdminLogin />;
}
