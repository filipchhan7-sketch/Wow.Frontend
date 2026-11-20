'use client';

import { useContext, useRef } from 'react';
import { LayoutRouterContext } from 'next/dist/shared/lib/app-router-context.shared-runtime';

// Keeps the *previous* route rendered while AnimatePresence plays its exit animation.
// Without this, the App Router swaps page content instantly and the exit transition
// from the original React Router setup (AnimatePresence mode="wait") would be lost.
// Relies on a Next.js internal context; if a future Next upgrade removes it,
// make this component return `children` directly (only the exit fade is lost).
export default function FrozenRoute({ children }) {
  const context = useContext(LayoutRouterContext);
  const frozen = useRef(context).current;
  return <LayoutRouterContext.Provider value={frozen}>{children}</LayoutRouterContext.Provider>;
}
