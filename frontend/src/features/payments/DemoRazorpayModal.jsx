import { CheckCircle2, QrCode, ShieldCheck, X } from 'lucide-react';
import CravelyLogo from '../../components/branding/CravelyLogo';

function UpiQrGraphic() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-44 w-44 rounded-2xl border border-orange-200 bg-white p-2.5 shadow-xs"
      aria-label="Cravely UPI Payment QR Code"
    >
      {/* Corner Finder Squares */}
      <rect x="6" y="6" width="30" height="30" rx="4" fill="#1E1B18" />
      <rect x="11" y="11" width="20" height="20" rx="2" fill="#FFFFFF" />
      <rect x="16" y="16" width="10" height="10" rx="1" fill="#FF6B2B" />

      <rect x="84" y="6" width="30" height="30" rx="4" fill="#1E1B18" />
      <rect x="89" y="11" width="20" height="20" rx="2" fill="#FFFFFF" />
      <rect x="94" y="16" width="10" height="10" rx="1" fill="#FF6B2B" />

      <rect x="6" y="84" width="30" height="30" rx="4" fill="#1E1B18" />
      <rect x="11" y="89" width="20" height="20" rx="2" fill="#FFFFFF" />
      <rect x="16" y="94" width="10" height="10" rx="1" fill="#FF6B2B" />

      {/* Data Modules */}
      <g fill="#1E1B18">
        <rect x="44" y="8" width="6" height="6" />
        <rect x="56" y="8" width="6" height="6" />
        <rect x="68" y="8" width="6" height="6" />
        <rect x="44" y="20" width="12" height="6" />
        <rect x="64" y="20" width="10" height="6" />
        <rect x="8" y="44" width="6" height="12" />
        <rect x="20" y="44" width="10" height="6" />
        <rect x="36" y="44" width="8" height="8" />
        <rect x="50" y="44" width="16" height="16" rx="3" fill="#FF6B2B" />
        <rect x="72" y="44" width="10" height="6" />
        <rect x="90" y="44" width="8" height="12" />
        <rect x="104" y="44" width="8" height="6" />
        <rect x="8" y="64" width="12" height="6" />
        <rect x="26" y="64" width="10" height="10" />
        <rect x="44" y="68" width="6" height="8" />
        <rect x="58" y="68" width="12" height="6" />
        <rect x="76" y="62" width="10" height="12" />
        <rect x="94" y="66" width="16" height="6" />
        <rect x="44" y="84" width="10" height="6" />
        <rect x="60" y="84" width="12" height="10" />
        <rect x="80" y="84" width="8" height="8" />
        <rect x="96" y="84" width="14" height="6" />
        <rect x="44" y="98" width="6" height="12" />
        <rect x="56" y="102" width="14" height="8" />
        <rect x="78" y="98" width="12" height="12" />
        <rect x="98" y="98" width="12" height="12" />
      </g>
    </svg>
  );
}

export default function DemoRazorpayModal({
  open,
  orderReference,
  amount,
  description,
  onSuccess,
  onDismiss,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl border border-orange-100">
        <div className="flex items-center justify-between bg-[#1E1B18] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <CravelyLogo size={32} showWordmark={false} />
            <div>
              <p className="text-[11px] font-extrabold tracking-wide text-[#FBBF24]">
                CRAVELY PAY · UPI QR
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

        <div className="p-6 space-y-5 text-center">
          <div className="flex items-baseline justify-between rounded-2xl bg-[#FFF8F0] px-4 py-3 border border-orange-100">
            <span className="text-xs font-bold text-stone-600">Amount to Pay</span>
            <span className="text-2xl font-extrabold text-[#E85517]">₹{amount}</span>
          </div>

          <div className="flex flex-col items-center space-y-2.5">
            <UpiQrGraphic />
            <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#E85517]">
              <QrCode className="h-3.5 w-3.5" />
              Scan QR with any UPI app · cravely@upi
            </div>
            <p className="text-xs text-stone-500">
              After scanning &amp; paying, tap <strong>Yes, Payment Completed</strong> below.
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={() => onSuccess('upi')}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-md hover:bg-emerald-700 cursor-pointer"
            >
              <CheckCircle2 className="h-4 w-4" />
              Yes, Payment Completed (₹{amount})
            </button>

            <button
              type="button"
              onClick={onDismiss}
              className="w-full rounded-2xl border border-stone-200 py-2.5 text-xs font-bold text-stone-600 hover:bg-stone-50 cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            Secured by Cravely Pay
          </p>
        </div>
      </div>
    </div>
  );
}
