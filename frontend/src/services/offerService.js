import { supabase } from '../lib/supabase';
import { OFFERS } from '../data/foodCatalogData';

export const offerService = {
  async fetchActiveOffers() {
    if (!supabase) return { data: OFFERS, source: 'local' };
    try {
      const { data, error } = await supabase
        .from('offers')
        .select('id, title, description, coupon_code, discount_type, discount_value, minimum_order_value, maximum_discount, valid_until, is_active')
        .eq('is_active', true);

      if (error || !data || data.length === 0) {
        return { data: OFFERS, source: 'local' };
      }

      return {
        data: data.map((o) => {
          const local = OFFERS.find((x) => x.id === o.id || x.code === o.coupon_code);
          return {
            id: o.id,
            code: o.coupon_code,
            title: o.title,
            category: local?.category || 'Student Offer',
            discountType: o.discount_type === 'percentage' ? 'percent' : 'flat',
            value: Number(o.discount_value),
            maxDiscount: o.maximum_discount ? Number(o.maximum_discount) : undefined,
            minOrder: Number(o.minimum_order_value) || 0,
            expiry: o.valid_until ? new Date(o.valid_until).toLocaleDateString() : local?.expiry || '31 Jan 2027',
            condition: o.description || local?.condition || '',
          };
        }),
        source: 'supabase',
      };
    } catch {
      return { data: OFFERS, source: 'local' };
    }
  },
};
