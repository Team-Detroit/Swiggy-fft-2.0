import { supabase } from '../lib/supabase';
import { INITIAL_EVENTS } from '../data/eventsData';

export const eventService = {
  async fetchCelebrations() {
    if (!supabase) return { data: INITIAL_EVENTS, source: 'local' };
    try {
      const { data, error } = await supabase
        .from('celebrations')
        .select('id, title, event_type, event_date, location, guest_count, budget_per_person, description, status')
        .order('event_date', { ascending: true });

      if (error || !data || data.length === 0) {
        return { data: INITIAL_EVENTS, source: 'local' };
      }

      const merged = data.map((row) => {
        const localMatch = INITIAL_EVENTS.find((e) => e.id === row.id);
        return localMatch
          ? { ...localMatch, title: row.title, guestCount: row.guest_count, budgetPerPerson: Number(row.budget_per_person) }
          : {
              id: row.id,
              title: row.title,
              eventType: row.event_type,
              description: row.description || '',
              date: row.event_date,
              time: '7:30 PM',
              location: row.location,
              coords: [10.8279, 77.0605],
              organizer: 'Campus Organizer',
              coverImage: INITIAL_EVENTS[0].coverImage,
              guestCount: row.guest_count,
              budgetPerPerson: Number(row.budget_per_person),
              visibility: 'Public',
              rsvpStatus: 'none',
              foodPreferences: ['Pizza', 'Snacks'],
              invitedCommunities: [],
              discussions: [],
            };
      });

      return { data: merged, source: 'supabase' };
    } catch {
      return { data: INITIAL_EVENTS, source: 'local' };
    }
  },
};
