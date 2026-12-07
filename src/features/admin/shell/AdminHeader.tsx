'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, ChevronDown, ChevronRight, LogOut, Menu, Search, Settings, User } from 'lucide-react';
import { ALL_NAV, NAV, findNav } from '@/features/admin/lib/nav';
import { CURRENT_ADMIN } from '@/features/admin/lib/constants';
import { timeAgo } from '@/features/admin/lib/utils';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { Avatar, Badge, IconBtn } from '@/components/admin/ui/primitives';
import { ConfirmDialog } from '@/components/admin/ui/Modal';
import { useToast } from '@/components/admin/ui/toast';
import { endMockSession } from '@/features/admin/shell/mockSession';
import { useClickOutside } from '@/features/admin/shell/useClickOutside';

function Popover({ open, children, align = 'right', className = '' }: { open: boolean; children: ReactNode; align?: 'left' | 'right'; className?: string }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0, y: -6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.12 }}
          className={`liquid-glass !bg-white/90 absolute top-full z-50 mt-2 rounded-3xl p-2 ${align === 'right' ? 'right-0' : 'left-0'} ${className}`}>
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function GlobalSearch() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false), open);
  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return term ? ALL_NAV.filter((n) => n.label.toLowerCase().includes(term)) : ALL_NAV.slice(0, 6);
  }, [q]);
  const go = (href: string) => { router.push(href); setOpen(false); setQ(''); };
  return (
    <div ref={ref} className="relative hidden w-full max-w-sm md:block">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-choc/40" />
      <input type="search" value={q} aria-label="Search admin pages" placeholder="Search pages…" onFocus={() => setOpen(true)} onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onKeyDown={(e) => { if (e.key === 'Enter' && results[0]) go(results[0].href); }}
        className="min-h-10 w-full rounded-full border border-white/90 bg-white/70 pl-9 pr-3 text-sm shadow-[inset_0_1px_3px_rgb(var(--brand-dark)/.08)] outline-none transition placeholder:text-brand-choc/45 focus:border-brand-orange focus:bg-white focus:ring-4 focus:ring-brand-yellow/35" />
      <Popover open={open} align="left" className="w-full">
        {results.length === 0 ? <p className="px-3 py-2 text-sm text-brand-choc/55">No matching pages</p> : results.map((r) => (
          <button key={r.href} type="button" onClick={() => go(r.href)} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition hover:bg-brand-yellow/20">
            <r.icon className="h-4 w-4 text-brand-choc/60" />{r.label}
          </button>
        ))}
      </Popover>
    </div>
  );
}

function Notifications() {
  const { notifications, setNotifications } = useAdminStore();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false), open);
  const unread = notifications.filter((n) => !n.read).length;
  return (
    <div ref={ref} className="relative">
      <IconBtn label="Notifications" onClick={() => setOpen((o) => !o)} className="relative">
        <Bell className="h-5 w-5" />
        {unread > 0 && <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold text-white">{unread}</span>}
      </IconBtn>
      <Popover open={open} className="w-[min(92vw,22rem)]">
        <div className="flex items-center justify-between px-3 py-2">
          <p className="font-display font-semibold">Notifications</p>
          <button type="button" disabled={unread === 0} onClick={() => setNotifications((p) => p.map((n) => ({ ...n, read: true })))} className="text-xs font-semibold text-brand-red disabled:opacity-40">Mark all read</button>
        </div>
        <ul className="max-h-72 overflow-y-auto">
          {notifications.length === 0 && <li className="px-3 py-4 text-sm text-brand-choc/55">You&apos;re all caught up.</li>}
          {notifications.map((n) => (
            <li key={n.id}>
              <button type="button" onClick={() => setNotifications((p) => p.map((x) => (x.id === n.id ? { ...x, read: true } : x)))} className="flex w-full gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-brand-choc/5">
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read ? 'bg-transparent' : 'bg-brand-red'}`} />
                <span><span className="block text-sm font-semibold">{n.title}</span><span className="block text-xs text-brand-choc/60">{n.body}</span><span className="mt-0.5 block text-[11px] text-brand-choc/40">{timeAgo(n.at)}</span></span>
              </button>
            </li>
          ))}
        </ul>
      </Popover>
    </div>
  );
}

function ProfileMenu() {
  const router = useRouter();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref, () => setOpen(false), open);
  const logout = () => { endMockSession(); toast.info('Signed out of the demo session.'); router.replace('/admin/login'); };
  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-haspopup="menu" aria-expanded={open} className="flex min-h-10 items-center gap-2.5 rounded-xl px-1.5 py-1 transition hover:bg-brand-choc/5">
        <Avatar name={CURRENT_ADMIN.name} />
        <span className="hidden text-left leading-tight sm:block">
          <span className="block text-sm font-semibold">{CURRENT_ADMIN.name}</span>
          <span className="block text-xs text-brand-choc/55">{CURRENT_ADMIN.role}</span>
        </span>
        <ChevronDown className="hidden h-4 w-4 text-brand-choc/50 sm:block" />
      </button>
      <Popover open={open} className="w-56">
        <div className="px-3 py-2"><p className="text-sm font-semibold">{CURRENT_ADMIN.name}</p><p className="truncate text-xs text-brand-choc/55">{CURRENT_ADMIN.email}</p></div>
        <div className="my-1 h-px bg-brand-choc/8" />
        <Link href="/admin/settings" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-brand-choc/5"><User className="h-4 w-4" />My profile</Link>
        <Link href="/admin/settings" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-brand-choc/5"><Settings className="h-4 w-4" />Settings</Link>
        <button type="button" onClick={() => { setOpen(false); setConfirm(true); }} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-brand-red transition hover:bg-brand-red/10"><LogOut className="h-4 w-4" />Log out</button>
      </Popover>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} onConfirm={logout} title="Log out?" message="You will return to the admin login page." confirmLabel="Log out" />
    </div>
  );
}

export default function AdminHeader({ onOpenMenu }: { onOpenMenu: () => void }) {
  const pathname = usePathname();
  const current = findNav(pathname);
  const section = NAV.find((s) => s.items.some((i) => i.href === current?.href));
  return (
    <header className="sticky top-0 z-20 border-b border-white/70 bg-white/55 shadow-[0_10px_30px_-18px_rgb(var(--brand-dark)/.35),inset_0_-1px_0_rgb(var(--brand-potato)/.4)] backdrop-blur-2xl backdrop-saturate-150">
      <div className="flex min-h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <IconBtn label="Open menu" onClick={onOpenMenu} className="lg:hidden"><Menu className="h-5 w-5" /></IconBtn>
        <div className="min-w-0 md:w-56 lg:w-auto lg:shrink-0">
          <nav aria-label="Breadcrumb" className="hidden items-center gap-1 text-xs text-brand-choc/50 sm:flex">
            <Link href="/admin/dashboard" className="hover:text-brand-choc">Admin</Link>
            {section && <><ChevronRight className="h-3 w-3" /><span>{section.title}</span></>}
            {current && <><ChevronRight className="h-3 w-3" /><span className="font-semibold text-brand-choc/80">{current.label}</span></>}
          </nav>
          <h2 className="truncate font-display text-lg font-bold leading-tight sm:text-xl">{current?.label ?? 'Admin'}</h2>
        </div>
        <div className="flex flex-1 justify-center"><GlobalSearch /></div>
        <div className="flex items-center gap-1">
          <span className="mr-1 hidden xl:block"><Badge tone="yellow">Demo data</Badge></span>
          <Notifications />
          <ProfileMenu />
        </div>
      </div>
    </header>
  );
}
