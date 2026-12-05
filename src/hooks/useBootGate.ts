import { useEffect, useRef, useState } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const MIN_BOOT_MS = 4000;

export const BOOT_MARKS = Object.freeze({
  entry: 'lifeos:boot:entry',
  authResolved: 'lifeos:boot:auth-resolved',
  interactive: 'lifeos:boot:interactive',
});

export function markBootPerf(name: string): boolean {
  if (typeof performance === 'undefined' || typeof performance.mark !== 'function') {
    return false;
  }
  try {
    if (typeof performance.getEntriesByName === 'function' && performance.getEntriesByName(name).length > 0) {
      return false;
    }
    performance.mark(name);
    return true;
  } catch {
    return false;
  }
}

function nowMs(): number {
  return typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now();
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia(REDUCED_MOTION_QUERY).matches
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia(REDUCED_MOTION_QUERY);
    const onChange = (ev: MediaQueryListEvent) => setReduced(ev.matches);
    setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Holds the startup RuneConvergence choreography open for at least MIN_BOOT_MS (4s)
 * once armed on initial load, then reveals the live workspace seamlessly.
 */
export function useBootGate(ready: boolean): boolean {
  const minVisibleMs = useReducedMotion() ? 0 : MIN_BOOT_MS;
  const startRef = useRef<number>(nowMs());
  const armedRef = useRef<boolean>(false);
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    markBootPerf(BOOT_MARKS.entry);
  }, []);

  if (!ready) {
    armedRef.current = true;
  }

  const elapsedMs = nowMs() - startRef.current;
  const showBoot = !ready ? true : armedRef.current && elapsedMs < minVisibleMs;

  useEffect(() => {
    if (ready) {
      markBootPerf(BOOT_MARKS.authResolved);
    }
  }, [ready]);

  useEffect(() => {
    if (!ready || !armedRef.current || minVisibleMs === 0) return;
    const remaining = minVisibleMs - (nowMs() - startRef.current);
    if (remaining <= 0) return;
    const timer = window.setTimeout(() => forceUpdate(c => c + 1), remaining);
    return () => window.clearTimeout(timer);
  }, [ready, minVisibleMs]);

  useEffect(() => {
    if (armedRef.current && !showBoot) {
      markBootPerf(BOOT_MARKS.interactive);
    }
  }, [showBoot]);

  return showBoot;
}
