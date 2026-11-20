import Apply from '@/views/Apply';

export const metadata = {
  title: "Franchise Application",
  description: "Share a few details and the WOW POTATO franchise team will get in touch.",
  alternates: { canonical: '/franchise/apply' },
};

export default function Page() {
  return <Apply />;
}
