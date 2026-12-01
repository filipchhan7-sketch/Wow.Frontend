'use client';

import { useEffect } from 'react';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <>
      <PageHeader title={'OOPS!\nSOMETHING WENT WRONG'} sub="This fry fell out of the box." emoji="🍟" />
      <section className="section">
        <div className="container-x flex flex-wrap justify-center gap-3 text-center">
          <Button size="lg" onClick={() => reset()}>Try again</Button>
          <Button to="/" size="lg" variant="outline">Back to home</Button>
        </div>
      </section>
    </>
  );
}
