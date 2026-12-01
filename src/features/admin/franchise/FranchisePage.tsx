'use client';

import { useMemo, useState } from 'react';
import { Check, Eye, Search as ReviewIcon, X } from 'lucide-react';
import { Avatar, IconBtn, MiniStat, PageHeader, StatusBadge } from '@/components/admin/ui/primitives';
import { DataTable, type Column } from '@/components/admin/ui/DataTable';
import { FilterSelect, SearchInput } from '@/components/admin/ui/form';
import { ConfirmDialog } from '@/components/admin/ui/Modal';
import { useToast } from '@/components/admin/ui/toast';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { APPLICATION_STATUSES, CURRENT_ADMIN, STATUS_COLORS } from '@/features/admin/lib/constants';
import { formatDate, uid } from '@/features/admin/lib/utils';
import type { Application, ApplicationStatus } from '@/features/admin/types/models';
import ApplicationModal from '@/features/admin/franchise/ApplicationModal';

const ACTION_VERB: Record<ApplicationStatus, string> = { Approved: 'Approved', Rejected: 'Rejected', 'Under Review': 'Marked under review', Pending: 'Reset to pending' };

export default function FranchisePage() {
  const { applications, setApplications, log } = useAdminStore();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [country, setCountry] = useState('');
  const [status, setStatus] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [pendingChange, setPendingChange] = useState<{ app: Application; next: ApplicationStatus } | null>(null);

  const countries = useMemo(() => [...new Set(applications.map((a) => a.country))].sort(), [applications]);
  const rows = useMemo(() => applications.filter((a) =>
    (!q || `${a.name} ${a.company} ${a.email} ${a.territory}`.toLowerCase().includes(q.toLowerCase())) &&
    (!country || a.country === country) && (!status || a.status === status)), [applications, q, country, status]);
  const selected = applications.find((a) => a.id === selectedId) ?? null;

  const applyStatus = (app: Application, next: ApplicationStatus) => {
    setApplications((prev) => prev.map((a) => (a.id === app.id ? { ...a, status: next } : a)));
    log('Franchise', ACTION_VERB[next].split(' ')[0], `${ACTION_VERB[next]} franchise application: ${app.name}`);
    toast.success(`${app.name}: ${next}.`);
  };
  const addNote = (app: Application, text: string) => {
    setApplications((prev) => prev.map((a) => (a.id === app.id ? { ...a, notes: [{ id: uid('note'), text, at: new Date().toISOString(), author: CURRENT_ADMIN.name }, ...a.notes] } : a)));
    log('Franchise', 'Noted', `Added internal note to application: ${app.name}`);
    toast.success('Internal note added.');
  };

  const columns: Column<Application>[] = [
    { key: 'name', header: 'Applicant', sortValue: (a) => a.name.toLowerCase(), render: (a) => <div className="flex min-w-[160px] items-center gap-3"><Avatar name={a.name} /><span className="font-semibold">{a.name}</span></div> },
    { key: 'company', header: 'Company', sortValue: (a) => a.company, render: (a) => a.company },
    { key: 'email', header: 'Email', render: (a) => <span className="text-xs">{a.email}</span> },
    { key: 'phone', header: 'Phone', render: (a) => <span className="whitespace-nowrap text-xs">{a.phone}</span> },
    { key: 'country', header: 'Country', sortValue: (a) => a.country, render: (a) => a.country },
    { key: 'territory', header: 'Territory', sortValue: (a) => a.territory, render: (a) => a.territory },
    { key: 'range', header: 'Investment', render: (a) => <span className="whitespace-nowrap">{a.range}</span> },
    { key: 'submitted', header: 'Submitted', sortValue: (a) => a.submittedAt, render: (a) => <span className="whitespace-nowrap">{formatDate(a.submittedAt)}</span> },
    { key: 'status', header: 'Status', sortValue: (a) => a.status, render: (a) => <StatusBadge status={a.status} /> },
    { key: 'actions', header: 'Actions', className: 'text-right', render: (a) => (
      <div className="flex justify-end gap-0.5">
        <IconBtn label={`View ${a.name}`} onClick={() => setSelectedId(a.id)}><Eye className="h-4 w-4" /></IconBtn>
        <IconBtn label={`Mark ${a.name} under review`} disabled={a.status === 'Under Review'} onClick={() => setPendingChange({ app: a, next: 'Under Review' })} className="hover:!text-blue-700"><ReviewIcon className="h-4 w-4" /></IconBtn>
        <IconBtn label={`Approve ${a.name}`} disabled={a.status === 'Approved'} onClick={() => setPendingChange({ app: a, next: 'Approved' })} className="hover:!text-green-700"><Check className="h-4 w-4" /></IconBtn>
        <IconBtn label={`Reject ${a.name}`} disabled={a.status === 'Rejected'} onClick={() => setPendingChange({ app: a, next: 'Rejected' })} className="hover:!text-brand-red"><X className="h-4 w-4" /></IconBtn>
      </div>) },
  ];

  const count = (s: ApplicationStatus) => applications.filter((a) => a.status === s).length;
  return (
    <div>
      <PageHeader title="Franchise Applications" description="Review, approve and track every franchise application." />
      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-5">
        <MiniStat label="Total applications" value={applications.length} />
        {APPLICATION_STATUSES.map((s) => <MiniStat key={s} label={s} value={count(s)} tone={undefined} />)}
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <SearchInput value={q} onChange={setQ} placeholder="Search applicants…" />
        <FilterSelect label="Filter by country" value={country} onChange={setCountry} options={countries} allLabel="All countries" />
        <FilterSelect label="Filter by status" value={status} onChange={setStatus} options={APPLICATION_STATUSES} allLabel="All statuses" />
        <span className="ml-auto hidden items-center gap-3 text-xs text-brand-choc/55 xl:flex">
          {APPLICATION_STATUSES.map((s) => <span key={s} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: STATUS_COLORS[s] }} />{s}</span>)}
        </span>
      </div>
      <DataTable rows={rows} columns={columns} rowKey={(a) => a.id} defaultSort={{ key: 'submitted', dir: 'desc' }} empty={{ title: 'No applications match' }} />

      <ApplicationModal application={selected} onClose={() => setSelectedId(null)} onChangeStatus={(a, s) => setPendingChange({ app: a, next: s })} onAddNote={addNote} />
      <ConfirmDialog open={!!pendingChange} onClose={() => setPendingChange(null)} danger={pendingChange?.next === 'Rejected'} confirmLabel={pendingChange ? `${pendingChange.next === 'Under Review' ? 'Mark under review' : pendingChange.next.replace(/d$/, '')}` : 'Confirm'}
        title={pendingChange ? `${pendingChange.next === 'Under Review' ? 'Mark as under review' : `${pendingChange.next.replace(/d$/, '')} application`}?` : ''}
        message={pendingChange ? <>Change <strong>{pendingChange.app.name}</strong>&apos;s application from <strong>{pendingChange.app.status}</strong> to <strong>{pendingChange.next}</strong>? (Demo data — nothing is emailed.)</> : null}
        onConfirm={() => pendingChange && applyStatus(pendingChange.app, pendingChange.next)} />
    </div>
  );
}
