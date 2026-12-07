'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { FRIES_FLAVORS, MENU } from '@/features/menu/data/menu';
import FinalCTA from '@/components/common/FinalCTA';
import Button from '@/components/ui/Button';
import type { MenuItem } from '@/features/menu/types';

const PHOTOS: Record<string, string> = {
  'golden-longest-fries': '/images/optimized/longest-fries.webp',
  'signature-mix': '/images/optimized/signature-mix.webp',
  'spicy-long-potato': '/images/optimized/spicy-long-potato.webp',
  'chicken-pop': '/images/optimized/chicken-pop.webp',
  'fried-nugget': '/images/optimized/fried-nugget.webp',
  'chicken-ring': '/images/optimized/chicken-ring.webp',
  'chicken-wing': '/images/optimized/chicken-wing.webp',
};

// Short "pop" with slight overshoot (cheap tween, no spring physics)
const POP_EASE: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

const SPRING = { type: 'spring', stiffness: 140, damping: 16, mass: 0.9 } as const;

// A dish card rises into view, then its photo springs up and its text follows line by line.
const ROW = {
  hidden: { opacity: 0, y: 48 },
  shown: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const, delayChildren: delay + 0.08, staggerChildren: 0.07 },
  }),
};
const PHOTO = {
  hidden: { opacity: 0, y: 60, scale: 0.65 },
  shown: { opacity: 1, y: 0, scale: 1, transition: SPRING },
};
const LINE = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } },
};

// Natural pixel size of each photo (used by next/image to reserve space).
const PHOTO_SIZE: Record<string, { width: number; height: number }> = {
  'golden-longest-fries': { width: 1076, height: 945 },
};
const DEFAULT_PHOTO_SIZE = { width: 2480, height: 3508 };

// Brand glow lights (Happy Yellow, Brown Yellow, Scarlet, Crimson, Potato white) spread down the whole menu.
// Drawn with radial gradients (no blur filters or blend modes) and animated with transform only, so they stay on the GPU.
const glow = (rgb: string, a: number) => `radial-gradient(closest-side, rgb(${rgb} / ${a}) 0%, rgb(${rgb} / ${a * 0.45}) 55%, rgb(${rgb} / 0) 100%)`;
const GLOWS = [
  { cls: '-left-40 top-[4%] h-[36rem] w-[36rem]', bg: glow('125 211 252', 0.35), d: 240 },
  { cls: '-right-44 top-[16%] h-[38rem] w-[38rem]', bg: glow('247 172 0', 0.22), d: -180 },
  { cls: 'right-[16%] top-[34%] h-[30rem] w-[30rem]', bg: glow('165 243 252', 0.35), d: 300 },
  { cls: '-left-40 top-[50%] h-[38rem] w-[38rem]', bg: glow('146 9 32', 0.12), d: -260 },
  { cls: '-right-40 top-[66%] h-[36rem] w-[36rem]', bg: glow('125 211 252', 0.35), d: 200 },
  { cls: 'left-[30%] bottom-[-8%] h-[30rem] w-[30rem]', bg: glow('247 172 0', 0.2), d: -320 },
];

// The watery trail that follows a press-and-hold: bigger, softer layers lag further behind the pointer.
const TRAIL = [
  { size: 240, rate: 0.2, alpha: 0.9, rgb: '247 172 0' },
  { size: 300, rate: 0.13, alpha: 0.7, rgb: '212 148 0' },
  { size: 360, rate: 0.085, alpha: 0.55, rgb: '146 9 32' },
  { size: 420, rate: 0.055, alpha: 0.4, rgb: '93 4 20' },
];


type FlavorId = (typeof FRIES_FLAVORS)[number]['id'];
const FLAVOR_ICON: Record<FlavorId, React.ReactNode> = {
  pizza: <path d="M3 5c6-3 12-3 18 0l-9 17L3 5Zm7 3a1.6 1.6 0 1 0 0 3.2A1.6 1.6 0 0 0 10 8Zm4.5 4.5a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Z" fillRule="evenodd" />,
  'original-cheese': <path d="M2 19v-5l12-9 8 7v7H2Zm5-3.2a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Zm5 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Zm5 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Z" fillRule="evenodd" />,
  'onion-cheese': <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" fillRule="evenodd" />,
  'spicy-cheese': <path d="M14 2c1 2 1 3 0 4 3 1 5 4 4 9-1 4-4 7-8 7-2 0-3-1-3-3 0-5 3-9 5-12 1-2 2-4 2-5Z" />,
};

