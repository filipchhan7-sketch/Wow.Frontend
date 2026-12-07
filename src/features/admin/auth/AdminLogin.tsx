'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { Eye, EyeOff, Info, LockKeyhole } from 'lucide-react';
import { Btn } from '@/components/admin/ui/primitives';
import { isEmail, TextField } from '@/components/admin/ui/form';
import { hasMockSession, startMockSession } from '@/features/admin/shell/mockSession';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);
  const [forgot, setForgot] = useState(false);

  useEffect(() => { if (hasMockSession()) router.replace('/admin/dashboard'); }, [router]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!isEmail(email)) next.email = 'Enter a valid email address.';
    if (password.length < 6) next.password = 'Password must be at least 6 characters.';
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    window.setTimeout(() => { startMockSession(remember); router.replace('/admin/dashboard'); }, 700);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-brand-choc p-12 text-brand-tile lg:flex">
        <div className="flex items-center gap-3">
          <Image src="/images/wow-logo.png" alt="" width={48} height={45} className="h-12 w-12 object-contain" priority />
          <span className="font-display text-2xl font-bold">WOW <span className="text-brand-yellow">POTATO</span></span>
        </div>
        <div>
          <h1 className="font-display text-5xl font-bold leading-[1.1]">Run the whole<br /><span className="text-brand-yellow">WOW</span> business<br />from one place.</h1>
          <p className="mt-5 max-w-md text-brand-tile/65">Products, franchise applications, stores, events and content — managed in one admin console.</p>
        </div>
        <p className="text-xs text-brand-tile/40">© WOW POTATO · Admin Console</p>
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-yellow/15 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-brand-red/30 blur-3xl" />
      </aside>

      <main className="relative isolate flex items-center justify-center overflow-hidden bg-brand-cream px-5 py-10">
        <div aria-hidden className="ambient-blob -left-10 top-[10%] -z-10 h-80 w-80 bg-brand-yellow/50" style={{ animationDuration: '18s' }} />
        <div aria-hidden className="ambient-blob -right-10 bottom-[5%] -z-10 h-96 w-96 bg-brand-scarlet/20" style={{ animationDuration: '22s', animationDelay: '-6s' }} />
        <div aria-hidden className="ambient-blob bottom-[20%] left-[30%] -z-10 h-72 w-72 bg-brand-potato/80" style={{ animationDuration: '20s', animationDelay: '-3s' }} />
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <Image src="/images/wow-logo.png" alt="" width={48} height={45} className="h-11 w-11 object-contain" />
            <span className="font-display text-xl font-bold">WOW <span className="text-brand-red">POTATO</span></span>
          </div>
          <div className="liquid-glass rounded-[32px] p-7 sm:p-9">
            <div className="mb-1 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-yellow"><LockKeyhole className="h-5 w-5" /></div>
            <h2 className="mt-3 font-display text-2xl font-bold">Admin sign in</h2>
            <p className="mt-1 text-sm text-brand-choc/60">Welcome back. Sign in to continue.</p>

            <div className="mt-5 flex gap-2 rounded-xl bg-brand-yellow/20 p-3 text-xs leading-relaxed">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <p><strong>Demo login — UI preview only.</strong> Any valid email and a password of 6+ characters opens the demo. This is not real authentication and protects nothing.</p>
            </div>

            <form onSubmit={submit} noValidate className="mt-5 space-y-4">
              <TextField label="Email" type="email" autoComplete="email" placeholder="you@wowpotato.com" value={email} onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })); }} error={errors.email} />
              <div>
                <TextField label="Password" type={show ? 'text' : 'password'} autoComplete="current-password" placeholder="••••••••" value={password} onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined })); }} error={errors.password} />
                <button type="button" onClick={() => setShow((s) => !s)} className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-choc/60 hover:text-brand-choc">
                  {show ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}{show ? 'Hide password' : 'Show password'}
                </button>
              </div>
              <div className="flex items-center justify-between text-sm">
                <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 accent-brand-red" />Remember me</label>
                <button type="button" onClick={() => setForgot(true)} className="font-semibold text-brand-red hover:underline">Forgot password?</button>
              </div>
              {forgot && <p role="status" className="rounded-xl bg-brand-choc/5 p-3 text-xs text-brand-choc/70">Password reset is not available in the Phase 1 demo. It will be connected in Phase 2.</p>}
              <Btn type="submit" variant="primary" className="w-full" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</Btn>
            </form>
          </div>
          <p className="mt-5 text-center text-xs text-brand-choc/50"><Link href="/home" className="font-semibold hover:underline">← Back to wowpotato website</Link></p>
        </div>
      </main>
    </div>
  );
}
