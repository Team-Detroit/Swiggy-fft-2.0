import { supabase } from '../lib/supabase';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function getAuthHeaders() {
  if (!supabase) throw new Error('Supabase client is not configured.');
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.access_token) {
    throw new Error('Please sign in to continue with payment.');
  }
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${session.access_token}`,
  };
}

function assertBackendUrl() {
  if (!API_BASE) {
    throw new Error(
      'Backend API URL (VITE_API_URL) is not configured. Set VITE_API_URL to your Render backend URL.'
    );
  }
}

export const paymentService = {
  async createOrder(payload) {
    assertBackendUrl();
    const headers = await getAuthHeaders();
    const res = await fetch(`${API_BASE}/api/orders`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Unable to create order.');
    return data;
  },

  async fetchOrderDetails(orderReference) {
    assertBackendUrl();
    const headers = await getAuthHeaders();
    const res = await fetch(`${API_BASE}/api/orders/${encodeURIComponent(orderReference)}`, {
      headers,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Unable to load order details.');
    return data;
  },

  async createRazorpayOrder({ orderReference, contributionId }) {
    assertBackendUrl();
    const headers = await getAuthHeaders();
    const res = await fetch(`${API_BASE}/api/payments/create-order`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ orderReference, contributionId }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Unable to initiate Razorpay order.');
    return data;
  },

  async verifyRazorpayPayment(payload) {
    assertBackendUrl();
    const headers = await getAuthHeaders();
    const res = await fetch(`${API_BASE}/api/payments/verify`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Payment verification failed.');
    return data;
  },

  async reportPaymentFailure({ razorpayOrderId, reason }) {
    if (!API_BASE || !razorpayOrderId) return null;
    const headers = await getAuthHeaders();
    const res = await fetch(`${API_BASE}/api/payments/failure`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ razorpay_order_id: razorpayOrderId, reason }),
    });
    return res.json();
  },
};
