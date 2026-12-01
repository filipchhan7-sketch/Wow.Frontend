'use client';

import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, MapPin, Pencil, Plus, Trash2 } from 'lucide-react';
import { Btn, Card, EmptyState, IconBtn, MiniStat, PageHeader, StatusBadge, Thumb } from '@/components/admin/ui/primitives';
import { ImageUpload, SearchInput, Segmented, SelectField, TextAreaField, TextField, useFormState } from '@/components/admin/ui/form';
import { ConfirmDialog, Modal } from '@/components/admin/ui/Modal';
import { useToast } from '@/components/admin/ui/toast';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { formatDate, uid } from '@/features/admin/lib/utils';
import { useNewParam } from '@/features/admin/shell/useNewParam';
import type { EventItem } from '@/features/admin/types/models';

type Filter = 'all' | 'upcoming' | 'past' | 'draft' | 'published';
const FILTERS = [{ value: 'all', label: 'All' }, { value: 'upcoming', label: 'Upcoming' }, { value: 'past', label: 'Past' }, { value: 'draft', label: 'Draft' }, { value: 'published', label: 'Published' }] as const;
const EMPTY: Omit<EventItem, 'id'> = { title: '', description: '', date: '', location: '', banner: '', status: 'Draft' };
const todayIso = () => new Date().toISOString().slice(0, 10);

function EventForm({ open, event, onClose, onSave }: { open: boolean; event: EventItem | null; onClose: () => void; onSave: (v: Omit<EventItem, 'id'>) => void }) {
  const { values, setValues, errors, setErrors, set } = useFormState(EMPTY);
  useEffect(() => { if (open) { setErrors({}); setValues(event ? { ...event } : EMPTY); } }, [open, event, setValues, setErrors]);
  const submit = () => {
    const next: Partial<Record<keyof typeof EMPTY, string>> = {};
    if (values.title.trim().length < 3) next.title = 'Title must be at least 3 characters.';
    if (values.description.trim().length < 5) next.description = 'Add a short description.';
    if (!values.date) next.date = 'Choose an event date.';
    if (!values.location.trim()) next.location = 'Location is required.';
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave({ ...values, title: values.title.trim(), description: values.description.trim(), location: values.location.trim() });
  };
  return (
    <Modal open={open} onClose={onClose} title={event ? 'Edit event' : 'Add event'} size="md" footer={<><Btn onClick={onClose}>Cancel</Btn><Btn variant="primary" onClick={submit}>Save Event</Btn></>}>
      <form className="space-y-4" noValidate onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <TextField label="Event title" value={values.title} onChange={(e) => set('title', e.target.value)} error={errors.title} />
        <TextAreaField label="Description" value={values.description} onChange={(e) => set('description', e.target.value)} error={errors.description} />
        <ImageUpload label="Event banner" value={values.banner} onChange={(v) => set('banner', v)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Event date" type="date" value={values.date} onChange={(e) => set('date', e.target.value)} error={errors.date} />
          <TextField label="Location" value={values.location} onChange={(e) => set('location', e.target.value)} error={errors.location} />
        </div>
        <SelectField label="Status" options={['Draft', 'Published']} value={values.status} onChange={(e) => set('status', e.target.value as EventItem['status'])} />
      </form>
    </Modal>
  );
}

export default function EventsPage() {
  const { events, setEvents, log } = useAdminStore();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<EventItem | null>(null);
  const [deleting, setDeleting] = useState<EventItem | null>(null);
  useNewParam(() => { setEditing(null); setFormOpen(true); });

  const today = todayIso();
  const rows = useMemo(() => events.filter((e) => {
    const f = filter === 'all' || (filter === 'upcoming' && e.date >= today) || (filter === 'past' && e.date < today) || (filter === 'draft' && e.status === 'Draft') || (filter === 'published' && e.status === 'Published');
    return f && (!q || `${e.title} ${e.location}`.toLowerCase().includes(q.toLowerCase()));
  }).sort((a, b) => b.date.localeCompare(a.date)), [events, q, filter, today]);

  const save = (v: Omit<EventItem, 'id'>) => {
    if (editing) { setEvents((p) => p.map((e) => (e.id === editing.id ? { ...e, ...v } : e))); log('Events', 'Updated', `Updated event: ${v.title}`); toast.success('Event updated.'); }
    else { setEvents((p) => [{ id: uid('e'), ...v }, ...p]); log('Events', v.status === 'Published' ? 'Published' : 'Created', `${v.status === 'Published' ? 'Published a company event' : 'Created event draft'}: ${v.title}`); toast.success(v.status === 'Published' ? 'Event published.' : 'Draft saved.'); }
    setFormOpen(false);
  };

  return (
    <div>
      <PageHeader title="Events" description="Plan and publish WOW POTATO events." actions={<Btn variant="primary" icon={<Plus className="h-4 w-4" />} onClick={() => { setEditing(null); setFormOpen(true); }}>Add Event</Btn>} />
      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MiniStat label="All events" value={events.length} />
        <MiniStat label="Upcoming" value={events.filter((e) => e.date >= today).length} />
        <MiniStat label="Published" value={events.filter((e) => e.status === 'Published').length} tone="text-green-700" />
        <MiniStat label="Drafts" value={events.filter((e) => e.status === 'Draft').length} />
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <SearchInput value={q} onChange={setQ} placeholder="Search events…" />
        <div className="max-w-full overflow-x-auto"><Segmented label="Filter events" value={filter} onChange={setFilter} options={FILTERS} /></div>
      </div>
      {rows.length === 0 ? <Card><EmptyState title="No events found" hint="Change the filter or add a new event." /></Card> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((e) => (
            <Card key={e.id} hover className="flex flex-col overflow-hidden !p-0">
              <Thumb src={e.banner} alt={e.title} className="h-36 w-full !rounded-none" fallback="🎉" />
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2"><h3 className="font-display text-base font-semibold leading-snug">{e.title}</h3><StatusBadge status={e.status} /></div>
                <p className="mt-1 line-clamp-2 text-sm text-brand-choc/65">{e.description}</p>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-brand-choc/65"><CalendarDays className="h-3.5 w-3.5" />{formatDate(e.date)}{e.date < today && <span className="rounded bg-brand-choc/8 px-1.5 py-0.5 text-[10px] font-semibold">Past</span>}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-brand-choc/65"><MapPin className="h-3.5 w-3.5" />{e.location}</p>
                <div className="mt-3 flex justify-end gap-0.5 border-t border-brand-choc/8 pt-2">
                  <IconBtn label={`Edit ${e.title}`} onClick={() => { setEditing(e); setFormOpen(true); }}><Pencil className="h-4 w-4" /></IconBtn>
                  <IconBtn label={`Delete ${e.title}`} onClick={() => setDeleting(e)} className="hover:!text-brand-red"><Trash2 className="h-4 w-4" /></IconBtn>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <EventForm open={formOpen} event={editing} onClose={() => setFormOpen(false)} onSave={save} />
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} danger confirmLabel="Delete event" title="Delete this event?" message={<><strong>{deleting?.title}</strong> will be removed permanently.</>}
        onConfirm={() => { if (!deleting) return; setEvents((p) => p.filter((e) => e.id !== deleting.id)); log('Events', 'Deleted', `Deleted event: ${deleting.title}`); toast.success('Event deleted.'); }} />
    </div>
  );
}
