import { useEffect } from 'react';

let locks = 0;

/** Locks body scroll while `active`; safe when the drawer and modal overlap. */
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return;
    locks += 1;
    document.body.style.overflow = 'hidden';
    return () => {
      locks -= 1;
      if (locks === 0) document.body.style.overflow = '';
    };
  }, [active]);
}
