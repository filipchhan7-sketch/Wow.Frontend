import News from '@/views/News';

export const metadata = {
  title: "News & Media",
  description: "New stores, new flavors, campaigns, events and franchise news from WOW POTATO.",
  alternates: { canonical: '/news' },
};

export default function Page() {
  return <News />;
}
