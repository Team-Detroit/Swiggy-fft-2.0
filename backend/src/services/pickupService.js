import { config } from '../config/env.js';
import { supabase } from '../lib/supabase.js';
import {
  decryptOtp,
  encryptOtp,
  generateSecureOtp,
  hashOtp,
  verifyOtpHash,
} from '../utils/security.js';
import { createNotification } from './notificationHelper.js';

const OTP_TTL_MINUTES = 10;

const ALLOWED_STAFF_TRANSITIONS = {
  PAID: ['PREPARING', 'CANCELLED'],
  PREPARING: ['READY_FOR_PICKUP', 'CANCELLED'],
  READY_FOR_PICKUP: ['CANCELLED'],
};

export async function transitionOrderStatus({ orderReference, nextStatus }) {
  const { data: order, error } = await supabase
    .from('orders')
    .select('*')
    .eq('order_reference', orderReference)
    .maybeSingle();

  if (error || !order) {
    const err = new Error(`Order ${orderReference} not found.`);
    err.statusCode = 404;
    throw err;
  }

  const allowed = ALLOWED_STAFF_TRANSITIONS[order.status] || [];
  if (!allowed.includes(nextStatus)) {
    const err = new Error(
      `Invalid status transition from ${order.status} to ${nextStatus}.`
    );
    err.statusCode = 400;
    throw err;
  }

  let otpResult = null;
  const updates = { status: nextStatus };

  if (nextStatus === 'READY_FOR_PICKUP') {
    updates.pickup_status = 'PENDING';
  }

  const { data: updatedOrder, error: updErr } = await supabase
    .from('orders')
    .update(updates)
    .eq('id', order.id)
    .select('*')
    .single();

  if (updErr) {
    throw new Error(`Failed to update order status: ${updErr.message}`);
  }

  if (nextStatus === 'PREPARING') {
    await createNotification({
      profileId: order.profile_id,
      title: `Preparing ${order.order_reference}`,
      message: order.event_name
        ? `Your ${order.event_name} order is being prepared.`
        : `Your Cravely order ${order.order_reference} is being prepared.`,
      type: 'order',
      referenceId: order.order_reference,
    });
  } else if (nextStatus === 'READY_FOR_PICKUP') {
    otpResult = await generateOtpForOrder(updatedOrder);
  } else if (nextStatus === 'CANCELLED') {
    await supabase
      .from('pickup_verifications')
      .update({ is_active: false })
      .eq('order_id', order.id)
      .eq('is_active', true);
  }

  return { order: updatedOrder, otpGenerated: Boolean(otpResult), expiresAt: otpResult?.expiresAt };
}

export async function generateOtpForOrder(order) {
  if (!order || order.status !== 'READY_FOR_PICKUP') {
    const err = new Error('Pickup OTP can only be generated when order is READY_FOR_PICKUP.');
    err.statusCode = 400;
    throw err;
  }

  if (!config.otpHmacSecret) {
    const err = new Error('OTP_HMAC_SECRET is not configured on backend.');
    err.statusCode = 503;
    throw err;
  }

  // Invalidate any previous active OTPs for this order
  await supabase
    .from('pickup_verifications')
    .update({ is_active: false })
    .eq('order_id', order.id)
    .eq('is_active', true);

  const otp = generateSecureOtp();
  const otpHash = hashOtp(order.id, otp, config.otpHmacSecret);
  const otpEncrypted = encryptOtp(otp, config.otpHmacSecret);
  const expiresAt = new Date(Date.now() + OTP_TTL_MINUTES * 60 * 1000).toISOString();

  const { data, error } = await supabase
    .from('pickup_verifications')
    .insert({
      order_id: order.id,
      otp_hash: otpHash,
      otp_encrypted: otpEncrypted,
      expires_at: expiresAt,
      attempts: 0,
      max_attempts: 5,
      is_active: true,
    })
    .select('id, expires_at')
    .single();

  if (error) {
    throw new Error(`Failed to store pickup OTP: ${error.message}`);
  }

  await createNotification({
    profileId: order.profile_id,
    title: `Order ${order.order_reference} is ready for pickup!`,
    message: 'Your Cravely order is ready for pickup! Your 6-digit pickup OTP is now available.',
    type: 'pickup',
    referenceId: order.order_reference,
  });

  return { id: data.id, expiresAt: data.expires_at };
}

