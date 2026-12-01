import type { Metadata } from 'next';
import StoryPage from '@/features/story/components/StoryPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "Our Story",
  description: "How WOW POTATO grew from one potato idea into a multi-store brand.",
  path: '/story',
});

export default function Page() {
  return <StoryPage />;
}
