import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, LogIn, MailWarning } from 'lucide-react';
import AuthLayout from './AuthLayout';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();
  const { showToast } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [institution, setInstitution] = useState('Sri Eshwar College of Engineering, Coimbatore');
  const [hostelRoom, setHostelRoom] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [needsVerification, setNeedsVerification] = useState(false);

  const from = location.state?.from?.pathname || '/app';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNeedsVerification(false);

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    if (!institution.trim()) {
      setError('Please enter your institution.');
      return;
    }
    if (!hostelRoom.trim()) {
      setError('Please enter your hostel & room number.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await signIn({ email, password, institution, hostelRoom });
      if (data?.user && !data.user.email_confirmed_at) {
        setNeedsVerification(true);
        setError('Please verify your email address before signing in.');
        return;
      }
      showToast('Welcome back to Cravely!');
      navigate(from, { replace: true });
    } catch (err) {
      const msg = err?.message || 'Unable to sign in.';
      if (msg.toLowerCase().includes('email not confirmed')) {
        setNeedsVerification(true);
        setError('Your email is not verified yet. Check your inbox or resend the verification link.');
      } else if (msg.toLowerCase().includes('invalid login credentials')) {
        setError('Incorrect email or password. Please try again.');
      } else {
        setError(msg);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to join campus food tribes, CraveMap & celebrations."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-bold text-stone-700">Email Address</label>
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@college.edu"
            className="mt-1.5 w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] px-4 py-2.5 text-sm outline-none transition focus:border-[#FF6B2B] focus:bg-white"
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-stone-700">Password</label>
            <Link
              to="/forgot-password"
              className="text-xs font-bold text-[#E85517] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative mt-1.5">
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] py-2.5 pr-11 pl-4 text-sm outline-none transition focus:border-[#FF6B2B] focus:bg-white"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute top-2.5 right-3.5 text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold text-stone-700">Institution</label>
            <input
              type="text"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder="Sri Eshwar College of Engineering"
              className="mt-1.5 w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] px-3.5 py-2.5 text-sm outline-none transition focus:border-[#FF6B2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-stone-700">Hostel &amp; Room No.</label>
            <input
              type="text"
              value={hostelRoom}
              onChange={(e) => setHostelRoom(e.target.value)}
              placeholder="e.g. H3 · Room 204"
              className="mt-1.5 w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] px-3.5 py-2.5 text-sm outline-none transition focus:border-[#FF6B2B] focus:bg-white"
            />
          </div>
        </div>

        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700 space-y-1.5">
            <p>{error}</p>
            {needsVerification && (
              <Link
                to="/verify-email"
                state={{ email: email.trim().toLowerCase() }}
                className="inline-flex items-center gap-1 font-bold text-[#E85517] underline"
              >
                <MailWarning className="h-3.5 w-3.5" /> Resend verification email
              </Link>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:brightness-105 disabled:opacity-60 cursor-pointer"
        >
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
          {submitting ? 'Signing in...' : 'Sign In'}
        </button>

        <p className="pt-2 text-center text-xs text-stone-600">
          New to Cravely?{' '}
          <Link to="/signup" className="font-bold text-[#E85517] hover:underline">
            Create an account
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
