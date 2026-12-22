import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import test from 'node:test';
import {
  decryptOtp,
  encryptOtp,
  generateSecureOtp,
  hashOtp,
  verifyOtpHash,
  verifyRazorpayPaymentSignature,
  verifyRazorpayWebhookSignature,
} from '../src/utils/security.js';
import { requireStaff } from '../src/middleware/auth.js';

test('TC01/TC04: Razorpay payment signature verification accepts valid HMAC-SHA256 and rejects tampered signatures', () => {
  const secret = 'rzp_test_secret_12345';
  const rzpOrderId = 'order_Q123456789';
  const rzpPaymentId = 'pay_Q987654321';

  const validSig = crypto
    .createHmac('sha256', secret)
    .update(`${rzpOrderId}|${rzpPaymentId}`)
    .digest('hex');

  assert.equal(
    verifyRazorpayPaymentSignature(rzpOrderId, rzpPaymentId, validSig, secret),
    true
  );
  assert.equal(
    verifyRazorpayPaymentSignature(rzpOrderId, rzpPaymentId, '0'.repeat(64), secret),
    false
  );
  assert.equal(
    verifyRazorpayPaymentSignature(rzpOrderId, 'pay_tampered', validSig, secret),
    false
  );
});

test('TC05: Razorpay webhook signature verification validates raw request body', () => {
  const webhookSecret = 'whsec_test_cravely_999';
  const rawBody = Buffer.from(
    JSON.stringify({ event: 'payment.captured', payload: { payment: { entity: { id: 'pay_1' } } } })
  );
  const validSig = crypto.createHmac('sha256', webhookSecret).update(rawBody).digest('hex');

  assert.equal(verifyRazorpayWebhookSignature(rawBody, validSig, webhookSecret), true);
  assert.equal(
    verifyRazorpayWebhookSignature(Buffer.from('{"tampered":true}'), validSig, webhookSecret),
    false
  );
});

test('TC09/TC10/TC11: CSPRNG 6-digit OTP generation, one-way HMAC hashing, and AES-256-GCM encryption', () => {
  const secret = 'otp_hmac_secret_test_key';
  const orderId = '11111111-2222-3333-4444-555555555555';
  const otp = generateSecureOtp();

  assert.match(otp, /^\d{6}$/);

  const storedHash = hashOtp(orderId, otp, secret);
  assert.notEqual(storedHash, otp);
  assert.equal(verifyOtpHash(orderId, otp, storedHash, secret), true);
  assert.equal(verifyOtpHash(orderId, '000000', storedHash, secret), false);
  assert.equal(verifyOtpHash('different-order-id', otp, storedHash, secret), false);

  const encrypted = encryptOtp(otp, secret);
  assert.notEqual(encrypted, otp);
  assert.equal(decryptOtp(encrypted, secret), otp);
  assert.equal(decryptOtp(encrypted, 'wrong-secret'), null);
});

test('TC15/TC16: Staff authorization middleware rejects student profiles and allows staff/admin', () => {
  const makeRes = () => {
    const res = { statusCode: 200, body: null };
    res.status = (code) => {
      res.statusCode = code;
      return res;
    };
    res.json = (data) => {
      res.body = data;
      return res;
    };
    return res;
  };

  // Student blocked
  const studentRes = makeRes();
  let nextCalled = false;
  requireStaff({ profile: { role: 'student' } }, studentRes, () => {
    nextCalled = true;
  });
  assert.equal(nextCalled, false);
  assert.equal(studentRes.statusCode, 403);

  // Staff allowed
  const staffRes = makeRes();
  let staffNext = false;
  requireStaff({ profile: { role: 'staff' } }, staffRes, () => {
    staffNext = true;
  });
  assert.equal(staffNext, true);
});
