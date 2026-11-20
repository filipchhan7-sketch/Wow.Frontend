export default function Loading() {
  return (
    <div className="grid min-h-[60vh] place-items-center pt-24" role="status" aria-live="polite">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-brand-yellow/40 border-t-brand-red" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
