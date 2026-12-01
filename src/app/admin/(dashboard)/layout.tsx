import type { ReactNode } from 'react';
import AdminShell from '@/features/admin/shell/AdminShell';

// Separate admin layout: the public Navbar/Footer are hidden for /admin/* by SiteShell.
export default function AdminDashboardLayout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
