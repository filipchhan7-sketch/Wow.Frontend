import Home from '@/views/Home';

export const metadata = {
  title: "Home",
  description: "WOW POTATO: the longest fries and the biggest smiles. Explore our menu, find a store and become a franchise partner.",
  alternates: { canonical: '/home' },
};

export default function Page() {
  return <Home />;
}
