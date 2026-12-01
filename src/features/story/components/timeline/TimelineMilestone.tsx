'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Star, Store, type LucideIcon } from 'lucide-react';
import type { MilestoneIcon, StoreMilestone } from '@/features/story/data/timeline-data';

const ICONS: Record<MilestoneIcon, LucideIcon> = { store: Store, pin: MapPin, star: Star };
const EASE = [0.22, 1, 0.36, 1] as const;

interface MarkerProps {
  icon?: MilestoneIcon;
  index: number;
  show: boolean;
  delay: number;
}

// Timeline point on the line with a gently floating store icon on top of it.
export function TimelineMarker({ icon = 'store', index, show, delay }: MarkerProps) {
  const reduce = useReducedMotion();
  const Icon = ICONS[icon];

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.3 }}
      animate={show ? { opacity: 1, scale: 1 } : undefined}
      transition={{ delay: reduce ? 0 : delay, type: 'spring', stiffness: 260, damping: 18 }}
      className="relative grid h-14 w-14 place-items-center"
    >
      <span className="absolute inset-0 rounded-full bg-brand-yellow/25 transition duration-300 group-hover:scale-125 group-hover:bg-brand-yellow/50" />
      <motion.span
        animate={reduce ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
        className="relative"
      >
        <span className="grid h-11 w-11 place-items-center rounded-full border-[3px] border-brand-tile bg-brand-red text-brand-tile shadow-card transition duration-300 group-hover:scale-110 group-hover:bg-brand-yellow group-hover:text-brand-choc">
          <Icon className="h-5 w-5" />
        </span>
      </motion.span>
    </motion.div>
  );
}

interface CardProps {
  milestone: StoreMilestone;
  show: boolean;
  delay: number;
}

export default function TimelineMilestone({ milestone, show, delay }: CardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ delay: reduce ? 0 : delay + 0.12, duration: reduce ? 0 : 0.55, ease: EASE }}
      className="pointer-events-auto w-full"
    >
      <div className="overflow-hidden rounded-3xl border border-brand-choc/5 bg-brand-tile p-2.5 shadow-card transition duration-300 group-hover:-translate-y-1 group-hover:border-brand-yellow">
        <div className="relative h-40 overflow-hidden rounded-2xl bg-brand-soft/60 md:h-28 lg:h-40">
          <Image
            src={milestone.image}
            alt={milestone.storeName}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 260px, 85vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </div>
        <div className="px-2 pb-2 pt-3 text-center">
          <p className="font-display text-sm font-bold text-brand-red">
            Opened {milestone.year || '—'}
          </p>
          <h3 className="mt-1.5 flex items-start justify-center gap-1.5 text-base font-bold uppercase leading-snug">
            <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
            {milestone.location}
          </h3>
        </div>
      </div>
    </motion.article>
  );
}
