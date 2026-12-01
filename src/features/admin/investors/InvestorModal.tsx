'use client';

import { useState } from 'react';
import { Pencil } from 'lucide-react';
import { Modal } from '@/components/admin/ui/Modal';
import { Avatar, Btn } from '@/components/admin/ui/primitives';
import { isEmail, SelectField, TextField } from '@/components/admin/ui/form';
import { INVESTMENT_RANGES, INVESTOR_STATUSES } from '@/features/admin/lib/constants';
import { formatDate } from '@/features/admin/lib/utils';
import type { Investor, InvestorStatus } from '@/features/admin/types/models';

interface Props {
  investor: Investor | null; startEditing: boolean; onClose: () => void;
  onStatus: (i: Investor, s: InvestorStatus) => void; onSave: (id: string, patch: Partial<Investor>) => void;
}

/** Remounted per investor (keyed by the parent) so form state always starts fresh. */
export default function InvestorModal({ investor, startEditing, onClose, onStatus, onSave }: Props) {
  const [editing, setEditing] = useState(startEditing);
  const [form, setForm] = useState(() => investor ?? null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!investor || !form) return <Modal open={false} onClose={onClose} title="">{null}</Modal>;
  const set = (k: keyof Investor, v: string) => { setForm({ ...form, [k]: v }); setErrors((p) => ({ ...p, [k]: '' })); };

  const save = () => {
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = 'Name is required.';
    if (!isEmail(form.email)) next.email = 'Enter a valid email.';
    if (!form.phone.trim()) next.phone = 'Phone is required.';
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave(investor.id, { name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), company: form.company, country: form.country, territory: form.territory, range: form.range });
    setEditing(false);
  };

  const details: Array<[string, string]> = [['Email', investor.email], ['Phone', investor.phone], ['Country', investor.country], ['Interested territory', investor.territory], ['Investment range', investor.range], ['Application date', formatDate(investor.appliedAt)]];

  return (
    <Modal open onClose={onClose} title={editing ? 'Edit investor' : investor.name} description={editing ? 'Update sample investor information.' : investor.company} size="md"
      footer={editing ? <><Btn onClick={() => { setForm(investor); setEditing(false); }}>Cancel</Btn><Btn variant="primary" onClick={save}>Save changes</Btn></>
        : <><Btn onClick={onClose}>Close</Btn><Btn variant="primary" icon={<Pencil className="h-4 w-4" />} onClick={() => setEditing(true)}>Edit</Btn></>}>
      {editing ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Full name" value={form.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
          <TextField label="Company" value={form.company} onChange={(e) => set('company', e.target.value)} />
          <TextField label="Email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} />
          <TextField label="Phone" value={form.phone} onChange={(e) => set('phone', e.target.value)} error={errors.phone} />
          <TextField label="Country" value={form.country} onChange={(e) => set('country', e.target.value)} />
          <TextField label="Interested territory" value={form.territory} onChange={(e) => set('territory', e.target.value)} />
          <SelectField label="Investment range" options={INVESTMENT_RANGES} value={form.range} onChange={(e) => set('range', e.target.value)} wrapperClassName="sm:col-span-2" />
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center gap-3"><Avatar name={investor.name} size={48} /><div><p className="font-display text-lg font-semibold">{investor.name}</p><p className="text-sm text-brand-choc/55">{investor.company}</p></div></div>
          <dl className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
            {details.map(([k, v]) => <div key={k}><dt className="text-xs text-brand-choc/50">{k}</dt><dd className="break-words font-semibold">{v}</dd></div>)}
          </dl>
          <SelectField label="Investor status" options={INVESTOR_STATUSES} value={investor.status} onChange={(e) => onStatus(investor, e.target.value as InvestorStatus)} />
        </div>
      )}
    </Modal>
  );
}
