import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2, RefreshCw } from 'lucide-react';
import { pickupService } from '../../services/pickupService';
import { demoOrderWorkflow } from '../../services/demoOrderWorkflow';
import { useApp } from '../../context/AppContext';
import StudentPickupOTP from './StudentPickupOTP';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

const STEPS = ['PENDING_PAYMENT', 'READY_FOR_PICKUP', 'PICKED_UP'];

export default function PickupStatusPage() {
  const { orderRef } = useParams();
  const { showToast } = useApp();

  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');

  const loadStatus = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await pickupService.getStudentPickupStatus(orderRef);
      setData(res);
    } catch (err) {
      const simView = demoOrderWorkflow.getPickupView(orderRef);
      if (simView) {
        setData(simView);
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, [orderRef]);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  const handleRegenerate = async () => {
    setRegenerating(true);
    try {
      if (data?.order?.simulated) {
        demoOrderWorkflow.regenerateOtp(orderRef);
      } else {
        await pickupService.regenerateOtp(orderRef);
      }
      showToast('New 6-digit Pickup OTP generated!');
      await loadStatus();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setRegenerating(false);
    }
  };

  const handleConfirmPickup = async (e) => {
    e.preventDefault();
    setOtpError('');
    try {
      if (API_BASE) {
        const res = await fetch(`${API_BASE}/api/payments/qr-verify-otp`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderReference: orderRef, otp: otpInput }),
        });
        const body = await res.json();
        if (!res.ok) throw new Error(body.error || 'Invalid OTP.');
      } else {
        demoOrderWorkflow.verifyPickupOtp(orderRef, otpInput);
      }
      setOtpInput('');
      showToast(`Order ${orderRef} Pickup Confirmed!`);
      await loadStatus();
    } catch (err) {
      setOtpError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[45vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#FF6B2B]" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-rose-200 bg-white p-8 text-center space-y-3">
        <p className="text-sm font-bold text-rose-700">{error || 'Unable to load pickup status.'}</p>
        <Link to="/app/profile" className="inline-block text-xs font-bold text-[#E85517] underline">
          ← Back to Profile
        </Link>
      </div>
    );
  }

  const currentIdx = STEPS.indexOf(data.order.status);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <Link
          to={`/app/orders/${orderRef}/pay`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-[#FF6B2B]"
        >
          <ArrowLeft className="h-4 w-4" /> Order Summary
        </Link>
        <button
          type="button"
          onClick={loadStatus}
          className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-3 py-1.5 text-xs font-bold text-stone-700 hover:bg-orange-50 cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5 text-[#FF6B2B]" /> Refresh
        </button>
      </div>

      {/* Lifecycle Stepper */}
      <div className="rounded-3xl border border-orange-100 bg-white p-5 shadow-xs">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400 mb-3">
          Order Lifecycle
        </p>
        <div className="grid grid-cols-3 gap-2 text-center">
          {STEPS.map((step, idx) => {
            const done = currentIdx >= idx;
            return (
              <div key={step} className="space-y-1.5">
                <div
                  className={`h-2 rounded-full ${
                    done ? 'bg-[#FF6B2B]' : 'bg-stone-200'
                  }`}
                />
                <p
                  className={`text-[10px] font-bold leading-tight ${
                    done ? 'text-stone-900' : 'text-stone-400'
                  }`}
                >
                  {step.replace(/_/g, ' ')}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <StudentPickupOTP
        order={data.order}
        otp={data.otp}
        otpState={data.otpState}
        expiresAt={data.expiresAt}
        attemptsRemaining={data.attemptsRemaining}
        onRegenerate={handleRegenerate}
        regenerating={regenerating}
      />

      {data.order.simulated && data.order.status === 'READY_FOR_PICKUP' && (
        <form
          onSubmit={handleConfirmPickup}
          className="rounded-3xl border border-orange-200 bg-white p-5 shadow-xs space-y-3"
        >
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#E85517]">
            Enter Pickup OTP to Confirm Collection
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="Enter 6-digit OTP"
              className="flex-1 rounded-2xl border border-stone-200 bg-[#FFF8F0] px-4 py-2.5 text-center text-base font-extrabold tracking-[0.3em] outline-none focus:border-[#FF6B2B] focus:bg-white"
            />
            <button
              type="submit"
              className="rounded-2xl bg-[#FF6B2B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#E85517] cursor-pointer"
            >
              Confirm Pickup
            </button>
          </div>
          {otpError && <p className="text-xs font-semibold text-rose-600">{otpError}</p>}
        </form>
      )}
    </div>
  );
}
