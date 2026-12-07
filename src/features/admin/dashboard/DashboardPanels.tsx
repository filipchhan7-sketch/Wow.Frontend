'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Boxes, CalendarPlus, Eye, Handshake, Newspaper, Plus, Store, TrendingUp,
  Activity as ActivityIcon, type LucideIcon,
} from 'lucide-react';
import { Avatar, Badge, Btn, Card, CardHeader, IconBtn, StatusBadge } from '@/components/admin/ui/primitives';
import { Modal } from '@/components/admin/ui/Modal';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { formatDate, timeAgo } from '@/features/admin/lib/utils';
import type { Application } from '@/features/admin/types/models';

/** Staggered fade-and-slide for list rows. */
const itemMotion = (i: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay: 0.35 + i * 0.07, ease: [0.22, 1, 0.36, 1] as const },
});

const PRIORITY_ORDER = { High: 0, Medium: 1, Low: 2 } as const;

export function UpcomingApplications() {
  const { applications } = useAdminStore();
  const [selected, setSelected] = useState<Application | null>(null);
  const rows = applications
    .filter((a) => a.status === 'Pending' || a.status === 'Under Review')
    .sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] || b.submittedAt.localeCompare(a.submittedAt))
    .slice(0, 5);
  return (
    <Card glass className="h-full">
      <CardHeader title="Applications to review" subtitle="Highest priority first" action={<Link href="/admin/franchise" className="text-xs font-semibold text-brand-red hover:underline">View all</Link>} />
      {rows.length === 0 && <p className="py-6 text-center text-sm text-brand-choc/55">Nothing waiting for review 🎉</p>}
      <ul className="divide-y divide-brand-choc/8">
        {rows.map((a, i) => (
          <motion.li key={a.id} {...itemMotion(i)} className="flex flex-wrap items-center gap-3 py-3">
            <Avatar name={a.name} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{a.name}</p>
              <p className="truncate text-xs text-brand-choc/55">{a.territory}, {a.country} · {formatDate(a.submittedAt)}</p>
            </div>
            <div className="flex items-center gap-2"><StatusBadge status={a.priority} /><StatusBadge status={a.status} />
              <IconBtn label={`View details for ${a.name}`} onClick={() => setSelected(a)}><Eye className="h-4 w-4" /></IconBtn></div>
          </motion.li>
        ))}
      </ul>
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.name ?? ''} description={selected?.company} size="sm"
        footer={<><Btn onClick={() => setSelected(null)}>Close</Btn><Link href="/admin/franchise" className="inline-flex min-h-10 items-center justify-center rounded-xl bg-brand-yellow px-4 text-sm font-semibold">Open in Franchise</Link></>}>
        {selected && (
          <dl className="grid grid-cols-2 gap-3 text-sm">
            {([['Email', selected.email], ['Phone', selected.phone], ['Territory', `${selected.territory}, ${selected.country}`], ['Investment', selected.range], ['Submitted', formatDate(selected.submittedAt)], ['Priority', selected.priority]] as const).map(([k, v]) => (
              <div key={k}><dt className="text-xs text-brand-choc/50">{k}</dt><dd className="font-semibold">{v}</dd></div>
            ))}
            <div className="col-span-2"><dt className="mb-1 text-xs text-brand-choc/50">Status</dt><dd><StatusBadge status={selected.status} /></dd></div>
          </dl>
        )}
      </Modal>
    </Card>
  );
}

const MODULE_ICON: Record<string, LucideIcon> = { Products: Boxes, Franchise: Handshake, Stores: Store, Events: CalendarPlus, News: Newspaper, Investors: TrendingUp };

export function RecentActivities() {
  const { activity } = useAdminStore();
  return (
    <Card glass className="h-full">
      <CardHeader title="Recent activities" subtitle="Latest admin and business events" action={<Link href="/admin/activity-logs" className="text-xs font-semibold text-brand-red hover:underline">View log</Link>} />
      <ul className="space-y-1">
        {activity.slice(0, 6).map((a, i) => {
          const Icon = MODULE_ICON[a.module] ?? ActivityIcon;
          return (
            <motion.li key={a.id} {...itemMotion(i)} className="flex items-start gap-3 rounded-xl p-2 transition hover:bg-white/60">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-yellow/25"><Icon className="h-4 w-4" /></span>
              <div className="min-w-0"><p className="text-sm font-medium leading-snug">{a.description}</p><p className="text-xs text-brand-choc/50">{a.admin} · {timeAgo(a.at)}</p></div>
            </motion.li>
          );
        })}
      </ul>
    </Card>
  );
}

export function TeamPanel() {
  const { team } = useAdminStore();
  return (
    <Card>
      <CardHeader title="Team members" subtitle={`${team.filter((t) => t.online).length} online now`} action={<Link href="/admin/team" className="text-xs font-semibold text-brand-red hover:underline">Manage</Link>} />
      <ul className="space-y-3">
        {team.map((t) => (
          <li key={t.id} className="flex items-center gap-3">
            <Avatar name={t.name} online={t.online && t.active} />
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{t.name}</p><p className="truncate text-xs text-brand-choc/55">{t.role}</p></div>
            {!t.active ? <Badge>Inactive</Badge> : <span className={`text-xs font-medium ${t.online ? 'text-green-700' : 'text-brand-choc/45'}`}>{t.online ? 'Online' : 'Offline'}</span>}
          </li>
        ))}
      </ul>
    </Card>
  );
}

const ACTIONS: Array<{ label: string; href: string; icon: LucideIcon }> = [
  { label: 'Add New Product', href: '/admin/products?new=1', icon: Plus },
  { label: 'View Investors', href: '/admin/investors', icon: TrendingUp },
  { label: 'Review Applications', href: '/admin/franchise', icon: Handshake },
  { label: 'Add New Store', href: '/admin/stores?new=1', icon: Store },
  { label: 'Create Event', href: '/admin/events?new=1', icon: CalendarPlus },
  { label: 'Publish News', href: '/admin/news?new=1', icon: Newspaper },
];

export function QuickActions() {
  return (
    <Card>
      <CardHeader title="Quick actions" />
      <div className="grid grid-cols-2 gap-2">
        {ACTIONS.map(({ label, href, icon: Icon }) => (
          <Link key={label} href={href} className="group flex min-h-[52px] items-center gap-2.5 rounded-xl border border-brand-choc/10 px-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-brand-yellow hover:bg-brand-yellow/15">
            <Icon className="h-4 w-4 shrink-0 text-brand-red transition-transform group-hover:scale-110" />{label}
          </Link>
        ))}
      </div>
    </Card>
  );
}
