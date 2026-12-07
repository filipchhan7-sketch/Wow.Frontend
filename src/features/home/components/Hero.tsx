'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { HandCoins } from 'lucide-react';
import Button, { FranchiseCTA } from '@/components/ui/Button';

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-white pb-10 pt-28 sm:pt-36 lg:min-h-[620px] lg:pb-16">
      {/* Golden fries artwork: right side, kept clear of the headline and actions */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 mx-4 mt-8 h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:right-0 lg:top-28 lg:mx-0 lg:mt-0 lg:h-auto lg:w-[50%]"
      >
        {/* 1) flies in from the right, overshoots and settles (the section clips it, so the title is never touched) */}
        <motion.div
          className="h-full w-full"
          initial={reduceMotion ? false : { opacity: 0, x: 640, y: 40, rotate: 10 }}
          animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 85, damping: 11, mass: 1, opacity: { duration: 0.2 } }}
        >
          {/* 2) once landed, flexes left to right like a shake */}
          <motion.div
            className="h-full w-full"
            animate={reduceMotion ? undefined : { x: [0, -14, 14, -9, 9, -4, 0], rotate: [0, -2.5, 2.5, -1.8, 1.8, -0.8, 0] }}
            transition={{ duration: 1, delay: 1, ease: 'easeInOut' }}
          >
            {/* 3) then a gentle float + glass shine */}
            <div className="relative h-full w-full motion-safe:animate-fries-float motion-safe:[animation-delay:2s]">
              <Image
                src="/images/optimized/longest-fries.webp"
                alt=""
                width={1076}
                height={945}
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-full w-full object-contain"
              />
              {!reduceMotion && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage: 'linear-gradient(105deg, transparent 44%, rgba(255,255,255,.09) 48%, rgba(255,255,255,.36) 50%, rgba(255,255,255,.09) 52%, transparent 56%)',
                    backgroundSize: '250% 100%',
                    backgroundPosition: '150% 50%',
                    maskImage: 'url("/images/optimized/longest-fries.webp")',
                    WebkitMaskImage: 'url("/images/optimized/longest-fries.webp")',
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
      </div>

      {/* TEXT: stays in the left half */}
      <div className="container-x relative z-10 lg:absolute lg:inset-x-0 lg:top-28 lg:bottom-0 lg:flex lg:items-center">
        <div className="min-w-0 lg:w-1/2">
          <span className="chip bg-brand-yellow px-4 py-2 text-sm font-bold text-brand-choc motion-safe:animate-rise-in sm:text-base">
            <span aria-hidden="true">🇰🇭</span> Proudly from Cambodia
          </span>

          <h1
            className="mt-5 font-display font-extrabold leading-[1.04] text-brand-choc"
            style={{ fontSize: 'clamp(1.9rem, 3.3vw, 3.2rem)' }}
          >
            <span className="block motion-safe:animate-rise-in motion-safe:[animation-delay:60ms] lg:whitespace-nowrap">THE LONGEST FRIES.</span>
            <span className="block text-brand-red motion-safe:animate-rise-in motion-safe:[animation-delay:120ms] lg:whitespace-nowrap">THE BIGGEST SMILES.</span>
          </h1>

          <p className="mt-5 max-w-md text-base font-medium leading-relaxed text-brand-choc/80 motion-safe:animate-rise-in motion-safe:[animation-delay:180ms] sm:text-lg">
            More Than Fries. It&apos;s a WOW Experience.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 motion-safe:animate-rise-in motion-safe:[animation-delay:240ms]">
            <FranchiseCTA
              location="hero"
              size="md"
              className="group"
              icon={
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.45, type: 'spring', stiffness: 320, damping: 16 }}
                  className="-my-1 -ml-2 inline-flex shrink-0"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-yellow text-brand-red transition-transform duration-300 motion-safe:group-hover:-rotate-12 motion-safe:group-hover:scale-110">
                    <HandCoins className="h-5 w-5" strokeWidth={2.25} />
                  </span>
                </motion.span>
              }
            />
            <Button to="/menu" variant="outline" size="md">
              Explore the menu <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
