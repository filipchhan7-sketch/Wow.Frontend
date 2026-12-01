'use client';

import { useMemo, useState } from 'react';
import { Eye, Mail, Pencil, Phone } from 'lucide-react';
import { Avatar, Btn, IconBtn, MiniStat, PageHeader, StatusBadge } from '@/components/admin/ui/primitives';
import { DataTable, type Column } from '@/components/admin/ui/DataTable';
import { FilterSelect, SearchInput } from '@/components/admin/ui/form';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { INVESTOR_STATUSES } from '@/features/admin/lib/constants';
import { formatDate } from '@/features/admin/lib/utils';
import { useToast } from '@/components/admin/ui/toast';
import type { Investor, InvestorStatus } from '@/features/admin/types/models';
import InvestorModal from '@/features/admin/investors/InvestorModal';

export default function InvestorsPage() {
  const { investors, setInvestors, log } = useAdminStore();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [country, setCountry] = useState('');
  const [status, setStatus] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [startEditing, setStartEditing] = useState(false);

  const countries = useMemo(() => [...new Set(investors.map((i) => i.country))].sort(), [investors]);
  const rows = useMemo(() => investors.filter((i) =>
    (!q || `${i.name} ${i.email} ${i.company} ${i.territory}`.toLowerCase().includes(q.toLowerCase())) &&
    (!country || i.country === country) && (!status || i.status === status)), [investors, q, country, status]);
  const selected = investors.find((i) => i.id === selectedId) ?? null;

  const open = (i: Investor, edit: boolean) => { setStartEditing(edit); setSelectedId(i.id); };
  const update = (id: string, patch: Partial<Investor>, message: string) => {
    setInvestors((prev) => prev.map((i) => (i.id === id ? { ...i, ...patch } : i)));
    toast.success(message);
  };
  const changeStatus = (i: Investor, next: InvestorStatus) => {
    update(i.id, { status: next }, `${i.name} marked as ${next}.`);
    log('Investors', 'Updated', `Changed investor status to ${next}: ${i.name}`);
  };

  const columns: Column<Investor>[] = [
    { key: 'name', header: 'Investor', sortValue: (i) => i.name.toLowerCase(), render: (i) => (
      <div className="flex min-w-[190px] items-center gap-3"><Avatar name={i.name} /><div><p className="font-semibold">{i.name}</p><p className="text-xs text-brand-choc/55">{i.company}</p></div></div>) },
    { key: 'contact', header: 'Contact', render: (i) => <div className="text-xs"><p className="flex items-center gap-1"><Mail className="h-3 w-3" />{i.email}</p><p className="flex items-center gap-1 text-brand-choc/55"><Phone className="h-3 w-3" />{i.phone}</p></div> },
    { key: 'country', header: 'Country', sortValue: (i) => i.country, render: (i) => i.country },
    { key: 'territory', header: 'Territory', sortValue: (i) => i.territory, render: (i) => i.territory },
    { key: 'range', header: 'Investment', sortValue: (i) => i.range, render: (i) => <span className="whitespace-nowrap">{i.range}</span> },
    { key: 'applied', header: 'Applied', sortValue: (i) => i.appliedAt, render: (i) => <span className="whitespace-nowrap">{formatDate(i.appliedAt)}</span> },
    { key: 'status', header: 'Status', sortValue: (i) => i.status, render: (i) => <StatusBadge status={i.status} /> },
    { key: 'actions', header: 'Actions', className: 'text-right', render: (i) => (
      <div className="flex justify-end gap-0.5">
        <IconBtn label={`View ${i.name}`} onClick={() => open(i, false)}><Eye className="h-4 w-4" /></IconBtn>
        <IconBtn label={`Edit ${i.name}`} onClick={() => open(i, true)}><Pencil className="h-4 w-4" /></IconBtn>
      </div>) },
  ];

  const newCount = investors.filter((i) => i.status === 'New').length;
  return (
    <div>
      <PageHeader title="Investors" description="Everyone interested in becoming a WOW POTATO franchise partner." actions={<Btn onClick={() => { setQ(''); setCountry(''); setStatus(''); }}>Clear filters</Btn>} />
      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MiniStat label="Total investors" value={investors.length} />
        <MiniStat label="New investors" value={newCount} tone="text-blue-700" />
        <MiniStat label="Qualified" value={investors.filter((i) => i.status === 'Qualified').length} />
        <MiniStat label="Partners" value={investors.filter((i) => i.status === 'Partner').length} tone="text-green-700" />
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <SearchInput value={q} onChange={setQ} placeholder="Search investors…" />
        <FilterSelect label="Filter by country" value={country} onChange={setCountry} options={countries} allLabel="All countries" />
        <FilterSelect label="Filter by status" value={status} onChange={setStatus} options={INVESTOR_STATUSES} allLabel="All statuses" />
      </div>
      <DataTable rows={rows} columns={columns} rowKey={(i) => i.id} defaultSort={{ key: 'applied', dir: 'desc' }} empty={{ title: 'No investors match' }} />
      <InvestorModal key={selected?.id ?? 'none'} investor={selected} startEditing={startEditing} onClose={() => setSelectedId(null)}
        onStatus={changeStatus} onSave={(id, patch) => { update(id, patch, 'Investor details saved.'); log('Investors', 'Updated', `Edited investor details: ${patch.name ?? ''}`); }} />
    </div>
  );
}
