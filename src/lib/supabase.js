import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

/**
 * Validates that required public Supabase environment variables are present
 * and properly formatted. Never use a service_role key in frontend code.
 */
export function validateSupabaseEnv() {
  const missing = [];
  if (!supabaseUrl) missing.push('VITE_SUPABASE_URL');
  if (!supabaseAnonKey) missing.push('VITE_SUPABASE_ANON_KEY');

  if (missing.length > 0) {
    return {
      valid: false,
      error: `Missing required Supabase environment variable(s): ${missing.join(', ')}. Add them to your .env file.`,
    };
  }

  if (!/^https?:\/\/.+/.test(supabaseUrl)) {
    return {
      valid: false,
      error: `Invalid VITE_SUPABASE_URL ("${supabaseUrl}"). Expected an https:// Supabase project URL.`,
    };
  }

  return { valid: true, error: null };
}

const envCheck = validateSupabaseEnv();

if (!envCheck.valid) {
  console.warn(`[Supabase] ${envCheck.error}`);
}

export const supabase = envCheck.valid
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Returns the initialized Supabase client or throws a descriptive error
 * if environment variables are missing or invalid.
 */
export function getSupabaseClient() {
  const check = validateSupabaseEnv();
  if (!check.valid || !supabase) {
    throw new Error(check.error || 'Supabase client is not initialized.');
  }
  return supabase;
}
