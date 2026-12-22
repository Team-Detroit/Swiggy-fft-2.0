import { Router } from 'express';
import { supabase } from '../lib/supabase.js';
import { rateLimitOtp, requireAuth, requireStaff } from '../middleware/auth.js';
import {
  generateOtpForOrder,
  getStudentPickupStatus,
  transitionOrderStatus,
  verifyPickupOtp,
} from '../services/pickupService.js';

const router = Router();

// Student: View pickup status & active 6-digit OTP (owner only)
router.get('/:orderRef', requireAuth, async (req, res) => {
  try {
    const ref = String(req.params.orderRef || '').trim().toUpperCase();
    const result = await getStudentPickupStatus({
      orderReference: ref,
      profileId: req.profile?.id,
    });
    return res.json(result);
  } catch (err) {
    return res.status(err.statusCode || 500).json({ error: err.message });
  }
});

// Regenerate expired or locked OTP (owner or staff, only when READY_FOR_PICKUP)
router.post('/:orderRef/regenerate', requireAuth, async (req, res) => {
  try {
    const ref = String(req.params.orderRef || '').trim().toUpperCase();
    const { data: order } = await supabase
      .from('orders')
      .select('*')
      .eq('order_reference', ref)
      .maybeSingle();

    if (!order) return res.status(404).json({ error: `Order ${ref} not found.` });

    const isStaff = req.profile && ['staff', 'admin'].includes(req.profile.role);
    const isOwner = req.profile && order.profile_id === req.profile.id;
    if (!isOwner && !isStaff) {
      return res.status(403).json({ error: 'Unauthorized OTP regeneration request.' });
    }

    const regen = await generateOtpForOrder(order);
    return res.json({ regenerated: true, expiresAt: regen.expiresAt });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ error: err.message });
  }
});

// Staff: List orders for pickup counter & status progression
router.get('/staff/orders', requireAuth, requireStaff, async (_req, res) => {
  const { data, error } = await supabase
    .from('orders')
    .select('id, order_reference, status, pickup_status, order_type, event_name, participant_count, total, created_at, picked_up_at')
    .in('status', ['PAID', 'PREPARING', 'READY_FOR_PICKUP', 'PICKED_UP'])
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) return res.status(500).json({ error: error.message });
  return res.json({ orders: data || [] });
});

// Staff: Transition order status (PAID -> PREPARING -> READY_FOR_PICKUP)
router.post('/staff/transition', requireAuth, requireStaff, async (req, res) => {
  try {
    const { orderReference, nextStatus } = req.body || {};
    if (!orderReference || !nextStatus) {
      return res.status(400).json({ error: 'orderReference and nextStatus are required.' });
    }
    const result = await transitionOrderStatus({
      orderReference: String(orderReference).trim().toUpperCase(),
      nextStatus,
    });
    return res.json(result);
  } catch (err) {
    return res.status(err.statusCode || 500).json({ error: err.message });
  }
});

// Staff: Verify 6-digit pickup OTP -> marks order PICKED_UP atomically
router.post('/staff/verify', requireAuth, requireStaff, rateLimitOtp, async (req, res) => {
  try {
    const { orderReference, otp } = req.body || {};
    if (!orderReference || !/^\d{6}$/.test(String(otp || '').trim())) {
      return res.status(400).json({
        error: 'Valid order reference and 6-digit numeric OTP are required.',
      });
    }
    const result = await verifyPickupOtp({
      orderReference,
      otp: String(otp).trim(),
      staffProfileId: req.profile.id,
    });
    return res.json(result);
  } catch (err) {
    return res.status(err.statusCode || 500).json({ error: err.message });
  }
});

export default router;
