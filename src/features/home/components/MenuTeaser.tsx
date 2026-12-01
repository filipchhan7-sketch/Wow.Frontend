'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MENU_SHOWCASE, MENU_SHOWCASE_DEFAULT_MODE, MENU_SHOWCASE_SECONDS } from '@/features/menu/data/menu';
import Button from '@/components/ui/Button';

const AUTOPLAY_MS = MENU_SHOWCASE_SECONDS * 1000;
type Mode = 'auto' | 'click';
const EASE = [0.22, 1, 0.36, 1] as const;

export default function MenuTeaser() {
  const reduceMotion = useReducedMotion();
  const items = MENU_SHOWCASE;
  const [[index, direction], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const [mode, setMode] = useState<Mode>(MENU_SHOWCASE_DEFAULT_MODE);
  const autoOn = mode === 'auto' && !reduceMotion && items.length > 1;
  const item = items[index];

  const go = useCallback(
    (next: number, dir?: number) => {
      setState(([current]) => {
        const target = (next + items.length) % items.length;
        if (target === current) return [current, 1];
        return [target, dir ?? (target > current ? 1 : -1)];
      });
    },
    [items.length],
  );
  const next = useCallback(() => setState(([i]) => [(i + 1) % items.length, 1]), [items.length]);
  const prev = useCallback(() => setState(([i]) => [(i - 1 + items.length) % items.length, -1]), [items.length]);

  useEffect(() => {
    if (paused || !autoOn) return;
    const t = window.setTimeout(next, AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, autoOn, next]);

  // Product slides vertically: "next" rises in from below, "previous" drops in from above.
  const productVariants = {
    enter: (dir: number) => (reduceMotion ? { opacity: 0 } : { opacity: 0, y: `${dir * 80}%`, scale: 0.9 }),
    center: { opacity: 1, y: '0%', scale: 1 },
    exit: (dir: number) => (reduceMotion ? { opacity: 0 } : { opacity: 0, y: `${dir * -80}%`, scale: 0.9 }),
  };
  const textVariants = {
    enter: (dir: number) => (reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 * dir }),
    center: { opacity: 1, y: 0 },
    exit: (dir: number) => (reduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 * dir }),
  };

  const num = (n: number) => String(n + 1).padStart(2, '0');
  // Soft shadow that keeps white text readable on a light panel.
  const textShadow = item.lightBackground ? '[text-shadow:0_1px_8px_rgba(37,17,5,0.55)]' : '';

  return (
    <section className="overflow-hidden py-16 sm:py-24" aria-labelledby="home-menu-title">
      <div className="container-x">
        <div className="mb-7 flex items-end justify-between gap-4 sm:mb-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-red sm:text-base">Fresh from our kitchen</p>
            <h2 id="home-menu-title" className="mt-2 font-display text-4xl font-bold leading-none text-brand-choc sm:text-5xl">The Menu</h2>
          </div>
          <Button to="/menu" variant="outline" size="md" className="hidden sm:inline-flex">View all menu →</Button>
        </div>

        <motion.div
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured menu items"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
          }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          animate={{ backgroundColor: item.bg, color: item.ink }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative isolate overflow-hidden rounded-[2rem] shadow-card outline-none focus-visible:ring-4 focus-visible:ring-brand-yellow/60"
          style={{ backgroundColor: item.bg, color: item.ink }}
        >
          {/* Giant outlined name behind everything */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-6 z-0 select-none overflow-hidden whitespace-nowrap sm:top-8">
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
              <motion.p
                key={item.id}
                custom={direction}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: direction * 100 }}
                animate={{ opacity: 0.14, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: direction * -100 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="font-display text-[22vw] font-bold uppercase leading-none tracking-tight md:text-[11rem] lg:text-[13rem]"
              >
                {item.name}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="relative z-10 grid md:min-h-[520px] md:grid-cols-[0.95fr_1.05fr] lg:min-h-[560px]">
            {/* Copy */}
            <div className="order-2 flex flex-col justify-center px-6 pb-8 pt-2 sm:px-10 md:order-1 md:py-12 lg:px-14">
              <div className={`flex items-center gap-3 text-sm font-bold tabular-nums tracking-[0.14em] ${textShadow}`}>
                <span>{num(index)}</span>
                <span className="h-px w-10 bg-current opacity-40" aria-hidden="true" />
                <span className="opacity-60">{num(items.length - 1)}</span>
              </div>

              <div className="relative mt-5 min-h-[250px] sm:min-h-[260px]" aria-live="polite">
                <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                  <motion.div
                    key={item.id}
                    custom={direction}
                    variants={textVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4, ease: EASE }}
                    className={`w-full ${textShadow}`}
                  >
                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/85 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-choc [text-shadow:none] sm:text-sm">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-red" />
                      {item.badge}
                    </span>
                    <p className="mt-5 font-display text-2xl italic leading-none opacity-90 sm:text-3xl">{item.kicker}</p>
                    <h3 className="mt-2 max-w-[11ch] font-display text-4xl font-bold uppercase leading-[0.93] tracking-tight sm:text-5xl lg:text-6xl">
                      {item.name}
                    </h3>
                    <p className="mt-4 max-w-md text-base leading-7 opacity-85 sm:text-lg sm:leading-8">{item.desc}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button to="/menu" size="md" variant={item.lightBackground || item.ink === '#251105' ? 'dark' : 'yellow'}>
                  Explore the menu <span aria-hidden="true">→</span>
                </Button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous item"
                    className="grid h-11 w-11 place-items-center rounded-full border-2 border-current text-lg font-bold transition hover:scale-105 active:scale-95"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next item"
                    className="grid h-11 w-11 place-items-center rounded-full border-2 border-current text-lg font-bold transition hover:scale-105 active:scale-95"
                  >
                    ↓
                  </button>
                </div>
              </div>
            </div>

            {/* Stage */}
            <div className="relative order-1 flex min-h-[320px] items-center justify-center overflow-hidden px-4 pt-10 sm:min-h-[420px] md:order-2 md:min-h-full">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ backgroundColor: item.accent, scale: reduceMotion ? 1 : [0.92, 1] }}
                  transition={{ duration: 0.7, ease: EASE }}
                  key={`ring-${item.id}`}
                  className="aspect-square w-[78%] max-w-[460px] rounded-full"
                  style={{ backgroundColor: item.accent }}
                />
              </div>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="aspect-square w-[92%] max-w-[540px] rounded-full border-2 border-dashed border-current opacity-20 motion-safe:animate-spin-slow" />
              </div>

              <div className="relative z-10 h-[280px] w-full max-w-[460px] sm:h-[380px] md:h-[420px]">
                {/* Ground shadow shrinks as the fries rise, so they read as floating */}
                <div aria-hidden="true" className="absolute inset-x-[18%] bottom-1 h-5 rounded-[50%] bg-brand-charred opacity-30 blur-md motion-safe:animate-fries-shadow" />
                {/* The float lives outside the slides, so it keeps running smoothly while products change */}
                <div className="absolute inset-0 motion-safe:animate-fries-float">
                  <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                      key={item.id}
                      custom={direction}
                      variants={productVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.8, ease: EASE }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        priority={index === 0}
                        sizes="(min-width: 768px) 460px, 90vw"
                        className="object-contain drop-shadow-[0_24px_24px_rgba(37,17,5,0.28)]"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Thumbnails + progress */}
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 px-6 pb-7 sm:gap-4 md:justify-start md:px-10 lg:px-14">
            {items.map((it, i) => {
              const active = i === index;
              return (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show ${it.name}`}
                  aria-current={active ? 'true' : undefined}
                  className="group relative grid h-14 w-14 place-items-center rounded-full bg-white/90 p-1.5 transition-transform hover:-translate-y-1 sm:h-16 sm:w-16"
                >
                  <span className="relative block h-full w-full">
                    <Image src={it.image} alt="" fill sizes="64px" className="object-contain" />
                  </span>
                  {active && (
                    <motion.span
                      layoutId="menu-thumb-ring"
                      className="absolute -inset-1.5 rounded-full border-[3px] border-current"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
            {autoOn && (
              <div className="ml-2 hidden h-1 w-28 overflow-hidden rounded-full sm:block" aria-hidden="true" style={{ backgroundColor: 'color-mix(in srgb, currentColor 20%, transparent)' }}>
                <motion.div
                  key={`${item.id}-${paused}`}
                  className="h-full origin-left rounded-full bg-current"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: paused ? 0 : 1 }}
                  transition={{ duration: paused ? 0.2 : AUTOPLAY_MS / 1000, ease: 'linear' }}
                />
              </div>
            )}

            {/* Auto / Click mode switch */}
            {items.length > 1 && (
              <div
                role="radiogroup"
                aria-label="Slide mode"
                className="flex w-full items-center justify-center rounded-full p-1 text-xs font-bold uppercase tracking-[0.12em] sm:ml-auto sm:w-auto"
                style={{ backgroundColor: 'color-mix(in srgb, currentColor 14%, transparent)' }}
              >
                {(['auto', 'click'] as const).map((m) => {
                  const selected = mode === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setMode(m)}
                      className="relative flex-1 rounded-full px-3.5 py-2 transition-colors sm:flex-none"
                      style={{ color: selected ? item.bg : undefined }}
                    >
                      {selected && (
                        <motion.span
                          layoutId="menu-mode-pill"
                          className="absolute inset-0 rounded-full bg-current"
                          style={{ backgroundColor: item.ink }}
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="relative flex items-center justify-center gap-1.5">
                        <span aria-hidden="true">{m === 'auto' ? '▶' : '☝'}</span>
                        {m === 'auto' ? 'Auto' : 'Click'}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>

        <div className="mt-5 text-center sm:hidden">
          <Button to="/menu" variant="outline" size="md">View all menu →</Button>
        </div>
      </div>
    </section>
  );
}
