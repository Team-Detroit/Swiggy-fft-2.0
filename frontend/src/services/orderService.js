import { storageService } from './storageService';

/**
 * Order Service
 * -------------
 * Saves simulated order summaries locally until Supabase Auth and a trusted
 * server-side pricing/checkout Edge Function are enabled.
 * Never submits live restaurant orders or trusts client-side payment totals.
 */
export const orderService = {
  getSavedOrders() {
    return storageService.load('orders', []);
  },

  saveOrderSummary(order) {
    const existing = this.getSavedOrders();
    const updated = [order, ...existing];
    storageService.save('orders', updated);
    return { data: order, source: 'local-preview' };
  },
};
