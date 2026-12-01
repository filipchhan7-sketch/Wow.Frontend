'use client';

import { useEffect, useMemo, useState } from 'react';
import { Clock, Eye, MapPin, Pencil, Phone, Plus, Trash2 } from 'lucide-react';
import { Btn, Card, EmptyState, IconBtn, MiniStat, PageHeader, StatusBadge, Thumb } from '@/components/admin/ui/primitives';
import { FilterSelect, ImageUpload, SearchInput, SelectField, TextField, useFormState } from '@/components/admin/ui/form';
import { ConfirmDialog, Modal } from '@/components/admin/ui/Modal';
import { useToast } from '@/components/admin/ui/toast';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { uid } from '@/features/admin/lib/utils';
import { useNewParam } from '@/features/admin/shell/useNewParam';
import type { Store } from '@/features/admin/types/models';

interface FormValues { name: string; image: string; address: string; city: string; country: string; phone: string; hours: string; lat: string; lng: string; status: Store['status'] }
const EMPTY: FormValues = { name: '', image: '', address: '', city: '', country: 'Cambodia', phone: '', hours: '09:00 – 22:00', lat: '', lng: '', status: 'Active' };

function StoreForm({ open, store, onClose, onSave }: { open: boolean; store: Store | null; onClose: () => void; onSave: (v: Omit<Store, 'id'>) => void }) {
  const { values, setValues, errors, setErrors, set } = useFormState<FormValues>(EMPTY);
  useEffect(() => {
    if (!open) return;
    setErrors({});
    setValues(store ? { ...store, lat: String(store.lat), lng: String(store.lng) } : EMPTY);
  }, [open, store, setValues, setErrors]);

  const submit = () => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    const lat = Number(values.lat); const lng = Number(values.lng);
    if (values.name.trim().length < 2) next.name = 'Store name is required.';
    if (!values.address.trim()) next.address = 'Address is required.';
    if (!values.city.trim()) next.city = 'City is required.';
    if (!values.country.trim()) next.country = 'Country is required.';
    if (!values.phone.trim()) next.phone = 'Phone number is required.';
    if (values.lat === '' || Number.isNaN(lat) || lat < -90 || lat > 90) next.lat = 'Latitude must be between -90 and 90.';
    if (values.lng === '' || Number.isNaN(lng) || lng < -180 || lng > 180) next.lng = 'Longitude must be between -180 and 180.';
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave({ name: values.name.trim(), image: values.image, address: values.address.trim(), city: values.city.trim(), country: values.country.trim(), phone: values.phone.trim(), hours: values.hours.trim(), lat, lng, status: values.status });
  };

  return (
    <Modal open={open} onClose={onClose} title={store ? 'Edit store' : 'Add store'} size="lg" footer={<><Btn onClick={onClose}>Cancel</Btn><Btn variant="primary" onClick={submit}>Save Store</Btn></>}>
      <form className="grid gap-4 sm:grid-cols-2" noValidate onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <TextField label="Store name" wrapperClassName="sm:col-span-2" value={values.name} onChange={(e) => set('name', e.target.value)} error={errors.name} />
        <div className="sm:col-span-2"><ImageUpload label="Store image" value={values.image} onChange={(v) => set('image', v)} /></div>
        <TextField label="Address" wrapperClassName="sm:col-span-2" value={values.address} onChange={(e) => set('address', e.target.value)} error={errors.address} />
        <TextField label="City" value={values.city} onChange={(e) => set('city', e.target.value)} error={errors.city} />
        <TextField label="Country" value={values.country} onChange={(e) => set('country', e.target.value)} error={errors.country} />
        <TextField label="Phone number" value={values.phone} onChange={(e) => set('phone', e.target.value)} error={errors.phone} />
        <TextField label="Opening hours" value={values.hours} onChange={(e) => set('hours', e.target.value)} />
        <TextField label="Latitude" inputMode="decimal" value={values.lat} onChange={(e) => set('lat', e.target.value)} error={errors.lat} placeholder="11.5564" />
        <TextField label="Longitude" inputMode="decimal" value={values.lng} onChange={(e) => set('lng', e.target.value)} error={errors.lng} placeholder="104.9282" />
        <SelectField label="Store status" options={['Active', 'Inactive']} value={values.status} onChange={(e) => set('status', e.target.value as Store['status'])} />
      </form>
    </Modal>
  );
}

