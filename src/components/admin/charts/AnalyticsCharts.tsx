'use client';

import { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, Tooltip, XAxis, YAxis } from 'recharts';
import { AXIS_TICK, CHART_TOOLTIP_STYLE, ChartFrame } from '@/components/admin/charts/ChartFrame';
import { Card, CardHeader } from '@/components/admin/ui/primitives';
import { Segmented } from '@/components/admin/ui/form';
import { GROWTH, type GrowthPoint, type Period } from '@/features/admin/mock/analytics';
import { APPLICATION_STATUSES, STATUS_COLORS } from '@/features/admin/lib/constants';
import { pct } from '@/features/admin/lib/utils';
import type { Application, ApplicationStatus, Investor } from '@/features/admin/types/models';

const PERIODS = [{ value: 'monthly', label: 'Monthly' }, { value: 'quarterly', label: 'Quarterly' }, { value: 'yearly', label: 'Yearly' }] as const;

export const GROWTH_SERIES: Array<{ key: keyof GrowthPoint; name: string; color: string; dash?: string; width?: number }> = [
  { key: 'totalInvestors', name: 'Total investors', color: '#F7AC00', width: 3 },
  { key: 'newApplications', name: 'New applications', color: '#392316' },
  { key: 'approved', name: 'Approved', color: '#16A34A' },
  { key: 'pending', name: 'Pending', color: '#D49400', dash: '5 4' },
  { key: 'rejected', name: 'Rejected', color: '#920920' },
];

export function GrowthChart({ data, height = 320 }: { data: GrowthPoint[]; height?: number }) {
  return (
    <ChartFrame height={height}>
      <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -12 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(37,17,5,.08)" vertical={false} />
        <XAxis dataKey="label" tick={AXIS_TICK} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS_TICK} axisLine={false} tickLine={false} width={44} />
        <Tooltip contentStyle={CHART_TOOLTIP_STYLE} cursor={{ stroke: 'rgba(37,17,5,.15)' }} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
        {GROWTH_SERIES.map((s) => (
          <Line key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={s.width ?? 2} strokeDasharray={s.dash} dot={false} activeDot={{ r: 5 }} animationDuration={600} />
        ))}
      </LineChart>
    </ChartFrame>
  );
}

export function GrowthAnalytics() {
  const [period, setPeriod] = useState<Period>('monthly');
  return (
    <Card>
      <CardHeader title="Franchise & investor growth" subtitle="Investors and application pipeline over time (demo data)"
        action={<Segmented label="Time period" value={period} onChange={setPeriod} options={PERIODS} />} />
      <GrowthChart data={GROWTH[period]} />
    </Card>
  );
}

export interface CountryRow { country: string; investors: number; applications: number; share: number }
export function countryDistribution(investors: Investor[], applications: Application[], limit = 6): CountryRow[] {
  const map = new Map<string, CountryRow>();
  const row = (c: string) => { if (!map.has(c)) map.set(c, { country: c, investors: 0, applications: 0, share: 0 }); return map.get(c)!; };
  investors.forEach((i) => { row(i.country).investors += 1; });
  applications.forEach((a) => { row(a.country).applications += 1; });
  const rows = [...map.values()].sort((a, b) => b.investors - a.investors).slice(0, limit);
  const total = investors.length;
  return rows.map((r) => ({ ...r, share: pct(r.investors, total) }));
}

export function CountryDistribution({ investors, applications }: { investors: Investor[]; applications: Application[] }) {
  const rows = useMemo(() => countryDistribution(investors, applications), [investors, applications]);
  return (
    <Card>
      <CardHeader title="Investor distribution" subtitle="Interested investors by country" />
      <ChartFrame height={rows.length * 36 + 12}>
        <BarChart data={rows} layout="vertical" margin={{ top: 0, right: 12, bottom: 0, left: 0 }} barSize={16}>
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="country" width={84} tick={AXIS_TICK} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={CHART_TOOLTIP_STYLE} cursor={{ fill: 'rgba(247,172,0,.12)' }} />
          <Bar dataKey="investors" name="Investors" fill="#F7AC00" radius={[0, 8, 8, 0]} animationDuration={600} />
        </BarChart>
      </ChartFrame>
      <table className="mt-3 w-full text-xs">
        <thead className="text-brand-choc/50"><tr><th className="py-1 text-left font-medium">Country</th><th className="py-1 text-right font-medium">Investors</th><th className="py-1 text-right font-medium">Applications</th><th className="py-1 text-right font-medium">Share</th></tr></thead>
        <tbody className="divide-y divide-brand-choc/8">
          {rows.map((r) => (
            <tr key={r.country}><td className="py-1.5 font-semibold">{r.country}</td><td className="py-1.5 text-right">{r.investors}</td><td className="py-1.5 text-right">{r.applications}</td><td className="py-1.5 text-right">{r.share}%</td></tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

export function StatusDonut({ applications }: { applications: Application[] }) {
  const data = useMemo(() => APPLICATION_STATUSES.map((s: ApplicationStatus) => ({ name: s, value: applications.filter((a) => a.status === s).length })), [applications]);
  return (
    <Card>
      <CardHeader title="Application status" subtitle="Share of all franchise applications" />
      <div className="relative">
        <ChartFrame height={220}>
          <PieChart>
            <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={68} outerRadius={96} paddingAngle={3} cornerRadius={6} stroke="none" animationDuration={600}>
              {data.map((d) => <Cell key={d.name} fill={STATUS_COLORS[d.name]} />)}
            </Pie>
          </PieChart>
        </ChartFrame>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-3xl font-bold">{applications.length}</span>
          <span className="text-xs text-brand-choc/55">Applications</span>
        </div>
      </div>
      <ul className="mt-2 grid grid-cols-2 gap-2 text-xs">
        {data.map((d) => (
          <li key={d.name} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: STATUS_COLORS[d.name] }} />{d.name}<span className="ml-auto font-semibold">{d.value} · {pct(d.value, applications.length)}%</span></li>
        ))}
      </ul>
    </Card>
  );
}
