'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { MENU } from '@/features/menu/data/menu';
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
      <div className="relative flex min-h-44 items-center justify-center overflow-hidden rounded-[1.5rem] bg-brand-soft/55 transition-shadow duration-300 group-hover:shadow-card sm:min-h-64">
        <span aria-hidden="true" className="absolute h-[82%] w-[82%] rounded-full bg-brand-cream/80 transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.18]" />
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
      </div>
      <div className="py-2 sm:py-4">
        <motion.h3 variants={LINE} className="font-display text-xl font-extrabold leading-[.98] tracking-tight text-brand-choc transition-colors group-hover:text-brand-red sm:text-3xl">{item.name}</motion.h3>
        <motion.div variants={LINE}>
          <p className="mt-2 text-xs leading-relaxed text-brand-choc/70 sm:mt-3 sm:text-sm">
            Crispy, golden, and full of flavor. The perfect little treat for your next potato break.
          </p>
        </motion.div>
        <motion.p variants={LINE} className="mt-3 font-display text-base font-bold text-brand-red sm:text-xl">{item.price || 'Ask in store'}</motion.p>
      </div>
    </motion.article>
  );
}

interface MenuCollectionProps {
  title: string;
  items: MenuItem[];
  reduceMotion: boolean | null;
  startIndex: number;
}

function MenuCollection({ title, items, reduceMotion, startIndex }: MenuCollectionProps) {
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
      </div>
    </section>
  );
}

export default function MenuPage() {
  const reduceMotion = useReducedMotion();
  const featured = MENU.find((item) => item.id === 'golden-longest-fries');
  const rest = MENU.filter((item) => item !== featured);
  const fries = rest.filter((item) => item.id.includes('signature') || item.id.includes('spicy-long'));
  const snacks = rest.filter((item) => !fries.includes(item));

  return (
    <>
      <div className="bg-brand-cream">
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
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={SPRING}
                  className="absolute h-[82%] w-[82%] rounded-full bg-brand-tile/70"
                />
                {!reduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ scale: [0.82, 1.08], opacity: [0.7, 0] }}
                    transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2, ease: 'easeOut' }}
                    className="pointer-events-none absolute h-[82%] w-[82%] rounded-full border-4 border-brand-tile"
                  />
                )}
                <span aria-hidden="true" className="pointer-events-none absolute h-[92%] w-[92%] rounded-full border-2 border-dashed border-brand-choc/20 motion-safe:animate-spin-slow" />
                {/* ground shadow shrinks as the box rises */}
                <span aria-hidden="true" className="absolute bottom-2 left-[22%] right-[22%] h-5 rounded-[50%] bg-brand-charred opacity-30 blur-md motion-safe:animate-fries-shadow" />
                <motion.div
                  className="relative w-full"
                  initial={reduceMotion ? false : { opacity: 0, y: 90, scale: 0.65 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={reduceMotion ? undefined : { y: -10, scale: 1.05 }}
                  transition={SPRING}
                >
                  <div className="relative motion-safe:animate-fries-float">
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
                          backgroundImage: 'linear-gradient(105deg, transparent 44%, rgba(255,255,255,.18) 48%, rgba(255,255,255,.72) 50%, rgba(255,255,255,.18) 52%, transparent 56%)',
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
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
                      />
                    )}
                  </div>
                </motion.div>
                <motion.div
                  initial={reduceMotion ? false : { scale: 0, rotate: -25 }}
                  animate={{ scale: 1, rotate: 0 }}
                  whileHover={reduceMotion ? undefined : { y: -6, scale: 1.08, rotate: 3 }}
                  transition={{ duration: 0.45, delay: 0.35, ease: POP_EASE }}
                  className="absolute -right-2 top-0 h-20 w-20 overflow-hidden rounded-full sm:-right-2 sm:top-4 sm:h-24 sm:w-24"
                >
                  <Image src="/images/optimized/award-top.webp" alt="Number one award badge" width={1254} height={1254} sizes="96px" className="h-full w-full object-contain drop-shadow-[0_4px_6px_rgba(37,17,5,0.25)]" />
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
          <svg className="relative -mb-px block h-10 w-full fill-brand-cream sm:h-16" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 36C240 106 403 105 660 56s492-84 780-8v52H0z" /></svg>
        </section>

        <div id="menu-selections" className="container-x pb-12 pt-5 sm:pb-20 sm:pt-8">
          <div className="mx-auto max-w-5xl">
            <MenuCollection title="All Time Favorite Fries" items={fries} reduceMotion={reduceMotion} startIndex={1} />
            <MenuCollection title="Chicken Lover" items={snacks} reduceMotion={reduceMotion} startIndex={1 + fries.length} />
            <p className="mt-10 text-center text-xs text-brand-choc/55">Menu items shown are sample content. Availability may vary by store.</p>
          </div>
        </div>
      </div>
      <FinalCTA location="menu_page" />
    </>
  );
}
