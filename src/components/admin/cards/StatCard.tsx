'use client';

import type { LucideIcon } from 'lucide-react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Card } from '@/components/admin/ui/primitives';
import { Sparkline } from '@/components/admin/charts/Sparkline';
import { cn } from '@/features/admin/lib/utils';

interface Props { title: string; value: number | string; icon: LucideIcon; series: number[]; color?: string; invertGood?: boolean; id: string }

/** KPI tile: icon, big number, change vs previous period (from the demo series) and a sparkline. */
export function StatCard({ title, value, icon: Icon, series, color = '#F7AC00', invertGood, id }: Props) {
  const prev = series[series.length - 2] ?? 0;
  const last = series[series.length - 1] ?? 0;
  const change = prev === 0 ? 0 : Math.round(((last - prev) / prev) * 1000) / 10;
  const up = change >= 0;
  const good = invertGood ? !up : up;
  return (
    <Card hover className="!p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-brand-choc/60">{title}</p>
          <p className="mt-1 font-display text-3xl font-bold leading-none">{value}</p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-yellow/25"><Icon className="h-5 w-5" /></span>
      </div>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className={cn('flex items-center gap-1 text-xs font-semibold', good ? 'text-green-700' : 'text-brand-red')}>
          {up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}{Math.abs(change)}%
          <span className="font-normal text-brand-choc/50">vs last period</span>
        </p>
        <div className="w-20 shrink-0"><Sparkline data={series} color={color} id={id} /></div>
      </div>
    </Card>
  );
}
