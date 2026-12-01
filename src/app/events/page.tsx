import type { Metadata } from 'next';
import EventsPage from '@/features/events/components/EventsPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "Events & Catering",
  description: "Book WOW POTATO for parties, schools, companies, festivals and brand activations.",
  path: '/events',
});

export default function Page() {
  return <EventsPage />;
}
