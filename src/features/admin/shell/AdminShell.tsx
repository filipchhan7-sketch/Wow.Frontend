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
        <div className="flex min-h-screen bg-[#F7F4EF] text-brand-choc">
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
