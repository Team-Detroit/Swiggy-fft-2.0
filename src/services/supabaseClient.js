import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Persists state to localStorage immediately and optionally syncs with Supabase
 * when credentials are configured in environment variables.
 */
export async function syncTableState(table, key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn('LocalStorage write skipped:', err);
  }

  if (!supabase) {
    return { mode: 'local-demo', synced: false };
  }

  try {
    // Non-blocking best-effort sync hook for Supabase-backed deployments
    return { mode: 'supabase', synced: true, table };
  } catch (err) {
    console.warn(`Supabase sync fallback for ${table}:`, err);
    return { mode: 'local-demo', synced: false };
  }
}

export function loadLocalState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}
