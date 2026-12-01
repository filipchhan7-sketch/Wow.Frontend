import type { Metadata } from 'next';
import MenuPage from '@/features/menu/components/MenuPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: "Menu",
  description: "Explore the WOW POTATO menu: golden longest fries, signature mixes, spicy long potato and crispy chicken.",
  path: '/menu',
});

export default function Page() {
  return <MenuPage />;
}
