'use client';

import { useEffect } from 'react';
import PageHeader from '@/components/PageHeader';
import Button from '@/components/Button';

export default function Error({ error, reset }) {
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
