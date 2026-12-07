'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';
import SectionTitle from '@/components/ui/SectionTitle';
import TimelinePath, { type Point } from './TimelinePath';
import TimelineMilestone, { TimelineMarker } from './TimelineMilestone';
import { STORE_MILESTONES, type StoreMilestone } from '@/features/story/data/timeline-data';

// Desktop/tablet geometry (px). A wavy curve with all cards hanging below it.
const CARD_SPACE = 310; // room reserved for a card
const GAP = 52; // marker centre → card edge
const WAVE = 64; // vertical distance between a crest and a trough
const EDGE = 20; // inset so the glow and arrowhead are never clipped
const TOP = 32; // space above the highest marker centre
// All cards sit below the curve so the whole timeline fits in one viewport.
const STAGE_HEIGHT = TOP + WAVE + GAP + CARD_SPACE;
const MIN_COLUMN = 220; // beyond this the timeline scrolls sideways instead of squeezing cards
const DRAW_SECONDS = 2;

function HorizontalTimeline({ milestones }: { milestones: StoreMilestone[] }) {
  const stage = useRef<HTMLOListElement>(null);
  const inView = useInView(stage, { once: true, amount: 0.35 });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const node = stage.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const count = milestones.length;
  const crest = TOP;
  const trough = crest + WAVE;
  const lead = crest + WAVE / 2; // line enters/leaves at mid-height, clear of the cards
  const isAbove = (i: number) => i % 2 === 0;
  const markerY = (i: number) => (isAbove(i) ? crest : trough);
  const points: Point[] = [
    { x: EDGE, y: lead },
    ...milestones.map((_, i) => ({ x: ((i + 0.5) / count) * width, y: markerY(i) })),
    { x: width - EDGE, y: lead },
  ];

  return (
    <div className="hidden overflow-x-auto md:block">
      <ol ref={stage} className="relative" style={{ height: STAGE_HEIGHT, minWidth: count * MIN_COLUMN }}>
        {width > 0 && <TimelinePath points={points} width={width} height={STAGE_HEIGHT} draw={inView} duration={DRAW_SECONDS} />}
        {milestones.map((m, i) => {
          const delay = ((i + 0.5) / count) * DRAW_SECONDS;
          return (
            <li key={m.id} className="group pointer-events-none absolute inset-y-0" style={{ left: `${(i / count) * 100}%`, width: `${100 / count}%` }}>
              <div className="pointer-events-auto absolute left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ top: markerY(i) }}>
                <TimelineMarker icon={m.icon} index={i} show={inView} delay={delay} />
              </div>
              <div
                className="absolute left-1/2 w-full max-w-sm -translate-x-1/2 px-2 lg:px-3"
                style={{ top: markerY(i) + GAP }}
              >
                <TimelineMilestone milestone={m} show={inView} delay={delay} />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function VerticalItem({ milestone, index }: { milestone: StoreMilestone; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <li ref={ref} className="group relative pl-[4.25rem]">
      <div className="absolute left-0 top-4">
        <TimelineMarker icon={milestone.icon} index={index} show={inView} delay={0} />
      </div>
      <TimelineMilestone milestone={milestone} show={inView} delay={0} />
    </li>
  );
}

function VerticalTimeline({ milestones }: { milestones: StoreMilestone[] }) {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <div ref={list} className="relative mx-auto max-w-md md:hidden">
      <span aria-hidden="true" className="absolute bottom-0 left-[25px] top-0 w-1.5 rounded-full bg-brand-potato/50" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY }}
        className="absolute bottom-0 left-[25px] top-0 w-1.5 origin-top rounded-full bg-gradient-to-b from-brand-scarlet via-brand-yellow to-brand-orange"
      />
      <ol className="relative space-y-8 py-2">
        {milestones.map((m, i) => <VerticalItem key={m.id} milestone={m} index={i} />)}
      </ol>
    </div>
  );
}

interface OurJourneyTimelineProps {
  milestones?: StoreMilestone[];
}

export default function OurJourneyTimeline({ milestones = STORE_MILESTONES }: OurJourneyTimelineProps) {
  return (
    <section className="section overflow-hidden">
      <div className="container-x">
        <SectionTitle eyebrow="Our journey" title="FROM CAMBODIA TO THE WORLD" />
        <div className="mt-12 md:mt-16">
          <HorizontalTimeline milestones={milestones} />
          <VerticalTimeline milestones={milestones} />
        </div>
      </div>
    </section>
  );
}
