import Franchise from '@/views/Franchise';

export const metadata = {
  title: "Franchise Opportunity",
  description: "Bring WOW POTATO to your city. Explore a franchise partnership with a memorable fries brand.",
  alternates: { canonical: '/franchise' },
};

export default function Page() {
  return <Franchise />;
}
