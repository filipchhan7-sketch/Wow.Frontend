import { redirect } from 'next/navigation';

// /admin now lands on the new admin dashboard.
export default function Page() {
  redirect('/admin/dashboard');
}
