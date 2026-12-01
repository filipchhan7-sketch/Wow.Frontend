import { Skeleton } from '@/components/admin/ui/primitives';

// Shown the moment an admin link is clicked, while the next page is still loading.
export default function Loading() {
  return (
    <div role="status" aria-label="Loading page" className="space-y-6">
      <Skeleton className="h-10 w-64" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-32" />)}</div>
      <Skeleton className="h-80" />
    </div>
  );
}