export default function StoresPage() {
  const { stores, setStores, log } = useAdminStore();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [city, setCity] = useState('');
  const [status, setStatus] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Store | null>(null);
  const [viewing, setViewing] = useState<Store | null>(null);
  const [deleting, setDeleting] = useState<Store | null>(null);

  useNewParam(() => { setEditing(null); setFormOpen(true); });
  const cities = useMemo(() => [...new Set(stores.map((s) => s.city))].sort(), [stores]);
  const rows = stores.filter((s) => (!q || `${s.name} ${s.address} ${s.city}`.toLowerCase().includes(q.toLowerCase())) && (!city || s.city === city) && (!status || s.status === status));

  const save = (v: Omit<Store, 'id'>) => {
    if (editing) { setStores((p) => p.map((s) => (s.id === editing.id ? { ...s, ...v } : s))); log('Stores', 'Updated', `Updated store: ${v.name}`); toast.success(`"${v.name}" updated.`); }
    else { setStores((p) => [{ id: uid('s'), ...v }, ...p]); log('Stores', 'Created', `Created a new store: ${v.name}`); toast.success(`"${v.name}" added.`); }
    setFormOpen(false);
  };

  return (
    <div>
      <PageHeader title="Stores" description="Manage WOW POTATO store locations." actions={<Btn variant="primary" icon={<Plus className="h-4 w-4" />} onClick={() => { setEditing(null); setFormOpen(true); }}>Add Store</Btn>} />
      <div className="mb-5 grid grid-cols-3 gap-3">
        <MiniStat label="Total stores" value={stores.length} />
        <MiniStat label="Active" value={stores.filter((s) => s.status === 'Active').length} tone="text-green-700" />
        <MiniStat label="Inactive" value={stores.filter((s) => s.status === 'Inactive').length} tone="text-brand-red" />
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <SearchInput value={q} onChange={setQ} placeholder="Search stores…" />
        <FilterSelect label="Filter by city" value={city} onChange={setCity} options={cities} allLabel="All locations" />
        <FilterSelect label="Filter by status" value={status} onChange={setStatus} options={['Active', 'Inactive']} allLabel="All statuses" />
      </div>
      {rows.length === 0 ? <Card><EmptyState title="No stores found" hint="Try a different search or add a store." /></Card> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((s) => (
            <Card key={s.id} hover className="flex flex-col !p-0 overflow-hidden">
              <Thumb src={s.image} alt={s.name} className="h-36 w-full !rounded-none" fallback="🏬" />
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-start justify-between gap-2"><h3 className="font-display text-base font-semibold leading-snug">{s.name}</h3><StatusBadge status={s.status} /></div>
                <ul className="mt-2 space-y-1 text-xs text-brand-choc/65">
                  <li className="flex gap-1.5"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />{s.address}, {s.city}, {s.country}</li>
                  <li className="flex gap-1.5"><Clock className="h-3.5 w-3.5 shrink-0" />{s.hours}</li>
                  <li className="flex gap-1.5"><Phone className="h-3.5 w-3.5 shrink-0" />{s.phone}</li>
                </ul>
                <div className="mt-3 flex justify-end gap-0.5 border-t border-brand-choc/8 pt-2">
                  <IconBtn label={`View ${s.name}`} onClick={() => setViewing(s)}><Eye className="h-4 w-4" /></IconBtn>
                  <IconBtn label={`Edit ${s.name}`} onClick={() => { setEditing(s); setFormOpen(true); }}><Pencil className="h-4 w-4" /></IconBtn>
                  <IconBtn label={`Delete ${s.name}`} onClick={() => setDeleting(s)} className="hover:!text-brand-red"><Trash2 className="h-4 w-4" /></IconBtn>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <StoreForm open={formOpen} store={editing} onClose={() => setFormOpen(false)} onSave={save} />
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} danger confirmLabel="Delete store" title="Delete this store?" message={<><strong>{deleting?.name}</strong> will be removed. This can&apos;t be undone.</>}
        onConfirm={() => { if (!deleting) return; setStores((p) => p.filter((s) => s.id !== deleting.id)); log('Stores', 'Deleted', `Deleted store: ${deleting.name}`); toast.success('Store deleted.'); }} />
      <Modal open={!!viewing} onClose={() => setViewing(null)} title={viewing?.name ?? ''} description={viewing ? `${viewing.city}, ${viewing.country}` : ''} size="md" footer={<Btn onClick={() => setViewing(null)}>Close</Btn>}>
        {viewing && (
          <div className="space-y-4">
            <Thumb src={viewing.image} alt={viewing.name} className="h-44 w-full" fallback="🏬" />
            <dl className="grid grid-cols-2 gap-3 text-sm">
              {([['Address', viewing.address], ['Phone', viewing.phone], ['Opening hours', viewing.hours], ['Coordinates', `${viewing.lat}, ${viewing.lng}`]] as const).map(([k, v]) => <div key={k}><dt className="text-xs text-brand-choc/50">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
              <div><dt className="text-xs text-brand-choc/50">Status</dt><dd><StatusBadge status={viewing.status} /></dd></div>
            </dl>
          </div>
        )}
      </Modal>
    </div>
  );
}
