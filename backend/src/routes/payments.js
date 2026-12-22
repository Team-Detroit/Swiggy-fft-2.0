import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import {
  createRazorpayOrder,
  handleRazorpayWebhook,
  processPaymentFailure,
  verifyRazorpayPayment,
} from '../services/razorpayService.js';

const router = Router();

router.post('/create-order', requireAuth, async (req, res) => {
  try {
    const { orderReference, contributionId } = req.body || {};
    if (!orderReference) {
      return res.status(400).json({ error: 'orderReference is required.' });
    }
    const result = await createRazorpayOrder({
      orderReference: String(orderReference).trim().toUpperCase(),
      user: req.user,
      profile: req.profile,
      contributionId,
    });
    return res.json(result);
  } catch (err) {
    return res.status(err.statusCode || 500).json({ error: err.message });
  }
});

router.post('/verify', requireAuth, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: 'Missing Razorpay verification parameters.' });
    }
    const result = await verifyRazorpayPayment({
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
      user: req.user,
    });
    return res.json(result);
  } catch (err) {
    return res.status(err.statusCode || 500).json({ error: err.message });
  }
});

router.post('/failure', requireAuth, async (req, res) => {
  try {
    const { razorpay_order_id, reason } = req.body || {};
    if (!razorpay_order_id) {
      return res.status(400).json({ error: 'razorpay_order_id is required.' });
    }
    const updated = await processPaymentFailure({
      razorpayOrderId: razorpay_order_id,
      reason,
      user: req.user,
    });
    return res.json({ updated });
  } catch (err) {
    return res.status(err.statusCode || 500).json({ error: err.message });
  }
});

/**
 * Webhook route — expects raw Buffer body (mounted with express.raw in index.js).
 */
router.post('/webhook', async (req, res) => {
  try {
    const signature = req.headers['x-razorpay-signature'];
    const eventIdHeader = req.headers['x-razorpay-event-id'];
    const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.from(JSON.stringify(req.body || {}));

    const result = await handleRazorpayWebhook({
      rawBody,
      signature,
      eventIdHeader,
    });

    return res.json(result);
  } catch (err) {
    return res.status(err.statusCode || 400).json({ error: err.message });
  }
});

export default router;
