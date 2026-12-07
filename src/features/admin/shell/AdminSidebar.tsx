'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronsLeft, ChevronsRight, X } from 'lucide-react';
import { NAV } from '@/features/admin/lib/nav';
import { cn } from '@/features/admin/lib/utils';

interface Props { collapsed: boolean; onToggle: () => void; mobileOpen: boolean; onMobileClose: () => void }

function Brand({ collapsed }: { collapsed: boolean }) {
  return (
    <Link href="/admin/dashboard" className="flex items-center gap-2.5 overflow-hidden" aria-label="WOW POTATO admin home">
      <Image src="/images/wow-logo.png" alt="" width={48} height={45} priority className="h-10 w-10 shrink-0 object-contain" />
      {!collapsed && (
        <span className="leading-none">
          <span className="block font-display text-lg font-bold tracking-tight text-brand-tile">WOW <span className="text-brand-yellow">POTATO</span></span>
          <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[.2em] text-brand-tile/50">Admin Console</span>
        </span>
      )}
    </Link>
  );
}

function NavList({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
      {NAV.map((section) => (
        <div key={section.title}>
          {!collapsed ? (
            <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-brand-tile/40">{section.title}</p>
          ) : <div className="mx-3 mb-2 h-px bg-brand-tile/10" />}
          <ul className="space-y-0.5">
            {section.items.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={href}>
                  <Link href={href} onClick={onNavigate} title={collapsed ? label : undefined} aria-current={active ? 'page' : undefined}
                    className={cn('group flex min-h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-all duration-150',
                      collapsed && 'justify-center px-0',
                      active ? 'rounded-full bg-gradient-to-b from-[#FFE08A] to-brand-yellow text-brand-choc shadow-[inset_0_1.5px_0_rgb(255_255_255/.9),0_8px_18px_-8px_rgb(247_172_0/.8)]' : 'text-brand-tile/75 hover:bg-white/10 hover:text-brand-tile')}>
                    <Icon className={cn('h-[18px] w-[18px] shrink-0 transition-transform', !active && 'group-hover:scale-110')} />
                    {!collapsed && <span className="truncate">{label}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export default function AdminSidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: Props) {
  return (
    <>
      {/* Desktop */}
      <motion.aside initial={false} animate={{ width: collapsed ? 76 : 264 }} transition={{ duration: 0.2, ease: 'easeOut' }}
        className="sticky top-0 z-30 hidden h-screen shrink-0 flex-col bg-gradient-to-b from-brand-charred to-brand-choc shadow-[inset_-1px_0_0_rgb(255_255_255/.08),8px_0_30px_-12px_rgb(var(--brand-dark)/.5)] lg:flex">
        <div className={cn('flex h-16 items-center border-b border-white/8 px-4', collapsed && 'justify-center px-0')}><Brand collapsed={collapsed} /></div>
        <NavList collapsed={collapsed} />
        <div className="border-t border-white/8 p-3">
          <button type="button" onClick={onToggle} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="flex min-h-10 w-full items-center justify-center gap-2 rounded-xl text-sm font-medium text-brand-tile/60 transition hover:bg-white/8 hover:text-brand-tile">
            {collapsed ? <ChevronsRight className="h-4 w-4" /> : <><ChevronsLeft className="h-4 w-4" />Collapse</>}
          </button>
        </div>
      </motion.aside>

      {/* Mobile / tablet drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div className="absolute inset-0 bg-brand-choc/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onMobileClose} />
            <motion.aside initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} transition={{ duration: 0.22, ease: 'easeOut' }}
              className="absolute inset-y-0 left-0 flex w-[272px] max-w-[85vw] flex-col bg-brand-choc shadow-2xl">
              <div className="flex h-16 items-center justify-between border-b border-white/8 px-4">
                <Brand collapsed={false} />
                <button type="button" onClick={onMobileClose} aria-label="Close menu" className="rounded-lg p-2 text-brand-tile/70 hover:bg-white/10"><X className="h-5 w-5" /></button>
              </div>
              <NavList collapsed={false} onNavigate={onMobileClose} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
