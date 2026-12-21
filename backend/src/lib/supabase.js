import { createClient } from '@supabase/supabase-js';
import { config } from '../config/env.js';

const key = config.supabaseServiceKey || config.supabaseAnonKey;

export const supabase =
  config.supabaseUrl && key ? createClient(config.supabaseUrl, key) : null;

export function isSupabaseReady() {
  return Boolean(supabase);
}
