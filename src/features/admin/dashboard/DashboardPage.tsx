'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useIsClient } from '@/features/admin/shell/useIsClient';
import { Boxes, CalendarDays, CheckCircle2, Clock, Handshake, MessageSquare, Plus, Store, TrendingUp, Users } from 'lucide-react';
import { StatCard } from '@/components/admin/cards/StatCard';
import { Badge, Card, Skeleton } from '@/components/admin/ui/primitives';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { MINI_SERIES } from '@/features/admin/mock/analytics';
import { MOCK_INQUIRIES } from '@/features/admin/mock/data';
import { CURRENT_ADMIN } from '@/features/admin/lib/constants';
import { QuickActions, RecentActivities, TeamPanel, UpcomingApplications } from '@/features/admin/dashboard/DashboardPanels';

// The charting library is heavy, so it loads after the rest of the dashboard is already on screen.
const chartLoading = () => <Skeleton className="h-full min-h-[420px] w-full" />;
const GrowthAnalytics = dynamic(() => import('@/components/admin/charts/AnalyticsCharts').then((m) => m.GrowthAnalytics), { ssr: false, loading: chartLoading });
const StatusDonut = dynamic(() => import('@/components/admin/charts/AnalyticsCharts').then((m) => m.StatusDonut), { ssr: false, loading: chartLoading });
const CountryDistribution = dynamic(() => import('@/components/admin/charts/AnalyticsCharts').then((m) => m.CountryDistribution), { ssr: false, loading: chartLoading });

/** Mini series where the last point is the live (mock-state) value. */
const live = (series: number[], value: number): number[] => [...series.slice(0, -1), value];

export default function DashboardPage() {
  const { products, investors, applications, stores, events } = useAdminStore();
  const isClient = useIsClient();
  const today = isClient ? new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : '';

  const pending = applications.filter((a) => a.status === 'Pending').length;
  const approved = applications.filter((a) => a.status === 'Approved').length;
  const S = MINI_SERIES;

  return (
    <div className="space-y-6">
      <Card className="relative overflow-hidden !border-0 !bg-brand-choc !p-6 text-brand-tile sm:!p-8">
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-yellow/20 blur-3xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-brand-yellow">{today || ' '}</p>
            <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">Welcome back, {CURRENT_ADMIN.name}!</h1>
            <p className="mt-2 text-sm text-brand-tile/70">Here&apos;s what&apos;s happening with WOW POTATO today. You have <strong className="text-brand-yellow">{pending} pending</strong> franchise applications and <strong className="text-brand-yellow">{products.filter((p) => p.available).length}</strong> live products.</p>
            <div className="mt-2"><Badge tone="yellow">Demo data — not real business figures</Badge></div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/franchise" className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-brand-yellow px-4 text-sm font-semibold text-brand-choc transition hover:bg-brand-yellow/85"><Handshake className="h-4 w-4" />Review applications</Link>
            <Link href="/admin/products?new=1" className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/20 px-4 text-sm font-semibold transition hover:bg-white/10"><Plus className="h-4 w-4" />Add product</Link>
          </div>
        </div>
      </Card>

      <section aria-label="Business statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard id="products" title="Total Products" value={products.length} icon={Boxes} series={live(S.products, products.length)} />
        <StatCard id="investors" title="Franchise Investors" value={investors.length} icon={TrendingUp} series={live(S.investors, investors.length)} color="#392316" />
        <StatCard id="apps" title="Franchise Applications" value={applications.length} icon={Handshake} series={live(S.applications, applications.length)} />
        <StatCard id="pending" title="Pending Applications" value={pending} icon={Clock} series={live(S.pending, pending)} color="#D49400" invertGood />
        <StatCard id="approved" title="Approved Applications" value={approved} icon={CheckCircle2} series={live(S.approved, approved)} color="#16A34A" />
        <StatCard id="stores" title="Total Stores" value={stores.length} icon={Store} series={live(S.stores, stores.length)} color="#920920" />
        <StatCard id="events" title="Total Events" value={events.length} icon={CalendarDays} series={live(S.events, events.length)} />
        <StatCard id="inquiries" title="Website Inquiries" value={MOCK_INQUIRIES} icon={MessageSquare} series={S.inquiries} color="#392316" />
      </section>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2"><GrowthAnalytics /></div>
        <StatusDonut applications={applications} />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <CountryDistribution investors={investors} applications={applications} />
        <div className="xl:col-span-2"><UpcomingApplications /></div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <RecentActivities />
        <TeamPanel />
        <div className="lg:col-span-2 xl:col-span-1"><QuickActions /></div>
      </div>
      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-brand-choc/40"><Users className="h-3.5 w-3.5" />Statistics update instantly as you edit mock data in the other modules.</p>
    </div>
  );
}
