import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, KeyRound, Lock, RefreshCw } from 'lucide-react';

export default function StudentPickupOTP({
  order,
  otp,
  otpState,
  expiresAt,
  attemptsRemaining,
  onRegenerate,
  regenerating,
}) {
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (!expiresAt) return;
    const calc = () => Math.max(0, Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000));
    setSecondsLeft(calc());
    const timer = setInterval(() => setSecondsLeft(calc()), 1000);
    return () => clearInterval(timer);
  }, [expiresAt]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="rounded-3xl border border-orange-200 bg-white p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#E85517]">
            Cravely Pickup
          </span>
          <h2 className="font-['Fraunces'] text-2xl font-bold text-stone-900">
            Order {order.order_reference}
          </h2>
          {order.event_name && (
            <p className="text-xs font-semibold text-stone-500">Event: {order.event_name}</p>
          )}
        </div>
        <span className="rounded-full bg-orange-100 px-3.5 py-1.5 text-xs font-extrabold text-[#E85517]">
          {order.status.replace(/_/g, ' ')}
        </span>
      </div>

      {otpState === 'ACTIVE' && otp && (
        <div className="rounded-3xl bg-gradient-to-br from-[#FFF1E0] to-[#FFF8F0] p-6 text-center border border-orange-200 space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#E85517] shadow-xs">
            <KeyRound className="h-3.5 w-3.5" /> Your Pickup OTP
          </div>
          <div className="flex justify-center gap-2 py-2">
            {otp.split('').map((digit, idx) => (
              <span
                key={idx}
                className="flex h-12 w-10 items-center justify-center rounded-2xl bg-white text-2xl font-extrabold text-[#1E1B18] shadow-sm ring-1 ring-orange-200"
              >
                {digit}
              </span>
            ))}
          </div>
          <p className="text-xs font-semibold text-stone-700">
            Share this OTP with the authorized pickup staff when collecting your food.
          </p>
          <div className="flex items-center justify-center gap-4 text-[11px] font-bold text-stone-500">
            <span className="inline-flex items-center gap-1 text-[#E85517]">
              <Clock className="h-3.5 w-3.5" /> Expires in {mins}:{secs}
            </span>
            {typeof attemptsRemaining === 'number' && (
              <span>{attemptsRemaining} verification attempt(s) left</span>
            )}
          </div>
        </div>
      )}

      {otpState === 'VERIFIED' && (
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-2">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
          <h3 className="text-lg font-bold text-stone-900">Order Collected!</h3>
          <p className="text-xs text-stone-600">
            Order {order.order_reference} was verified and marked as PICKED_UP.
          </p>
        </div>
      )}

      {(otpState === 'EXPIRED' || otpState === 'LOCKED' || otpState === 'MISSING') && (
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-center space-y-3">
          <Lock className="mx-auto h-10 w-10 text-amber-600" />
          <h3 className="text-base font-bold text-stone-900">
            {otpState === 'EXPIRED'
              ? 'This OTP has expired.'
              : otpState === 'LOCKED'
              ? 'OTP locked after too many incorrect attempts.'
              : 'Pickup OTP not generated yet.'}
          </h3>
          <button
            type="button"
            disabled={regenerating}
            onClick={onRegenerate}
            className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FF6B2B] px-5 py-2.5 text-xs font-bold text-white cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${regenerating ? 'animate-spin' : ''}`} />
            Request New Pickup OTP
          </button>
        </div>
      )}

      {otpState === 'NOT_READY' && (
        <div className="rounded-3xl border border-stone-100 bg-[#FFF8F0] p-6 text-center space-y-2">
          <Clock className="mx-auto h-10 w-10 text-[#FF6B2B]" />
          <h3 className="text-sm font-bold text-stone-900">
            Your 6-digit Pickup OTP will appear here once the kitchen marks your order{' '}
            <span className="text-[#E85517]">READY FOR PICKUP</span>.
          </h3>
          <p className="text-xs text-stone-500">
            Payment completion alone does not generate a pickup OTP.
          </p>
        </div>
      )}
    </div>
  );
}
