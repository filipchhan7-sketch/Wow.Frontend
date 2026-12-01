import type { Metadata } from 'next';
import ProductsPage from '@/features/admin/products/ProductsPage';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({ title: 'Products · Admin', description: 'Manage WOW POTATO products.', path: '/admin/products', noIndex: true });

export default function Page() {
  return <ProductsPage />;
}
