'use client';

import { useMemo, useState } from 'react';
import { Avatar, Badge, PageHeader } from '@/components/admin/ui/primitives';
import { DataTable, type Column } from '@/components/admin/ui/DataTable';
import { FilterSelect, SearchInput } from '@/components/admin/ui/form';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { formatDateTime } from '@/features/admin/lib/utils';
import type { ActivityLog } from '@/features/admin/types/models';

export default function ActivityLogsPage() {
  const { activity } = useAdminStore();
  const [q, setQ] = useState('');
  const [module, setModule] = useState('');
  const [admin, setAdmin] = useState('');
  const modules = useMemo(() => [...new Set(activity.map((a) => a.module))].sort(), [activity]);
  const admins = useMemo(() => [...new Set(activity.map((a) => a.admin))].sort(), [activity]);
  const rows = activity.filter((a) => (!q || `${a.description} ${a.action}`.toLowerCase().includes(q.toLowerCase())) && (!module || a.module === module) && (!admin || a.admin === admin));

  const columns: Column<ActivityLog>[] = [
    { key: 'admin', header: 'Admin', sortValue: (a) => a.admin, render: (a) => <div className="flex min-w-[140px] items-center gap-2.5"><Avatar name={a.admin} size={30} /><span className="font-semibold">{a.admin}</span></div> },
    { key: 'action', header: 'Action', sortValue: (a) => a.action, render: (a) => <Badge tone={a.action === 'Deleted' ? 'red' : a.action === 'Created' || a.action === 'Published' ? 'green' : 'blue'}>{a.action}</Badge> },
    { key: 'module', header: 'Module', sortValue: (a) => a.module, render: (a) => a.module },
    { key: 'description', header: 'Description', render: (a) => <span className="min-w-[260px]">{a.description}</span> },
    { key: 'at', header: 'Date & time', sortValue: (a) => a.at, render: (a) => <span className="whitespace-nowrap text-brand-choc/65">{formatDateTime(a.at)}</span> },
  ];

  return (
    <div>
      <PageHeader title="Activity Logs" description="A record of changes made in this demo session and sample history." />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <SearchInput value={q} onChange={setQ} placeholder="Search activity…" />
        <FilterSelect label="Filter by module" value={module} onChange={setModule} options={modules} allLabel="All modules" />
        <FilterSelect label="Filter by admin" value={admin} onChange={setAdmin} options={admins} allLabel="All admins" />
      </div>
      <DataTable rows={rows} columns={columns} rowKey={(a) => a.id} pageSize={10} defaultSort={{ key: 'at', dir: 'desc' }} empty={{ title: 'No activity found' }} />
    </div>
  );
}
