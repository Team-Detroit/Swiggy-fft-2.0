import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const syncUserProfile = useCallback(async (authUser) => {
    if (!authUser || !authUser.email_confirmed_at) {
      setProfile(null);
      return null;
    }
    const prof = await authService.ensureProfile(authUser);
    setProfile(prof);
    return prof;
  }, []);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth.getSession().then(async ({ data: { session: currentSession } }) => {
      if (!mounted) return;
      setSession(currentSession);
      const authUser = currentSession?.user ?? null;
      setUser(authUser);
      await syncUserProfile(authUser);
      if (mounted) setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      const authUser = nextSession?.user ?? null;
      setUser(authUser);
      await syncUserProfile(authUser);
      if (mounted) setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [syncUserProfile]);

  const isVerified = Boolean(user?.email_confirmed_at);
  const isAuthenticated = Boolean(session && user && isVerified);

  const refreshAuth = useCallback(async () => {
    if (!supabase) return null;
    const { data } = await supabase.auth.getSession();
    const nextSession = data?.session ?? null;
    setSession(nextSession);
    const authUser = nextSession?.user ?? null;
    setUser(authUser);
    await syncUserProfile(authUser);
    return nextSession;
  }, [syncUserProfile]);

  const value = {
    session,
    user,
    profile,
    loading,
    isVerified,
    isAuthenticated,
    signUp: authService.signUp,
    signIn: async ({ email, password, institution, hostelRoom }) => {
      const data = await authService.signIn({ email, password });
      if (data?.user?.id && (institution?.trim() || hostelRoom?.trim())) {
        await authService.ensureProfile(data.user);
        const updated = await authService.updateCampusDetails(data.user.id, {
          campus: institution,
          hostel: hostelRoom,
        });
        if (updated) setProfile(updated);
      }
      return data;
    },
    signOut: async () => {
      await authService.signOut();
      setSession(null);
      setUser(null);
      setProfile(null);
    },
    resendVerification: authService.resendVerificationEmail,
    sendPasswordReset: authService.sendPasswordReset,
    updatePassword: authService.updatePassword,
    refreshAuth,
    updateProfileInDb: async (updates) => {
      if (!user?.id) return null;
      const updated = await authService.updateOwnProfile(user.id, updates);
      if (updated) setProfile(updated);
      return updated;
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
