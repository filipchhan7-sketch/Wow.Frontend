'use client';

import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface Point {
  x: number;
  y: number;
}

interface TimelinePathProps {
  points: Point[];
  width: number;
  height: number;
  draw: boolean;
  duration: number;
}

// Smooth S-curve through every point: each segment leaves and arrives horizontally.
function buildPath(points: Point[]) {
  return points.reduce((d, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const mid = (points[i - 1].x + p.x) / 2;
    return `${d} C ${mid} ${points[i - 1].y}, ${mid} ${p.y}, ${p.x} ${p.y}`;
  }, '');
}

export default function TimelinePath({ points, width, height, draw, duration }: TimelinePathProps) {
  const gradientId = useId();
  const reduce = useReducedMotion();
  const d = buildPath(points);
  const start = points[0];
  const end = points[points.length - 1];
  const ex = end.x + 6;

  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0" width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      <defs>
        <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={width} y2="0">
          <stop offset="0%" style={{ stopColor: 'rgb(var(--brand-scarlet))' }} />
          <stop offset="55%" style={{ stopColor: 'rgb(var(--brand-yellow))' }} />
          <stop offset="100%" style={{ stopColor: 'rgb(var(--brand-brown-yellow))' }} />
        </linearGradient>
      </defs>
      {/* Faint dashed guide, visible before the gradient line is drawn over it. */}
      <path d={d} className="stroke-brand-potato" strokeWidth={2} strokeDasharray="2 10" strokeLinecap="round" />
      {[{ strokeWidth: 22, opacity: 0.14 }, { strokeWidth: 7, opacity: 1 }].map((layer) => (
        <motion.path
          key={layer.strokeWidth}
          d={d}
          stroke={`url(#${gradientId})`}
          strokeWidth={layer.strokeWidth}
          strokeLinecap="round"
          // pathLength={1} normalises the length, so a dash offset of 1 → 0 draws the line at any width.
          pathLength={1}
          strokeDasharray="1 1"
          initial={{ strokeDashoffset: 1, opacity: 0 }}
          animate={draw ? { strokeDashoffset: 0, opacity: layer.opacity } : undefined}
          transition={{ strokeDashoffset: { duration: reduce ? 0 : duration, ease: 'easeInOut' }, opacity: { duration: 0.2 } }}
        />
      ))}
      {/* Start dot and arrowhead: the journey begins here and keeps going. */}
      <motion.circle
        cx={start.x}
        cy={start.y}
        r={9}
        style={{ fill: 'rgb(var(--brand-scarlet))' }}
        initial={{ opacity: 0, scale: 0 }}
        animate={draw ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 0.3 }}
      />
      <motion.path
        d={`M ${ex - 16} ${end.y - 12} L ${ex} ${end.y} L ${ex - 16} ${end.y + 12}`}
        style={{ stroke: 'rgb(var(--brand-brown-yellow))' }}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ opacity: 0 }}
        animate={draw ? { opacity: 1 } : undefined}
        transition={{ delay: reduce ? 0 : duration, duration: 0.3 }}
      />
    </svg>
  );
}
