import { useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { ExternalLink, QrCode, ShieldCheck, Smartphone, X } from 'lucide-react';
import CravelyLogo from '../../components/branding/CravelyLogo';
import { supabase } from '../../lib/supabase';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export default function DemoRazorpayModal({
  open,
  orderReference,
  amount,
  description,
  userEmail,
  userName,
  onSuccess,
  onDismiss,
}) {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const qrUrl = `${origin}/pay-confirm/${encodeURIComponent(orderReference)}?amount=${encodeURIComponent(
    amount
  )}&email=${encodeURIComponent(userEmail || '')}&name=${encodeURIComponent(userName || '')}`;

  const onSuccessRef = useRef(onSuccess);
  const onDismissRef = useRef(onDismiss);
  useEffect(() => {
    onSuccessRef.current = onSuccess;
    onDismissRef.current = onDismiss;
  }, [onSuccess, onDismiss]);

  useEffect(() => {
    if (!open || !orderReference) return;

    let handled = false;
    const triggerDecision = (decision, meta = {}) => {
      if (handled) return;
      handled = true;
      if (decision === 'yes') {
        onSuccessRef.current('upi', meta);
      } else {
        onDismissRef.current();
      }
    };

    // 1. Cross-tab BroadcastChannel listener (same browser)
    let channel = null;
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel('cravely_qr_pay');
      channel.onmessage = (event) => {
        if (event.data?.orderReference === orderReference) {
          triggerDecision(event.data.decision, { confirmedAt: event.data.confirmedAt });
        }
      };
    }

    // 2. Supabase Realtime Broadcast listener (cross-device: mobile -> laptop)
    let rtChannel = null;
    if (supabase) {
      rtChannel = supabase
        .channel(`cravely-qr-${orderReference}`)
        .on('broadcast', { event: 'qr_decision' }, ({ payload }) => {
          if (payload?.orderReference === orderReference) {
            triggerDecision(payload.decision, { confirmedAt: payload.confirmedAt });
          }
        })
        .subscribe();
    }

    // 3. Backend polling when mobile phone scans QR and taps Yes/No
    let timer = null;
    if (API_BASE) {
      timer = setInterval(async () => {
        try {
          const res = await fetch(
            `${API_BASE}/api/payments/qr-status/${encodeURIComponent(orderReference)}`
          );
          const data = await res.json();
          if (data.status === 'PAID' || data.status === 'READY_FOR_PICKUP' || data.status === 'PICKED_UP') {
            clearInterval(timer);
            triggerDecision('yes', { confirmedAt: data.confirmedAt });
          } else if (data.status === 'CANCELLED') {
            clearInterval(timer);
            triggerDecision('no');
          }
        } catch {
          // ignore transient poll errors
        }
      }, 2000);
    }

    return () => {
      if (channel) channel.close();
      if (rtChannel && supabase) supabase.removeChannel(rtChannel);
      if (timer) clearInterval(timer);
    };
  }, [open, orderReference]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl border border-orange-100">
        <div className="flex items-center justify-between bg-[#1E1B18] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <CravelyLogo size={32} showWordmark={false} />
            <div>
              <p className="text-[11px] font-extrabold tracking-wide text-[#FBBF24]">
                CRAVELY PAY · SCAN QR ON MOBILE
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

          <div className="flex flex-col items-center space-y-3">
            <div className="rounded-3xl border-2 border-orange-200 bg-white p-4 shadow-sm">
              <QRCodeSVG
                value={qrUrl}
                size={188}
                bgColor="#FFFFFF"
                fgColor="#1E1B18"
                level="M"
              />
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#E85517]">
              <QrCode className="h-3.5 w-3.5" />
              Scan this QR with your mobile camera
            </div>

            <p className="text-xs text-stone-600 leading-relaxed max-w-xs">
              Tap <strong>Yes</strong> on your mobile screen to confirm payment and view your live
              order arrival timeline.
            </p>
          </div>

          <div className="space-y-2.5 pt-1 border-t border-stone-100">
            <a
              href={qrUrl}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1E1B18] py-3 text-xs font-bold text-white hover:bg-[#FF6B2B] transition"
            >
              <Smartphone className="h-4 w-4" />
              Open Mobile Confirmation Page
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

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
            Waiting for mobile confirmation...
          </p>
        </div>
      </div>
    </div>
  );
}
