import Stores from '@/views/Stores';

export const metadata = {
  title: "Store Locator",
  description: "Find a WOW POTATO store near you, with addresses and opening hours.",
  alternates: { canonical: '/stores' },
};

export default function Page() {
  return <Stores />;
}
