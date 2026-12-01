'use client';

import { useState, type ReactNode } from 'react';
import { Laptop, LogOut, Smartphone } from 'lucide-react';
import { Btn, Card, PageHeader } from '@/components/admin/ui/primitives';
import { ImageUpload, isEmail, TextField, ToggleRow } from '@/components/admin/ui/form';
import { useToast } from '@/components/admin/ui/toast';
import { useAdminStore } from '@/features/admin/state/AdminStore';
import { CURRENT_ADMIN } from '@/features/admin/lib/constants';

function Section({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <Card>
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      <p className="mb-4 text-sm text-brand-choc/55">{description}</p>
      {children}
    </Card>
  );
}

export default function SettingsPage() {
  const toast = useToast();
  const { log } = useAdminStore();
  const [profile, setProfile] = useState({ name: CURRENT_ADMIN.name, email: CURRENT_ADMIN.email, avatar: '' });
  const [company, setCompany] = useState({ name: 'WOW POTATO', logo: '/images/wow-logo.png', email: 'hello@wowpotato.com', phone: '+855 12 000 000', address: 'Phnom Penh, Cambodia' });
  const [notif, setNotif] = useState({ applications: true, products: true, events: false });
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sessions, setSessions] = useState([{ id: 's1', device: 'This browser', info: 'Windows · now', icon: Laptop, current: true }, { id: 's2', device: 'iPhone 15', info: 'Phnom Penh · 2 days ago', icon: Smartphone, current: false }]);

  const saveProfile = () => {
    const e: Record<string, string> = {};
    if (profile.name.trim().length < 2) e.name = 'Name is required.';
    if (!isEmail(profile.email)) e.email = 'Enter a valid email.';
    setErrors(e);
    if (Object.keys(e).length) return;
    log('Settings', 'Updated', 'Updated profile settings'); toast.success('Profile saved (demo only).');
  };
  const saveGeneral = () => {
    const e: Record<string, string> = {};
    if (!company.name.trim()) e.company = 'Company name is required.';
    if (!isEmail(company.email)) e.companyEmail = 'Enter a valid email.';
    setErrors(e);
    if (Object.keys(e).length) return;
    log('Settings', 'Updated', 'Updated general settings'); toast.success('General settings saved (demo only).');
  };
  const savePassword = () => {
    const e: Record<string, string> = {};
    if (!pw.current) e.current = 'Enter your current password.';
    if (pw.next.length < 8) e.next = 'New password must be at least 8 characters.';
    if (pw.confirm !== pw.next) e.confirm = 'Passwords do not match.';
    setErrors(e);
    if (Object.keys(e).length) return;
    setPw({ current: '', next: '', confirm: '' }); toast.info('Password form validated. No password was changed — this is a Phase 1 UI only.');
  };
  const setN = (k: keyof typeof notif) => (v: boolean) => { setNotif((p) => ({ ...p, [k]: v })); toast.info('Notification preference updated.'); };

  return (
    <div>
      <PageHeader title="Settings" description="Phase 1 preview: nothing here changes a real account or security setting." />
      <div className="grid gap-6 xl:grid-cols-2">
        <Section title="Profile settings" description="Your admin profile.">
          <div className="space-y-4">
            <ImageUpload label="Profile image" value={profile.avatar} onChange={(v) => setProfile({ ...profile, avatar: v })} />
            <TextField label="Admin name" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} error={errors.name} />
            <TextField label="Email" type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} error={errors.email} />
            <Btn variant="primary" onClick={saveProfile}>Save profile</Btn>
          </div>
        </Section>
        <Section title="General settings" description="Company details used across the console.">
          <div className="space-y-4">
            <ImageUpload label="Company logo" value={company.logo} onChange={(v) => setCompany({ ...company, logo: v })} />
            <TextField label="Company name" value={company.name} onChange={(e) => setCompany({ ...company, name: e.target.value })} error={errors.company} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Contact email" type="email" value={company.email} onChange={(e) => setCompany({ ...company, email: e.target.value })} error={errors.companyEmail} />
              <TextField label="Contact phone" value={company.phone} onChange={(e) => setCompany({ ...company, phone: e.target.value })} />
            </div>
            <TextField label="Address" value={company.address} onChange={(e) => setCompany({ ...company, address: e.target.value })} />
            <Btn variant="primary" onClick={saveGeneral}>Save general settings</Btn>
          </div>
        </Section>
        <Section title="Notification settings" description="Choose what you want to be notified about.">
          <div className="space-y-2">
            <ToggleRow label="New application notifications" hint="When a franchise application is submitted" checked={notif.applications} onChange={setN('applications')} />
            <ToggleRow label="Product update notifications" hint="When products are added or changed" checked={notif.products} onChange={setN('products')} />
            <ToggleRow label="Event notifications" hint="When events are published or updated" checked={notif.events} onChange={setN('events')} />
          </div>
        </Section>
        <Section title="Security settings" description="Change password and manage sessions (UI only).">
          <div className="space-y-4">
            <TextField label="Current password" type="password" autoComplete="current-password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} error={errors.current} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="New password" type="password" autoComplete="new-password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} error={errors.next} />
              <TextField label="Confirm password" type="password" autoComplete="new-password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} error={errors.confirm} />
            </div>
            <Btn variant="dark" onClick={savePassword}>Update password</Btn>
            <div className="border-t border-brand-choc/10 pt-4">
              <p className="mb-2 text-sm font-semibold">Active sessions</p>
              <ul className="space-y-2">
                {sessions.map((s) => (
                  <li key={s.id} className="flex items-center gap-3 rounded-xl border border-brand-choc/10 p-3">
                    <s.icon className="h-5 w-5 text-brand-choc/60" />
                    <div className="flex-1"><p className="text-sm font-semibold">{s.device}{s.current && <span className="ml-2 text-xs font-medium text-green-700">Current</span>}</p><p className="text-xs text-brand-choc/55">{s.info}</p></div>
                    {!s.current && <Btn size="sm" icon={<LogOut className="h-3.5 w-3.5" />} onClick={() => { setSessions((p) => p.filter((x) => x.id !== s.id)); toast.success('Session signed out (demo).'); }}>Sign out</Btn>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
}
