import type { Metadata } from 'next';
import TeamPage from '@/features/admin/team/TeamPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({ title: 'Team & Permissions · Admin', description: 'Manage admin team members.', path: '/admin/team', noIndex: true });

export default function Page() {
  return <TeamPage />;
}
