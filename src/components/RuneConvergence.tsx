import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { RuneGlyph, type RuneGlyphName } from './RuneGlyph';
import './RuneConvergence.css';

const IDLE_RESET_MS = 1000;
const MERGE_AT_MS = 3200;
const OVERTIME_AT_MS = 4600;
const EXIT_FADE_MS = 500;
const MIN_EXIT_OPACITY = 0.02;
const REVEAL_BLOOM_ATTR = 'data-lifeos-reveal-bloom';

let bootEpochMs = 0;
let lastBeatMs = 0;

function nowMs(): number {
  return typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now();
}

export function touchBootClock(): number {
  const now = nowMs();
  if (bootEpochMs === 0 || now - lastBeatMs > IDLE_RESET_MS) {
    bootEpochMs = now;
  }
  lastBeatMs = now;
  return now - bootEpochMs;
}

export function timeUntilPhase(targetMs: number): { done: boolean; remainingMs: number } {
  const remaining = targetMs - touchBootClock();
  return { done: remaining <= 0, remainingMs: Math.max(0, remaining) };
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function spawnBloomExitVeil(veilEl: HTMLDivElement | null) {
  try {
    if (!veilEl || prefersReducedMotion()) return;
    const opacity = Number.parseFloat(getComputedStyle(veilEl).opacity || '0');
    if (!(opacity > MIN_EXIT_OPACITY)) return;

    const exitEl = document.createElement('div');
    exitEl.className = 'rc-bloom-veil-exit';
    exitEl.style.opacity = String(opacity);
    document.body.appendChild(exitEl);
    document.body.setAttribute(REVEAL_BLOOM_ATTR, '1');

    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      exitEl.remove();
      document.body.removeAttribute(REVEAL_BLOOM_ATTR);
    };

    exitEl.addEventListener('transitionend', cleanup, { once: true });
    window.setTimeout(cleanup, EXIT_FADE_MS + 120);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        exitEl.style.opacity = '0';
      });
    });
  } catch {
    // Non-critical visual handoff
  }
}

const SQRT3_2 = 0.866;

const GUIDE_RUNES: Array<{ name: RuneGlyphName; colour: string; x: number; y: number }> = [
  { name: 'tena', colour: '#4ECB71', x: 0, y: -1 },
  { name: 'bereket', colour: '#FFD45A', x: -SQRT3_2, y: 0.5 },
  { name: 'menged', colour: '#8B8CFF', x: SQRT3_2, y: 0.5 },
];

const RAY_ANGLES = [0, 120, 240];

export interface RuneConvergenceProps {
  size?: number;
  label?: string;
}

export function RuneConvergence({ size = 120, label }: RuneConvergenceProps) {
  const guideSize = Math.round(size * 0.32);
  const selamSize = Math.round(size * 0.46);
  const bloomSize = Math.round(size * 0.9);
  const gatherSize = Math.round(size * 0.5);
  const strikeSize = Math.round(size * 0.72);
  const raysSize = Math.round(size * 1.5);
  const orbitPx = Math.round(size * 0.33);

  const veilRef = useRef<HTMLDivElement>(null);
  const [overtime, setOvertime] = useState(false);
  const [merged, setMerged] = useState(false);

  useEffect(() => {
    touchBootClock();
    const id = window.setInterval(touchBootClock, 250);
    return () => {
      touchBootClock();
      window.clearInterval(id);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { done, remainingMs } = timeUntilPhase(MERGE_AT_MS);
    if (done) {
      setMerged(true);
      return;
    }
    const timer = window.setTimeout(() => setMerged(true), remainingMs);
    return () => window.clearTimeout(timer);
  }, []);

  useLayoutEffect(() => () => spawnBloomExitVeil(veilRef.current), []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { done, remainingMs } = timeUntilPhase(OVERTIME_AT_MS);
    if (done) {
      setOvertime(true);
      return;
    }
    const timer = window.setTimeout(() => setOvertime(true), remainingMs);
    return () => window.clearTimeout(timer);
  }, []);

  const containerStyle = {
    width: size,
    height: size,
    '--rc-orbit': `${orbitPx}px`,
  } as CSSProperties;

  const centeredBox = (dim: number): CSSProperties => ({
    width: dim,
    height: dim,
    marginLeft: -dim / 2,
    marginTop: -dim / 2,
  });

  return (
    <div
      className={`rune-convergence${merged ? ' rc-merged' : ''}`}
      style={containerStyle}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <div className="rc-bloom" style={centeredBox(bloomSize)} />

      {GUIDE_RUNES.map(guide => (
        <div
          key={guide.name}
          className="rc-guide"
          style={{
            ...centeredBox(guideSize),
            color: guide.colour,
            '--rc-x': String(guide.x),
            '--rc-y': String(guide.y),
          } as CSSProperties}
        >
          <RuneGlyph name={guide.name} size={guideSize} strokeWidth={1.7} className="rc-glyph" />
        </div>
      ))}

      <div className="rc-selam" style={centeredBox(selamSize)}>
        <RuneGlyph name="selam" size={selamSize} strokeWidth={1.6} className="rc-glyph" />
      </div>

      <div className="rc-gather" style={centeredBox(gatherSize)} aria-hidden="true" />

      <div className="rc-rays" style={centeredBox(raysSize)} aria-hidden="true">
        {RAY_ANGLES.map(angle => (
          <span
            key={angle}
            className="rc-ray"
            style={{ '--rc-ray-rot': `${angle}deg` } as CSSProperties}
          />
        ))}
      </div>

      <div className="rc-strike" style={centeredBox(strikeSize)} aria-hidden="true" />

      <div
        ref={veilRef}
        className={overtime ? 'rc-bloom-veil rc-bloom-veil-overtime' : 'rc-bloom-veil'}
        aria-hidden="true"
      />
    </div>
  );
}
