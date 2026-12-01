'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
/** false during SSR / hydration, true afterwards — avoids setState-in-effect "mounted" flags. */
export function useIsClient(): boolean {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
