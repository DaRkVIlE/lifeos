import { createClient } from '@supabase/supabase-js';

declare const __IS_TAURI__: boolean;
declare const __IS_ELECTRON__: boolean;
const _IS_TAURI = typeof __IS_TAURI__ !== 'undefined' && __IS_TAURI__;
const _IS_ELECTRON = typeof __IS_ELECTRON__ !== 'undefined' && __IS_ELECTRON__;

// In Tauri mode or local-API mode without Supabase credentials, the Supabase cloud client
// is not used. Use a safe dummy URL and disable background network activity.
// In Electron mode, we NEED the real Supabase client for Google OAuth token exchange.
const _NOOP_MODE = (_IS_TAURI && !_IS_ELECTRON) || !import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_USE_LOCAL_API === 'true';
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.e30.placeholder';

// Warn but don't throw — local-api mode may import this module but never use it
if (!_IS_TAURI && (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY)) {
  if (!import.meta.env.VITE_USE_LOCAL_API && !import.meta.env.VITE_API_BASE_URL) {
    console.warn('[supabase] Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY — running in local mode');
  }
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    autoRefreshToken: !_NOOP_MODE,
    persistSession: !_NOOP_MODE,
    detectSessionInUrl: !_NOOP_MODE,
    // Electron uses implicit flow: tokens come directly in the URL hash fragment
    // so the popup handler can extract them without a server-side code exchange.
    // Web uses PKCE for better security.
    flowType: _IS_ELECTRON ? 'implicit' : 'pkce',
  },
});

// ═══════════════════════════════════════════════════════════
// Request Deduplication
// If the same query is already in-flight, return the existing promise
// ═══════════════════════════════════════════════════════════

const _inflight = new Map<string, { promise: Promise<unknown>; timestamp: number }>();
const DEDUP_TTL = 2000; // 2s — same query within 2s returns cached promise

/**
 * Deduplicated fetch — prevents identical Supabase queries from firing simultaneously.
 * Usage: const data = await dedup('tasks-list', () => supabase.from('tasks').select('*'));
 */
export function dedup<T>(key: string, queryFn: () => Promise<T>): Promise<T> {
  const existing = _inflight.get(key);
  if (existing && Date.now() - existing.timestamp < DEDUP_TTL) {
    return existing.promise as Promise<T>;
  }

  const promise = queryFn().finally(() => {
    // Clean up after resolution + TTL
    setTimeout(() => _inflight.delete(key), DEDUP_TTL);
  });

  _inflight.set(key, { promise, timestamp: Date.now() });
  return promise;
}
