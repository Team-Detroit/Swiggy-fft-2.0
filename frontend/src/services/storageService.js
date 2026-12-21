/**
 * Modular Storage Service
 * -----------------------
 * Uses localStorage for instant frontend-first demo persistence.
 * Structured as async-ready interfaces so Supabase can be plugged in later
 * without changing any UI components.
 */

const PREFIX = 'cravely_v4_';

export const storageService = {
  load(key, fallback) {
    try {
      const raw = localStorage.getItem(`${PREFIX}${key}`);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },

  save(key, value) {
    try {
      localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value));
    } catch (err) {
      console.warn(`Storage save failed for ${key}:`, err);
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(`${PREFIX}${key}`);
    } catch {
      // ignore
    }
  },
};
