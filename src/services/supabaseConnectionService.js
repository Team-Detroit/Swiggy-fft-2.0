import { supabase, validateSupabaseEnv } from '../lib/supabase';

/**
 * Tests the Supabase connection by querying the `communities` table (`select('*').limit(1)`).
 * Gracefully distinguishes:
 *  - missing/invalid env variables
 *  - missing `communities` table (connected to Supabase, schema not migrated yet)
 *  - invalid API credentials
 *  - network/connectivity errors
 */
export async function testSupabaseConnection() {
  const envCheck = validateSupabaseEnv();
  if (!envCheck.valid || !supabase) {
    return {
      ok: false,
      connected: false,
      tableExists: false,
      status: 'misconfigured',
      message: envCheck.error || 'Supabase environment variables are not configured.',
      error: null,
    };
  }

  try {
    const { data, error, status } = await supabase
      .from('communities')
      .select('*')
      .limit(1);

    if (!error) {
      return {
        ok: true,
        connected: true,
        tableExists: true,
        status: 'connected',
        message: 'Connected to Supabase and verified the `communities` table.',
        rowCount: Array.isArray(data) ? data.length : 0,
        error: null,
      };
    }

    const msg = (error.message || '').toLowerCase();
    const code = error.code || '';

    // 1. Missing table (connection & auth succeeded, schema not created yet)
    if (
      code === 'PGRST205' ||
      code === '42P01' ||
      msg.includes('could not find the table') ||
      msg.includes('does not exist')
    ) {
      return {
        ok: true,
        connected: true,
        tableExists: false,
        status: 'connected_missing_table',
        message:
          'Connected to Supabase successfully, but the `communities` table does not exist yet.',
        error: error.message,
      };
    }

    // 2. Invalid credentials / unauthorized
    if (
      status === 401 ||
      status === 403 ||
      msg.includes('invalid api key') ||
      msg.includes('jwt') ||
      msg.includes('unauthorized')
    ) {
      return {
        ok: false,
        connected: false,
        tableExists: false,
        status: 'invalid_credentials',
        message:
          'Supabase rejected the credentials. Verify VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.',
        error: error.message,
      };
    }

    // 3. Other API error
    return {
      ok: false,
      connected: false,
      tableExists: false,
      status: 'error',
      message: `Supabase returned an error: ${error.message}`,
      error: error.message,
    };
  } catch (err) {
    const errMsg = err?.message || String(err);
    const isNetwork =
      errMsg.toLowerCase().includes('failed to fetch') ||
      errMsg.toLowerCase().includes('network') ||
      errMsg.toLowerCase().includes('fetch');

    return {
      ok: false,
      connected: false,
      tableExists: false,
      status: isNetwork ? 'network_error' : 'error',
      message: isNetwork
        ? 'Network error: Unable to reach your Supabase project URL.'
        : `Unexpected error testing Supabase connection: ${errMsg}`,
      error: errMsg,
    };
  }
}
