import { supabase } from '../lib/supabase';
import { STUDENTS } from '../data/studentsData';
import { storageService } from './storageService';

export const profileService = {
  async fetchPublicProfiles() {
    if (!supabase) return { data: STUDENTS, source: 'local' };
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, username, avatar_url, bio, campus, hostel, department, year_of_study, diet_preference, spice_preference, favorite_cuisines')
        .limit(50);

      if (error || !data || data.length === 0) {
        return { data: STUDENTS, source: 'local' };
      }
      return { data, source: 'supabase' };
    } catch {
      return { data: STUDENTS, source: 'local' };
    }
  },

  async updateLocalProfile(updates) {
    const current = storageService.load('user', null);
    const next = { ...(current || {}), ...updates };
    storageService.save('user', next);
    return { data: next, source: 'local-pending-auth' };
  },
};
