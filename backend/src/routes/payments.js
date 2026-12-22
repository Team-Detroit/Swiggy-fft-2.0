import { Router } from 'express';
import { config } from '../config/env.js';
import { isSupabaseReady, supabase } from '../lib/supabase.js';
import { requireAuth } from '../middleware/auth.js';
import { sendPickupOtpEmail } from '../services/emailService.js';
import { generateSecureOtp, hashOtp, verifyOtpHash } from '../utils/security.js';
import {
  createRazorpayOrder,
  handleRazorpayWebhook,
  processPaymentFailure,
  verifyRazorpayPayment,
} from '../services/razorpayService.js';

const router = Router();
const qrSessions = new Map();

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

/**
 * Mobile QR Payment Confirmation (when student scans QR on phone and taps Yes/No).
 * Generates 6-digit OTP on backend and sends it to the student's email — never returns OTP in HTTP response.
 */
router.post('/qr-confirm', async (req, res) => {
  try {
    const { orderReference, decision, email, amount, studentName } = req.body || {};
    const ref = String(orderReference || '').trim().toUpperCase();
    if (!ref) return res.status(400).json({ error: 'orderReference is required.' });

    if (decision === 'no') {
      qrSessions.set(ref, {
        orderReference: ref,
        status: 'CANCELLED',
        updatedAt: new Date().toISOString(),
      });
      return res.json({ confirmed: false, status: 'CANCELLED', message: 'Payment cancelled.' });
    }

    const existing = qrSessions.get(ref);
    if (existing?.status === 'READY_FOR_PICKUP' || existing?.status === 'PICKED_UP') {
      return res.json({
        confirmed: true,
        status: existing.status,
        emailSent: existing.emailSent,
        email: existing.email,
      });
    }

    const otp = generateSecureOtp();
    const secret = config.otpHmacSecret || 'cravely-qr-otp-secret';
    const otpHash = hashOtp(ref, otp, secret);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();

    // Also update Supabase order/pickup_verifications if order exists in DB
    if (isSupabaseReady()) {
      const { data: dbOrder } = await supabase
        .from('orders')
        .select('id, status')
        .eq('order_reference', ref)
        .maybeSingle();

      if (dbOrder) {
        await supabase
          .from('orders')
          .update({ status: 'READY_FOR_PICKUP', pickup_status: 'PENDING' })
          .eq('id', dbOrder.id);

        await supabase.from('pickup_verifications').insert({
          order_id: dbOrder.id,
          otp_hash: hashOtp(dbOrder.id, otp, secret),
          expires_at: expiresAt,
          attempts: 0,
          max_attempts: 5,
          is_active: true,
        });
      }
    }

    const emailResult = await sendPickupOtpEmail({
      toEmail: email,
      studentName,
      orderReference: ref,
      otp,
      amount: Number(amount) || 0,
    });

    qrSessions.set(ref, {
      orderReference: ref,
      status: 'READY_FOR_PICKUP',
      otpHash,
      expiresAt,
      attempts: 0,
      maxAttempts: 5,
      email: email || '',
      emailSent: emailResult.sent,
      emailReason: emailResult.reason || null,
      updatedAt: new Date().toISOString(),
    });

    return res.json({
      confirmed: true,
      status: 'READY_FOR_PICKUP',
      emailSent: emailResult.sent,
      emailReason: emailResult.reason || null,
      email: email || '',
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get('/qr-status/:orderRef', (req, res) => {
  const ref = String(req.params.orderRef || '').trim().toUpperCase();
  const session = qrSessions.get(ref);
  if (!session) {
    return res.json({ orderReference: ref, status: 'PENDING_PAYMENT', emailSent: false });
  }
  return res.json({
    orderReference: ref,
    status: session.status,
    emailSent: session.emailSent,
    emailReason: session.emailReason,
    email: session.email,
  });
});

router.post('/qr-verify-otp', async (req, res) => {
  const { orderReference, otp } = req.body || {};
  const ref = String(orderReference || '').trim().toUpperCase();
  const code = String(otp || '').trim();

  if (!ref || !/^\d{6}$/.test(code)) {
    return res.status(400).json({ error: 'Enter a valid 6-digit OTP.' });
  }

  const session = qrSessions.get(ref);
  if (!session) {
    return res.status(404).json({ error: 'No active QR payment session found for this order.' });
  }
  if (session.status === 'PICKED_UP') {
    return res.status(409).json({ error: 'This order has already been collected.' });
  }
  if (session.attempts >= session.maxAttempts) {
    return res.status(423).json({ error: 'Maximum OTP attempts exceeded.' });
  }
  if (new Date(session.expiresAt).getTime() <= Date.now()) {
    return res.status(410).json({ error: 'This OTP has expired.' });
  }

  const secret = config.otpHmacSecret || 'cravely-qr-otp-secret';
  const valid = verifyOtpHash(ref, code, session.otpHash, secret);
  if (!valid) {
    session.attempts += 1;
    const left = Math.max(0, session.maxAttempts - session.attempts);
    return res.status(400).json({
      error: left > 0 ? `Invalid OTP. ${left} attempt(s) left.` : 'Maximum OTP attempts exceeded.',
    });
  }

  session.status = 'PICKED_UP';
  session.updatedAt = new Date().toISOString();

  if (isSupabaseReady()) {
    await supabase
      .from('orders')
      .update({
        status: 'PICKED_UP',
        pickup_status: 'VERIFIED',
        picked_up_at: new Date().toISOString(),
      })
      .eq('order_reference', ref);
  }

  return res.json({
    verified: true,
    status: 'PICKED_UP',
    message: `Pickup verified successfully. Order ${ref} has been marked as collected.`,
  });
});

export default router;
