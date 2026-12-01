import type { ReactNode } from 'react';

// Shared form bits: labelled field + radio "pill" group.
interface FieldProps {
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

export function Field({ label, error, required, children, className = '' }: FieldProps) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-bold">{label}{required && <span className="text-brand-red"> *</span>}</span>
      {children}
      {error && <span role="alert" className="mt-1 block text-xs font-semibold text-brand-red">{error}</span>}
    </label>
  );
}

interface OptionGroupProps {
  name: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  cols?: string;
}

export function OptionGroup({ name, options, value, onChange, error, cols = 'sm:grid-cols-2' }: OptionGroupProps) {
  return (
    <div>
      <div className={`grid gap-3 ${cols}`} role="radiogroup">
        {options.map((o) => (
          <label key={o} className={`cursor-pointer rounded-2xl border-2 px-4 py-3 text-center text-sm font-bold transition ${value === o ? 'border-brand-choc bg-brand-yellow shadow-pop' : 'border-brand-choc/10 bg-brand-tile hover:border-brand-orange'}`}>
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
      {error && <span role="alert" className="mt-2 block text-xs font-semibold text-brand-red">{error}</span>}
    </div>
  );
}
