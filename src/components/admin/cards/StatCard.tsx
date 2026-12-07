'use client';

import { useEffect } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Card } from '@/components/admin/ui/primitives';
import { Sparkline } from '@/components/admin/charts/Sparkline';
import { cn } from '@/features/admin/lib/utils';

interface Props { title: string; value: number | string; icon: LucideIcon; series: number[]; color?: string; invertGood?: boolean; id: string; glass?: boolean }

/** Number that counts up from 0 on mount and eases to each new value. */
function CountUp({ value }: { value: number }) {
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => Math.round(v).toString());
  useEffect(() => {
    const controls = animate(mv, value, { duration: 1.1, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [mv, value]);
  return <motion.span>{text}</motion.span>;
}

/** KPI tile: icon, big number, change vs previous period (from the demo series) and a sparkline. */
export function StatCard({ title, value, icon: Icon, series, color = '#F7AC00', invertGood, id, glass }: Props) {
  const prev = series[series.length - 2] ?? 0;
  const last = series[series.length - 1] ?? 0;
  const change = prev === 0 ? 0 : Math.round(((last - prev) / prev) * 1000) / 10;
  const up = change >= 0;
  const good = invertGood ? !up : up;
  return (
    <Card hover glass={glass} className="group !p-5 hover:shadow-[0_28px_50px_-22px_rgb(var(--brand-dark)/.45)]">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-brand-choc/60">{title}</p>
          <p className="mt-1 font-display text-3xl font-bold leading-none">{typeof value === 'number' ? <CountUp value={value} /> : value}</p>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/80 bg-gradient-to-b from-[#FFE08A] to-brand-yellow text-brand-choc shadow-[inset_0_1.5px_0_rgb(255_255_255/.9),0_8px_16px_-6px_rgb(247_172_0/.7)] transition duration-300 group-hover:rotate-6 group-hover:scale-110"><Icon className="h-5 w-5" /></span>
      </div>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className={cn('flex items-center gap-1 whitespace-nowrap text-xs font-semibold', good ? 'text-green-700' : 'text-brand-red')}>
          {up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}{Math.abs(change)}%
          <span className="font-normal text-brand-choc/50">vs last period</span>
        </p>
        <div className="w-16 shrink"><Sparkline data={series} color={color} id={id} /></div>
      </div>
    </Card>
  );
}
