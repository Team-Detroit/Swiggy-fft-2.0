import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, UserPlus } from 'lucide-react';
import AuthLayout from './AuthLayout';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function SignupPage() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const { showToast } = useApp();

  const [form, setForm] = useState({
    fullName: '',
    username: '',
    institution: 'Sri Eshwar College of Engineering, Coimbatore',
    hostelRoom: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[a-zA-Z0-9_]{3,24}$/.test(form.username.trim())) {
      setError('Username must be 3–24 characters using letters, numbers, or underscores.');
      return;
    }
    if (form.institution.trim().length < 3) {
      setError('Please enter your institution name.');
      return;
    }
    if (!form.hostelRoom.trim()) {
      setError('Please enter your hostel & room number (or Day Scholar).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await signUp({
        fullName: form.fullName,
        username: form.username,
        institution: form.institution,
        hostelRoom: form.hostelRoom,
        email: form.email,
        password: form.password,
      });
      showToast('Account created! Please verify your email.');
      navigate('/verify-email', {
        replace: true,
        state: { email: form.email.trim().toLowerCase() },
      });
    } catch (err) {
      const msg = err?.message || 'Unable to create account.';
      if (msg.toLowerCase().includes('already registered') || msg.toLowerCase().includes('already exists')) {
        setError('An account with this email already exists. Try signing in instead.');
      } else {
        setError(msg);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Join Cravely"
      subtitle="Find your food. Find your people."
    >
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold text-stone-700">Full Name</label>
            <input
              type="text"
              autoComplete="name"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="Aanya Sharma"
              className="mt-1 w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-stone-700">Username</label>
            <input
              type="text"
              autoComplete="username"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value.toLowerCase() })}
              placeholder="aanya_craves"
              className="mt-1 w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-bold text-stone-700">Institution</label>
            <input
              type="text"
              value={form.institution}
              onChange={(e) => setForm({ ...form, institution: e.target.value })}
              placeholder="Sri Eshwar College of Engineering"
              className="mt-1 w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-stone-700">Hostel &amp; Room No.</label>
            <input
              type="text"
              value={form.hostelRoom}
              onChange={(e) => setForm({ ...form, hostelRoom: e.target.value })}
              placeholder="e.g. Hostel H3 · Room 204"
              className="mt-1 w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-stone-700">Email Address</label>
          <input
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@college.edu"
            className="mt-1 w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-stone-700">Password</label>
          <div className="relative mt-1">
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="At least 6 characters"
              className="w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] py-2.5 pr-11 pl-3.5 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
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

        <div>
          <label className="text-xs font-bold text-stone-700">Confirm Password</label>
          <input
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            placeholder="Re-enter password"
            className="mt-1 w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
          />
        </div>

        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:brightness-105 disabled:opacity-60 cursor-pointer"
        >
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
          {submitting ? 'Creating account...' : 'Create Account'}
        </button>

        <p className="pt-2 text-center text-xs text-stone-600">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-[#E85517] hover:underline">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
