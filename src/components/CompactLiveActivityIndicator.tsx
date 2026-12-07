import { Activity, MapPin, Clock, Square } from 'lucide-react';
import { useLiveActivityStore, type LiveEventMetadata } from '../stores/useLiveActivityStore';
import './CompactLiveActivityIndicator.css';

function formatElapsed(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return h > 0 ? `${h}h ${String(m).padStart(2, '0')}m` : `${m}m`;
}

function formatLocation(meta: LiveEventMetadata): string | null {
  const from = typeof meta.from === 'string' ? meta.from : '';
  const to = typeof meta.to === 'string' ? meta.to : '';
  const location = typeof meta.location === 'string' ? meta.location : '';
  return from && to ? `${from} to ${to}` : location || null;
}

/**
 * Compact pill bar showing any active live session above Dashboard widgets.
 * Matches official v1.50.99 live-activity status aesthetic.
 */
export function CompactLiveActivityIndicator() {
  const activeEvent = useLiveActivityStore(s => s.activeEvent);
  const elapsedSeconds = useLiveActivityStore(s => s.elapsedSeconds);
  const metadata = useLiveActivityStore(s => s.metadata);
  const stopActivity = useLiveActivityStore(s => s.stopActivity);

  if (!activeEvent) return null;

  const locText = formatLocation(metadata);
  const accent = activeEvent.color || '#00D4FF';

  return (
    <div
      className="compact-live-activity"
      style={{ '--cla-color': accent } as React.CSSProperties}
      role="status"
      aria-label={`Live activity: ${activeEvent.title}`}
    >
      <div className="compact-live-activity__pulse" aria-hidden="true">
        <Activity size={14} />
      </div>
      <div className="compact-live-activity__copy">
        <span className="compact-live-activity__eyebrow">Live now</span>
        <strong>{activeEvent.title}</strong>
      </div>
      {locText && (
        <span className="compact-live-activity__meta">
          <MapPin size={12} aria-hidden="true" />
          {locText}
        </span>
      )}
      <span className="compact-live-activity__time">
        <Clock size={12} aria-hidden="true" />
        {formatElapsed(elapsedSeconds)}
      </span>
      <button
        type="button"
        className="compact-live-activity__stop"
        onClick={() => {
          void stopActivity();
        }}
        aria-label={`Stop ${activeEvent.title}`}
        title={`Stop ${activeEvent.title}`}
      >
        <Square size={12} aria-hidden="true" />
      </button>
    </div>
  );
}
