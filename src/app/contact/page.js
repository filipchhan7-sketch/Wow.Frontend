import Contact from '@/views/Contact';

export const metadata = {
  title: "Contact",
  description: "Get in touch with WOW POTATO for general questions and franchise inquiries.",
  alternates: { canonical: '/contact' },
};

export default function Page() {
  return <Contact />;
}
