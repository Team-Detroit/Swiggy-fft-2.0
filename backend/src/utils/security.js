import crypto from 'node:crypto';

/**
 * Generates a cryptographically secure 6-digit numeric OTP.
 */
export function generateSecureOtp() {
  return String(crypto.randomInt(100000, 1000000));
}

/**
 * One-way HMAC-SHA256 hash of the OTP bound to the orderId.
 */
export function hashOtp(orderId, otp, secret) {
  if (!secret) throw new Error('OTP_HMAC_SECRET is required.');
  return crypto
    .createHmac('sha256', secret)
    .update(`${orderId}:${String(otp).trim()}`)
    .digest('hex');
}

/**
 * Constant-time OTP verification against stored HMAC-SHA256 hash.
 */
export function verifyOtpHash(orderId, otp, storedHash, secret) {
  if (!storedHash || !otp || !secret) return false;
  const computed = hashOtp(orderId, otp, secret);
  const a = Buffer.from(computed, 'hex');
  const b = Buffer.from(storedHash, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function deriveAesKey(secret) {
  return crypto.createHash('sha256').update(secret).digest();
}

export function encryptOtp(otp, secret) {
  if (!secret) throw new Error('OTP_HMAC_SECRET is required.');
  const iv = crypto.randomBytes(12);
  const key = deriveAesKey(secret);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(String(otp), 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString('hex')}:${tag.toString('hex')}:${encrypted.toString('hex')}`;
}

export function decryptOtp(payload, secret) {
  if (!payload || !secret) return null;
  try {
    const [ivHex, tagHex, dataHex] = payload.split(':');
    const key = deriveAesKey(secret);
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(ivHex, 'hex'));
    decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(dataHex, 'hex')),
      decipher.final(),
    ]);
    return decrypted.toString('utf8');
  } catch {
    return null;
  }
}

/**
 * Official Razorpay Payment Signature Verification:
 * HMAC-SHA256(razorpay_order_id + "|" + razorpay_payment_id, key_secret)
 */
export function verifyRazorpayPaymentSignature(
  razorpayOrderId,
  razorpayPaymentId,
  signature,
  keySecret
) {
  if (!razorpayOrderId || !razorpayPaymentId || !signature || !keySecret) {
    return false;
  }
  const expected = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');

  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(String(signature), 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

/**
 * Official Razorpay Webhook Signature Verification:
 * HMAC-SHA256(rawBody, webhookSecret)
 */
export function verifyRazorpayWebhookSignature(rawBody, signature, webhookSecret) {
  if (!rawBody || !signature || !webhookSecret) return false;
  const expected = crypto
    .createHmac('sha256', webhookSecret)
    .update(rawBody)
    .digest('hex');

  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(String(signature), 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
