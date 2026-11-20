import { Suspense } from 'react';
import Login from '@/views/Login';

export const metadata = { title: 'Staff Login', robots: { index: false, follow: false } };

// Login reads ?from= via useSearchParams, which needs a Suspense boundary.
export default function Page() {
  return (
    <Suspense fallback={null}>
      <Login />
    </Suspense>
  );
}
