'use client';

import { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';
import { Download } from 'lucide-react';
import { AXIS_TICK, CHART_TOOLTIP_STYLE, ChartFrame } from '@/components/admin/charts/ChartFrame';
import { Btn, Card, CardHeader, MiniStat, PageHeader } from '@/components/admin/ui/primitives';
import { FilterSelect, Segmented } from '@/components/admin/ui/form';
import { DataTable, type Column } from '@/components/admin/ui/DataTable';
import { useToast } from '@/components/admin/ui/toast';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import type { Period } from '@/features/admin/mock/analytics';
import { downloadCsv } from '@/features/admin/lib/utils';
import { buildReport, REPORT_TABS, type ReportKind, type Row } from '@/features/admin/reports/reportData';

const RANGES: Record<'monthly' | 'yearly', string[]> = { monthly: ['Last 3 months', 'Last 6 months', 'Last 12 months'], yearly: ['Last 3 years', 'Last 5 years'] };
const POINTS: Record<string, number> = { 'Last 3 months': 3, 'Last 6 months': 6, 'Last 12 months': 12, 'Last 3 years': 3, 'Last 5 years': 5 };

export default function ReportsPage() {
  const store = useAdminStore();
  const toast = useToast();
  const [kind, setKind] = useState<ReportKind>('investors');
  const [mode, setMode] = useState<'monthly' | 'yearly'>('monthly');
  const [range, setRange] = useState('Last 12 months');

  const changeMode = (m: 'monthly' | 'yearly') => { setMode(m); setRange(m === 'monthly' ? 'Last 12 months' : 'Last 5 years'); };
  const period: Period = mode;
  const report = useMemo(() => buildReport(kind, store, period, POINTS[range] ?? 12), [kind, store, period, range]);

  const columns: Column<Row>[] = useMemo(() => Object.keys(report.rows[0] ?? {}).map((k) => ({ key: k, header: k, render: (r: Row) => r[k], sortValue: (r: Row) => r[k] })), [report.rows]);
  const label = REPORT_TABS.find((t) => t.value === kind)?.label ?? '';
  const timeBased = kind === 'investors' || kind === 'applications';
  const exportCsv = () => { downloadCsv(`wow-potato-${kind}-report-sample.csv`, report.rows); toast.success('Sample CSV exported.'); };

  const { chart } = report;
  const axes = (<>
    <CartesianGrid strokeDasharray="3 3" stroke="rgba(37,17,5,.08)" vertical={false} />
    <XAxis dataKey={chart.xKey} tick={AXIS_TICK} axisLine={false} tickLine={false} />
    <YAxis tick={AXIS_TICK} axisLine={false} tickLine={false} width={40} allowDecimals={false} />
    <Tooltip contentStyle={CHART_TOOLTIP_STYLE} cursor={{ fill: 'rgba(247,172,0,.12)' }} />
    <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
  </>);

  return (
    <div>
      <PageHeader title="Reports & Analytics" description="Sample reports built from demo data." actions={<Btn variant="primary" icon={<Download className="h-4 w-4" />} onClick={exportCsv}>Export CSV</Btn>} />
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="max-w-full overflow-x-auto"><Segmented label="Report type" value={kind} onChange={setKind} options={REPORT_TABS} /></div>
        {timeBased && (
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <Segmented label="Interval" value={mode} onChange={changeMode} options={[{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly' }]} />
            <FilterSelect label="Date range" value={range} onChange={setRange} options={RANGES[mode]} />
          </div>
        )}
      </div>
      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">{report.summary.map((s) => <MiniStat key={s.label} label={s.label} value={s.value} />)}</div>
      <Card className="mb-5">
        <CardHeader title={`${label} report`} subtitle="Demo data" />
        <ChartFrame height={300}>
          {chart.type === 'line' ? (
            <LineChart data={chart.data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>{axes}
              {chart.series.map((s) => <Line key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />)}
            </LineChart>
          ) : (
            <BarChart data={chart.data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>{axes}
              {chart.series.map((s) => <Bar key={s.key} dataKey={s.key} name={s.name} fill={s.color} stackId={chart.stacked ? 'a' : undefined} radius={chart.stacked ? 0 : [6, 6, 0, 0]} maxBarSize={44} />)}
            </BarChart>
          )}
        </ChartFrame>
      </Card>
      <DataTable rows={report.rows} columns={columns} rowKey={(r) => JSON.stringify(r)} pageSize={8} empty={{ title: 'No data for this report' }} />
    </div>
  );
}
