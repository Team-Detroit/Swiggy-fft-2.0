import { getSupabaseClient, supabase } from '../lib/supabase';
import { generateAvatarFromSeed, serializeAvatarConfig } from '../features/avatar/avatarConfig';

function getOrigin() {
  return typeof window !== 'undefined' ? window.location.origin : '';
}

export const authService = {
  async signUp({ fullName, username, email, password, institution, hostelRoom }) {
    const client = getSupabaseClient();
    const cleanEmail = email.trim().toLowerCase();
    const cleanUsername = username.trim().toLowerCase();

    const { data, error } = await client.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        emailRedirectTo: `${getOrigin()}/auth/callback`,
        data: {
          full_name: fullName.trim(),
          username: cleanUsername,
          campus: institution?.trim() || 'Sri Eshwar College of Engineering, Coimbatore',
          hostel: hostelRoom?.trim() || 'Hostel Block · Room 101',
        },
      },
    });

    if (error) {
      throw error;
    }

    // Supabase returns an empty identities array when an email is already registered
    if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      throw new Error('An account with this email already exists. Please log in instead.');
    }

    return data;
  },

  async signIn({ email, password }) {
    const client = getSupabaseClient();
    const { data, error } = await client.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (error) throw error;
    return data;
  },

  async signOut() {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  async resendVerificationEmail(email) {
    const client = getSupabaseClient();
    const { data, error } = await client.auth.resend({
      type: 'signup',
      email: email.trim().toLowerCase(),
      options: {
        emailRedirectTo: `${getOrigin()}/auth/callback`,
      },
    });
    if (error) throw error;
    return data;
  },

  async sendPasswordReset(email) {
    const client = getSupabaseClient();
    const { data, error } = await client.auth.resetPasswordForEmail(
      email.trim().toLowerCase(),
      {
        redirectTo: `${getOrigin()}/reset-password`,
      }
    );
    if (error) throw error;
    return data;
  },

  async updatePassword(newPassword) {
    const client = getSupabaseClient();
    const { data, error } = await client.auth.updateUser({
      password: newPassword,
    });
    if (error) throw error;
    return data;
  },

  /**
   * Fetches the user's row in `public.profiles` by `auth_user_id`.
   * Creates it once if missing (preventing duplicates).
   */
  async ensureProfile(user) {
    if (!supabase || !user?.id) return null;

    const { data: existing, error: fetchError } = await supabase
      .from('profiles')
      .select('*')
      .eq('auth_user_id', user.id)
      .maybeSingle();

    if (fetchError) {
      console.warn('[Auth] Failed to fetch profile:', fetchError.message);
      return null;
    }

    if (existing) return existing;

    const meta = user.user_metadata || {};
    const fallbackName = meta.full_name || user.email?.split('@')[0] || 'Cravely Student';
    const rawUsername =
      meta.username ||
      `${(user.email?.split('@')[0] || 'student').replace(/[^a-zA-Z0-9_]/g, '')}_${user.id.slice(0, 4)}`;

    const { data: created, error: insertError } = await supabase
      .from('profiles')
      .insert({
        auth_user_id: user.id,
        full_name: fallbackName,
        username: rawUsername.toLowerCase(),
        avatar_url: serializeAvatarConfig(generateAvatarFromSeed(user.id)),
        campus: meta.campus || 'Sri Eshwar College of Engineering, Coimbatore',
        hostel: meta.hostel || 'Hostel Block · Room 101',
        bio: 'Campus foodie on Cravely.',
        is_demo: false,
      })
      .select('*')
      .single();

    if (insertError) {
      console.warn('[Auth] Profile creation deferred:', insertError.message);
      return null;
    }

    return created;
  },

  async updateCampusDetails(userId, { campus, hostel }) {
    if (!supabase || !userId) return null;
    const updates = {};
    if (campus?.trim()) updates.campus = campus.trim();
    if (hostel?.trim()) updates.hostel = hostel.trim();
    if (Object.keys(updates).length === 0) return null;

    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('auth_user_id', userId)
      .select('*')
      .maybeSingle();

    if (error) return null;
    return data;
  },

  async updateOwnProfile(userId, updates) {
    if (!supabase || !userId) return null;
    const payload = {
      full_name: updates.full_name,
      bio: updates.bio,
      campus: updates.campus,
      hostel: updates.hostel,
      department: updates.department,
      favorite_cuisines: updates.favorite_cuisines,
    };
    if (updates.avatar_url) {
      payload.avatar_url = updates.avatar_url;
    }
    const { data, error } = await supabase
      .from('profiles')
      .update(payload)
      .eq('auth_user_id', userId)
      .select('*')
      .single();

    if (error) throw error;
    return data;
  },
};
