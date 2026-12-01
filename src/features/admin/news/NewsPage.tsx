'use client';

import { useEffect, useMemo, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { Btn, IconBtn, MiniStat, PageHeader, StatusBadge, Thumb } from '@/components/admin/ui/primitives';
import { DataTable, type Column } from '@/components/admin/ui/DataTable';
import { FilterSelect, ImageUpload, SearchInput, SelectField, TextAreaField, TextField, useFormState } from '@/components/admin/ui/form';
import { ConfirmDialog, Modal } from '@/components/admin/ui/Modal';
import { useToast } from '@/components/admin/ui/toast';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { CURRENT_ADMIN } from '@/features/admin/lib/constants';
import { formatDate, uid } from '@/features/admin/lib/utils';
import { useNewParam } from '@/features/admin/shell/useNewParam';
import type { Article } from '@/features/admin/types/models';

const CATEGORIES = ['Company News', 'Franchise', 'Menu', 'Events', 'Community'];
const blank = (): Omit<Article, 'id'> => ({ title: '', description: '', category: CATEGORIES[0], author: CURRENT_ADMIN.name, date: new Date().toISOString().slice(0, 10), cover: '', status: 'Draft', seoTitle: '', seoDescription: '' });

function ArticleForm({ open, article, onClose, onSave }: { open: boolean; article: Article | null; onClose: () => void; onSave: (v: Omit<Article, 'id'>) => void }) {
  const { values, setValues, errors, setErrors, set } = useFormState(blank());
  useEffect(() => { if (open) { setErrors({}); setValues(article ? { ...article } : blank()); } }, [open, article, setValues, setErrors]);
  const submit = () => {
    const next: Partial<Record<keyof Article, string>> = {};
    if (values.title.trim().length < 3) next.title = 'Title must be at least 3 characters.';
    if (values.description.trim().length < 10) next.description = 'Description must be at least 10 characters.';
    if (!values.author.trim()) next.author = 'Author is required.';
    if (!values.date) next.date = 'Choose a publication date.';
    if (values.seoTitle.length > 60) next.seoTitle = 'Keep the SEO title under 60 characters.';
    if (values.seoDescription.length > 160) next.seoDescription = 'Keep the SEO description under 160 characters.';
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave({ ...values, title: values.title.trim(), description: values.description.trim() });
  };
  return (
    <Modal open={open} onClose={onClose} title={article ? 'Edit article' : 'Create article'} size="lg" footer={<><Btn onClick={onClose}>Cancel</Btn><Btn variant="primary" onClick={submit}>Save Article</Btn></>}>
      <form className="grid gap-4 sm:grid-cols-2" noValidate onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <TextField label="Article title" wrapperClassName="sm:col-span-2" value={values.title} onChange={(e) => set('title', e.target.value)} error={errors.title} />
        <TextAreaField label="Description" wrapperClassName="sm:col-span-2" value={values.description} onChange={(e) => set('description', e.target.value)} error={errors.description} />
        <div className="sm:col-span-2"><ImageUpload label="Cover image" value={values.cover} onChange={(v) => set('cover', v)} /></div>
        <SelectField label="Category" options={CATEGORIES} value={values.category} onChange={(e) => set('category', e.target.value)} />
        <TextField label="Author" value={values.author} onChange={(e) => set('author', e.target.value)} error={errors.author} />
        <TextField label="Publication date" type="date" value={values.date} onChange={(e) => set('date', e.target.value)} error={errors.date} />
        <SelectField label="Status" options={['Draft', 'Published']} value={values.status} onChange={(e) => set('status', e.target.value as Article['status'])} />
        <TextField label="SEO title" wrapperClassName="sm:col-span-2" value={values.seoTitle} onChange={(e) => set('seoTitle', e.target.value)} error={errors.seoTitle} hint={`${values.seoTitle.length}/60 characters`} />
        <TextAreaField label="SEO description" wrapperClassName="sm:col-span-2" rows={2} value={values.seoDescription} onChange={(e) => set('seoDescription', e.target.value)} error={errors.seoDescription} hint={`${values.seoDescription.length}/160 characters`} />
      </form>
    </Modal>
  );
}

export default function NewsPage() {
  const { articles, setArticles, log } = useAdminStore();
  const toast = useToast();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Article | null>(null);
  const [deleting, setDeleting] = useState<Article | null>(null);
  useNewParam(() => { setEditing(null); setFormOpen(true); });

  const rows = useMemo(() => articles.filter((a) => (!q || `${a.title} ${a.author}`.toLowerCase().includes(q.toLowerCase())) && (!status || a.status === status) && (!category || a.category === category)), [articles, q, status, category]);

  const save = (v: Omit<Article, 'id'>) => {
    if (editing) { setArticles((p) => p.map((a) => (a.id === editing.id ? { ...a, ...v } : a))); log('News', 'Updated', `Updated article: ${v.title}`); toast.success('Article updated.'); }
    else { setArticles((p) => [{ id: uid('n'), ...v }, ...p]); log('News', v.status === 'Published' ? 'Published' : 'Created', `${v.status === 'Published' ? 'Published article' : 'Created article draft'}: ${v.title}`); toast.success(v.status === 'Published' ? 'Article published.' : 'Draft saved.'); }
    setFormOpen(false);
  };

  const columns: Column<Article>[] = [
    { key: 'cover', header: 'Cover', render: (a) => <Thumb src={a.cover} alt={a.title} className="h-12 w-16" fallback="📰" /> },
    { key: 'title', header: 'Article', sortValue: (a) => a.title.toLowerCase(), render: (a) => <div className="min-w-[220px]"><p className="font-semibold">{a.title}</p><p className="line-clamp-1 text-xs text-brand-choc/55">{a.description}</p></div> },
    { key: 'category', header: 'Category', sortValue: (a) => a.category, render: (a) => a.category },
    { key: 'author', header: 'Author', sortValue: (a) => a.author, render: (a) => a.author },
    { key: 'date', header: 'Date', sortValue: (a) => a.date, render: (a) => <span className="whitespace-nowrap">{formatDate(a.date)}</span> },
    { key: 'status', header: 'Status', sortValue: (a) => a.status, render: (a) => <StatusBadge status={a.status} /> },
    { key: 'actions', header: 'Actions', className: 'text-right', render: (a) => (
      <div className="flex justify-end gap-0.5">
        <IconBtn label={`Edit ${a.title}`} onClick={() => { setEditing(a); setFormOpen(true); }}><Pencil className="h-4 w-4" /></IconBtn>
        <IconBtn label={`Delete ${a.title}`} onClick={() => setDeleting(a)} className="hover:!text-brand-red"><Trash2 className="h-4 w-4" /></IconBtn>
      </div>) },
  ];

  return (
    <div>
      <PageHeader title="News & Articles" description="Write and publish company news." actions={<Btn variant="primary" icon={<Plus className="h-4 w-4" />} onClick={() => { setEditing(null); setFormOpen(true); }}>Create Article</Btn>} />
      <div className="mb-5 grid grid-cols-3 gap-3">
        <MiniStat label="Articles" value={articles.length} />
        <MiniStat label="Published" value={articles.filter((a) => a.status === 'Published').length} tone="text-green-700" />
        <MiniStat label="Drafts" value={articles.filter((a) => a.status === 'Draft').length} />
      </div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <SearchInput value={q} onChange={setQ} placeholder="Search articles…" />
        <FilterSelect label="Filter by category" value={category} onChange={setCategory} options={CATEGORIES} allLabel="All categories" />
        <FilterSelect label="Filter by status" value={status} onChange={setStatus} options={['Draft', 'Published']} allLabel="All statuses" />
      </div>
      <DataTable rows={rows} columns={columns} rowKey={(a) => a.id} defaultSort={{ key: 'date', dir: 'desc' }} empty={{ title: 'No articles found' }} />
      <ArticleForm open={formOpen} article={editing} onClose={() => setFormOpen(false)} onSave={save} />
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} danger confirmLabel="Delete article" title="Delete this article?" message={<><strong>{deleting?.title}</strong> will be removed permanently.</>}
        onConfirm={() => { if (!deleting) return; setArticles((p) => p.filter((a) => a.id !== deleting.id)); log('News', 'Deleted', `Deleted article: ${deleting.title}`); toast.success('Article deleted.'); }} />
    </div>
  );
}
