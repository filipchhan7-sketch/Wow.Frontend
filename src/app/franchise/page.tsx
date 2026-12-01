import type { Metadata } from 'next';
import FranchisePage from '@/features/franchise/components/FranchisePage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "Franchise Opportunity",
  description: "Bring WOW POTATO to your city. Explore a franchise partnership with a memorable fries brand.",
  path: '/franchise',
});

export default function Page() {
  return <FranchisePage />;
}
