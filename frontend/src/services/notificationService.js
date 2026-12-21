import { INITIAL_NOTIFICATIONS } from '../data/notificationsData';
import { storageService } from './storageService';

/**
 * Notification Service
 * --------------------
 * Notifications are user-scoped in Supabase RLS; until authentication is enabled,
 * reads and read-state updates stay cleanly in local storage.
 */
export const notificationService = {
  getNotifications() {
    return storageService.load('notifications', INITIAL_NOTIFICATIONS);
  },

  saveNotifications(list) {
    storageService.save('notifications', list);
  },
};
