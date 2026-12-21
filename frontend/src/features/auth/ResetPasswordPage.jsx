import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Eye, EyeOff, KeyRound, Loader2 } from 'lucide-react';
import AuthLayout from './AuthLayout';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const { updatePassword, refreshAuth } = useAuth();
  const { showToast } = useApp();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [ready, setReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function initRecovery() {
      if (!supabase) {
        if (active) setError('Supabase is not configured.');
        return;
      }
      const searchParams = new URLSearchParams(window.location.search);
      const code = searchParams.get('code');
      if (code) {
        const { error: exchangeErr } = await supabase.auth.exchangeCodeForSession(code);
        if (exchangeErr && active) {
          setError('This password reset link is invalid or has expired.');
          return;
        }
      }
      const session = await refreshAuth();
      if (!active) return;
      if (!session) {
        setError('No active recovery session found. Please request a new password reset link.');
      }
      setReady(true);
    }
    initRecovery();
    return () => {
      active = false;
    };
  }, [refreshAuth]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await updatePassword(password);
      setDone(true);
      showToast('Password updated successfully!');
      setTimeout(() => navigate('/app', { replace: true }), 1600);
    } catch (err) {
      setError(err?.message || 'Unable to update password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Set new password"
      subtitle="Choose a strong password for your Cravely account."
    >
      {!ready ? (
        <div className="py-8 text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-[#FF6B2B]" />
          <p className="mt-2 text-xs text-stone-500">Preparing recovery session...</p>
        </div>
      ) : done ? (
        <div className="space-y-4 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
          <p className="text-sm font-semibold text-stone-700">
            Your password has been updated! Redirecting you to Cravely...
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-stone-700">New Password</label>
            <div className="relative mt-1.5">
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] py-2.5 pr-11 pl-4 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute top-2.5 right-3.5 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-stone-700">Confirm New Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              className="mt-1.5 w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] px-4 py-2.5 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
            />
          </div>

          {error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700 space-y-1">
              <p>{error}</p>
              <Link to="/forgot-password" className="inline-block font-bold text-[#E85517] underline">
                Request a new reset link
              </Link>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 disabled:opacity-60 cursor-pointer"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <KeyRound className="h-4 w-4" />
            )}
            {submitting ? 'Updating password...' : 'Update Password'}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
