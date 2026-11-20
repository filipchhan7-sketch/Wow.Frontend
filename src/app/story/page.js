import Story from '@/views/Story';

export const metadata = {
  title: "Our Story",
  description: "How WOW POTATO grew from one potato idea into a multi-store brand.",
  alternates: { canonical: '/story' },
};

export default function Page() {
  return <Story />;
}
