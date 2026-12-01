'use client';

import { useState } from 'react';
import { Check, Search, X } from 'lucide-react';
import { Modal } from '@/components/admin/ui/Modal';
import { Avatar, Btn, StatusBadge } from '@/components/admin/ui/primitives';
import { TextAreaField } from '@/components/admin/ui/form';
import { formatDate, formatDateTime } from '@/features/admin/lib/utils';
import type { Application, ApplicationStatus } from '@/features/admin/types/models';

interface Props {
  application: Application | null; onClose: () => void;
  onChangeStatus: (a: Application, s: ApplicationStatus) => void; onAddNote: (a: Application, text: string) => void;
}

export default function ApplicationModal({ application: a, onClose, onChangeStatus, onAddNote }: Props) {
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  if (!a) return <Modal open={false} onClose={onClose} title="">{null}</Modal>;

  const submitNote = () => {
    if (note.trim().length < 3) { setError('Write a note of at least 3 characters.'); return; }
    onAddNote(a, note.trim()); setNote(''); setError('');
  };
  const details: Array<[string, string]> = [['Email', a.email], ['Phone', a.phone], ['Country', a.country], ['Interested territory', a.territory], ['Investment range', a.range], ['Submitted', formatDate(a.submittedAt)], ['Priority', a.priority]];

  return (
    <Modal open onClose={onClose} title="Application details" description={`Submitted ${formatDate(a.submittedAt)}`} size="lg"
      footer={<>
        <Btn onClick={onClose}>Close</Btn>
        <Btn icon={<Search className="h-4 w-4" />} disabled={a.status === 'Under Review'} onClick={() => onChangeStatus(a, 'Under Review')}>Mark under review</Btn>
        <Btn variant="danger" icon={<X className="h-4 w-4" />} disabled={a.status === 'Rejected'} onClick={() => onChangeStatus(a, 'Rejected')}>Reject</Btn>
        <Btn variant="primary" icon={<Check className="h-4 w-4" />} disabled={a.status === 'Approved'} onClick={() => onChangeStatus(a, 'Approved')}>Approve</Btn>
      </>}>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-center gap-3"><Avatar name={a.name} size={48} /><div><p className="font-display text-lg font-semibold">{a.name}</p><p className="text-sm text-brand-choc/55">{a.company}</p></div></div>
          <StatusBadge status={a.status} />
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            {details.map(([k, v]) => <div key={k}><dt className="text-xs text-brand-choc/50">{k}</dt><dd className="break-words font-semibold">{v}</dd></div>)}
          </dl>
        </div>
        <div>
          <h3 className="font-display text-base font-semibold">Internal notes</h3>
          <p className="mb-3 text-xs text-brand-choc/50">Only visible to admins (demo).</p>
          <TextAreaField label="Add a note" value={note} onChange={(e) => { setNote(e.target.value); setError(''); }} error={error} placeholder="e.g. Call scheduled for next week" />
          <Btn size="sm" variant="dark" className="mt-2" onClick={submitNote}>Add note</Btn>
          <ul className="mt-4 max-h-48 space-y-2 overflow-y-auto">
            {a.notes.length === 0 && <li className="text-sm text-brand-choc/50">No notes yet.</li>}
            {a.notes.map((n) => <li key={n.id} className="rounded-xl bg-brand-choc/5 p-3 text-sm"><p>{n.text}</p><p className="mt-1 text-xs text-brand-choc/50">{n.author} · {formatDateTime(n.at)}</p></li>)}
          </ul>
        </div>
      </div>
    </Modal>
  );
}
