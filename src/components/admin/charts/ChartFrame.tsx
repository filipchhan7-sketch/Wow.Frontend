'use client';

import type { ReactNode } from 'react';
import { ResponsiveContainer } from 'recharts';
import { useIsClient } from '@/features/admin/shell/useIsClient';
import { Skeleton } from '@/components/admin/ui/primitives';

/** Renders charts only after mount (Recharts needs the DOM) and shows a skeleton meanwhile. */
export function ChartFrame({ height, children }: { height: number; children: ReactNode }) {
  const mounted = useIsClient();
  return (
    <div style={{ height }} className="w-full min-w-0">
      {mounted ? <ResponsiveContainer width="100%" height="100%">{children as React.ReactElement}</ResponsiveContainer> : <Skeleton className="h-full w-full" />}
    </div>
  );
}

export const CHART_TOOLTIP_STYLE = {
  borderRadius: 12, border: '1px solid rgba(37,17,5,.1)', boxShadow: '0 10px 30px -12px rgba(37,17,5,.25)', fontSize: 12, padding: '8px 12px',
} as const;
export const AXIS_TICK = { fontSize: 11, fill: 'rgba(37,17,5,.55)' } as const;
