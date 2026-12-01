import type { Metadata } from 'next';
import LoginPage from '@/features/auth/components/LoginPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Staff Login',
  description: 'Sign in to manage WOW POTATO franchise leads, event bookings and the menu.',
  path: '/login',
  noIndex: true,
});

export default function Page() {
  return <LoginPage />;
}
