declare const __CAPACITOR_API_BASE__: string | undefined;

/**
 * Resolve `/api/...` endpoints against `VITE_API_BASE_URL` (or Capacitor Option A
 * build-time Railway origin) when running in cross-origin mobile shells.
 */
export function getApiBaseOrigin(): string {
  const envUrl = import.meta.env.VITE_API_BASE_URL;
  const raw =
    typeof envUrl === 'string' && envUrl.trim()
      ? envUrl
      : typeof __CAPACITOR_API_BASE__ === 'string'
        ? __CAPACITOR_API_BASE__
        : '';
  return raw.trim().replace(/\/+$/, '');
}

export function resolveApiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const origin = getApiBaseOrigin();
  return origin ? `${origin}${normalized}` : normalized;
}
