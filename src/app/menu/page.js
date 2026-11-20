import Menu from '@/views/Menu';

export const metadata = {
  title: "Menu",
  description: "Explore the WOW POTATO menu: golden longest fries, signature mixes, spicy long potato and crispy chicken.",
  alternates: { canonical: '/menu' },
};

export default function Page() {
  return <Menu />;
}
