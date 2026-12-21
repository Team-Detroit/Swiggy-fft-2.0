import { supabase } from '../lib/supabase';
import { INITIAL_COMMUNITIES } from '../data/communitiesData';

export const communityService = {
  async fetchCommunities() {
    if (!supabase) return { data: INITIAL_COMMUNITIES, source: 'local' };
    try {
      const { data, error } = await supabase
        .from('communities')
        .select('id, name, slug, tagline, category, description, cover_image_url, is_public')
        .eq('is_public', true);

      if (error || !data || data.length === 0) {
        return { data: INITIAL_COMMUNITIES, source: 'local' };
      }

      // Merge DB metadata with rich local UI metadata (icons, discussions, leaderboards)
      const merged = data.map((row) => {
        const localMatch = INITIAL_COMMUNITIES.find((c) => c.id === row.id);
        return localMatch
          ? { ...localMatch, name: row.name, category: row.category, description: row.description }
          : {
              id: row.id,
              name: row.name,
              icon: '🍽️',
              category: row.category,
              description: row.description,
              coverImage: row.cover_image_url || INITIAL_COMMUNITIES[0].coverImage,
              memberCount: 1,
              activityLevel: 'Active',
              trending: false,
              isJoined: false,
              visibility: row.is_public ? 'Public' : 'Private',
              campusLocation: 'Sri Eshwar College of Engineering, Coimbatore',
              interests: [row.category],
              rules: ['Share honest campus food reviews.'],
              weeklyChallenge: 'Share your favourite dish!',
              leaderboard: [],
              discussions: { 'General Chat': [], 'Food Recommendations': [], 'Deals and Offers': [], Meetups: [], 'Food Reviews': [] },
              recommendations: [],
            };
      });

      return { data: merged, source: 'supabase' };
    } catch {
      return { data: INITIAL_COMMUNITIES, source: 'local' };
    }
  },
};
