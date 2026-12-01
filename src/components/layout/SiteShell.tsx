'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { MotionConfig } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';

interface SiteShellProps {
  children: ReactNode;
  /** Server-rendered footer, passed in so it stays a Server Component. */
  footer: ReactNode;
}

// Replaces the old App.jsx shell: header/footer (hidden on /admin), page transition,
// reduced-motion config and scroll-to-top on route change.
export default function SiteShell({ children, footer }: SiteShellProps) {
  const pathname = usePathname() || '/';
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');
  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      {!isAdminRoute && <Navbar />}
      {/* Keyed <main>: the page swaps instantly (old page is never kept on screen) with a quick CSS fade-in. */}
      <main key={pathname} className={isAdminRoute ? undefined : 'page-enter'}>{children}</main>
      {!isAdminRoute && footer}
    </MotionConfig>
  );
}
