'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Pencil, Plus, Trash2 } from 'lucide-react';
import { Badge, Btn, Card, EmptyState, IconBtn, PageHeader } from '@/components/admin/ui/primitives';
import { ImageUpload, TextField, Toggle, useFormState } from '@/components/admin/ui/form';
import { ConfirmDialog, Modal } from '@/components/admin/ui/Modal';
import { useToast } from '@/components/admin/ui/toast';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { cn, uid } from '@/features/admin/lib/utils';
import type { Banner } from '@/features/admin/types/models';

const EMPTY: Omit<Banner, 'id'> = { title: '', subtitle: '', ctaText: '', ctaUrl: '/', image: '', active: true };

function BannerPreview({ b, compact }: { b: Omit<Banner, 'id'>; compact?: boolean }) {
  return (
    <div className={cn('relative flex items-end overflow-hidden rounded-2xl bg-brand-choc text-brand-tile', compact ? 'h-36' : 'h-44')}>
      {b.image && <Image src={b.image} alt="" fill unoptimized sizes="600px" className="object-cover opacity-60" />}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-choc/90 via-brand-choc/30 to-transparent" />
      <div className="relative p-4">
        <p className="font-display text-lg font-bold leading-tight">{b.title || 'Banner title'}</p>
        <p className="mt-0.5 text-xs text-brand-tile/75">{b.subtitle || 'Banner subtitle'}</p>
        {b.ctaText && <span className="mt-2 inline-block rounded-lg bg-brand-yellow px-3 py-1 text-xs font-semibold text-brand-choc">{b.ctaText}</span>}
      </div>
    </div>
  );
}

function BannerForm({ open, banner, onClose, onSave }: { open: boolean; banner: Banner | null; onClose: () => void; onSave: (v: Omit<Banner, 'id'>) => void }) {
  const { values, setValues, errors, setErrors, set } = useFormState(EMPTY);
  useEffect(() => { if (open) { setErrors({}); setValues(banner ? { ...banner } : EMPTY); } }, [open, banner, setValues, setErrors]);
  const submit = () => {
    const next: Partial<Record<keyof typeof EMPTY, string>> = {};
    if (values.title.trim().length < 3) next.title = 'Title must be at least 3 characters.';
    if (values.ctaText.trim() && !values.ctaUrl.trim()) next.ctaUrl = 'Add a destination for the button.';
    if (values.ctaUrl.trim() && !/^(\/|https?:\/\/)/.test(values.ctaUrl.trim())) next.ctaUrl = 'Use a path like /menu or a full https:// link.';
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave({ ...values, title: values.title.trim(), subtitle: values.subtitle.trim(), ctaText: values.ctaText.trim(), ctaUrl: values.ctaUrl.trim() });
  };
  return (
    <Modal open={open} onClose={onClose} title={banner ? 'Edit banner' : 'Add banner'} size="lg" footer={<><Btn onClick={onClose}>Cancel</Btn><Btn variant="primary" onClick={submit}>Save Banner</Btn></>}>
      <div className="grid gap-6 md:grid-cols-2">
        <form className="space-y-4" noValidate onSubmit={(e) => { e.preventDefault(); submit(); }}>
          <TextField label="Title" value={values.title} onChange={(e) => set('title', e.target.value)} error={errors.title} />
          <TextField label="Subtitle" value={values.subtitle} onChange={(e) => set('subtitle', e.target.value)} />
          <ImageUpload label="Banner image" value={values.image} onChange={(v) => set('image', v)} />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="CTA text" value={values.ctaText} onChange={(e) => set('ctaText', e.target.value)} placeholder="Order now" />
            <TextField label="CTA destination" value={values.ctaUrl} onChange={(e) => set('ctaUrl', e.target.value)} error={errors.ctaUrl} placeholder="/menu" />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-brand-choc/10 px-4 py-3"><span className="text-sm font-semibold">Active</span><Toggle checked={values.active} onChange={(v) => set('active', v)} label="Banner active" /></div>
        </form>
        <div><p className="mb-2 text-sm font-semibold">Live preview</p><BannerPreview b={values} /></div>
      </div>
    </Modal>
  );
}

export default function BannersPage() {
  const { banners, setBanners, log } = useAdminStore();
  const toast = useToast();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Banner | null>(null);
  const [deleting, setDeleting] = useState<Banner | null>(null);

  const save = (v: Omit<Banner, 'id'>) => {
    if (editing) { setBanners((p) => p.map((b) => (b.id === editing.id ? { ...b, ...v } : b))); log('Banners', 'Updated', `Updated banner: ${v.title}`); toast.success('Banner updated.'); }
    else { setBanners((p) => [...p, { id: uid('b'), ...v }]); log('Banners', 'Created', `Created banner: ${v.title}`); toast.success('Banner added.'); }
    setFormOpen(false);
  };
  const move = (i: number, d: -1 | 1) => setBanners((p) => { const n = [...p]; const j = i + d; if (j < 0 || j >= n.length) return p; [n[i], n[j]] = [n[j], n[i]]; return n; });
  const toggle = (b: Banner) => { setBanners((p) => p.map((x) => (x.id === b.id ? { ...x, active: !x.active } : x))); toast.info(`"${b.title}" ${b.active ? 'deactivated' : 'activated'}.`); };

  return (
    <div>
      <PageHeader title="Banners" description="Homepage banners, shown in the order below." actions={<Btn variant="primary" icon={<Plus className="h-4 w-4" />} onClick={() => { setEditing(null); setFormOpen(true); }}>Add Banner</Btn>} />
      {banners.length === 0 && <Card><EmptyState title="No banners yet" hint="Add a banner to feature on the homepage." /></Card>}
      <div className="grid gap-4 lg:grid-cols-2">
        {banners.map((b, i) => (
          <Card key={b.id} hover className="space-y-3">
            <BannerPreview b={b} compact />
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={b.active ? 'green' : 'neutral'} dot>{b.active ? 'Active' : 'Inactive'}</Badge>
              <span className="text-xs text-brand-choc/55">Order {i + 1}{b.ctaUrl && ` · ${b.ctaUrl}`}</span>
              <div className="ml-auto flex items-center gap-0.5">
                <Toggle checked={b.active} onChange={() => toggle(b)} label={`Toggle ${b.title}`} />
                <IconBtn label="Move up" disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp className="h-4 w-4" /></IconBtn>
                <IconBtn label="Move down" disabled={i === banners.length - 1} onClick={() => move(i, 1)}><ArrowDown className="h-4 w-4" /></IconBtn>
                <IconBtn label={`Edit ${b.title}`} onClick={() => { setEditing(b); setFormOpen(true); }}><Pencil className="h-4 w-4" /></IconBtn>
                <IconBtn label={`Delete ${b.title}`} onClick={() => setDeleting(b)} className="hover:!text-brand-red"><Trash2 className="h-4 w-4" /></IconBtn>
              </div>
            </div>
          </Card>
        ))}
      </div>
      <BannerForm open={formOpen} banner={editing} onClose={() => setFormOpen(false)} onSave={save} />
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} danger confirmLabel="Delete banner" title="Delete this banner?" message={<><strong>{deleting?.title}</strong> will be removed.</>}
        onConfirm={() => { if (!deleting) return; setBanners((p) => p.filter((b) => b.id !== deleting.id)); log('Banners', 'Deleted', `Deleted banner: ${deleting.title}`); toast.success('Banner deleted.'); }} />
    </div>
  );
}
