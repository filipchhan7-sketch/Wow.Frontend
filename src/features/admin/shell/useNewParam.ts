'use client';

import { useEffect, useRef } from 'react';

/** Lets quick-action links like /admin/products?new=1 open the page's "add" dialog once, then clears the param. */
export function useNewParam(onNew: () => void): void {
  const ref = useRef(onNew);
  useEffect(() => { ref.current = onNew; });
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('new') === '1') {
      ref.current();
      params.delete('new');
      const qs = params.toString();
      window.history.replaceState(null, '', window.location.pathname + (qs ? `?${qs}` : ''));
    }
  }, []);
}
