'use client';

import Link from 'next/link';
import { motion, MotionConfig, type Variants } from 'framer-motion';
import { useIsClient } from '@/features/admin/shell/useIsClient';
import { CheckCircle2, Clock, Handshake, MessageSquare, Plus } from 'lucide-react';
import { StatCard } from '@/components/admin/cards/StatCard';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { MINI_SERIES } from '@/features/admin/mock/analytics';
import { MOCK_INQUIRIES } from '@/features/admin/mock/data';
import { CURRENT_ADMIN } from '@/features/admin/lib/constants';
import { RecentActivities, UpcomingApplications } from '@/features/admin/dashboard/DashboardPanels';

/** Mini series where the last point is the live (mock-state) value. */
const live = (series: number[], value: number): number[] => [...series.slice(0, -1), value];

const EASE = [0.22, 1, 0.36, 1] as const;
/** Parent staggers its children; each child fades up and un-blurs. */
const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const rise: Variants = {
  // No `filter` here: a filter on a parent disables the glass cards' backdrop-blur.
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export default function DashboardPage() {
  const { products, applications } = useAdminStore();
  const isClient = useIsClient();
  const today = isClient ? new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : '';

  const pending = applications.filter((a) => a.status === 'Pending').length;
  const approved = applications.filter((a) => a.status === 'Approved').length;
  const S = MINI_SERIES;

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <motion.div className="space-y-6" variants={container} initial="hidden" animate="show">
          <motion.div variants={rise}
            style={{ backgroundImage: 'linear-gradient(120deg, rgb(var(--brand-yellow) / .95) 0%, rgb(255 214 120 / .9) 38%, rgb(var(--brand-potato) / .9) 62%, rgb(var(--brand-scarlet) / .85) 100%)' }}
            className="liquid-glass overflow-hidden rounded-[32px] p-6 text-brand-choc sm:p-8">
            <motion.div aria-hidden className="pointer-events-none absolute -right-10 -top-20 h-72 w-72 rounded-full bg-white/40 blur-3xl" animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} />
            <div className="relative flex flex-wrap items-end justify-between gap-5">
              <div className="max-w-xl">
                <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-crimson">{today || ' '}</p>
                <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Welcome back, {CURRENT_ADMIN.name}!</h1>
                <p className="mt-2 text-sm font-medium text-brand-choc/85">Here&apos;s what&apos;s happening with WOW POTATO today. You have <strong className="rounded-md bg-white/60 px-1.5 py-0.5 text-brand-crimson">{pending} pending</strong> franchise applications and <strong className="rounded-md bg-white/60 px-1.5 py-0.5 text-brand-crimson">{products.filter((p) => p.available).length} live</strong> products.</p>
                <span className="mt-3 inline-flex items-center rounded-full border border-white/70 bg-white/50 px-3 py-1 text-xs font-semibold text-brand-choc/80 backdrop-blur">Demo data — not real business figures</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/admin/franchise" className="glass-pill glass-pill-primary"><Handshake className="h-4 w-4" />Review applications</Link>
                <Link href="/admin/products?new=1" className="glass-pill glass-pill-secondary"><Plus className="h-4 w-4" />Add product</Link>
              </div>
            </div>
          </motion.div>

          <motion.section variants={container} aria-label="Key statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <motion.div variants={rise}><StatCard glass id="apps" title="Franchise Applications" value={applications.length} icon={Handshake} series={live(S.applications, applications.length)} /></motion.div>
            <motion.div variants={rise}><StatCard glass id="pending" title="Pending Applications" value={pending} icon={Clock} series={live(S.pending, pending)} color="#D49400" invertGood /></motion.div>
            <motion.div variants={rise}><StatCard glass id="approved" title="Approved Applications" value={approved} icon={CheckCircle2} series={live(S.approved, approved)} color="#16A34A" /></motion.div>
            <motion.div variants={rise}><StatCard glass id="inquiries" title="Website Inquiries" value={MOCK_INQUIRIES} icon={MessageSquare} series={S.inquiries} color="#392316" /></motion.div>
          </motion.section>

          <motion.div variants={container} className="grid gap-6 xl:grid-cols-5">
            <motion.div variants={rise} className="xl:col-span-3"><UpcomingApplications /></motion.div>
            <motion.div variants={rise} className="xl:col-span-2"><RecentActivities /></motion.div>
          </motion.div>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
