'use client';

import { useId, useRef, useState, type ChangeEvent, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { ImagePlus, Search, X } from 'lucide-react';
import { cn } from '@/features/admin/lib/utils';
import { Thumb } from '@/components/admin/ui/primitives';

const CONTROL = 'w-full rounded-2xl border border-white/90 bg-white/75 px-3.5 py-2.5 text-sm shadow-[inset_0_1px_3px_rgb(var(--brand-dark)/.08)] outline-none backdrop-blur transition placeholder:text-brand-choc/40 focus:border-brand-orange focus:bg-white focus:ring-4 focus:ring-brand-yellow/35';
const CONTROL_ERR = '!border-brand-red focus:!ring-brand-red/15';

export function Field({ label, error, hint, children, htmlFor, className }: { label: string; error?: string; hint?: string; children: ReactNode; htmlFor?: string; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold">{label}</label>
      {children}
      {error ? <p role="alert" className="mt-1 text-xs font-medium text-brand-red">{error}</p> : hint ? <p className="mt-1 text-xs text-brand-choc/50">{hint}</p> : null}
    </div>
  );
}

interface TextProps extends InputHTMLAttributes<HTMLInputElement> { label: string; error?: string; hint?: string; wrapperClassName?: string }
export function TextField({ label, error, hint, wrapperClassName, className, id, ...rest }: TextProps) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <Field label={label} error={error} hint={hint} htmlFor={fid} className={wrapperClassName}>
      <input id={fid} aria-invalid={!!error} className={cn(CONTROL, error && CONTROL_ERR, className)} {...rest} />
    </Field>
  );
}

interface AreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> { label: string; error?: string; hint?: string; wrapperClassName?: string }
export function TextAreaField({ label, error, hint, wrapperClassName, className, id, ...rest }: AreaProps) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <Field label={label} error={error} hint={hint} htmlFor={fid} className={wrapperClassName}>
      <textarea id={fid} rows={3} aria-invalid={!!error} className={cn(CONTROL, 'resize-y', error && CONTROL_ERR, className)} {...rest} />
    </Field>
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> { label: string; options: readonly string[]; error?: string; wrapperClassName?: string }
export function SelectField({ label, options, error, wrapperClassName, className, id, ...rest }: SelectProps) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <Field label={label} error={error} htmlFor={fid} className={wrapperClassName}>
      <select id={fid} className={cn(CONTROL, 'appearance-none bg-[length:16px] pr-9', error && CONTROL_ERR, className)} {...rest}>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </Field>
  );
}

/** Compact select for filter bars. `allLabel` adds an "all" option with value "". */
export function FilterSelect({ value, onChange, options, allLabel, label }: { value: string; onChange: (v: string) => void; options: readonly string[]; allLabel?: string; label: string }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}
      className="min-h-10 rounded-full border border-white/90 bg-white/75 px-4 text-sm font-medium shadow-[inset_0_1px_3px_rgb(var(--brand-dark)/.08)] outline-none backdrop-blur transition focus:border-brand-orange focus:ring-4 focus:ring-brand-yellow/35">
      {allLabel !== undefined && <option value="">{allLabel}</option>}
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

export function SearchInput({ value, onChange, placeholder = 'Search…', className }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string }) {
  return (
    <div className={cn('relative min-w-[200px] flex-1 sm:max-w-xs', className)}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-choc/40" />
      <input type="search" aria-label={placeholder} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="min-h-10 w-full rounded-full border border-white/90 bg-white/75 pl-9 pr-3 text-sm shadow-[inset_0_1px_3px_rgb(var(--brand-dark)/.08)] outline-none backdrop-blur transition placeholder:text-brand-choc/40 focus:border-brand-orange focus:ring-4 focus:ring-brand-yellow/35" />
    </div>
  );
}

export function Toggle({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} disabled={disabled} onClick={() => onChange(!checked)}
      className={cn('relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors disabled:opacity-50', checked ? 'bg-brand-yellow' : 'bg-brand-choc/20')}>
      <span className={cn('inline-block h-5 w-5 rounded-full bg-white shadow transition-transform', checked ? 'translate-x-[22px]' : 'translate-x-0.5')} />
    </button>
  );
}

export function ToggleRow({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-brand-choc/10 px-4 py-3">
      <div>
        <p className="text-sm font-semibold">{label}</p>
        {hint && <p className="text-xs text-brand-choc/55">{hint}</p>}
      </div>
      <Toggle checked={checked} onChange={onChange} label={label} />
    </div>
  );
}

/** Local-only image picker: previews via an object URL, nothing is uploaded in Phase 1. */
export function ImageUpload({ value, onChange, label = 'Image' }: { value: string; onChange: (url: string) => void; label?: string }) {
  const ref = useRef<HTMLInputElement>(null);
  const [err, setErr] = useState('');
  const pick = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { setErr('Please choose an image file.'); return; }
    if (file.size > 5 * 1024 * 1024) { setErr('Image must be under 5 MB.'); return; }
    setErr('');
    onChange(URL.createObjectURL(file));
    e.target.value = '';
  };
  return (
    <Field label={label} error={err} hint="PNG, JPG or WebP up to 5 MB. Preview only in Phase 1.">
      <div className="flex items-center gap-3">
        <Thumb src={value} alt={`${label} preview`} className="h-20 w-20" fallback="🖼️" />
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => ref.current?.click()} className="inline-flex min-h-9 items-center gap-2 rounded-xl border border-brand-choc/15 px-3 text-sm font-semibold transition hover:bg-brand-choc/5">
            <ImagePlus className="h-4 w-4" />{value ? 'Change' : 'Upload'}
          </button>
          {value && (
            <button type="button" onClick={() => onChange('')} className="inline-flex min-h-9 items-center gap-1 rounded-xl px-3 text-sm font-semibold text-brand-red transition hover:bg-brand-red/10">
              <X className="h-4 w-4" />Remove
            </button>
          )}
        </div>
        <input ref={ref} type="file" accept="image/*" className="hidden" onChange={pick} aria-label={`${label} file`} />
      </div>
    </Field>
  );
}

export function Segmented<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: ReadonlyArray<{ value: T; label: string }>; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="inline-flex rounded-full border border-white/80 bg-white/45 p-1 shadow-[inset_0_1px_3px_rgb(var(--brand-dark)/.08)] backdrop-blur">
      {options.map((o) => (
        <button key={o.value} type="button" role="tab" aria-selected={value === o.value} onClick={() => onChange(o.value)}
          className={cn('min-h-8 rounded-full px-4 text-xs font-bold transition', value === o.value ? 'bg-gradient-to-b from-[#FFE08A] to-brand-yellow text-brand-choc shadow-[inset_0_1px_0_rgb(255_255_255/.9),0_6px_12px_-6px_rgb(247_172_0/.8)]' : 'text-brand-choc/60 hover:text-brand-choc')}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Tiny form helper: typed values + per-field errors. */
export function useFormState<T extends object>(initial: T) {
  const [values, setValues] = useState<T>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const set = <K extends keyof T>(key: K, v: T[K]) => {
    setValues((p) => ({ ...p, [key]: v }));
    setErrors((p) => (p[key] ? { ...p, [key]: undefined } : p));
  };
  return { values, setValues, errors, setErrors, set };
}

export const isEmail = (s: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
