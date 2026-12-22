import { supabase } from '../lib/supabase.js';

export async function createNotification({
  profileId,
  title,
  message,
  type = 'general',
  referenceId = null,
}) {
  if (!supabase || !profileId) return null;
  try {
    const { data, error } = await supabase
      .from('notifications')
      .insert({
        profile_id: profileId,
        title,
        message,
        notification_type: type,
        reference_id: referenceId,
        is_read: false,
      })
      .select('id')
      .single();

    if (error) {
      console.warn('[Notifications] Insert skipped:', error.message);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}
