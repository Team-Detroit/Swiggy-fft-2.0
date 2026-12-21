import { Router } from 'express';
import { isSupabaseReady, supabase } from '../lib/supabase.js';

const router = Router();

router.get('/', async (_req, res) => {
  if (!isSupabaseReady()) {
    return res.status(503).json({ error: 'Supabase is not configured on backend.' });
  }

  const { data, error } = await supabase
    .from('communities')
    .select('id, name, slug, tagline, category, description, cover_image_url, is_public')
    .eq('is_public', true);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  return res.json({ data });
});

export default router;
