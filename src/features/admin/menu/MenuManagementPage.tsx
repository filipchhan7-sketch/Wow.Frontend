'use client';

import { useState } from 'react';
import { ArrowDown, ArrowUp, Eye, ListPlus, Pencil, Plus, Trash2 } from 'lucide-react';
import { Badge, Btn, Card, EmptyState, IconBtn, PageHeader, Thumb } from '@/components/admin/ui/primitives';
import { TextField, Toggle } from '@/components/admin/ui/form';
import { ConfirmDialog, Modal } from '@/components/admin/ui/Modal';
import { useToast } from '@/components/admin/ui/toast';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { formatPrice, uid } from '@/features/admin/lib/utils';
import type { MenuCategory } from '@/features/admin/types/models';

export default function MenuManagementPage() {
  const { categories, setCategories, products, setProducts, log } = useAdminStore();
  const toast = useToast();
  const [catForm, setCatForm] = useState<{ open: boolean; cat: MenuCategory | null }>({ open: false, cat: null });
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('🍟');
  const [nameError, setNameError] = useState('');
  const [assigning, setAssigning] = useState<MenuCategory | null>(null);
  const [deleting, setDeleting] = useState<MenuCategory | null>(null);
  const [preview, setPreview] = useState(false);

  const openCatForm = (cat: MenuCategory | null) => { setCatForm({ open: true, cat }); setName(cat?.name ?? ''); setEmoji(cat?.emoji ?? '🍟'); setNameError(''); };
  const saveCat = () => {
    const trimmed = name.trim();
    if (trimmed.length < 2) { setNameError('Category name must be at least 2 characters.'); return; }
    if (categories.some((c) => c.name.toLowerCase() === trimmed.toLowerCase() && c.id !== catForm.cat?.id)) { setNameError('A category with this name already exists.'); return; }
    if (catForm.cat) { const id = catForm.cat.id; setCategories((p) => p.map((c) => (c.id === id ? { ...c, name: trimmed, emoji } : c))); log('Menu', 'Updated', `Renamed menu category: ${trimmed}`); toast.success('Category updated.'); }
    else { setCategories((p) => [...p, { id: uid('c'), name: trimmed, emoji, productIds: [] }]); log('Menu', 'Created', `Created menu category: ${trimmed}`); toast.success('Category created.'); }
    setCatForm({ open: false, cat: null });
  };
  const move = (idx: number, dir: -1 | 1) => setCategories((p) => { const n = [...p]; const j = idx + dir; if (j < 0 || j >= n.length) return p; [n[idx], n[j]] = [n[j], n[idx]]; return n; });
  const toggleProduct = (catId: string, productId: string) => setCategories((p) => p.map((c) => (c.id !== catId ? c : { ...c, productIds: c.productIds.includes(productId) ? c.productIds.filter((x) => x !== productId) : [...c.productIds, productId] })));
  const toggleAvail = (id: string) => setProducts((p) => p.map((x) => (x.id === id ? { ...x, available: !x.available, updatedAt: new Date().toISOString() } : x)));
  const byId = new Map(products.map((p) => [p.id, p]));
  const assigningLive = assigning ? categories.find((c) => c.id === assigning.id) ?? null : null;

  return (
    <div>
      <PageHeader title="Menu Management" description="Organise products into menu categories and control what customers see."
        actions={<><Btn icon={<Eye className="h-4 w-4" />} onClick={() => setPreview(true)}>Preview Menu</Btn><Btn variant="primary" icon={<Plus className="h-4 w-4" />} onClick={() => openCatForm(null)}>Create Category</Btn></>} />
      {categories.length === 0 && <Card><EmptyState title="No menu categories yet" hint="Create your first category to start organising the menu." /></Card>}
      <div className="grid gap-4 lg:grid-cols-2">
        {categories.map((c, idx) => (
          <Card key={c.id}>
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-yellow/25 text-2xl" aria-hidden>{c.emoji}</span>
              <div className="min-w-0 flex-1"><h3 className="truncate font-display text-lg font-semibold">{c.name}</h3><p className="text-xs text-brand-choc/55">{c.productIds.length} products · position {idx + 1}</p></div>
              <IconBtn label={`Move ${c.name} up`} disabled={idx === 0} onClick={() => move(idx, -1)}><ArrowUp className="h-4 w-4" /></IconBtn>
              <IconBtn label={`Move ${c.name} down`} disabled={idx === categories.length - 1} onClick={() => move(idx, 1)}><ArrowDown className="h-4 w-4" /></IconBtn>
            </div>
            <ul className="divide-y divide-brand-choc/8">
              {c.productIds.map((id) => byId.get(id)).filter((p) => !!p).map((p) => (
                <li key={p.id} className="flex items-center gap-3 py-2">
                  <Thumb src={p.image} alt={p.name} className="h-10 w-10" fallback={p.category === 'Drinks' ? '🥤' : '🍟'} />
                  <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{p.name}</p><p className="text-xs text-brand-choc/55">{formatPrice(p.price)}</p></div>
                  <Toggle checked={p.available} onChange={() => toggleAvail(p.id)} label={`Toggle availability for ${p.name}`} />
                  <IconBtn label={`Remove ${p.name} from ${c.name}`} onClick={() => toggleProduct(c.id, p.id)} className="hover:!text-brand-red"><Trash2 className="h-4 w-4" /></IconBtn>
                </li>
              ))}
              {c.productIds.length === 0 && <li className="py-4 text-center text-sm text-brand-choc/50">No products in this category.</li>}
            </ul>
            <div className="mt-3 flex flex-wrap gap-2 border-t border-brand-choc/8 pt-3">
              <Btn size="sm" icon={<ListPlus className="h-4 w-4" />} onClick={() => setAssigning(c)}>Add products</Btn>
              <Btn size="sm" icon={<Pencil className="h-4 w-4" />} onClick={() => openCatForm(c)}>Edit</Btn>
              <Btn size="sm" variant="ghost" className="ml-auto !text-brand-red" icon={<Trash2 className="h-4 w-4" />} onClick={() => setDeleting(c)}>Delete</Btn>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={catForm.open} onClose={() => setCatForm({ open: false, cat: null })} title={catForm.cat ? 'Edit category' : 'Create category'} size="sm"
        footer={<><Btn onClick={() => setCatForm({ open: false, cat: null })}>Cancel</Btn><Btn variant="primary" onClick={saveCat}>Save Category</Btn></>}>
        <form className="space-y-4" noValidate onSubmit={(e) => { e.preventDefault(); saveCat(); }}>
          <TextField label="Category name" value={name} onChange={(e) => { setName(e.target.value); setNameError(''); }} error={nameError} placeholder="e.g. Combos" />
          <TextField label="Emoji" value={emoji} maxLength={4} onChange={(e) => setEmoji(e.target.value)} hint="Shown next to the category name." />
        </form>
      </Modal>

      <Modal open={!!assigningLive} onClose={() => setAssigning(null)} title={`Add products to ${assigningLive?.name ?? ''}`} description="Tick the products that belong in this category." size="md" footer={<Btn variant="primary" onClick={() => { setAssigning(null); toast.success('Category products updated.'); }}>Done</Btn>}>
        <ul className="divide-y divide-brand-choc/8">
          {products.map((p) => (
            <li key={p.id}><label className="flex cursor-pointer items-center gap-3 py-2.5">
              <input type="checkbox" className="h-4 w-4 accent-brand-red" checked={!!assigningLive?.productIds.includes(p.id)} onChange={() => assigningLive && toggleProduct(assigningLive.id, p.id)} />
              <Thumb src={p.image} alt={p.name} className="h-9 w-9" fallback="🍟" /><span className="flex-1 text-sm font-semibold">{p.name}</span><span className="text-xs text-brand-choc/55">{p.category}</span>
            </label></li>
          ))}
        </ul>
      </Modal>

      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} danger confirmLabel="Delete category" title="Delete this category?" message={<>The category <strong>{deleting?.name}</strong> will be removed. Its products stay in the product list.</>}
        onConfirm={() => { if (!deleting) return; setCategories((p) => p.filter((c) => c.id !== deleting.id)); log('Menu', 'Deleted', `Deleted menu category: ${deleting.name}`); toast.success('Category deleted.'); }} />

      <Modal open={preview} onClose={() => setPreview(false)} title="Menu preview" description="Only available products are shown to customers." size="lg" footer={<Btn onClick={() => setPreview(false)}>Close</Btn>}>
        <div className="space-y-6">
          {categories.map((c) => {
            const items = c.productIds.flatMap((id) => { const p = byId.get(id); return p?.available ? [p] : []; });
            return (
              <section key={c.id}>
                <h3 className="mb-2 flex items-center gap-2 font-display text-lg font-bold"><span aria-hidden>{c.emoji}</span>{c.name}</h3>
                {items.length === 0 ? <p className="text-sm text-brand-choc/50">No available products.</p> : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {items.map((p) => (
                      <div key={p.id} className="flex items-center gap-3 rounded-2xl bg-brand-tile p-3">
                        <Thumb src={p.image} alt={p.name} className="h-14 w-14" fallback="🍟" />
                        <div className="min-w-0 flex-1"><p className="truncate font-semibold">{p.name}</p><p className="text-xs text-brand-choc/60">{formatPrice(p.price)}</p></div>
                        {p.featured && <Badge tone="yellow">★</Badge>}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </Modal>
    </div>
  );
}
