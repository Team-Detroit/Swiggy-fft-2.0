import { supabase } from '../lib/supabase';
import { FOOD_ITEMS, RESTAURANTS } from '../data/foodCatalogData';
import { CAMPUS_LOCATIONS } from '../data/campusMapData';

export const foodService = {
  async fetchRestaurants() {
    if (!supabase) return { data: RESTAURANTS, source: 'local' };
    try {
      const { data, error } = await supabase
        .from('restaurants')
        .select('id, name, cuisine, rating, delivery_time_minutes, image_url, is_open')
        .eq('is_open', true);

      if (error || !data || data.length === 0) {
        return { data: RESTAURANTS, source: 'local' };
      }

      const merged = data.map((r) => {
        const local = RESTAURANTS.find((x) => x.id === r.id);
        return local
          ? { ...local, name: r.name, cuisine: r.cuisine || local.cuisine, rating: Number(r.rating) || local.rating }
          : {
              id: r.id,
              name: r.name,
              cuisine: r.cuisine || 'Campus Kitchen',
              rating: Number(r.rating) || 4.6,
              deliveryEstimate: r.delivery_time_minutes ? `${r.delivery_time_minutes} mins` : '20 mins',
              budgetTag: '₹120–₹260',
              popular: true,
              banner: r.image_url || RESTAURANTS[0].banner,
            };
      });

      return { data: merged, source: 'supabase' };
    } catch {
      return { data: RESTAURANTS, source: 'local' };
    }
  },

  async fetchMenuItems() {
    if (!supabase) return { data: FOOD_ITEMS, source: 'local' };
    try {
      const { data, error } = await supabase
        .from('menu_items')
        .select('id, restaurant_id, name, category, image_url, price, is_vegetarian, is_available')
        .eq('is_available', true);

      if (error || !data || data.length === 0) {
        return { data: FOOD_ITEMS, source: 'local' };
      }

      return {
        data: data.map((m) => ({
          id: m.id,
          restaurantId: m.restaurant_id,
          name: m.name,
          category: m.category || 'Snacks',
          diet: m.is_vegetarian ? 'veg' : 'non-veg',
          spiceLevel: 'medium',
          price: Number(m.price),
          rating: 4.7,
          trending: false,
          budgetFriendly: Number(m.price) <= 170,
          image: m.image_url || FOOD_ITEMS[0].image,
        })),
        source: 'supabase',
      };
    } catch {
      return { data: FOOD_ITEMS, source: 'local' };
    }
  },

  async fetchCampusPlaces() {
    if (!supabase) return { data: CAMPUS_LOCATIONS, source: 'local' };
    try {
      const { data, error } = await supabase
        .from('campus_places')
        .select('id, campus, name, place_type, description, latitude, longitude');

      if (error || !data || data.length === 0) {
        return { data: CAMPUS_LOCATIONS, source: 'local' };
      }

      return {
        data: data.map((p) => {
          const local = CAMPUS_LOCATIONS.find((l) => l.id === p.id);
          return {
            id: p.id,
            name: p.name,
            type: p.place_type,
            coords: [p.latitude, p.longitude],
            description: p.description || '',
            popularFor: local?.popularFor || 'Campus Bites',
          };
        }),
        source: 'supabase',
      };
    } catch {
      return { data: CAMPUS_LOCATIONS, source: 'local' };
    }
  },
};