export async function getStudentPickupStatus({ orderReference, profileId }) {
  const { data: order, error } = await supabase
    .from('orders')
    .select('id, order_reference, profile_id, status, pickup_status, picked_up_at, event_name, order_type, participant_count, total')
    .eq('order_reference', orderReference)
    .maybeSingle();

  if (error || !order) {
    const err = new Error(`Order ${orderReference} not found.`);
    err.statusCode = 404;
    throw err;
  }

  if (!profileId || order.profile_id !== profileId) {
    const err = new Error('Unauthorized access to pickup OTP.');
    err.statusCode = 403;
    throw err;
  }

  if (order.status !== 'READY_FOR_PICKUP') {
    return {
      order,
      otp: null,
      otpState: order.status === 'PICKED_UP' ? 'VERIFIED' : 'NOT_READY',
    };
  }

  const { data: verification } = await supabase
    .from('pickup_verifications')
    .select('id, otp_encrypted, expires_at, attempts, max_attempts, verified_at, is_active')
    .eq('order_id', order.id)
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!verification) {
    return { order, otp: null, otpState: 'MISSING' };
  }

  const expired = new Date(verification.expires_at).getTime() <= Date.now();
  const locked = verification.attempts >= verification.max_attempts;

  if (expired) {
    return {
      order,
      otp: null,
      otpState: 'EXPIRED',
      expiresAt: verification.expires_at,
    };
  }

  if (locked) {
    return {
      order,
      otp: null,
      otpState: 'LOCKED',
      expiresAt: verification.expires_at,
    };
  }

  const decryptedOtp = decryptOtp(verification.otp_encrypted, config.otpHmacSecret);

  return {
    order,
    otp: decryptedOtp,
    otpState: 'ACTIVE',
    expiresAt: verification.expires_at,
    attemptsRemaining: verification.max_attempts - verification.attempts,
  };
}

export async function verifyPickupOtp({ orderReference, otp, staffProfileId }) {
  const { data: order, error } = await supabase
    .from('orders')
    .select('*')
    .eq('order_reference', orderReference.trim().toUpperCase())
    .maybeSingle();

  if (error || !order) {
    const err = new Error(`Order ${orderReference} not found.`);
    err.statusCode = 404;
    throw err;
  }

  if (order.status === 'PICKED_UP' || order.pickup_status === 'VERIFIED') {
    const err = new Error('This order has already been collected.');
    err.statusCode = 409;
    throw err;
  }

  if (order.status === 'CANCELLED') {
    const err = new Error('Cancelled orders cannot be verified for pickup.');
    err.statusCode = 400;
    throw err;
  }

  if (order.status !== 'READY_FOR_PICKUP') {
    const err = new Error(
      `Order is currently ${order.status}. It must be READY_FOR_PICKUP before verification.`
    );
    err.statusCode = 400;
    throw err;
  }

  const { data: verification } = await supabase
    .from('pickup_verifications')
    .select('*')
    .eq('order_id', order.id)
    .eq('is_active', true)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!verification) {
    const err = new Error('No active pickup OTP found for this order.');
    err.statusCode = 404;
    throw err;
  }

  if (verification.attempts >= verification.max_attempts) {
    const err = new Error(
      'Maximum OTP verification attempts exceeded. Regenerate a new pickup code.'
    );
    err.statusCode = 423;
    throw err;
  }

  if (new Date(verification.expires_at).getTime() <= Date.now()) {
    const err = new Error('This OTP has expired. Request a new pickup code.');
    err.statusCode = 410;
    throw err;
  }

  const isMatch = verifyOtpHash(order.id, otp, verification.otp_hash, config.otpHmacSecret);
  if (!isMatch) {
    const nextAttempts = verification.attempts + 1;
    await supabase
      .from('pickup_verifications')
      .update({ attempts: nextAttempts })
      .eq('id', verification.id);

    const remaining = Math.max(0, verification.max_attempts - nextAttempts);
    const err = new Error(
      remaining > 0
        ? `Invalid OTP. Please check the code and try again. (${remaining} attempt(s) left)`
        : 'Invalid OTP. Maximum attempts reached; please regenerate a new pickup code.'
    );
    err.statusCode = 400;
    throw err;
  }

  // Atomic conditional update to prevent simultaneous double-collection
  const nowIso = new Date().toISOString();
  const { data: claimed, error: claimErr } = await supabase
    .from('pickup_verifications')
    .update({
      is_active: false,
      verified_at: nowIso,
      verified_by: staffProfileId,
    })
    .eq('id', verification.id)
    .eq('is_active', true)
    .is('verified_at', null)
    .select('id')
    .maybeSingle();

  if (claimErr || !claimed) {
    const err = new Error('This order has already been collected.');
    err.statusCode = 409;
    throw err;
  }

  const { data: updatedOrder } = await supabase
    .from('orders')
    .update({
      status: 'PICKED_UP',
      pickup_status: 'VERIFIED',
      picked_up_at: nowIso,
    })
    .eq('id', order.id)
    .select('*')
    .single();

  await createNotification({
    profileId: order.profile_id,
    title: `Order ${order.order_reference} collected!`,
    message: `Your order ${order.order_reference} has been successfully collected.`,
    type: 'pickup',
    referenceId: order.order_reference,
  });

  return {
    verified: true,
    order: updatedOrder,
    message: `Pickup verified successfully. Order ${order.order_reference} has been marked as collected.`,
  };
}