function FlavorCard() {
  return (
    <motion.aside
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      aria-labelledby="fries-flavors"
      className="relative mt-4 overflow-hidden rounded-[1.5rem] border border-white/40 bg-gradient-to-br from-[#C0301F] to-[#920920] p-5 shadow-[inset_0_2px_3px_rgba(255,255,255,.35),0_20px_36px_-18px_rgba(146,9,32,.7)] sm:p-6 md:col-span-2"
    >
      <h3 id="fries-flavors" className="font-display text-xl font-extrabold uppercase leading-none tracking-tight text-white sm:text-2xl">Choose flavor here</h3>
      <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 md:grid-cols-4">
        {FRIES_FLAVORS.map((f) => (
          <li key={f.id} className="flex items-center gap-2.5">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 shrink-0 fill-white sm:h-8 sm:w-8">{FLAVOR_ICON[f.id]}</svg>
            <span className="font-display text-xs font-extrabold uppercase leading-tight text-white sm:text-sm">{f.name}</span>
          </li>
        ))}
      </ul>
    </motion.aside>
  );
}

interface DishRowProps {
  item: MenuItem;
  index: number;
  reduceMotion: boolean | null;
}

function DishRow({ item, index, reduceMotion }: DishRowProps) {
  const photoSize = PHOTO_SIZE[item.id] ?? DEFAULT_PHOTO_SIZE;
  return (
    <motion.article
      variants={ROW}
      custom={(index % 2) * 0.1}
      initial={reduceMotion ? false : 'hidden'}
      whileInView="shown"
      viewport={{ once: true, amount: 0.25 }}
      className="group relative grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-center gap-3 border-b border-brand-choc/15 py-5 last:border-b-0 sm:gap-6 sm:py-7"
    >
      <div className="relative flex min-h-44 items-center justify-center overflow-hidden rounded-[1.5rem] border border-white/70 bg-gradient-to-br from-white/70 via-white/20 to-white/5 backdrop-blur-sm shadow-[inset_0_2px_3px_rgba(255,255,255,.95),inset_0_-4px_10px_rgba(146,9,32,.10),0_16px_30px_-16px_rgba(37,17,5,.4)] transition-shadow duration-300 group-hover:shadow-[inset_0_2px_3px_rgba(255,255,255,1),inset_0_-4px_12px_rgba(146,9,32,.16),0_22px_40px_-14px_rgba(146,9,32,.45)] sm:min-h-64">
        {/* colored light moving inside the glass */}
        <span aria-hidden="true" className="absolute -left-6 -top-6 h-[75%] w-[75%] rounded-full will-change-transform motion-safe:animate-glass-drift" style={{ background: glow(index % 2 ? '146 9 32' : '247 172 0', index % 2 ? 0.6 : 0.85), animationDelay: `${-index * 1.7}s` }} />
        <span aria-hidden="true" className="absolute -bottom-8 -right-6 h-[70%] w-[70%] rounded-full will-change-transform [animation-direction:alternate-reverse] motion-safe:animate-glass-drift" style={{ background: glow(index % 2 ? '212 148 0' : '93 4 20', index % 2 ? 0.7 : 0.45), animationDelay: `${-index * 2.3}s` }} />
        <span aria-hidden="true" className="absolute h-[82%] w-[82%] rounded-full border border-white/70 bg-white/35 shadow-[inset_0_2px_4px_rgba(255,255,255,.9)] transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.18]" />
        <motion.div variants={PHOTO} className="relative w-full">
          <Image
            src={PHOTOS[item.id] || item.image}
            alt={item.name}
            width={photoSize.width}
            height={photoSize.height}
            sizes="(min-width: 640px) 260px, 200px"
            className="h-44 w-full scale-110 object-contain p-0 drop-shadow-[0_14px_12px_rgba(37,17,5,.16)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:scale-[1.2] sm:h-64"
          />
        </motion.div>
        {/* glossy light sweeping across the glass */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.5rem]">
          <span className="absolute inset-y-0 -left-1/3 w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent will-change-transform motion-safe:animate-glass-sheen" style={{ animationDelay: `${-index * 1.1}s` }} />
        </span>
      </div>
      <div className="py-2 sm:py-4">
        <motion.h3 variants={LINE} className="font-display text-xl font-extrabold leading-[.98] tracking-tight text-brand-choc transition-colors group-hover:text-brand-red sm:text-3xl">{item.name}</motion.h3>
        {item.sizes ? (
          <motion.ul variants={LINE} className="mt-3 space-y-1.5 sm:space-y-2">
            {item.sizes.map((s) => (
              <li key={s.label} className="flex items-baseline justify-between gap-2 border-b border-brand-choc/10 pb-1 last:border-b-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-choc/70 sm:text-xs">{s.label} <span className="font-medium text-brand-choc/50">· {s.pieces} pcs</span></span>
                <span className="font-display text-sm font-bold text-brand-red sm:text-lg">{s.price}</span>
              </li>
            ))}
          </motion.ul>
        ) : (
          <motion.p variants={LINE} className="mt-3 font-display text-base font-bold text-brand-red sm:text-xl">{item.price || 'Ask in store'}</motion.p>
        )}
        {item.note && <motion.p variants={LINE} className="mt-1 text-[10px] font-bold uppercase tracking-wider text-brand-choc/60 sm:text-xs">{item.note}</motion.p>}
      </div>
    </motion.article>
  );
}

