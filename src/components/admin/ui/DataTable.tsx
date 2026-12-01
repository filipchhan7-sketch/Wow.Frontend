'use client';

import { useMemo, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/features/admin/lib/utils';
import { EmptyState } from '@/components/admin/ui/primitives';

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  /** Provide to make the column sortable. */
  sortValue?: (row: T) => string | number;
  className?: string;
}

interface Props<T> {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  pageSize?: number;
  empty?: { title: string; hint?: string };
  defaultSort?: { key: string; dir: 'asc' | 'desc' };
}

export function DataTable<T>({ rows, columns, rowKey, pageSize = 8, empty, defaultSort }: Props<T>) {
  const [sort, setSort] = useState(defaultSort ?? null);
  const [requestedPage, setPage] = useState(1);

  const sorted = useMemo(() => {
    const col = columns.find((c) => c.key === sort?.key);
    if (!sort || !col?.sortValue) return rows;
    const get = col.sortValue;
    const dir = sort.dir === 'asc' ? 1 : -1;
    return [...rows].sort((a, b) => {
      const x = get(a); const y = get(b);
      return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) * dir;
    });
  }, [rows, columns, sort]);

  const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const page = Math.min(requestedPage, pages);
  const visible = sorted.slice((page - 1) * pageSize, page * pageSize);

  const toggleSort = (key: string) =>
    setSort((s) => (s?.key === key ? (s.dir === 'asc' ? { key, dir: 'desc' } : null) : { key, dir: 'asc' }));

  return (
    <div>
      <div className="overflow-x-auto rounded-2xl border border-brand-choc/10 bg-white">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-brand-choc/10 bg-brand-choc/[.03] text-xs uppercase tracking-wide text-brand-choc/55">
            <tr>
              {columns.map((c) => {
                const active = sort?.key === c.key;
                return (
                  <th key={c.key} scope="col" aria-sort={active ? (sort?.dir === 'asc' ? 'ascending' : 'descending') : undefined} className={cn('whitespace-nowrap px-4 py-3 font-semibold', c.className)}>
                    {c.sortValue ? (
                      <button type="button" onClick={() => toggleSort(c.key)} className="inline-flex items-center gap-1 uppercase tracking-wide transition hover:text-brand-choc">
                        {c.header}
                        {active ? (sort?.dir === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />) : <ArrowUpDown className="h-3 w-3 opacity-40" />}
                      </button>
                    ) : c.header}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-choc/8">
            {visible.map((row) => (
              <tr key={rowKey(row)} className="transition-colors hover:bg-brand-yellow/8">
                {columns.map((c) => <td key={c.key} className={cn('px-4 py-3 align-middle', c.className)}>{c.render(row)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        {sorted.length === 0 && <EmptyState title={empty?.title ?? 'Nothing found'} hint={empty?.hint ?? 'Try changing your search or filters.'} />}
      </div>

      {sorted.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-brand-choc/60">
          <span>Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, sorted.length)} of {sorted.length}</span>
          <div className="flex items-center gap-1">
            <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => setPage(page - 1)} className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-brand-choc/15 bg-white transition hover:bg-brand-choc/5 disabled:opacity-40"><ChevronLeft className="h-4 w-4" /></button>
            <span className="px-2 font-semibold text-brand-choc">Page {page} / {pages}</span>
            <button type="button" aria-label="Next page" disabled={page >= pages} onClick={() => setPage(page + 1)} className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-brand-choc/15 bg-white transition hover:bg-brand-choc/5 disabled:opacity-40"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
      )}
    </div>
  );
}
