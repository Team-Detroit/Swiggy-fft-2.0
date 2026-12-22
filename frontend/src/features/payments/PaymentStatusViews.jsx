import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Clock, RefreshCw, ShieldCheck } from 'lucide-react';

export function OrderPaymentStatus({ paymentStatus, orderStatus }) {
  const badgeMap = {
    CAPTURED: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    AUTHORIZED: 'bg-amber-50 text-amber-800 ring-amber-200',
    PENDING: 'bg-amber-50 text-amber-800 ring-amber-200',
    CREATED: 'bg-stone-100 text-stone-700 ring-stone-200',
    FAILED: 'bg-rose-50 text-rose-700 ring-rose-200',
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={`rounded-full px-3 py-1 text-[11px] font-bold ring-1 ${
          badgeMap[paymentStatus] || badgeMap.CREATED
        }`}
      >
        Payment: {paymentStatus || 'CREATED'}
      </span>
      <span className="rounded-full bg-orange-50 px-3 py-1 text-[11px] font-bold text-[#E85517] ring-1 ring-orange-200">
        Order: {orderStatus}
      </span>
    </div>
  );
}

export function PaymentSuccess({ orderReference, paymentId }) {
  return (
    <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 text-center space-y-3">
      <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
      <h2 className="font-['Fraunces'] text-2xl font-bold text-stone-900">
        Your payment has been verified successfully.
      </h2>
      <p className="text-xs text-stone-600">
        Order <strong>{orderReference}</strong> is now <strong>PAID</strong>.
        {paymentId ? ` Payment ID: ${paymentId}` : ''}
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          to={`/app/orders/${orderReference}/pickup`}
          className="rounded-2xl bg-[#FF6B2B] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#E85517]"
        >
          Track Order &amp; Pickup OTP →
        </Link>
        <Link
          to="/app/profile"
          className="rounded-2xl border border-stone-200 bg-white px-5 py-2.5 text-xs font-bold text-stone-800"
        >
          View Order History
        </Link>
      </div>
    </div>
  );
}

export function PaymentFailure({ message, onRetry }) {
  return (
    <div className="rounded-3xl border border-rose-200 bg-rose-50/70 p-6 text-center space-y-3">
      <AlertCircle className="mx-auto h-12 w-12 text-rose-500" />
      <h2 className="font-['Fraunces'] text-xl font-bold text-stone-900">
        Payment was unsuccessful. Please try again.
      </h2>
      {message && <p className="text-xs text-rose-700 font-semibold">{message}</p>}
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-1.5 rounded-2xl bg-[#1E1B18] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#FF6B2B] cursor-pointer"
      >
        <RefreshCw className="h-3.5 w-3.5" /> Retry Payment
      </button>
    </div>
  );
}

export function PaymentPending({ orderReference, onRefresh }) {
  return (
    <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-6 text-center space-y-3">
      <Clock className="mx-auto h-12 w-12 text-amber-600" />
      <h2 className="font-['Fraunces'] text-xl font-bold text-stone-900">
        Your payment is being verified. Please check your order status.
      </h2>
      <p className="text-xs text-stone-600">
        Order Reference: <strong>{orderReference}</strong>
      </p>
      <div className="flex justify-center gap-2 pt-1">
        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FF6B2B] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
        >
          <ShieldCheck className="h-4 w-4" /> Refresh Status
        </button>
      </div>
    </div>
  );
}
