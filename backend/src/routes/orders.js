import { Router } from 'express';
import { isSupabaseReady, supabase } from '../lib/supabase.js';

const router = Router();

/**
 * Trusted server-side coupon & total calculation endpoint.
 * Never trusts client-submitted discount amounts.
 */
router.post('/validate-coupon', async (req, res) => {
  const { code, subtotal } = req.body || {};
  const normalizedCode = String(code || '').trim().toUpperCase();
  const numericSubtotal = Number(subtotal) || 0;

  if (!normalizedCode || numericSubtotal <= 0) {
    return res.status(400).json({ valid: false, message: 'Valid code and subtotal are required.' });
  }

  if (!isSupabaseReady()) {
    return res.status(503).json({ valid: false, message: 'Supabase not configured on backend.' });
  }

  const { data: offer, error } = await supabase
    .from('offers')
    .select('*')
    .eq('coupon_code', normalizedCode)
    .eq('is_active', true)
    .maybeSingle();

  if (error) {
    return res.status(500).json({ valid: false, message: error.message });
  }

  if (!offer) {
    return res.status(404).json({ valid: false, message: 'Coupon not found or inactive.' });
  }

  if (numericSubtotal < Number(offer.minimum_order_value || 0)) {
    return res.status(400).json({
      valid: false,
      message: `Minimum order value of ₹${offer.minimum_order_value} required.`,
    });
  }

  let discount =
    offer.discount_type === 'percentage'
      ? Math.round((numericSubtotal * Number(offer.discount_value)) / 100)
      : Number(offer.discount_value);

  if (offer.maximum_discount) {
    discount = Math.min(discount, Number(offer.maximum_discount));
  }
  discount = Math.min(discount, numericSubtotal);

  return res.json({
    valid: true,
    code: offer.coupon_code,
    discount,
    total: Math.max(0, numericSubtotal - discount),
  });
});

export default router;
