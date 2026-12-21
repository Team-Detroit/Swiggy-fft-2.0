import { supabase } from '../lib/supabase';
import { INITIAL_POSTS } from '../data/socialFeedData';

export const postService = {
  async fetchFeedPosts(limit = 25) {
    if (!supabase) return { data: INITIAL_POSTS, source: 'local' };
    try {
      const { data, error } = await supabase
        .from('community_posts')
        .select('id, community_id, author_name, dish_name, comment, image_url, rating, created_at')
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error || !data || data.length === 0) {
        return { data: INITIAL_POSTS, source: 'local' };
      }

      const mapped = data.map((row) => ({
        id: row.id,
        authorId: row.id,
        authorName: row.author_name,
        authorAvatar: INITIAL_POSTS[0].authorAvatar,
        authorBadge: row.dish_name,
        communityId: row.community_id || 'pizza-lovers',
        communityName: row.community_id || 'Campus Circle',
        location: 'Sri Eshwar College of Engineering',
        image: row.image_url || INITIAL_POSTS[0].image,
        caption: row.comment,
        foodTags: [row.dish_name],
        likes: 0,
        isLiked: false,
        isSaved: false,
        timestamp: new Date(row.created_at).toLocaleDateString(),
        comments: [],
      }));

      return { data: mapped, source: 'supabase' };
    } catch {
      return { data: INITIAL_POSTS, source: 'local' };
    }
  },
};
