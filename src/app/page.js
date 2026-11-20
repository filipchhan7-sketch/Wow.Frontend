import { redirect } from 'next/navigation';

// Original: <Route path="/" element={<Navigate to="/menu" replace />} />
export default function RootPage() {
  redirect('/menu');
}
