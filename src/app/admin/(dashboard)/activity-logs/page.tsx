import type { Metadata } from 'next';
import ActivityLogsPage from '@/features/admin/activity-logs/ActivityLogsPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({ title: 'Activity Logs · Admin', description: 'Admin activity history.', path: '/admin/activity-logs', noIndex: true });

export default function Page() {
  return <ActivityLogsPage />;
}