interface MenuCollectionProps {
  title: string;
  items: MenuItem[];
  reduceMotion: boolean | null;
  startIndex: number;
  footer?: React.ReactNode;
}

function MenuCollection({ title, items, reduceMotion, startIndex, footer }: MenuCollectionProps) {
  if (!items.length) return null;
  const id = `menu-${title.toLowerCase().replace(/[^a-z]+/g, '-')}`;
  return (
    <section className="mt-14 sm:mt-20" aria-labelledby={id}>
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.4, ease: POP_EASE }}
        className="mb-3 flex items-center gap-4 sm:mb-5"
      >
        <h2 id={id} className="font-display text-3xl font-extrabold text-brand-choc sm:text-4xl">{title}</h2>
        <span className="h-px flex-1 bg-brand-red/30" />
        <span className="font-display text-sm font-bold uppercase tracking-wider text-brand-red">{String(items.length).padStart(2, '0')} picks</span>
      </motion.div>
      <div className="grid gap-x-10 md:grid-cols-2">
        {items.map((item, index) => <DishRow key={item.id} item={item} index={startIndex + index} reduceMotion={reduceMotion} />)}
        {footer}
      </div>
    </section>
  );
}

export default function MenuPage() {
  const reduceMotion = useReducedMotion();
  // Pause all the background animation while the menu is off-screen so it never costs frames elsewhere.
  const selectionsRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = selectionsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // Press and hold: a watery smear of brand color follows the pointer (4 layers, each easing at its own speed,
  // stretching along the direction of travel), and the background glows lean toward it. Nothing happens on plain hover.
  // One rAF loop drives it and stops by itself once everything has settled.
  const ptr = useRef({ last: 0, tx: 0, ty: 0, x: 0, y: 0, tpx: 0, tpy: 0, h: 0, th: 0, hold: false, raf: 0 });
  const trail = useRef(TRAIL.map(() => ({ x: 0, y: 0, a: 0, k: 1 })));
  const trailEls = useRef<(HTMLSpanElement | null)[]>([]);
  const tick = (now: number) => {
    const p = ptr.current;
    const el = selectionsRef.current;
    if (!el) { p.raf = 0; return; }
    // frame-rate independent easing: `ease(r)` is the share of the gap closed per 60fps frame, scaled to the real elapsed time
    const dt = Math.min(now - (p.last || now - 16.7), 100);
    p.last = now;
    const ease = (r: number) => 1 - Math.pow(1 - r, dt / 16.7);
    p.x += (p.tx - p.x) * ease(0.05);
    p.y += (p.ty - p.y) * ease(0.05);
    p.h += (p.th - p.h) * ease(0.1);
    el.style.setProperty('--mx', p.x.toFixed(3));
    el.style.setProperty('--my', p.y.toFixed(3));
    let moving = false;
    TRAIL.forEach((t, i) => {
      const l = trail.current[i];
      const dx = p.tpx - l.x;
      const dy = p.tpy - l.y;
      const speed = Math.hypot(dx, dy);
      l.x += dx * ease(t.rate);
      l.y += dy * ease(t.rate);
      if (speed > 1.5) {
        let da = Math.atan2(dy, dx) - l.a;
        da = Math.atan2(Math.sin(da), Math.cos(da));
        l.a += da * ease(0.2);
      }
      const stretch = 1 + Math.min(speed / 140, 1.3);
      l.k += (stretch - l.k) * ease(0.2);
      const node = trailEls.current[i];
      if (node) {
        node.style.opacity = (p.h * t.alpha).toFixed(3);
        node.style.transform = `translate3d(${(l.x - t.size / 2).toFixed(1)}px, ${(l.y - t.size / 2).toFixed(1)}px, 0) rotate(${l.a.toFixed(3)}rad) scale(${l.k.toFixed(3)}, ${(1 / Math.sqrt(l.k)).toFixed(3)})`;
      }
      if (speed > 0.6 || Math.abs(stretch - l.k) > 0.005) moving = true;
    });
    const settled = !moving && Math.abs(p.tx - p.x) < 0.002 && Math.abs(p.ty - p.y) < 0.002 && Math.abs(p.th - p.h) < 0.002;
    if (settled) { p.raf = 0; p.last = 0; } else p.raf = requestAnimationFrame(tick);
  };
  const kick = () => { if (!ptr.current.raf) ptr.current.raf = requestAnimationFrame(tick); };
  const aim = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = ptr.current;
    const r = e.currentTarget.getBoundingClientRect();
    p.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    p.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    p.tpx = e.clientX - r.left;
    p.tpy = e.clientY - r.top;
    kick();
  };
  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const p = ptr.current;
    const r = e.currentTarget.getBoundingClientRect();
    p.hold = true;
    p.th = 1;
    // start the smear right under the pointer
    trail.current.forEach((l) => { if (p.h < 0.05) { l.x = e.clientX - r.left; l.y = e.clientY - r.top; l.k = 1; } });
    e.currentTarget.style.userSelect = 'none';
    aim(e);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => { if (ptr.current.hold) aim(e); };
  const release = (el: HTMLDivElement) => {
    const p = ptr.current;
    p.hold = false;
    p.th = 0;
    p.tx = 0;
    p.ty = 0;
    el.style.userSelect = '';
    kick();
  };
  const onUp = (e: React.PointerEvent<HTMLDivElement>) => release(e.currentTarget);
  const onLeave = (e: React.PointerEvent<HTMLDivElement>) => { if (ptr.current.hold) release(e.currentTarget); };
  useEffect(() => () => cancelAnimationFrame(ptr.current.raf), []);
  const featured = MENU.find((item) => item.id === 'golden-longest-fries');
  const rest = MENU.filter((item) => item !== featured);
  const fries = rest.filter((item) => item.id.includes('signature') || item.id.includes('spicy-long'));
  const snacks = rest.filter((item) => !fries.includes(item));

  return (
    <>
      <div className="bg-white">
        <section className="relative overflow-hidden bg-[#FFC447] pt-28 sm:pt-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 top-24"
            style={{
              backgroundColor: '#FFC447',
              backgroundImage: 'linear-gradient(45deg, #FFBA2E 25%, transparent 25%, transparent 75%, #FFBA2E 75%), linear-gradient(45deg, #FFBA2E 25%, transparent 25%, transparent 75%, #FFBA2E 75%)',
              backgroundPosition: '0 0, 48px 48px',
              backgroundSize: '96px 96px',
            }}
          />
          <div aria-hidden="true" className="absolute -left-24 -top-16 h-80 w-80 rounded-full bg-brand-tile/40 blur-3xl" />
          <div className="container-x relative grid items-center gap-5 pb-10 sm:grid-cols-2 sm:gap-10 sm:pb-14">
            {featured && (
              <div className="relative mx-auto flex w-full max-w-xl items-center justify-center">
                {/* ground shadow shrinks as the box rises */}
                <span aria-hidden="true" className="absolute bottom-2 left-[22%] right-[22%] h-5 rounded-[50%] bg-brand-charred opacity-30 blur-md motion-safe:animate-fries-shadow" />
                {/* 1) flies in from the left, overshoots and settles */}
                <motion.div
                  className="relative w-full"
                  initial={reduceMotion ? false : { opacity: 0, x: -560, y: 40, rotate: -10 }}
                  animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                  whileHover={reduceMotion ? undefined : { y: -10, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 85, damping: 11, mass: 1, opacity: { duration: 0.2 } }}
                >
                  {/* 2) once landed, flexes left to right like a shake */}
                  <motion.div
                    animate={reduceMotion ? undefined : { x: [0, -22, 22, -14, 14, -6, 0], rotate: [0, -3.5, 3.5, -2.5, 2.5, -1, 0] }}
                    transition={{ duration: 1, delay: 1, ease: 'easeInOut' }}
                  >
                  {/* 3) then the gentle float + glass sheen continue */}
                  <div className="relative motion-safe:animate-fries-float motion-safe:[animation-delay:2s]">
                    <Image
                      src={PHOTOS[featured.id]}
                      alt={featured.name}
                      width={1076}
                      height={945}
                      priority
                      sizes="(min-width: 640px) 560px, 100vw"
                      className="relative h-80 w-full scale-110 object-contain drop-shadow-[0_20px_18px_rgba(37,17,5,.2)] sm:h-[540px]"
                    />
                    {!reduceMotion && (
                      <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 scale-110"
                        style={{
                          backgroundImage: 'linear-gradient(105deg, transparent 44%, rgba(255,255,255,.09) 48%, rgba(255,255,255,.36) 50%, rgba(255,255,255,.09) 52%, transparent 56%)',
                          backgroundSize: '250% 100%',
                          backgroundPosition: '150% 50%',
                          maskImage: `url("${PHOTOS[featured.id]}")`,
                          WebkitMaskImage: `url("${PHOTOS[featured.id]}")`,
                          maskSize: 'contain',
                          WebkitMaskSize: 'contain',
                          maskPosition: 'center',
                          WebkitMaskPosition: 'center',
                          maskRepeat: 'no-repeat',
                          WebkitMaskRepeat: 'no-repeat',
                        }}
                        animate={{ backgroundPosition: ['150% 50%', '-150% 50%'] }}
                        transition={{ duration: 2, delay: 2.1, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
                      />
                    )}
                  </div>
                  </motion.div>
                </motion.div>
                {/* #1 badge: rises from below after the shake, with its own glow glass */}
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 70, scale: 0.5 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={reduceMotion ? undefined : { y: -6, scale: 1.08, rotate: 3 }}
                  transition={{ type: 'spring', stiffness: 150, damping: 12, delay: 2, opacity: { duration: 0.25, delay: 2 } }}
                  className="absolute -right-2 top-0 h-20 w-20 sm:-right-2 sm:top-4 sm:h-24 sm:w-24"
                >
                  {!reduceMotion && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ opacity: [0.35, 1, 0.35], scale: [0.95, 1.35, 0.95] }}
                      transition={{ duration: 2.4, delay: 2.3, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute -inset-3 rounded-full"
                      style={{ background: glow('255 214 102', 0.9) }}
                    />
                  )}
                  <div className="relative h-full w-full overflow-hidden rounded-full">
                    <Image src="/images/optimized/award-top.webp" alt="Number one award badge" width={1254} height={1254} sizes="96px" className="h-full w-full object-contain drop-shadow-[0_4px_6px_rgba(37,17,5,0.25)]" />
                    {!reduceMotion && (
                      <motion.span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent"
                        initial={{ x: '-120%' }}
                        animate={{ x: ['-120%', '320%'] }}
                        transition={{ duration: 1.1, delay: 2.5, repeat: Infinity, repeatDelay: 2.8, ease: 'easeInOut' }}
                      />
                    )}
                  </div>
                </motion.div>
              </div>
            )}
            <div className="px-1 sm:pl-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.22em] text-brand-red motion-safe:animate-rise-in">Made for the good mood</p>
                <h1 className="mt-3 font-display text-4xl font-extrabold leading-[.95] tracking-tight text-brand-choc sm:text-6xl">
                  <span className="block motion-safe:animate-rise-in motion-safe:[animation-delay:80ms]">Golden</span>
                  <span className="block motion-safe:animate-rise-in motion-safe:[animation-delay:160ms]">Longest Fries</span>
                </h1>
                <p className="mt-3 font-display text-lg font-bold text-brand-red motion-safe:animate-rise-in motion-safe:[animation-delay:240ms] sm:text-xl">{featured?.price}</p>
                {/* <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-choc/75 sm:text-base">Long, golden, and crisp all the way through. The signature WOW Potato favorite.</p> */}
                <div className="mt-6 flex flex-wrap items-center gap-3 motion-safe:animate-rise-in motion-safe:[animation-delay:320ms]">
                  <a href="#menu-selections" className="inline-flex items-center gap-2 rounded-full bg-brand-red px-5 py-3 text-xs font-bold uppercase tracking-wider text-brand-tile shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-choc active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-choc">Explore the menu <span aria-hidden="true" className="inline-block motion-safe:animate-bounce">↓</span></a>
                  <Button to="/stores" variant="dark" size="sm">Find a store <span aria-hidden="true">→</span></Button>
                  <Button to="/franchise/apply" trackEvent location="menu_page" size="sm"><Image src="/images/optimized/hana-na.webp" alt="" aria-hidden="true" width={6296} height={3775} sizes="24px" className="h-6 w-6 object-contain" />Become a Franchise Partner</Button>
                </div>
              </div>
            </div>
          </div>
          <svg className="relative -mb-px block h-10 w-full fill-white sm:h-16" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 36C240 106 403 105 660 56s492-84 780-8v52H0z" /></svg>
        </section>

        <div
          ref={selectionsRef}
          id="menu-selections"
          data-live={live}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={onLeave}
          className="relative touch-pan-y overflow-hidden pb-12 pt-5 sm:pb-20 sm:pt-8"
        >
          {/* glowing brand colors behind the glass */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {GLOWS.map((g, i) => (
              <span
                key={i}
                className={`absolute will-change-transform ${g.cls}`}
                style={{ transform: `translate3d(calc(var(--mx, 0) * ${g.d}px), calc(var(--my, 0) * ${g.d}px), 0)` }}
              >
                <span
                  className="absolute inset-0 rounded-full will-change-transform motion-safe:animate-glass-drift"
                  style={{ background: g.bg, animationDelay: `${-i * 2.6}s`, animationDuration: `${9 + (i % 3) * 3}s` }}
                />
              </span>
            ))}
            {/* watery smear that follows the pointer while pressed */}
            {TRAIL.map((t, i) => (
              <span
                key={i}
                ref={(node) => { trailEls.current[i] = node; }}
                className="absolute left-0 top-0 rounded-full opacity-0 will-change-transform"
                style={{
                  width: t.size,
                  height: t.size,
                  background: `radial-gradient(closest-side, rgb(${t.rgb} / .85) 0%, rgb(${t.rgb} / .4) 50%, rgb(${t.rgb} / 0) 100%)`,
                }}
              />
            ))}
            {/* static fades so the glow melts into the page instead of ending in a hard edge */}
            <span className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-white to-transparent" />
            <span className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />
          </div>
          <div className="container-x relative">
            <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/70 bg-gradient-to-br from-white/70 via-white/30 to-white/10 backdrop-blur-md px-4 pb-8 pt-1 shadow-[inset_0_2px_3px_rgba(255,255,255,.95),inset_0_-4px_14px_rgba(146,9,32,.08),0_30px_60px_-30px_rgba(37,17,5,.4)] sm:rounded-[2.5rem] sm:px-8 sm:pb-12">
              <MenuCollection title="All Time Favorite Fries" items={fries} reduceMotion={reduceMotion} startIndex={1} footer={<FlavorCard />} />
              <MenuCollection title="Chicken Lover" items={snacks} reduceMotion={reduceMotion} startIndex={1 + fries.length} />
              {/* glossy light sweeping across the big glass */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
                <span className="absolute inset-y-0 -left-1/3 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent will-change-transform motion-safe:animate-glass-sheen [animation-duration:11s]" />
              </span>
            </div>
            <p className="mt-10 text-center text-xs text-brand-choc/55">Menu items shown are sample content. Availability may vary by store.</p>
          </div>
        </div>
      </div>
      <FinalCTA location="menu_page" />
    </>
  );
}
