import type { Metadata } from 'next';
import HomePage from '@/features/home/components/HomePage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "Home",
  description: "WOW POTATO: the longest fries and the biggest smiles. Explore our menu, find a store and become a franchise partner.",
  path: '/home',
});

export default function Page() {
  return <HomePage />;
}
