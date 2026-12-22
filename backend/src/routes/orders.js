import crypto from 'node:crypto';
import { Router } from 'express';
import { isSupabaseReady, supabase } from '../lib/supabase.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

function generateOrderRef() {
  return `CRV-${crypto.randomInt(1000, 10000)}`;
}

/**
 * Trusted server-side coupon & total calculation endpoint.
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

/**
 * Create a new Cravely order in PENDING_PAYMENT state.
 */
router.post('/', requireAuth, async (req, res) => {
  if (!req.profile) {
    return res.status(400).json({ error: 'Student profile is required before creating an order.' });
  }

  const {
    items = [],
    couponCode = null,
    orderType = 'solo',
    paymentMode = 'individual',
    eventName = null,
    participantCount = 1,
    deliveryAddress = 'Sri Eshwar College of Engineering, Coimbatore',
  } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'At least one item is required to create an order.' });
  }

  const subtotal = items.reduce(
    (sum, item) => sum + Math.max(0, Number(item.unitPrice) || 0) * Math.max(1, Number(item.qty) || 1),
    0
  );

  if (subtotal <= 0) {
    return res.status(400).json({ error: 'Order subtotal must be greater than zero.' });
  }

  let discount = 0;
  let validCoupon = null;

  if (couponCode) {
    const normalized = String(couponCode).trim().toUpperCase();
    const { data: offer } = await supabase
      .from('offers')
      .select('*')
      .eq('coupon_code', normalized)
      .eq('is_active', true)
      .maybeSingle();

    if (offer && subtotal >= Number(offer.minimum_order_value || 0)) {
      discount =
        offer.discount_type === 'percentage'
          ? Math.round((subtotal * Number(offer.discount_value)) / 100)
          : Number(offer.discount_value);
      if (offer.maximum_discount) {
        discount = Math.min(discount, Number(offer.maximum_discount));
      }
      discount = Math.min(discount, subtotal);
      validCoupon = offer.coupon_code;
    }
  }

  const total = Math.max(1, subtotal - discount);
  const orderReference = generateOrderRef();
  const safeCount = Math.max(1, Number(participantCount) || 1);
  const normalizedType = orderType === 'group' ? 'group' : 'solo';
  const normalizedMode = ['individual', 'organizer', 'split'].includes(paymentMode)
    ? paymentMode
    : 'individual';

  const { data: order, error: orderErr } = await supabase
    .from('orders')
    .insert({
      profile_id: req.profile.id,
      order_reference: orderReference,
      subtotal,
      discount,
      delivery_fee: 0,
      total,
      coupon_code: validCoupon,
      order_type: normalizedType,
      payment_mode: normalizedMode,
      event_name: eventName,
      participant_count: safeCount,
      status: 'PENDING_PAYMENT',
      pickup_status: 'NONE',
      delivery_address: deliveryAddress,
    })
    .select('*')
    .single();

  if (orderErr) {
    return res.status(500).json({ error: `Failed to create order: ${orderErr.message}` });
  }

  const itemRows = items.map((i) => ({
    order_id: order.id,
    food_item_id: i.foodId || null,
    food_name: i.name,
    quantity: Math.max(1, Number(i.qty) || 1),
    unit_price: Math.max(0, Number(i.unitPrice) || 0),
    selected_options: { summary: i.summary || 'Standard' },
  }));

  await supabase.from('order_items').insert(itemRows);

  if (normalizedMode === 'split') {
    const share = Math.ceil((total / safeCount) * 100) / 100;
    await supabase.from('payment_contributions').insert({
      order_id: order.id,
      user_id: req.user.id,
      participant_name: req.profile.full_name || 'Organizer',
      amount: share,
      status: 'PENDING',
    });
  }

  return res.status(201).json({ order, items: itemRows });
});

/**
 * Retrieve authoritative order summary, items, payments, and split contributions.
 */
router.get('/:orderRef', requireAuth, async (req, res) => {
  const ref = String(req.params.orderRef || '').trim().toUpperCase();
  const { data: order, error } = await supabase
    .from('orders')
    .select('*')
    .eq('order_reference', ref)
    .maybeSingle();

  if (error || !order) {
    return res.status(404).json({ error: `Order ${ref} not found.` });
  }

  const isStaff = req.profile && ['staff', 'admin'].includes(req.profile.role);
  const isOwner = req.profile && order.profile_id === req.profile.id;

  const { data: contributions } = await supabase
    .from('payment_contributions')
    .select('id, user_id, participant_name, amount, status, created_at')
    .eq('order_id', order.id);

  const isContributor = Array.isArray(contributions) && contributions.some((c) => c.user_id === req.user.id);

  if (!isOwner && !isStaff && !isContributor) {
    return res.status(403).json({ error: 'You are not authorized to view this order.' });
  }

  const [{ data: items }, { data: payments }] = await Promise.all([
    supabase.from('order_items').select('*').eq('order_id', order.id),
    supabase
      .from('payments')
      .select('id, razorpay_order_id, razorpay_payment_id, amount, currency, status, payment_method, verified_at, created_at')
      .eq('order_id', order.id)
      .order('created_at', { ascending: false }),
  ]);

  return res.json({
    order,
    items: items || [],
    payments: payments || [],
    contributions: contributions || [],
  });
});

export default router;
