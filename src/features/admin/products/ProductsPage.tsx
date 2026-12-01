'use client';

import { useMemo, useState } from 'react';
import { Eye, Pencil, Plus, Star, Trash2 } from 'lucide-react';
import { Badge, Btn, IconBtn, MiniStat, PageHeader, StatusBadge, Thumb } from '@/components/admin/ui/primitives';
import { DataTable, type Column } from '@/components/admin/ui/DataTable';
import { FilterSelect, SearchInput, Toggle } from '@/components/admin/ui/form';
import { ConfirmDialog, Modal } from '@/components/admin/ui/Modal';
import { useToast } from '@/components/admin/ui/toast';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { PRODUCT_CATEGORIES } from '@/features/admin/lib/constants';
import { formatDate, formatPrice, uid } from '@/features/admin/lib/utils';
import { useNewParam } from '@/features/admin/shell/useNewParam';
import type { Product } from '@/features/admin/types/models';
import ProductForm, { type ProductInput } from '@/features/admin/products/ProductForm';

export default function ProductsPage() {
  const { products, setProducts, setCategories, log } = useAdminStore();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [availability, setAvailability] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [viewing, setViewing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);

  useNewParam(() => { setEditing(null); setFormOpen(true); });

  const rows = useMemo(() => products.filter((p) =>
    (!q || `${p.name} ${p.description}`.toLowerCase().includes(q.toLowerCase())) &&
    (!category || p.category === category) &&
    (!availability || (availability === 'Available' ? p.available : !p.available)),
  ), [products, q, category, availability]);

  const openAdd = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (p: Product) => { setEditing(p); setFormOpen(true); };

  const save = (input: ProductInput) => {
    const now = new Date().toISOString();
    if (editing) {
      setProducts((prev) => prev.map((p) => (p.id === editing.id ? { ...p, ...input, updatedAt: now } : p)));
      log('Products', 'Updated', `Updated product: ${input.name}`);
      toast.success(`"${input.name}" updated.`);
    } else {
      setProducts((prev) => [{ id: uid('p'), ...input, updatedAt: now }, ...prev]);
      log('Products', 'Created', `Created a new product: ${input.name}`);
      toast.success(`"${input.name}" added.`);
    }
    setFormOpen(false);
  };

  const toggleAvailability = (p: Product) => {
    setProducts((prev) => prev.map((x) => (x.id === p.id ? { ...x, available: !x.available, updatedAt: new Date().toISOString() } : x)));
    log('Products', 'Updated', `${p.available ? 'Marked unavailable' : 'Marked available'}: ${p.name}`);
    toast.info(`${p.name} is now ${p.available ? 'unavailable' : 'available'}.`);
  };

  const remove = (p: Product) => {
    setProducts((prev) => prev.filter((x) => x.id !== p.id));
    setCategories((prev) => prev.map((c) => ({ ...c, productIds: c.productIds.filter((id) => id !== p.id) })));
    log('Products', 'Deleted', `Deleted product: ${p.name}`);
    toast.success(`"${p.name}" deleted.`);
  };

  const columns: Column<Product>[] = [
    { key: 'image', header: 'Image', render: (p) => <Thumb src={p.image} alt={p.name} className="h-12 w-12" fallback={p.category === 'Drinks' ? '🥤' : '🍟'} /> },
    { key: 'name', header: 'Product', sortValue: (p) => p.name.toLowerCase(), render: (p) => <div className="min-w-[160px]"><p className="font-semibold">{p.name}</p>{p.seasonal && <Badge tone="purple">Seasonal</Badge>}</div> },
    { key: 'category', header: 'Category', sortValue: (p) => p.category, render: (p) => p.category },
    { key: 'price', header: 'Price', sortValue: (p) => p.price, render: (p) => <span className="font-semibold">{formatPrice(p.price)}</span> },
    { key: 'available', header: 'Availability', sortValue: (p) => Number(p.available), render: (p) => (
      <div className="flex items-center gap-2"><Toggle checked={p.available} onChange={() => toggleAvailability(p)} label={`Toggle availability for ${p.name}`} /><span className="text-xs text-brand-choc/60">{p.available ? 'Available' : 'Unavailable'}</span></div>) },
    { key: 'featured', header: 'Featured', sortValue: (p) => Number(p.featured), render: (p) => p.featured ? <Badge tone="yellow"><Star className="h-3 w-3 fill-current" />Featured</Badge> : <span className="text-brand-choc/35">—</span> },
    { key: 'updated', header: 'Last updated', sortValue: (p) => p.updatedAt, render: (p) => <span className="whitespace-nowrap text-brand-choc/65">{formatDate(p.updatedAt)}</span> },
    { key: 'actions', header: 'Actions', className: 'text-right', render: (p) => (
      <div className="flex justify-end gap-0.5">
        <IconBtn label={`View ${p.name}`} onClick={() => setViewing(p)}><Eye className="h-4 w-4" /></IconBtn>
        <IconBtn label={`Edit ${p.name}`} onClick={() => openEdit(p)}><Pencil className="h-4 w-4" /></IconBtn>
        <IconBtn label={`Delete ${p.name}`} onClick={() => setDeleting(p)} className="hover:!text-brand-red"><Trash2 className="h-4 w-4" /></IconBtn>
      </div>) },
  ];

  return (
    <div>
      <PageHeader title="Products" description="Manage the products shown on the WOW POTATO website." actions={<Btn variant="primary" icon={<Plus className="h-4 w-4" />} onClick={openAdd}>Add Product</Btn>} />
      <div className="mb-5 grid grid-cols-3 gap-3">
        <MiniStat label="Total products" value={products.length} />
        <MiniStat label="Active" value={products.filter((p) => p.available).length} tone="text-green-700" />
        <MiniStat label="Inactive" value={products.filter((p) => !p.available).length} tone="text-brand-red" />
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <SearchInput value={q} onChange={setQ} placeholder="Search products…" />
        <FilterSelect label="Filter by category" value={category} onChange={setCategory} options={PRODUCT_CATEGORIES} allLabel="All categories" />
        <FilterSelect label="Filter by availability" value={availability} onChange={setAvailability} options={['Available', 'Unavailable']} allLabel="Any availability" />
      </div>
      <DataTable rows={rows} columns={columns} rowKey={(p) => p.id} pageSize={8} defaultSort={{ key: 'updated', dir: 'desc' }} empty={{ title: 'No products found', hint: 'Try a different search or add a new product.' }} />

      <ProductForm open={formOpen} onClose={() => setFormOpen(false)} product={editing} onSave={save} />
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} danger confirmLabel="Delete product" title="Delete this product?" message={<>This will remove <strong>{deleting?.name}</strong> from the product list and from any menu category. This can&apos;t be undone.</>} onConfirm={() => deleting && remove(deleting)} />
      <Modal open={!!viewing} onClose={() => setViewing(null)} title={viewing?.name ?? ''} description={viewing?.category} size="sm"
        footer={<><Btn onClick={() => setViewing(null)}>Close</Btn><Btn variant="primary" icon={<Pencil className="h-4 w-4" />} onClick={() => { const p = viewing; setViewing(null); if (p) openEdit(p); }}>Edit</Btn></>}>
        {viewing && (
          <div className="space-y-4">
            <Thumb src={viewing.image} alt={viewing.name} className="h-48 w-full" fallback="🍟" />
            <p className="text-sm text-brand-choc/75">{viewing.description}</p>
            <div className="flex flex-wrap items-center gap-2"><span className="font-display text-xl font-bold">{formatPrice(viewing.price)}</span><StatusBadge status={viewing.available ? 'Active' : 'Inactive'} />{viewing.featured && <Badge tone="yellow">Featured</Badge>}{viewing.seasonal && <Badge tone="purple">Seasonal</Badge>}</div>
            <p className="text-xs text-brand-choc/50">Last updated {formatDate(viewing.updatedAt)}</p>
          </div>
        )}
      </Modal>
    </div>
  );
}
