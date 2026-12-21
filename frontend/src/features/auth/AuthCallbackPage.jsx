import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react';
import AuthLayout from './AuthLayout';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';

export default function AuthCallbackPage() {
  const navigate = useNavigate();
  const { refreshAuth } = useAuth();

  const [status, setStatus] = useState('verifying'); // 'verifying' | 'success' | 'error'
  const [message, setMessage] = useState('Confirming your email with Cravely...');

  useEffect(() => {
    let active = true;

    async function handleCallback() {
      if (!supabase) {
        if (active) {
          setStatus('error');
          setMessage('Supabase client is not configured.');
        }
        return;
      }

      const searchParams = new URLSearchParams(window.location.search);
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));

      const urlError =
        searchParams.get('error_description') ||
        hashParams.get('error_description') ||
        searchParams.get('error') ||
        hashParams.get('error');

      if (urlError) {
        if (active) {
          setStatus('error');
          setMessage(
            decodeURIComponent(urlError.replace(/\+/g, ' ')) ||
              'This verification link is invalid or has expired.'
          );
        }
        return;
      }

      try {
        const code = searchParams.get('code');
        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) throw error;
        }

        const nextSession = await refreshAuth();
        if (!active) return;

        if (nextSession?.user) {
          setStatus('success');
          setMessage('Your email is verified! Taking you into Cravely...');
          setTimeout(() => {
            if (active) navigate('/app', { replace: true });
          }, 1500);
        } else {
          setStatus('success');
          setMessage('Email confirmed! Please sign in to continue.');
        }
      } catch (err) {
        if (active) {
          setStatus('error');
          setMessage(
            err?.message || 'This confirmation link has expired or is invalid. Please request a new one.'
          );
        }
      }
    }

    handleCallback();
    return () => {
      active = false;
    };
  }, [navigate, refreshAuth]);

  return (
    <AuthLayout
      title={
        status === 'verifying'
          ? 'Verifying email'
          : status === 'success'
          ? 'Email verified!'
          : 'Verification link issue'
      }
      subtitle="Cravely Account Confirmation"
    >
      <div className="space-y-5 text-center py-2">
        {status === 'verifying' && (
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-[#FF6B2B]" />
        )}
        {status === 'success' && (
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        )}
        {status === 'error' && (
          <AlertTriangle className="mx-auto h-12 w-12 text-rose-500" />
        )}

        <p className="text-sm leading-relaxed text-stone-700">{message}</p>

        {status === 'success' && (
          <Link
            to="/app"
            className="inline-block w-full rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] py-3 text-sm font-bold text-white"
          >
            Continue to Cravely
          </Link>
        )}

        {status === 'error' && (
          <div className="flex flex-col gap-2.5">
            <Link
              to="/verify-email"
              className="w-full rounded-2xl bg-[#FF6B2B] py-3 text-sm font-bold text-white"
            >
              Resend Verification Email
            </Link>
            <Link
              to="/login"
              className="w-full rounded-2xl border border-stone-200 py-2.5 text-xs font-bold text-stone-700"
            >
              Back to Sign In
            </Link>
          </div>
        )}
      </div>
    </AuthLayout>
  );
}
