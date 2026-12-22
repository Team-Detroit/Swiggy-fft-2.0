import { storageService } from './storageService';

const WORKFLOW_KEY = 'workflow_orders';

function generateSecureBrowserOtp() {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return String(100000 + (arr[0] % 900000));
}

function loadAll() {
  return storageService.load(WORKFLOW_KEY, {});
}

function saveAll(map) {
  storageService.save(WORKFLOW_KEY, map);
}

export const demoOrderWorkflow = {
  ensureFromLocalOrder(localOrder) {
    if (!localOrder?.id) return null;
    const all = loadAll();
    if (all[localOrder.id]) return all[localOrder.id];

    const isGroup = Boolean(localOrder.type?.toLowerCase().includes('group'));
    const participantCount = localOrder.participantCount || (isGroup ? 4 : 1);
    const mode = localOrder.paymentMode || (isGroup ? 'organizer' : 'individual');
    const total = Number(localOrder.total) || 0;
    const share = Math.ceil((total / participantCount) * 100) / 100;

    const contributions =
      mode === 'split'
        ? Array.from({ length: participantCount }, (_, idx) => ({
            id: `contrib-${idx + 1}`,
            user_id: idx === 0 ? 'local-me' : `peer-${idx + 1}`,
            participant_name: idx === 0 ? 'You (Organizer)' : `Student ${idx + 1}`,
            amount: share,
            status: 'PENDING',
          }))
        : [];

    const record = {
      order: {
        order_reference: localOrder.id,
        order_type: isGroup ? 'group' : 'solo',
        payment_mode: mode,
        event_name: localOrder.eventName || (isGroup ? localOrder.type : null),
        participant_count: participantCount,
        subtotal: localOrder.subtotal || total,
        discount: localOrder.discount || 0,
        delivery_fee: 0,
        total,
        status: 'PENDING_PAYMENT',
        pickup_status: 'NONE',
        simulated: true,
      },
      items: (localOrder.items || []).map((i, idx) => ({
        id: `li-${idx}`,
        food_name: i.name,
        quantity: i.qty,
        unit_price: i.unitPrice,
        selected_options: { summary: i.summary || 'Standard' },
      })),
      payments: [],
      contributions,
      otpData: null,
    };

    all[localOrder.id] = record;
    saveAll(all);
    return record;
  },

  getOrder(orderRef) {
    const all = loadAll();
    return all[orderRef] || null;
  },

  listKitchenOrders() {
    const all = loadAll();
    return Object.values(all)
      .map((r) => r.order)
      .filter((o) => ['PAID', 'PREPARING', 'READY_FOR_PICKUP', 'PICKED_UP'].includes(o.status));
  },

  setPaymentMode(orderRef, mode) {
    const all = loadAll();
    const rec = all[orderRef];
    if (!rec || rec.order.status !== 'PENDING_PAYMENT') return rec;
    rec.order.payment_mode = mode;
    if (mode === 'split' && rec.contributions.length === 0) {
      const count = Math.max(2, rec.order.participant_count || 4);
      rec.order.participant_count = count;
      const share = Math.ceil((rec.order.total / count) * 100) / 100;
      rec.contributions = Array.from({ length: count }, (_, idx) => ({
        id: `contrib-${idx + 1}`,
        user_id: idx === 0 ? 'local-me' : `peer-${idx + 1}`,
        participant_name: idx === 0 ? 'You (Organizer)' : `Student ${idx + 1}`,
        amount: share,
        status: 'PENDING',
      }));
    }
    saveAll(all);
    return rec;
  },

  completePayment(orderRef, { outcome, contributionId = null, method = 'upi' }) {
    const all = loadAll();
    const rec = all[orderRef];
    if (!rec) return null;

    const rzpPayId = `pay_sim_${Date.now().toString().slice(-6)}`;
    const rzpOrderId = `order_sim_${Date.now().toString().slice(-6)}`;

    if (outcome === 'failed') {
      rec.payments.unshift({
        id: `p-${Date.now()}`,
        razorpay_order_id: rzpOrderId,
        status: 'FAILED',
        failure_reason: 'Simulated payment failure in Razorpay Test Mode.',
      });
      saveAll(all);
      return { verified: false, status: 'FAILED', record: rec };
    }

    if (outcome === 'pending') {
      rec.payments.unshift({
        id: `p-${Date.now()}`,
        razorpay_order_id: rzpOrderId,
        status: 'PENDING',
      });
      saveAll(all);
      return { verified: false, status: 'PENDING', record: rec };
    }

    // Success -> CAPTURED
    rec.payments.unshift({
      id: `p-${Date.now()}`,
      razorpay_order_id: rzpOrderId,
      razorpay_payment_id: rzpPayId,
      status: 'CAPTURED',
      payment_method: method,
      verified_at: new Date().toISOString(),
    });

    if (rec.order.payment_mode === 'split' && contributionId) {
      rec.contributions = rec.contributions.map((c) =>
        c.id === contributionId ? { ...c, status: 'PAID' } : c
      );
      const allPaid = rec.contributions.every((c) => c.status === 'PAID');
      if (allPaid) {
        rec.order.status = 'READY_FOR_PICKUP';
        rec.order.pickup_status = 'PENDING';
        rec.otpData = {
          otp: generateSecureBrowserOtp(),
          expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
          attempts: 0,
          maxAttempts: 5,
          isActive: true,
        };
      }
    } else {
      rec.order.status = 'READY_FOR_PICKUP';
      rec.order.pickup_status = 'PENDING';
      rec.otpData = {
        otp: generateSecureBrowserOtp(),
        expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
        attempts: 0,
        maxAttempts: 5,
        isActive: true,
      };
    }

    saveAll(all);
    return { verified: true, status: 'CAPTURED', paymentId: rzpPayId, record: rec };
  },

  transitionStatus(orderRef, nextStatus) {
    const all = loadAll();
    const rec = all[orderRef];
    if (!rec) throw new Error(`Order ${orderRef} not found.`);

    const allowed = {
      PAID: ['PREPARING', 'CANCELLED'],
      PREPARING: ['READY_FOR_PICKUP', 'CANCELLED'],
      READY_FOR_PICKUP: ['CANCELLED'],
    };

    if (!(allowed[rec.order.status] || []).includes(nextStatus)) {
      throw new Error(`Cannot move from ${rec.order.status} to ${nextStatus}.`);
    }

    rec.order.status = nextStatus;
    if (nextStatus === 'READY_FOR_PICKUP') {
      rec.order.pickup_status = 'PENDING';
      rec.otpData = {
        otp: generateSecureBrowserOtp(),
        expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
        attempts: 0,
        maxAttempts: 5,
        isActive: true,
      };
    } else if (nextStatus === 'CANCELLED') {
      if (rec.otpData) rec.otpData.isActive = false;
    }

    saveAll(all);
    return rec;
  },

  regenerateOtp(orderRef) {
    const all = loadAll();
    const rec = all[orderRef];
    if (!rec || rec.order.status !== 'READY_FOR_PICKUP') {
      throw new Error('OTP can only be regenerated when order is READY_FOR_PICKUP.');
    }
    rec.otpData = {
      otp: generateSecureBrowserOtp(),
      expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
      attempts: 0,
      maxAttempts: 5,
      isActive: true,
    };
    saveAll(all);
    return rec;
  },

  getPickupView(orderRef) {
    const rec = this.getOrder(orderRef);
    if (!rec) return null;
    if (rec.order.status === 'PICKED_UP') {
      return { order: rec.order, otp: null, otpState: 'VERIFIED' };
    }
    if (rec.order.status !== 'READY_FOR_PICKUP' || !rec.otpData) {
      return { order: rec.order, otp: null, otpState: 'NOT_READY' };
    }
    if (rec.otpData.attempts >= rec.otpData.maxAttempts) {
      return { order: rec.order, otp: null, otpState: 'LOCKED', expiresAt: rec.otpData.expiresAt };
    }
    if (new Date(rec.otpData.expiresAt).getTime() <= Date.now()) {
      return { order: rec.order, otp: null, otpState: 'EXPIRED', expiresAt: rec.otpData.expiresAt };
    }
    return {
      order: rec.order,
      otp: rec.otpData.otp,
      otpState: 'ACTIVE',
      expiresAt: rec.otpData.expiresAt,
      attemptsRemaining: rec.otpData.maxAttempts - rec.otpData.attempts,
    };
  },

  verifyPickupOtp(orderRef, inputOtp) {
    const all = loadAll();
    const ref = String(orderRef || '').trim().toUpperCase();
    const rec = all[ref];
    if (!rec) throw new Error(`Order ${ref} not found.`);
    if (rec.order.status === 'PICKED_UP') throw new Error('This order has already been collected.');
    if (rec.order.status === 'CANCELLED') throw new Error('Cancelled orders cannot be collected.');
    if (rec.order.status !== 'READY_FOR_PICKUP' || !rec.otpData) {
      throw new Error(`Order is currently ${rec.order.status}. Mark READY_FOR_PICKUP first.`);
    }
    if (rec.otpData.attempts >= rec.otpData.maxAttempts) {
      throw new Error('Maximum attempts exceeded. Regenerate a new pickup code.');
    }
    if (new Date(rec.otpData.expiresAt).getTime() <= Date.now()) {
      throw new Error('This OTP has expired. Request a new pickup code.');
    }
    if (rec.otpData.otp !== String(inputOtp).trim()) {
      rec.otpData.attempts += 1;
      saveAll(all);
      const left = Math.max(0, rec.otpData.maxAttempts - rec.otpData.attempts);
      throw new Error(
        left > 0
          ? `Invalid OTP. Please check the code and try again. (${left} attempt(s) left)`
          : 'Invalid OTP. Maximum attempts reached; please regenerate a new pickup code.'
      );
    }

    rec.otpData.isActive = false;
    rec.order.status = 'PICKED_UP';
    rec.order.pickup_status = 'VERIFIED';
    rec.order.picked_up_at = new Date().toISOString();
    saveAll(all);

    return {
      verified: true,
      order: rec.order,
      message: `Pickup verified successfully. Order ${ref} has been marked as collected.`,
    };
  },
};
