'use client';

import { useEffect } from 'react';
import { Modal } from '@/components/admin/ui/Modal';
import { Btn } from '@/components/admin/ui/primitives';
import { ImageUpload, SelectField, TextAreaField, TextField, ToggleRow, useFormState } from '@/components/admin/ui/form';
import { PRODUCT_CATEGORIES } from '@/features/admin/lib/constants';
import type { Product, ProductCategory } from '@/features/admin/types/models';

interface FormValues {
  name: string; description: string; image: string; category: ProductCategory;
  price: string; available: boolean; featured: boolean; seasonal: boolean;
}
const EMPTY: FormValues = { name: '', description: '', image: '', category: 'Fries', price: '', available: true, featured: false, seasonal: false };

export type ProductInput = Omit<Product, 'id' | 'updatedAt'>;

interface Props { open: boolean; onClose: () => void; product: Product | null; onSave: (input: ProductInput) => void }

export default function ProductForm({ open, onClose, product, onSave }: Props) {
  const { values, setValues, errors, setErrors, set } = useFormState<FormValues>(EMPTY);

  useEffect(() => {
    if (!open) return;
    setErrors({});
    setValues(product ? { name: product.name, description: product.description, image: product.image, category: product.category, price: String(product.price), available: product.available, featured: product.featured, seasonal: product.seasonal } : EMPTY);
  }, [open, product, setValues, setErrors]);

  const submit = () => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    const price = Number(values.price);
    if (values.name.trim().length < 2) next.name = 'Product name must be at least 2 characters.';
    if (values.description.trim().length < 5) next.description = 'Add a short description (5+ characters).';
    if (!values.price || Number.isNaN(price) || price <= 0) next.price = 'Enter a price greater than 0.';
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave({ name: values.name.trim(), description: values.description.trim(), image: values.image, category: values.category, price, available: values.available, featured: values.featured, seasonal: values.seasonal });
  };

  return (
    <Modal open={open} onClose={onClose} title={product ? 'Edit product' : 'Add product'} description="Changes appear in the list instantly (demo data)." size="md"
      footer={<><Btn onClick={onClose}>Cancel</Btn><Btn variant="primary" onClick={submit}>Save Product</Btn></>}>
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); submit(); }} noValidate>
        <TextField label="Product name" value={values.name} onChange={(e) => set('name', e.target.value)} error={errors.name} placeholder="e.g. Golden Longest Fries" />
        <TextAreaField label="Description" value={values.description} onChange={(e) => set('description', e.target.value)} error={errors.description} />
        <ImageUpload label="Product image" value={values.image} onChange={(v) => set('image', v)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField label="Category" options={PRODUCT_CATEGORIES} value={values.category} onChange={(e) => set('category', e.target.value as ProductCategory)} />
          <TextField label="Price (USD)" type="number" inputMode="decimal" step="0.01" min="0" value={values.price} onChange={(e) => set('price', e.target.value)} error={errors.price} placeholder="0.00" />
        </div>
        <div className="space-y-2">
          <ToggleRow label="Available" hint="Shown as in stock on the menu" checked={values.available} onChange={(v) => set('available', v)} />
          <ToggleRow label="Featured product" hint="Highlighted on the website" checked={values.featured} onChange={(v) => set('featured', v)} />
          <ToggleRow label="Seasonal product" hint="Limited-time item" checked={values.seasonal} onChange={(v) => set('seasonal', v)} />
        </div>
      </form>
    </Modal>
  );
}
