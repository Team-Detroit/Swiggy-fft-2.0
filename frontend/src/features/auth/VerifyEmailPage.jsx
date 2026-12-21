import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Loader2, MailCheck, RefreshCw } from 'lucide-react';
import AuthLayout from './AuthLayout';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function VerifyEmailPage() {
  const location = useLocation();
  const { resendVerification } = useAuth();
  const { showToast } = useApp();

  const [email, setEmail] = useState(location.state?.email || '');
  const [cooldown, setCooldown] = useState(0);
  const [sending, setSending] = useState(false);
  const [resentSuccess, setResentSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleResend = async (e) => {
    e.preventDefault();
    setError('');
    setResentSuccess(false);

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter the email address you signed up with.');
      return;
    }

    setSending(true);
    try {
      await resendVerification(email);
      setCooldown(60);
      setResentSuccess(true);
      showToast('Verification email sent! Check your inbox.');
    } catch (err) {
      setError(err?.message || 'Unable to resend verification email.');
    } finally {
      setSending(false);
    }
  };

  return (
    <AuthLayout
      title="Check your inbox"
      subtitle="We sent a verification link to confirm your Cravely account."
    >
      <div className="space-y-5 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-100 text-[#FF6B2B]">
          <MailCheck className="h-8 w-8" />
        </div>

        <p className="text-sm leading-relaxed text-stone-600">
          Click the confirmation link in your email
          {email ? (
            <>
              {' '}
              sent to <strong className="text-stone-900">{email}</strong>
            </>
          ) : null}{' '}
          to activate your account and access CraveMap, Events, and Food Planning.
        </p>

        <form onSubmit={handleResend} className="space-y-3 text-left border-t border-stone-100 pt-4">
          <label className="text-xs font-bold text-stone-700">Need another link?</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@college.edu"
            className="w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
          />

          {error && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
              {error}
            </p>
          )}
          {resentSuccess && (
            <p className="flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Verification link resent!
            </p>
          )}

          <button
            type="submit"
            disabled={sending || cooldown > 0}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1E1B18] py-2.5 text-xs font-bold text-white hover:bg-stone-800 disabled:opacity-50 cursor-pointer"
          >
            {sending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            {cooldown > 0 ? `Resend available in ${cooldown}s` : 'Resend Verification Email'}
          </button>
        </form>

        <p className="text-xs text-stone-500">
          Already verified?{' '}
          <Link to="/login" className="font-bold text-[#E85517] hover:underline">
            Sign in now
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
