import { supabase } from '../lib/supabase';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function getAuthHeaders() {
  if (!supabase) throw new Error('Supabase client is not configured.');
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.access_token) {
    throw new Error('Authentication required.');
  }
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${session.access_token}`,
  };
}

function assertBackendUrl() {
  if (!API_BASE) {
    throw new Error('Backend API URL (VITE_API_URL) is not configured.');
  }
}

export const pickupService = {
  async getStudentPickupStatus(orderReference) {
    assertBackendUrl();
    const headers = await getAuthHeaders();
    const res = await fetch(`${API_BASE}/api/pickup/${encodeURIComponent(orderReference)}`, {
      headers,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Unable to load pickup status.');
    return data;
  },

  async regenerateOtp(orderReference) {
    assertBackendUrl();
    const headers = await getAuthHeaders();
    const res = await fetch(
      `${API_BASE}/api/pickup/${encodeURIComponent(orderReference)}/regenerate`,
      { method: 'POST', headers }
    );
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Unable to regenerate OTP.');
    return data;
  },

  async listStaffOrders() {
    assertBackendUrl();
    const headers = await getAuthHeaders();
    const res = await fetch(`${API_BASE}/api/pickup/staff/orders`, { headers });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Unable to load staff orders.');
    return data;
  },

  async transitionOrderStatus(orderReference, nextStatus) {
    assertBackendUrl();
    const headers = await getAuthHeaders();
    const res = await fetch(`${API_BASE}/api/pickup/staff/transition`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ orderReference, nextStatus }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Unable to update order status.');
    return data;
  },

  async verifyPickupOtp(orderReference, otp) {
    assertBackendUrl();
    const headers = await getAuthHeaders();
    const res = await fetch(`${API_BASE}/api/pickup/staff/verify`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ orderReference, otp }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'OTP verification failed.');
    return data;
  },
};
