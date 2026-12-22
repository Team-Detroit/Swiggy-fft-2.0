import { useState } from 'react';
import { CheckCircle2, CreditCard, ShieldCheck, Smartphone, X, XCircle } from 'lucide-react';
import CravelyLogo from '../../components/branding/CravelyLogo';

export default function DemoRazorpayModal({
  open,
  orderReference,
  amount,
  description,
  onSuccess,
  onFailure,
  onDismiss,
}) {
  const [method, setMethod] = useState('upi');

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl border border-orange-100">
        {/* Razorpay-style Test Header */}
        <div className="flex items-center justify-between bg-[#1E1B18] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <CravelyLogo size={32} showWordmark={false} />
            <div>
              <p className="text-xs font-extrabold tracking-wide text-[#FBBF24]">
                RAZORPAY TEST MODE (SIMULATED)
              </p>
              <p className="text-sm font-bold">{description || `Order ${orderReference}`}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Close checkout"
            className="rounded-full p-1.5 text-stone-300 hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <div className="flex items-baseline justify-between rounded-2xl bg-[#FFF8F0] px-4 py-3 border border-orange-100">
            <span className="text-xs font-bold text-stone-600">Payable Amount</span>
            <span className="text-2xl font-extrabold text-[#E85517]">₹{amount}</span>
          </div>

          <div className="space-y-2">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-stone-400">
              Select Simulated Payment Method
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setMethod('upi')}
                className={`flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-bold cursor-pointer ${
                  method === 'upi'
                    ? 'border-[#FF6B2B] bg-orange-50 text-[#E85517]'
                    : 'border-stone-200 text-stone-700'
                }`}
              >
                <Smartphone className="h-4 w-4" /> UPI / QR
              </button>
              <button
                type="button"
                onClick={() => setMethod('card')}
                className={`flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-bold cursor-pointer ${
                  method === 'card'
                    ? 'border-[#FF6B2B] bg-orange-50 text-[#E85517]'
                    : 'border-stone-200 text-stone-700'
                }`}
              >
                <CreditCard className="h-4 w-4" /> Test Card
              </button>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={() => onSuccess(method)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3 text-sm font-bold text-white shadow-md hover:bg-emerald-700 cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              Simulate Payment Success (₹{amount})
            </button>

            <button
              type="button"
              onClick={onFailure}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
            >
              <XCircle className="h-4 w-4" />
              Simulate Payment Failed
            </button>
          </div>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            Simulated demo checkout — no real money is charged
          </p>
        </div>
      </div>
    </div>
  );
}
