'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NavLink from './common/NavLink';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV } from '../data/content';
import Button from './Button';
import EmojiIcon from './EmojiIcon';

const LOGO_IMAGE = '/images/wow-logo.png';
const MASCOT_LOGO_IMAGE = '/images/wow-logo.png';

export function Logo({ light = false, imageOnly = false }) {
  return (
    <Link href="/home" className="group flex items-center gap-2" aria-label="WOW POTATO home">
      <img
        src={imageOnly ? MASCOT_LOGO_IMAGE : LOGO_IMAGE}
        alt="WOW POTATO"
        className={imageOnly ? 'h-[72px] w-auto max-w-[180px] object-contain' : 'h-11 w-11 object-contain'}
      />
      {!imageOnly && (
        <span className={`font-display text-2xl font-bold tracking-tight ${light ? 'text-brand-tile' : 'text-brand-choc'}`}>
          WOW <span className="text-brand-red">POTATO</span>
        </span>
      )}
    </Link>
  );
}

// Animated crown: the wrapper handles centering, the image handles motion
function Crown({ size = 'h-3 w-3' }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2">
      <motion.img
        src="/images/crown.png"
        alt=""
        className={`${size} object-contain`}
        animate={{ y: [0, -3, 0], rotate: [-10, 10, -10], scale: [1, 1.15, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [franchiseOpen, setFranchiseOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const headerStyle = (pathname === '/story' || pathname === '/' || pathname === '/home') && !scrolled && !open
    ? 'bg-brand-yellow'
    : pathname === '/menu' && !scrolled && !open
      ? 'bg-brand-yellow'
    : pathname === '/login' || scrolled || open
      ? 'bg-brand-cream/95 shadow-card backdrop-blur-md'
      : 'bg-transparent';

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b border-[#9A041F] transition-all duration-300 ${headerStyle}`}>
      <div className="container-x flex h-[96px] items-center justify-between gap-4 2xl:gap-6">
        <Logo imageOnly />

        <nav className="hidden items-center gap-3 2xl:gap-5 xl:flex" aria-label="Main">
          {NAV.map((n) => (
            n.to === '/franchise' ? (
              <div key={n.to} className="relative" onMouseEnter={() => setFranchiseOpen(true)} onMouseLeave={() => setFranchiseOpen(false)} onFocus={() => setFranchiseOpen(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFranchiseOpen(false); }}>
                <NavLink to={n.to} className="whitespace-nowrap text-sm font-semibold transition-colors hover:text-brand-red">
                  {({ isActive }) => <span className="relative py-1"><span className="relative inline-flex"><Crown />{n.label}</span>{isActive && <motion.span layoutId="nav-underline" className="absolute -bottom-0.5 left-0 right-0 h-1 rounded-full bg-brand-red" />}</span>}
                </NavLink>
                <div className={`absolute left-1/2 top-full z-50 w-60 -translate-x-1/2 pt-3 transition-opacity duration-150 ${franchiseOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}>
                  <div className="rounded-2xl bg-white p-2 text-brand-choc shadow-xl ring-1 ring-brand-choc/10">
                    {[['Franchise Opportunity', '/franchise'], ['International Franchise', '/international'], ['Franchise Application', '/franchise/apply']].map(([label, to]) => <Link key={to} href={to} className="block rounded-xl px-4 py-3 text-sm font-semibold hover:bg-brand-yellow/40">{label}</Link>)}
                  </div>
                </div>
              </div>
            ) : (
            <NavLink key={n.to} to={n.to} className="whitespace-nowrap text-sm font-semibold transition-colors hover:text-brand-red">
              {({ isActive }) => (
                  <span className="relative py-1">
                    <span className={n.to === '/franchise' ? 'relative inline-flex' : ''}>
                      {n.to === '/franchise' && <Crown />}
                      {n.label}
                    </span>
                  {isActive && <motion.span layoutId="nav-underline" className="absolute -bottom-0.5 left-0 right-0 h-1 rounded-full bg-brand-red" />}
                </span>
              )}
            </NavLink>
            )
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button to="/franchise/apply" trackEvent location="header" size="sm" className="whitespace-nowrap">
            <span className="hidden 2xl:inline"><EmojiIcon emoji="🥔" className="h-4 w-7" /> Become a Franchise Partner</span>
            <span className="2xl:hidden"><EmojiIcon emoji="🥔" className="h-4 w-7" /> Franchise</span>
          </Button>
          <button
            onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-full bg-brand-choc text-brand-tile xl:hidden"
          >
            <div className="flex w-5 flex-col gap-1.5">
              <motion.span animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className="block h-0.5 rounded bg-brand-tile" />
              <motion.span animate={{ opacity: open ? 0 : 1 }} className="block h-0.5 rounded bg-brand-tile" />
              <motion.span animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className="block h-0.5 rounded bg-brand-tile" />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden xl:hidden" aria-label="Mobile"
          >
            <div className="container-x flex flex-col gap-1 pb-6 pt-2">
              {NAV.map((n, i) => (
                <motion.div key={n.to} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.04 }}>
                  <NavLink to={n.to} className={({ isActive }) => `block rounded-2xl px-4 py-3 font-display text-2xl font-semibold ${isActive ? 'bg-brand-yellow' : 'hover:bg-brand-yellow/40'}`}>
                    <span className={n.to === '/franchise' ? 'relative inline-flex' : ''}>
                      {n.to === '/franchise' && <Crown size="h-4 w-4" />}
                      {n.label}
                    </span>
                  </NavLink>
                  {n.to === '/franchise' && <div className="ml-5 border-l-2 border-brand-yellow pl-3">{[['Franchise Opportunity', '/franchise'], ['International Franchise', '/international'], ['Franchise Application', '/franchise/apply']].map(([label, to]) => <Link key={to} href={to} className="block rounded-xl px-4 py-2 text-sm font-semibold text-brand-choc/75 hover:bg-brand-yellow/40">{label}</Link>)}</div>}
                </motion.div>
              ))}
              <Link href="/contact" className="rounded-2xl px-4 py-3 font-display text-2xl font-semibold hover:bg-brand-yellow/40">Contact</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
