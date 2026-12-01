'use client';

import { useEffect, useState } from 'react';
import { Eye, Pencil, Plus } from 'lucide-react';
import { Avatar, Badge, Btn, Card, IconBtn, MiniStat, PageHeader, StatusBadge } from '@/components/admin/ui/primitives';
import { DataTable, type Column } from '@/components/admin/ui/DataTable';
import { isEmail, SelectField, TextField, Toggle, useFormState } from '@/components/admin/ui/form';
import { ConfirmDialog, Modal } from '@/components/admin/ui/Modal';
import { useToast } from '@/components/admin/ui/toast';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { ROLE_PERMISSIONS, TEAM_ROLES } from '@/features/admin/lib/constants';
import { formatDateTime, timeAgo, uid } from '@/features/admin/lib/utils';
import type { TeamMember, TeamRole } from '@/features/admin/types/models';

interface FormValues { name: string; email: string; role: TeamRole }
const EMPTY: FormValues = { name: '', email: '', role: 'Admin' };
const ALL_MODULES = ROLE_PERMISSIONS['Super Admin'];

function MemberForm({ open, member, onClose, onSave }: { open: boolean; member: TeamMember | null; onClose: () => void; onSave: (v: FormValues) => void }) {
  const { values, setValues, errors, setErrors, set } = useFormState<FormValues>(EMPTY);
  useEffect(() => { if (open) { setErrors({}); setValues(member ? { name: member.name, email: member.email, role: member.role } : EMPTY); } }, [open, member, setValues, setErrors]);
  const submit = () => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (values.name.trim().length < 2) next.name = 'Name is required.';
    if (!isEmail(values.email)) next.email = 'Enter a valid email.';
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave({ ...values, name: values.name.trim(), email: values.email.trim() });
  };
  return (
    <Modal open={open} onClose={onClose} title={member ? 'Edit team member' : 'Add team member'} size="sm" footer={<><Btn onClick={onClose}>Cancel</Btn><Btn variant="primary" onClick={submit}>Save Member</Btn></>}>
      <form className="space-y-4" noValidate onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <TextField label="Full name" value={values.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
        <TextField label="Email" type="email" value={values.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
        <SelectField label="Role" options={TEAM_ROLES} value={values.role} onChange={(e) => set('role', e.target.value as TeamRole)} />
        <div>
          <p className="mb-1.5 text-sm font-semibold">Permissions for this role</p>
          <div className="flex flex-wrap gap-1.5">{ROLE_PERMISSIONS[values.role].map((m) => <Badge key={m} tone="yellow">{m}</Badge>)}</div>
        </div>
      </form>
    </Modal>
  );
}

export default function TeamPage() {
  const { team, setTeam, log } = useAdminStore();
  const toast = useToast();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [viewingId, setViewingId] = useState<string | null>(null);
  const [toggling, setToggling] = useState<TeamMember | null>(null);
  const viewing = team.find((t) => t.id === viewingId) ?? null;

  const save = (v: FormValues) => {
    if (editing) { setTeam((p) => p.map((t) => (t.id === editing.id ? { ...t, ...v } : t))); log('Team', 'Updated', `Updated team member: ${v.name} (${v.role})`); toast.success('Team member updated.'); }
    else { setTeam((p) => [...p, { id: uid('t'), ...v, active: true, online: false, lastActive: new Date().toISOString() }]); log('Team', 'Created', `Added team member: ${v.name}`); toast.success(`${v.name} added.`); }
    setFormOpen(false);
  };
  const changeRole = (m: TeamMember, role: TeamRole) => { setTeam((p) => p.map((t) => (t.id === m.id ? { ...t, role } : t))); log('Team', 'Updated', `Changed role of ${m.name} to ${role}`); toast.success(`${m.name} is now ${role}.`); };
  const flip = (m: TeamMember) => { setTeam((p) => p.map((t) => (t.id === m.id ? { ...t, active: !t.active, online: false } : t))); log('Team', 'Updated', `${m.active ? 'Deactivated' : 'Activated'} account: ${m.name}`); toast.success(`${m.name} ${m.active ? 'deactivated' : 'activated'}.`); };

  const columns: Column<TeamMember>[] = [
    { key: 'name', header: 'Member', sortValue: (t) => t.name.toLowerCase(), render: (t) => <div className="flex min-w-[190px] items-center gap-3"><Avatar name={t.name} online={t.active && t.online} /><div><p className="font-semibold">{t.name}</p><p className="text-xs text-brand-choc/55">{t.email}</p></div></div> },
    { key: 'role', header: 'Role', sortValue: (t) => t.role, render: (t) => (
      <select aria-label={`Role for ${t.name}`} value={t.role} onChange={(e) => changeRole(t, e.target.value as TeamRole)} className="rounded-lg border border-brand-choc/15 bg-white px-2 py-1.5 text-xs font-semibold outline-none focus:border-brand-orange">
        {TEAM_ROLES.map((r) => <option key={r}>{r}</option>)}
      </select>) },
    { key: 'status', header: 'Account', sortValue: (t) => Number(t.active), render: (t) => (
      <div className="flex items-center gap-2"><Toggle checked={t.active} onChange={() => (t.active ? setToggling(t) : flip(t))} label={`${t.active ? 'Deactivate' : 'Activate'} ${t.name}`} /><StatusBadge status={t.active ? 'Active' : 'Inactive'} /></div>) },
    { key: 'last', header: 'Last active', sortValue: (t) => t.lastActive, render: (t) => <span className="whitespace-nowrap text-brand-choc/65">{timeAgo(t.lastActive)}</span> },
    { key: 'actions', header: 'Actions', className: 'text-right', render: (t) => (
      <div className="flex justify-end gap-0.5"><IconBtn label={`View ${t.name}`} onClick={() => setViewingId(t.id)}><Eye className="h-4 w-4" /></IconBtn><IconBtn label={`Edit ${t.name}`} onClick={() => { setEditing(t); setFormOpen(true); }}><Pencil className="h-4 w-4" /></IconBtn></div>) },
  ];

  return (
    <div>
      <PageHeader title="Team & Permissions" description="Visual permissions preview — real authorization arrives in Phase 2." actions={<Btn variant="primary" icon={<Plus className="h-4 w-4" />} onClick={() => { setEditing(null); setFormOpen(true); }}>Add Team Member</Btn>} />
      <div className="mb-5 grid grid-cols-3 gap-3">
        <MiniStat label="Team members" value={team.length} /><MiniStat label="Active" value={team.filter((t) => t.active).length} tone="text-green-700" /><MiniStat label="Inactive" value={team.filter((t) => !t.active).length} />
      </div>
      <DataTable rows={team} columns={columns} rowKey={(t) => t.id} pageSize={8} />
      <Card className="mt-6">
        <h3 className="mb-3 font-display text-lg font-semibold">Role permissions matrix</h3>
        <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-xs">
          <thead><tr className="text-left text-brand-choc/55"><th className="py-2 pr-3 font-semibold">Role</th>{ALL_MODULES.map((m) => <th key={m} className="px-1.5 py-2 text-center font-semibold">{m}</th>)}</tr></thead>
          <tbody className="divide-y divide-brand-choc/8">{TEAM_ROLES.map((r) => (
            <tr key={r}><td className="py-2 pr-3 font-semibold">{r}</td>{ALL_MODULES.map((m) => <td key={m} className="px-1.5 py-2 text-center">{ROLE_PERMISSIONS[r].includes(m) ? <span className="text-green-700" aria-label="Allowed">●</span> : <span className="text-brand-choc/25" aria-label="Not allowed">○</span>}</td>)}</tr>))}</tbody>
        </table></div>
      </Card>
      <MemberForm open={formOpen} member={editing} onClose={() => setFormOpen(false)} onSave={save} />
      <ConfirmDialog open={!!toggling} onClose={() => setToggling(null)} danger confirmLabel="Deactivate" title="Deactivate this account?" message={<><strong>{toggling?.name}</strong> will lose access to the admin console (demo).</>} onConfirm={() => toggling && flip(toggling)} />
      <Modal open={!!viewing} onClose={() => setViewingId(null)} title={viewing?.name ?? ''} description={viewing?.email} size="sm" footer={<Btn onClick={() => setViewingId(null)}>Close</Btn>}>
        {viewing && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3"><Avatar name={viewing.name} size={52} online={viewing.active && viewing.online} /><div><p className="font-semibold">{viewing.role}</p><StatusBadge status={viewing.active ? 'Active' : 'Inactive'} /></div></div>
            <p className="text-xs text-brand-choc/55">Last active {formatDateTime(viewing.lastActive)}</p>
            <div><p className="mb-1.5 font-semibold">Can access</p><div className="flex flex-wrap gap-1.5">{ROLE_PERMISSIONS[viewing.role].map((m) => <Badge key={m} tone="yellow">{m}</Badge>)}</div></div>
          </div>
        )}
      </Modal>
    </div>
  );
}
