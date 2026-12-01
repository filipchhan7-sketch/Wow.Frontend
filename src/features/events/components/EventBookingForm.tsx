'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { EVENT_TYPES } from '@/constants/content';
import { submitEventBooking } from '@/features/events/services/events.service';
import { track } from '@/lib/analytics';
import type { EventBookingData } from '@/features/events/types';

type FieldKey = keyof EventBookingData;
type FormErrors = Partial<Record<FieldKey, string>>;
type Status = 'idle' | 'sending' | 'done' | 'error';

const INITIAL: EventBookingData = { name: '', email: '', phone: '', eventType: '', date: '', guests: '', message: '' };
// Older versions saved the visitor's answers in the browser under this key.
const OLD_DRAFT_KEY = 'wp_event_booking_draft';

// The interactive booking card (validation, submit). The rest of the Events page is server-rendered.
export default function EventBookingForm() {
  const [d, setD] = useState<EventBookingData>(INITIAL);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [ref, setRef] = useState('');

  // The form always starts empty: nothing the visitor types is kept after they leave.
  useEffect(() => {
    try { localStorage.removeItem(OLD_DRAFT_KEY); } catch {}
    // Also clear it when the browser restores this page from its back/forward cache.
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      setD(INITIAL);
      setErrors({});
      setStatus('idle');
    };
    window.addEventListener('pageshow', onPageShow);
    return () => window.removeEventListener('pageshow', onPageShow);
  }, []);

  const set = (k: FieldKey) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setD((p) => ({ ...p, [k]: value }));
    setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const er: FormErrors = {};
    if (!d.name.trim()) er.name = 'Required';
    if (!/^\S+@\S+\.\S+$/.test(d.email)) er.email = 'Enter a valid email';
    if (d.phone.replace(/\D/g, '').length < 7) er.phone = 'Enter a valid phone number';
    if (!d.eventType) er.eventType = 'Choose an event type';
    setErrors(er);
    if (Object.keys(er).length) return;
    setStatus('sending');
    try {
      const r = await submitEventBooking(d);
      setRef(r.id);
      track('event_booking_submitted', { eventType: d.eventType });
      setStatus('done');
    }
    catch { setStatus('error'); }
  };
  const cls = (k: FieldKey) => `input ${errors[k] ? 'input-error' : ''}`;

  return (
    <div className="card mt-10 p-6 sm:p-10">
      {status === 'done' ? (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center">
          <div className="text-6xl">🎉</div><h3 className="mt-3 text-3xl font-bold">Request received!</h3>
          <p className="mt-2 text-brand-choc/70">We’ll get back to you shortly. Reference: <b className="font-mono">{ref}</b></p>
        </motion.div>
      ) : (
        <form onSubmit={submit} noValidate autoComplete="off" className="grid gap-5 sm:grid-cols-2">
          <Field label="Name" required error={errors.name}><input className={cls('name')} value={d.name} onChange={set('name')} /></Field>
          <Field label="Email" required error={errors.email}><input type="email" className={cls('email')} value={d.email} onChange={set('email')} /></Field>
          <Field label="Phone" required error={errors.phone}><input type="tel" className={cls('phone')} value={d.phone} onChange={set('phone')} /></Field>
          <Field label="Event type" required error={errors.eventType}>
            <select className={cls('eventType')} value={d.eventType} onChange={set('eventType')}><option value="">Select…</option>{EVENT_TYPES.map((t) => <option key={t.title}>{t.title}</option>)}</select>
          </Field>
          <Field label="Event date"><input type="date" className="input" value={d.date} onChange={set('date')} /></Field>
          <Field label="Number of guests"><input type="number" min="1" className="input" value={d.guests} onChange={set('guests')} /></Field>
          <Field label="Tell us more" className="sm:col-span-2"><textarea rows={3} className="input" value={d.message} onChange={set('message')} /></Field>
          {status === 'error' && <p role="alert" className="text-sm font-semibold text-brand-red sm:col-span-2">Something went wrong. Please try again.</p>}
          <div className="sm:col-span-2"><Button type="submit" size="lg" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send booking request'}</Button></div>
        </form>
      )}
    </div>
  );
}
