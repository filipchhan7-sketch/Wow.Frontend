// DEMO analytics series for charts (sample numbers only).
export type Period = 'monthly' | 'quarterly' | 'yearly';

export interface GrowthPoint {
  label: string; totalInvestors: number; newApplications: number;
  approved: number; pending: number; rejected: number;
}

const MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
const NEW = [6, 8, 7, 11, 13, 12, 16, 18, 17, 21, 24, 27];
const APPROVED = [2, 3, 3, 5, 6, 6, 8, 9, 9, 11, 13, 14];
const REJECTED = [1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5];

function build(labels: string[], n: number[], a: number[], r: number[], start: number): GrowthPoint[] {
  let total = start;
  return labels.map((label, i) => {
    total += a[i] + Math.round(n[i] * 0.25);
    return { label, totalInvestors: total, newApplications: n[i], approved: a[i], rejected: r[i], pending: Math.max(0, n[i] - a[i] - r[i]) };
  });
}

const sum = (arr: number[], from: number, to: number) => arr.slice(from, to).reduce((s, v) => s + v, 0);
const quarter = (arr: number[]) => [0, 3, 6, 9].map((s) => sum(arr, s, s + 3));

export const GROWTH: Record<Period, GrowthPoint[]> = {
  monthly: build(MONTHS, NEW, APPROVED, REJECTED, 20),
  quarterly: build(['Q1', 'Q2', 'Q3', 'Q4'], quarter(NEW), quarter(APPROVED), quarter(REJECTED), 20),
  yearly: build(['2022', '2023', '2024', '2025', '2026'], [24, 58, 96, 140, 180], [9, 22, 40, 62, 82], [4, 9, 15, 20, 26], 6),
};

export const MINI_SERIES = {
  products: [8, 9, 9, 10, 11, 11, 12],
  investors: [10, 14, 15, 19, 23, 26, 28],
  applications: [14, 18, 17, 24, 27, 30, 32],
  pending: [9, 8, 10, 9, 11, 10, 9],
  approved: [2, 3, 3, 4, 6, 7, 8],
  stores: [1, 1, 2, 2, 3, 3, 4],
  events: [1, 2, 2, 3, 4, 4, 5],
  inquiries: [80, 95, 102, 110, 126, 139, 148],
};
