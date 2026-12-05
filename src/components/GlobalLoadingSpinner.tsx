import { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { RuneConvergence, timeUntilPhase } from './RuneConvergence';
import './GlobalLoadingSpinner.css';

const STUCK_TIMEOUT_MS = 10_000; // 10 seconds
const MIN_EXIT_HOLD_MS = 150;

function spawnLoadingExitVeil() {
  try {
    if (
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
      document.body.getAttribute('data-lifeos-reveal-bloom') === '1'
    ) {
      return;
    }
    const veil = document.createElement('div');
    veil.className = 'lifeos-loading-veil lifeos-loading-veil-exit';
    document.body.appendChild(veil);

    let removed = false;
    const cleanup = () => {
      if (removed) return;
      removed = true;
      veil.remove();
    };
    veil.addEventListener('transitionend', cleanup, { once: true });
    window.setTimeout(cleanup, 400);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        veil.style.opacity = '0';
      });
    });
  } catch {
    // Non-critical visual transition
  }
}

export function GlobalLoadingSpinner() {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const { done, remainingMs } = timeUntilPhase(STUCK_TIMEOUT_MS);
    if (done) {
      setStuck(true);
      return;
    }
    const timer = window.setTimeout(() => setStuck(true), remainingMs);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const mountedAt = Date.now();
    return () => {
      if (Date.now() - mountedAt >= MIN_EXIT_HOLD_MS) {
        spawnLoadingExitVeil();
      }
    };
  }, []);

  const handleReload = () => {
    if ('caches' in window) {
      caches.keys().then(keys => keys.forEach(key => caches.delete(key)));
    }
    window.location.reload();
  };

  return (
    <div className="global-loading lifeos-loading-veil">
      <div className="global-loading-content">
        <div className="global-loading-icon-wrap">
          <RuneConvergence size={120} label="Loading LifeOS" />
        </div>
        <div className="global-loading-brand">LifeOS</div>
        {!stuck ? (
          <div className="global-loading-bar-wrap">
            <div className="global-loading-bar" />
          </div>
        ) : (
          <div className="global-loading-stuck">
            <p className="global-loading-stuck-msg">
              Taking longer than expected...
            </p>
            <button onClick={handleReload} className="global-loading-reload">
              <RefreshCw size={16} /> Reload
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
