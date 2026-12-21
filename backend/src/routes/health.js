import { Router } from 'express';
import { isSupabaseReady, supabase } from '../lib/supabase.js';

const router = Router();

router.get('/', async (_req, res) => {
  if (!isSupabaseReady()) {
    return res.json({
      ok: true,
      service: 'cravely-backend',
      supabase: 'not_configured',
    });
  }

  try {
    const { error } = await supabase.from('communities').select('id').limit(1);
    return res.json({
      ok: true,
      service: 'cravely-backend',
      supabase: error ? 'connected_check_schema' : 'connected',
    });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
});

export default router;
