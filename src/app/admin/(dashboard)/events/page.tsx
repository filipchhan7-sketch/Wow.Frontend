import type { Metadata } from 'next';
import EventsPage from '@/features/admin/events/EventsPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({ title: 'Events · Admin', description: 'Manage events.', path: '/admin/events', noIndex: true });

export default function Page() {
  return <EventsPage />;
}
