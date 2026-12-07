'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import AdminSidebar from '@/features/admin/shell/AdminSidebar';
import AdminHeader from '@/features/admin/shell/AdminHeader';
import { AdminStoreProvider } from '@/features/admin/state/AdminStore';
import { ToastProvider } from '@/components/admin/ui/toast';
import { Skeleton } from '@/components/admin/ui/primitives';
import { hasMockSession } from '@/features/admin/shell/mockSession';
import { useIsClient } from '@/features/admin/shell/useIsClient';

function ShellSkeleton() {
  return (
    <div className="min-h-screen bg-[#F7F4EF] p-8"><Skeleton className="mb-6 h-10 w-64" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-32" />)}</div>
    </div>
  );
}

/** Brand-coloured blobs fixed behind every admin page; they give the glass panels something to blur. */
function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambient-blob left-[12%] top-[8%] h-[26rem] w-[26rem] bg-brand-yellow/45" style={{ animationDuration: '18s' }} />
      <div className="ambient-blob right-[-4%] top-[28%] h-[30rem] w-[30rem] bg-brand-scarlet/20" style={{ animationDuration: '22s', animationDelay: '-6s' }} />
      <div className="ambient-blob bottom-[-6%] left-[30%] h-[26rem] w-[26rem] bg-brand-potato/80" style={{ animationDuration: '20s', animationDelay: '-3s' }} />
      <div className="ambient-blob bottom-[10%] right-[22%] h-[18rem] w-[18rem] bg-brand-orange/30" style={{ animationDuration: '16s', animationDelay: '-9s' }} />
    </div>
  );
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const isClient = useIsClient();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Demo-only gate: redirects to the mock login when no demo session flag exists. NOT real security.
  const ready = isClient && hasMockSession();
  useEffect(() => { if (isClient && !hasMockSession()) router.replace('/admin/login'); }, [isClient, router]);

  if (!ready) return <ShellSkeleton />;

  return (
    <ToastProvider>
      <AdminStoreProvider>
        <div className="relative isolate flex min-h-screen bg-brand-cream text-brand-choc">
          <AmbientBackground />
          <AdminSidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
          <div className="flex min-w-0 flex-1 flex-col">
            <AdminHeader onOpenMenu={() => setMobileOpen(true)} />
            <main className="mx-auto w-full max-w-[1500px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
              {/* The new page swaps in at once with a CSS fade: no waiting for the old page to animate out. */}
              <div key={pathname} className="page-enter">{children}</div>
            </main>
            <footer className="px-4 pb-5 text-center text-[11px] text-brand-choc/40 sm:px-6 lg:px-8">WOW POTATO Admin · Phase 1 UI preview · all figures are demo data</footer>
          </div>
        </div>
      </AdminStoreProvider>
    </ToastProvider>
  );
}
