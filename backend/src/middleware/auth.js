import { isSupabaseReady, supabase } from '../lib/supabase.js';

const otpAttemptsWindow = new Map();

export async function requireAuth(req, res, next) {
  if (!isSupabaseReady()) {
    return res.status(503).json({ error: 'Supabase is not configured on backend.' });
  }

  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  try {
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(token);

    if (error || !user) {
      return res.status(401).json({ error: 'Invalid or expired session.' });
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('id, auth_user_id, full_name, username, role, campus')
      .eq('auth_user_id', user.id)
      .maybeSingle();

    req.user = user;
    req.profile = profile || null;
    return next();
  } catch {
    return res.status(401).json({ error: 'Unable to verify authentication.' });
  }
}

export function requireStaff(req, res, next) {
  if (!req.profile || !['staff', 'admin'].includes(req.profile.role)) {
    return res.status(403).json({
      error: 'Forbidden: Authorized restaurant/campus pickup staff role required.',
    });
  }
  return next();
}

export function rateLimitOtp(req, res, next) {
  const key = `${req.ip}:${req.body?.orderReference || 'global'}`;
  const now = Date.now();
  const windowMs = 60 * 1000;
  const entry = otpAttemptsWindow.get(key) || { count: 0, resetAt: now + windowMs };

  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + windowMs;
  }

  entry.count += 1;
  otpAttemptsWindow.set(key, entry);

  if (entry.count > 12) {
    return res.status(429).json({
      error: 'Too many verification attempts. Please wait a minute before retrying.',
    });
  }
  return next();
}
