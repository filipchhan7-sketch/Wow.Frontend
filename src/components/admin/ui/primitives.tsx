'use client';

import Image from 'next/image';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn, initials } from '@/features/admin/lib/utils';
import { STATUS_COLORS } from '@/features/admin/lib/constants';
import type { ApplicationStatus } from '@/features/admin/types/models';

/** Liquid-glass panel. Pass `glass={false}` for a flat solid card. */
export function Card({ className, children, hover = false, glass = true }: { className?: string; children: ReactNode; hover?: boolean; glass?: boolean }) {
  return (
    <div className={cn(
      glass ? 'liquid-glass rounded-[28px] p-6' : 'rounded-2xl border border-brand-choc/10 bg-white p-5 shadow-[0_1px_2px_rgb(var(--brand-dark)/.05)]',
      hover && 'transition duration-300 hover:-translate-y-1', hover && !glass && 'hover:shadow-card', className)}>
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
      <div>
        <h3 className="font-display text-lg font-semibold leading-tight">{title}</h3>
        {subtitle && <p className="mt-0.5 text-xs text-brand-choc/55">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

type Variant = 'primary' | 'dark' | 'outline' | 'ghost' | 'danger';
const VARIANTS: Record<Variant, string> = {
  primary: 'glass-pill-primary hover:-translate-y-0.5',
  dark: 'border border-white/10 bg-gradient-to-b from-brand-charred to-brand-choc text-brand-tile shadow-[inset_0_1.5px_0_rgb(255_255_255/.18),0_10px_22px_-10px_rgb(var(--brand-dark)/.7)] hover:-translate-y-0.5',
  outline: 'glass-pill-secondary hover:-translate-y-0.5',
  ghost: 'text-brand-choc/70 hover:bg-white/60 hover:text-brand-choc',
  danger: 'border border-white/20 bg-gradient-to-b from-brand-red to-brand-crimson text-white shadow-[inset_0_1.5px_0_rgb(255_255_255/.3),0_10px_22px_-10px_rgb(var(--brand-scarlet)/.8)] hover:-translate-y-0.5',
};

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: Variant; size?: 'sm' | 'md'; icon?: ReactNode }
export function Btn({ variant = 'outline', size = 'md', icon, className, children, type = 'button', ...rest }: BtnProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-bold transition duration-200 active:scale-[.97] disabled:pointer-events-none disabled:opacity-50',
        size === 'sm' ? 'min-h-8 px-3 text-xs' : 'min-h-10 px-4 text-sm',
        VARIANTS[variant], className,
      )}
      {...rest}
    >
      {icon}{children}
    </button>
  );
}

export function IconBtn({ label, className, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button type="button" aria-label={label} title={label} className={cn('inline-flex h-9 w-9 items-center justify-center rounded-lg text-brand-choc/60 transition hover:bg-white/70 hover:text-brand-choc active:scale-95 disabled:opacity-40', className)} {...rest}>
      {children}
    </button>
  );
}

const TONES = {
  neutral: 'bg-brand-choc/8 text-brand-choc/70',
  green: 'bg-green-100 text-green-800',
  amber: 'bg-amber-100 text-amber-800',
  blue: 'bg-blue-100 text-blue-800',
  red: 'bg-red-100 text-red-800',
  yellow: 'bg-brand-yellow/30 text-brand-choc',
  purple: 'bg-violet-100 text-violet-800',
} as const;
export type Tone = keyof typeof TONES;

export function Badge({ tone = 'neutral', children, dot }: { tone?: Tone; children: ReactNode; dot?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold', TONES[tone])}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}{children}
    </span>
  );
}

const STATUS_TONE: Record<string, Tone> = {
  Pending: 'amber', 'Under Review': 'blue', Approved: 'green', Rejected: 'red',
  New: 'blue', Contacted: 'amber', Qualified: 'purple', Partner: 'green', Declined: 'red',
  Active: 'green', Inactive: 'neutral', Published: 'green', Draft: 'neutral',
  High: 'red', Medium: 'amber', Low: 'neutral',
};
export function StatusBadge({ status }: { status: string }) {
  return <Badge tone={STATUS_TONE[status] ?? 'neutral'} dot>{status}</Badge>;
}
export const statusColor = (s: ApplicationStatus): string => STATUS_COLORS[s];

/** Image with graceful placeholder. Uses unoptimized so local blob previews work too. */
export function Thumb({ src, alt, className, fallback }: { src?: string; alt: string; className?: string; fallback?: string }) {
  if (!src) {
    return <div aria-hidden className={cn('flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-brand-yellow/25 text-xl', className)}>{fallback ?? '🍟'}</div>;
  }
  return (
    <span className={cn('relative block shrink-0 overflow-hidden rounded-xl bg-brand-yellow/20', className)}>
      <Image src={src} alt={alt} fill sizes="160px" unoptimized className="object-cover" />
    </span>
  );
}

export function Avatar({ name, size = 36, online }: { name: string; size?: number; online?: boolean }) {
  return (
    <span className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
      <span className="flex h-full w-full items-center justify-center rounded-full bg-brand-choc font-display text-xs font-semibold text-brand-yellow" style={{ fontSize: size * 0.36 }}>
        {initials(name)}
      </span>
      {online !== undefined && (
        <span className={cn('absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white', online ? 'bg-green-500' : 'bg-brand-choc/30')} aria-label={online ? 'Online' : 'Offline'} />
      )}
    </span>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-xl bg-brand-choc/8', className)} />;
}

export function EmptyState({ title, hint, action }: { title: string; hint?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
      <div className="mb-3 text-4xl" aria-hidden>🥔</div>
      <p className="font-display text-lg font-semibold">{title}</p>
      {hint && <p className="mt-1 max-w-sm text-sm text-brand-choc/55">{hint}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="font-display text-2xl font-bold sm:text-3xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-brand-choc/60">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

/** Small summary tile used at the top of module pages. */
export function MiniStat({ label, value, tone }: { label: string; value: ReactNode; tone?: string }) {
  return (
    <Card hover className="!rounded-3xl !p-4">
      <p className="text-xs font-medium text-brand-choc/60">{label}</p>
      <p className={cn('mt-1 font-display text-2xl font-bold', tone)}>{value}</p>
    </Card>
  );
}
