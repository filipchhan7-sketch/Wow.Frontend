import { GROWTH, type Period } from '@/features/admin/mock/analytics';
import { PRODUCT_CATEGORIES } from '@/features/admin/lib/constants';
import { formatDate, formatPrice } from '@/features/admin/lib/utils';
import type { Application, EventItem, Investor, Product, Store } from '@/features/admin/types/models';

export type ReportKind = 'investors' | 'applications' | 'products' | 'stores' | 'events';
export type Row = Record<string, string | number>;
export interface SeriesDef { key: string; name: string; color: string }
export interface Report {
  summary: Array<{ label: string; value: string | number }>;
  chart: { type: 'line' | 'bar'; xKey: string; data: Row[]; series: SeriesDef[]; stacked?: boolean };
  rows: Row[];
}
export interface ReportInput { investors: Investor[]; applications: Application[]; products: Product[]; stores: Store[]; events: EventItem[] }

export const REPORT_TABS: Array<{ value: ReportKind; label: string }> = [
  { value: 'investors', label: 'Investor Growth' }, { value: 'applications', label: 'Franchise Applications' },
  { value: 'products', label: 'Products' }, { value: 'stores', label: 'Stores' }, { value: 'events', label: 'Events' },
];

const count = <T,>(items: T[], key: (t: T) => string): Row[] => {
  const m = new Map<string, number>();
  items.forEach((i) => m.set(key(i), (m.get(key(i)) ?? 0) + 1));
  return [...m.entries()].map(([name, total]) => ({ name, total }));
};

export function buildReport(kind: ReportKind, input: ReportInput, period: Period, points: number): Report {
  const growth = GROWTH[period].slice(-points);
  const sum = (k: 'newApplications' | 'approved' | 'pending' | 'rejected') => growth.reduce((s, g) => s + g[k], 0);
  const lastTotal = growth[growth.length - 1]?.totalInvestors ?? 0;

  switch (kind) {
    case 'investors':
      return {
        summary: [{ label: 'Total investors', value: lastTotal }, { label: 'New in range', value: growth.reduce((s, g) => s + Math.round(g.newApplications * 0.25), 0) }, { label: 'Investors in database', value: input.investors.length }],
        chart: { type: 'line', xKey: 'period', data: growth.map((g) => ({ period: g.label, 'Total investors': g.totalInvestors, 'New applications': g.newApplications })), series: [{ key: 'Total investors', name: 'Total investors', color: '#F7AC00' }, { key: 'New applications', name: 'New applications', color: '#392316' }] },
        rows: growth.map((g) => ({ Period: g.label, 'Total investors': g.totalInvestors, 'New applications': g.newApplications })),
      };
    case 'applications':
      return {
        summary: [{ label: 'Applications in range', value: sum('newApplications') }, { label: 'Approved', value: sum('approved') }, { label: 'Pending', value: sum('pending') }, { label: 'Rejected', value: sum('rejected') }],
        chart: { type: 'bar', stacked: true, xKey: 'period', data: growth.map((g) => ({ period: g.label, Approved: g.approved, Pending: g.pending, Rejected: g.rejected })), series: [{ key: 'Approved', name: 'Approved', color: '#16A34A' }, { key: 'Pending', name: 'Pending', color: '#D49400' }, { key: 'Rejected', name: 'Rejected', color: '#920920' }] },
        rows: growth.map((g) => ({ Period: g.label, New: g.newApplications, Approved: g.approved, Pending: g.pending, Rejected: g.rejected })),
      };
    case 'products': {
      const cats = PRODUCT_CATEGORIES.map((c) => ({ name: c, Products: input.products.filter((p) => p.category === c).length }));
      return {
        summary: [{ label: 'Total products', value: input.products.length }, { label: 'Available', value: input.products.filter((p) => p.available).length }, { label: 'Featured', value: input.products.filter((p) => p.featured).length }, { label: 'Avg. price', value: formatPrice(input.products.reduce((s, p) => s + p.price, 0) / Math.max(1, input.products.length)) }],
        chart: { type: 'bar', xKey: 'name', data: cats, series: [{ key: 'Products', name: 'Products', color: '#F7AC00' }] },
        rows: input.products.map((p) => ({ Product: p.name, Category: p.category, Price: p.price.toFixed(2), Available: p.available ? 'Yes' : 'No', Featured: p.featured ? 'Yes' : 'No', Updated: formatDate(p.updatedAt) })),
      };
    }
    case 'stores': {
      const byCity = count(input.stores, (s) => s.city).map((r) => ({ name: r.name, Stores: r.total }));
      return {
        summary: [{ label: 'Total stores', value: input.stores.length }, { label: 'Active', value: input.stores.filter((s) => s.status === 'Active').length }, { label: 'Inactive', value: input.stores.filter((s) => s.status === 'Inactive').length }, { label: 'Cities', value: byCity.length }],
        chart: { type: 'bar', xKey: 'name', data: byCity, series: [{ key: 'Stores', name: 'Stores', color: '#920920' }] },
        rows: input.stores.map((s) => ({ Store: s.name, City: s.city, Country: s.country, Status: s.status, Phone: s.phone, Hours: s.hours })),
      };
    }
    case 'events': {
      const byMonth = count([...input.events].sort((a, b) => a.date.localeCompare(b.date)), (e) => e.date.slice(0, 7)).map((r) => ({ name: r.name, Events: r.total }));
      return {
        summary: [{ label: 'Total events', value: input.events.length }, { label: 'Published', value: input.events.filter((e) => e.status === 'Published').length }, { label: 'Drafts', value: input.events.filter((e) => e.status === 'Draft').length }],
        chart: { type: 'bar', xKey: 'name', data: byMonth, series: [{ key: 'Events', name: 'Events', color: '#392316' }] },
        rows: input.events.map((e) => ({ Event: e.title, Date: formatDate(e.date), Location: e.location, Status: e.status })),
      };
    }
  }
}
