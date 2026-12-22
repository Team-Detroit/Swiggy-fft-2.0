import { config, isRazorpayConfigured } from '../config/env.js';
import { supabase } from '../lib/supabase.js';
import {
  verifyRazorpayPaymentSignature,
  verifyRazorpayWebhookSignature,
} from '../utils/security.js';
import { createNotification } from './notificationHelper.js';

const RAZORPAY_API = 'https://api.razorpay.com/v1';

function getRazorpayAuthHeader() {
  const token = Buffer.from(`${config.razorpayKeyId}:${config.razorpayKeySecret}`).toString(
    'base64'
  );
  return `Basic ${token}`;
}

async function callRazorpayApi(path, method = 'GET', body = null) {
  if (!isRazorpayConfigured()) {
    const err = new Error(
      'Razorpay TEST credentials (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET) are not configured on the backend.'
    );
    err.statusCode = 503;
    throw err;
  }

  const res = await fetch(`${RAZORPAY_API}${path}`, {
    method,
    headers: {
      Authorization: getRazorpayAuthHeader(),
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();
  if (!res.ok) {
    const msg = data?.error?.description || `Razorpay API error (${res.status})`;
    const err = new Error(msg);
    err.statusCode = res.status >= 400 && res.status < 500 ? 400 : 502;
    throw err;
  }
  return data;
}

async function finalizeOrderIfFunded(order) {
  if (order.payment_mode === 'split') {
    const { data: contribs } = await supabase
      .from('payment_contributions')
      .select('status')
      .eq('order_id', order.id);

    const allPaid =
      Array.isArray(contribs) &&
      contribs.length > 0 &&
      contribs.every((c) => c.status === 'PAID');

    if (!allPaid) {
      return { funded: false };
    }
  }

  if (order.status === 'PENDING_PAYMENT' || order.status === 'demo') {
    await supabase
      .from('orders')
      .update({ status: 'PAID' })
      .eq('id', order.id);

    await createNotification({
      profileId: order.profile_id,
      title: `Payment successful for ${order.order_reference}`,
      message: `Your payment for ${order.order_reference} was successful.`,
      type: 'payment',
      referenceId: order.order_reference,
    });
  }

  return { funded: true };
}

export async function createRazorpayOrder({ orderReference, user, profile, contributionId }) {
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

  if (order.status === 'CANCELLED') {
    const err = new Error('Cancelled orders cannot be paid.');
    err.statusCode = 400;
    throw err;
  }

  if (['PAID', 'PREPARING', 'READY_FOR_PICKUP', 'PICKED_UP'].includes(order.status)) {
    const err = new Error('This order has already been paid.');
    err.statusCode = 400;
    throw err;
  }

  let payableInr = Number(order.total);
  let targetContribution = null;

  if (order.payment_mode === 'split') {
    const query = supabase
      .from('payment_contributions')
      .select('*')
      .eq('order_id', order.id);

    const { data: contrib } = contributionId
      ? await query.eq('id', contributionId).maybeSingle()
      : await query.eq('user_id', user.id).maybeSingle();

    if (!contrib) {
      const err = new Error('You do not have an assigned split contribution for this order.');
      err.statusCode = 403;
      throw err;
    }
    if (contrib.status === 'PAID') {
      const err = new Error('Your contribution for this group order is already paid.');
      err.statusCode = 400;
      throw err;
    }
    if (contrib.user_id !== user.id) {
      const err = new Error('Unauthorized contribution payment attempt.');
      err.statusCode = 403;
      throw err;
    }
    payableInr = Number(contrib.amount);
    targetContribution = contrib;
  } else {
    if (!profile || order.profile_id !== profile.id) {
      const err = new Error('You are not authorized to pay for this order.');
      err.statusCode = 403;
      throw err;
    }
  }

  if (!Number.isFinite(payableInr) || payableInr <= 0) {
    const err = new Error('Invalid order amount.');
    err.statusCode = 400;
    throw err;
  }

  const amountPaise = Math.round(payableInr * 100);

  // Reuse an existing CREATED/PENDING payment if retrying for the exact same amount & user
  const { data: existingPending } = await supabase
    .from('payments')
    .select('*')
    .eq('order_id', order.id)
    .eq('user_id', user.id)
    .in('status', ['CREATED', 'PENDING'])
    .eq('amount', payableInr)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (existingPending?.razorpay_order_id) {
    return {
      paymentId: existingPending.id,
      razorpayOrderId: existingPending.razorpay_order_id,
      keyId: config.razorpayKeyId,
      amountPaise,
      amountInr: payableInr,
      currency: 'INR',
      orderReference: order.order_reference,
      description: order.event_name
        ? `Cravely ${order.event_name} (${order.order_reference})`
        : `Cravely Order ${order.order_reference}`,
    };
  }

  const rzpOrder = await callRazorpayApi('/orders', 'POST', {
    amount: amountPaise,
    currency: 'INR',
    receipt: order.order_reference,
    notes: {
      cravely_order_id: order.id,
      order_reference: order.order_reference,
      payment_mode: order.payment_mode,
      user_id: user.id,
    },
  });

  const { data: paymentRow, error: payInsertErr } = await supabase
    .from('payments')
    .insert({
      order_id: order.id,
      user_id: user.id,
      razorpay_order_id: rzpOrder.id,
      amount: payableInr,
      currency: 'INR',
      status: 'CREATED',
    })
    .select('*')
    .single();

  if (payInsertErr) {
    throw new Error(`Failed to record payment: ${payInsertErr.message}`);
  }

  if (targetContribution) {
    await supabase
      .from('payment_contributions')
      .update({ payment_id: paymentRow.id })
      .eq('id', targetContribution.id);
  }

  return {
    paymentId: paymentRow.id,
    razorpayOrderId: rzpOrder.id,
    keyId: config.razorpayKeyId,
    amountPaise,
    amountInr: payableInr,
    currency: 'INR',
    orderReference: order.order_reference,
    description: order.event_name
      ? `Cravely ${order.event_name} (${order.order_reference})`
      : `Cravely Order ${order.order_reference}`,
  };
}

export async function verifyRazorpayPayment({
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature,
  user,
}) {
  if (!isRazorpayConfigured()) {
    const err = new Error('Razorpay credentials are not configured on the backend.');
    err.statusCode = 503;
    throw err;
  }

  const isSigValid = verifyRazorpayPaymentSignature(
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature,
    config.razorpayKeySecret
  );

  if (!isSigValid) {
    const err = new Error('Invalid Razorpay payment signature.');
    err.statusCode = 400;
    throw err;
  }

  const { data: payment, error: payErr } = await supabase
    .from('payments')
    .select('*')
    .eq('razorpay_order_id', razorpayOrderId)
    .maybeSingle();

  if (payErr || !payment) {
    const err = new Error('Payment record not found for Razorpay order.');
    err.statusCode = 404;
    throw err;
  }

  if (payment.user_id !== user.id) {
    const err = new Error('Unauthorized payment verification request.');
    err.statusCode = 403;
    throw err;
  }

  if (payment.status === 'CAPTURED') {
    return { verified: true, status: 'CAPTURED', payment };
  }

  // Verify authoritative amount & status from Razorpay API
  const rzpPayment = await callRazorpayApi(`/payments/${razorpayPaymentId}`, 'GET');
  const expectedPaise = Math.round(Number(payment.amount) * 100);

  if (Number(rzpPayment.amount) !== expectedPaise || rzpPayment.order_id !== razorpayOrderId) {
    const err = new Error('Payment amount or order mismatch detected.');
    err.statusCode = 400;
    throw err;
  }

  const internalStatus =
    rzpPayment.status === 'captured'
      ? 'CAPTURED'
      : rzpPayment.status === 'authorized'
      ? 'AUTHORIZED'
      : rzpPayment.status === 'failed'
      ? 'FAILED'
      : 'PENDING';

  const { data: updatedPayment } = await supabase
    .from('payments')
    .update({
      razorpay_payment_id: razorpayPaymentId,
      status: internalStatus,
      payment_method: rzpPayment.method || null,
      verified_at: internalStatus === 'CAPTURED' ? new Date().toISOString() : null,
    })
    .eq('id', payment.id)
    .select('*')
    .single();

  const { data: order } = await supabase
    .from('orders')
    .select('*')
    .eq('id', payment.order_id)
    .single();

  if (internalStatus === 'CAPTURED' && order) {
    if (order.payment_mode === 'split') {
      await supabase
        .from('payment_contributions')
        .update({ status: 'PAID', payment_id: payment.id })
        .eq('order_id', order.id)
        .eq('user_id', user.id);
    }
    await finalizeOrderIfFunded(order);
  }

  return {
    verified: internalStatus === 'CAPTURED',
    status: internalStatus,
    payment: updatedPayment,
    orderReference: order?.order_reference,
  };
}

export async function processPaymentFailure({ razorpayOrderId, reason, user }) {
  const { data: payment } = await supabase
    .from('payments')
    .select('*')
    .eq('razorpay_order_id', razorpayOrderId)
    .maybeSingle();

  if (!payment || payment.user_id !== user.id) return null;

  if (payment.status === 'CAPTURED') return payment;

  const nextStatus = reason === 'checkout_dismissed' ? 'PENDING' : 'FAILED';
  const { data: updated } = await supabase
    .from('payments')
    .update({
      status: nextStatus,
      failure_reason: reason || 'Payment cancelled or failed',
    })
    .eq('id', payment.id)
    .select('*')
    .single();

  if (nextStatus === 'FAILED') {
    const { data: order } = await supabase
      .from('orders')
      .select('profile_id, order_reference')
      .eq('id', payment.order_id)
      .maybeSingle();

    if (order) {
      await createNotification({
        profileId: order.profile_id,
        title: `Payment failed for ${order.order_reference}`,
        message: 'Payment was unsuccessful. Please try again.',
        type: 'payment',
        referenceId: order.order_reference,
      });
    }
  }

  return updated;
}

export async function handleRazorpayWebhook({ rawBody, signature, eventIdHeader }) {
  if (!config.razorpayWebhookSecret) {
    const err = new Error('RAZORPAY_WEBHOOK_SECRET is not configured.');
    err.statusCode = 503;
    throw err;
  }

  const valid = verifyRazorpayWebhookSignature(rawBody, signature, config.razorpayWebhookSecret);
  if (!valid) {
    const err = new Error('Invalid Razorpay webhook signature.');
    err.statusCode = 400;
    throw err;
  }

  const payload = JSON.parse(rawBody.toString('utf8'));
  const eventType = payload.event;
  const paymentEntity = payload?.payload?.payment?.entity;
  const orderEntity = payload?.payload?.order?.entity;

  const razorpayOrderId = paymentEntity?.order_id || orderEntity?.id || null;
  const razorpayPaymentId = paymentEntity?.id || null;
  const eventId =
    eventIdHeader ||
    `${eventType}:${razorpayOrderId || 'none'}:${razorpayPaymentId || 'none'}`;

  // Idempotency check
  const { data: existingEvent } = await supabase
    .from('razorpay_webhook_events')
    .select('event_id')
    .eq('event_id', eventId)
    .maybeSingle();

  if (existingEvent) {
    return { processed: true, duplicate: true, eventId };
  }

  await supabase.from('razorpay_webhook_events').insert({
    event_id: eventId,
    event_type: eventType,
    razorpay_order_id: razorpayOrderId,
    razorpay_payment_id: razorpayPaymentId,
    payload,
  });

  if (!razorpayOrderId) {
    return { processed: true, duplicate: false, eventId };
  }

  const { data: payment } = await supabase
    .from('payments')
    .select('*')
    .eq('razorpay_order_id', razorpayOrderId)
    .maybeSingle();

  if (!payment) {
    return { processed: true, duplicate: false, eventId, unmatched: true };
  }

  const { data: order } = await supabase
    .from('orders')
    .select('*')
    .eq('id', payment.order_id)
    .maybeSingle();

  if (eventType === 'payment.authorized') {
    // payment.authorized is NOT equivalent to captured; keep order awaiting capture
    await supabase
      .from('payments')
      .update({
        status: 'AUTHORIZED',
        razorpay_payment_id: razorpayPaymentId || payment.razorpay_payment_id,
      })
      .eq('id', payment.id);
  } else if (eventType === 'payment.captured' || eventType === 'order.paid') {
    await supabase
      .from('payments')
      .update({
        status: 'CAPTURED',
        razorpay_payment_id: razorpayPaymentId || payment.razorpay_payment_id,
        payment_method: paymentEntity?.method || payment.payment_method,
        verified_at: new Date().toISOString(),
      })
      .eq('id', payment.id);

    if (order) {
      if (order.payment_mode === 'split') {
        await supabase
          .from('payment_contributions')
          .update({ status: 'PAID', payment_id: payment.id })
          .eq('order_id', order.id)
          .eq('user_id', payment.user_id);
      }
      await finalizeOrderIfFunded(order);
    }
  } else if (eventType === 'payment.failed') {
    await supabase
      .from('payments')
      .update({
        status: 'FAILED',
        razorpay_payment_id: razorpayPaymentId || payment.razorpay_payment_id,
        failure_reason: paymentEntity?.error_description || 'Payment failed via webhook',
      })
      .eq('id', payment.id);
  }

  return { processed: true, duplicate: false, eventId, eventType };
}
