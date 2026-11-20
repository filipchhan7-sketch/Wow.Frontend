'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Header from '../Header';
import Footer from '../Footer';
import FrozenRoute from './FrozenRoute';

// Replaces the old App.jsx shell: header/footer (hidden on /admin), page transition,
// reduced-motion config and scroll-to-top on route change.
export default function SiteShell({ children }) {
  const pathname = usePathname() || '/';
  const isAdminRoute = pathname.replace(/\/+$/, '') === '/admin';
  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      {!isAdminRoute && <Header />}
      <AnimatePresence mode="wait">
        {isAdminRoute ? (
          <FrozenRoute key={pathname}>{children}</FrozenRoute>
        ) : (
          <motion.main key={pathname} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
            <FrozenRoute>{children}</FrozenRoute>
          </motion.main>
        )}
      </AnimatePresence>
      {!isAdminRoute && <Footer />}
    </MotionConfig>
  );
}
