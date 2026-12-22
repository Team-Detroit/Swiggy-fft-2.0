import { useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, Loader2, ShieldCheck, XCircle } from 'lucide-react';
import CravelyLogo from '../../components/branding/CravelyLogo';
import { demoOrderWorkflow } from '../../services/demoOrderWorkflow';
import { supabase } from '../../lib/supabase';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export default function MobilePayConfirmPage() {
  const { orderRef } = useParams();
  const [searchParams] = useSearchParams();

  const amount = searchParams.get('amount') || '0';
  const email = searchParams.get('email') || '';
  const name = searchParams.get('name') || '';

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null); // { status: 'confirmed' | 'cancelled' }
  const [error, setError] = useState('');

  const handleDecision = async (decision) => {
    setSubmitting(true);
    setError('');
    try {
      const confirmedAt = new Date().toISOString();

      if (API_BASE) {
        const res = await fetch(`${API_BASE}/api/payments/qr-confirm`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderReference: orderRef,
            decision,
            email,
            amount: Number(amount),
            studentName: name,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Unable to process confirmation.');

        setResult({
          status: decision === 'yes' ? 'confirmed' : 'cancelled',
        });
      } else {
        if (decision === 'yes') {
          demoOrderWorkflow.completePayment(orderRef, { outcome: 'success', method: 'upi' });
          setResult({ status: 'confirmed' });
        } else {
          demoOrderWorkflow.completePayment(orderRef, { outcome: 'failed' });
          setResult({ status: 'cancelled' });
        }
      }

      if (typeof BroadcastChannel !== 'undefined') {
        const ch = new BroadcastChannel('cravely_qr_pay');
        ch.postMessage({ orderReference: orderRef, decision, confirmedAt });
        ch.close();
      }

      // Cross-device realtime notification to the website (mobile -> desktop)
      if (supabase) {
        const rt = supabase.channel(`cravely-qr-${orderRef}`);
        rt.subscribe(async (status) => {
          if (status === 'SUBSCRIBED') {
            await rt.send({
              type: 'broadcast',
              event: 'qr_decision',
              payload: { orderReference: orderRef, decision, confirmedAt },
            });
            setTimeout(() => supabase.removeChannel(rt), 1000);
          }
        });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-3xl border border-orange-100 bg-white p-6 shadow-xl space-y-5 text-center">
        <div className="flex justify-center">
          <CravelyLogo size={40} showWordmark showTagline={false} />
        </div>

        <div className="rounded-2xl bg-[#FFF8F0] p-4 border border-orange-100 space-y-1">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400">
            Order Reference
          </p>
          <p className="text-lg font-extrabold text-stone-900">{orderRef}</p>
          <p className="text-2xl font-extrabold text-[#E85517]">₹{amount}</p>
        </div>

        {!result ? (
          <div className="space-y-3">
            <h1 className="font-['Fraunces'] text-xl font-bold text-stone-900">
              Confirm Cravely Payment?
            </h1>
            <p className="text-xs text-stone-600">
              Tap <strong>Yes</strong> to confirm your ₹{amount} payment and place your order.
            </p>

            {error && (
              <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                {error}
              </p>
            )}

            <button
              type="button"
              disabled={submitting}
              onClick={() => handleDecision('yes')}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-md hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
              Yes, Confirm Payment
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => handleDecision('no')}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 py-3 text-sm font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50 cursor-pointer"
            >
              <XCircle className="h-4 w-4" />
              No, Cancel
            </button>
          </div>
        ) : result.status === 'confirmed' ? (
          <div className="space-y-3 py-2">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
            <h2 className="font-['Fraunces'] text-xl font-bold text-stone-900">
              Order Confirmed!
            </h2>
            <p className="text-xs text-stone-600 leading-relaxed">
              Your ₹{amount} payment is confirmed and your order is now being prepared.
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#E85517]">
              <Clock className="h-3.5 w-3.5" />
              Estimated Arrival: 18–25 mins
            </div>
          </div>
        ) : (
          <div className="space-y-2 py-2">
            <XCircle className="mx-auto h-12 w-12 text-rose-500" />
            <h2 className="font-['Fraunces'] text-xl font-bold text-stone-900">
              Payment Cancelled
            </h2>
            <p className="text-xs text-stone-600">You cancelled this payment on your mobile device.</p>
          </div>
        )}

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400 pt-2">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
          Cravely Secure Checkout
        </p>
      </div>
    </div>
  );
}
