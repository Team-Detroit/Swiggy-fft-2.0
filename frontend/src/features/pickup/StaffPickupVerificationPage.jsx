import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, ChefHat, KeyRound, Loader2, ShieldAlert, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { pickupService } from '../../services/pickupService';
import { demoOrderWorkflow } from '../../services/demoOrderWorkflow';

export default function StaffPickupVerificationPage() {
  const { profile } = useAuth();
  const { showToast } = useApp();

  const [orderReference, setOrderReference] = useState('');
  const [otp, setOtp] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [verifyMessage, setVerifyMessage] = useState(null);
  const [verifyError, setVerifyError] = useState('');
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  const isBackendConfigured = Boolean(import.meta.env.VITE_API_URL);
  const isStaff = !isBackendConfigured || (profile && ['staff', 'admin'].includes(profile.role));

  const loadOrders = useCallback(async () => {
    if (!isStaff) {
      setLoadingOrders(false);
      return;
    }
    setLoadingOrders(true);
    try {
      if (!isBackendConfigured) {
        setOrders(demoOrderWorkflow.listKitchenOrders());
      } else {
        const res = await pickupService.listStaffOrders();
        setOrders(res.orders || []);
      }
    } catch (err) {
      setOrders(demoOrderWorkflow.listKitchenOrders());
      showToast(err.message, 'error');
    } finally {
      setLoadingOrders(false);
    }
  }, [isStaff, isBackendConfigured, showToast]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const handleTransition = async (ref, nextStatus) => {
    try {
      if (!isBackendConfigured) {
        demoOrderWorkflow.transitionStatus(ref, nextStatus);
      } else {
        await pickupService.transitionOrderStatus(ref, nextStatus);
      }
      showToast(`${ref} updated to ${nextStatus.replace(/_/g, ' ')}`);
      await loadOrders();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setVerifyMessage(null);
    setVerifyError('');

    if (!orderReference.trim() || !/^\d{6}$/.test(otp.trim())) {
      setVerifyError('Enter a valid Order Reference (e.g. CRV-6669) and 6-digit OTP.');
      return;
    }

    setVerifying(true);
    try {
      const res = !isBackendConfigured
        ? demoOrderWorkflow.verifyPickupOtp(orderReference.trim().toUpperCase(), otp.trim())
        : await pickupService.verifyPickupOtp(orderReference.trim().toUpperCase(), otp.trim());
      setVerifyMessage(res.message);
      setOtp('');
      showToast('Pickup verified!');
      await loadOrders();
    } catch (err) {
      setVerifyError(err.message);
    } finally {
      setVerifying(false);
    }
  };

  if (!isStaff) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-rose-200 bg-white p-8 text-center space-y-3">
        <ShieldAlert className="mx-auto h-12 w-12 text-rose-500" />
        <h1 className="font-['Fraunces'] text-2xl font-bold text-stone-900">
          Staff Access Required
        </h1>
        <p className="text-sm text-stone-600">
          Only authorized campus kitchen / pickup counter staff (`role: staff` or `admin`) can
          verify student pickups. Students cannot verify their own orders.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xs">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#E85517]">
          <ChefHat className="h-3.5 w-3.5" /> Authorized Staff Counter
        </span>
        <h1 className="mt-2 font-['Fraunces'] text-3xl font-bold text-stone-900">
          Pickup Verification &amp; Kitchen Queue
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* OTP Verification Form */}
        <form
          onSubmit={handleVerify}
          className="lg:col-span-5 rounded-3xl border border-orange-200 bg-white p-6 shadow-sm space-y-4 h-fit"
        >
          <div className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-[#FF6B2B]" />
            <h2 className="text-base font-bold text-stone-900">PICKUP VERIFICATION</h2>
          </div>

          <div>
            <label className="text-xs font-bold text-stone-700">Order Reference</label>
            <input
              type="text"
              value={orderReference}
              onChange={(e) => setOrderReference(e.target.value.toUpperCase())}
              placeholder="CRV-6669"
              className="mt-1 w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] px-4 py-2.5 text-sm font-bold uppercase outline-none focus:border-[#FF6B2B] focus:bg-white"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-stone-700">Enter 6-Digit Pickup OTP</label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="_ _ _ _ _ _"
              className="mt-1 w-full rounded-2xl border border-stone-200 bg-[#FFF8F0] px-4 py-3 text-center text-xl font-extrabold tracking-[0.45em] outline-none focus:border-[#FF6B2B] focus:bg-white"
            />
          </div>

          {verifyError && (
            <p className="rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
              {verifyError}
            </p>
          )}

          {verifyMessage && (
            <p className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {verifyMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={verifying}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF6B2B] py-3 text-sm font-bold text-white shadow-md hover:bg-[#E85517] disabled:opacity-50 cursor-pointer"
          >
            {verifying ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {verifying ? 'Verifying...' : 'VERIFY PICKUP'}
          </button>
        </form>

        {/* Kitchen Order Queue */}
        <div className="lg:col-span-7 rounded-3xl border border-orange-100 bg-white p-6 shadow-xs space-y-4">
          <h2 className="text-sm font-bold text-stone-900">Active Campus Orders</h2>
          {loadingOrders ? (
            <div className="py-10 text-center">
              <Loader2 className="mx-auto h-6 w-6 animate-spin text-[#FF6B2B]" />
            </div>
          ) : orders.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-orange-200 p-8 text-center text-xs text-stone-500">
              No paid orders in the kitchen queue yet.
            </p>
          ) : (
            <div className="space-y-3">
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-100 bg-[#FFF8F0] p-4 text-xs"
                >
                  <div>
                    <p className="text-sm font-extrabold text-stone-900">{o.order_reference}</p>
                    <p className="text-stone-500">
                      {o.order_type} · ₹{o.total} · <strong>{o.status}</strong>
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {o.status === 'PAID' && (
                      <button
                        type="button"
                        onClick={() => handleTransition(o.order_reference, 'PREPARING')}
                        className="rounded-xl bg-amber-500 px-3 py-1.5 font-bold text-white cursor-pointer"
                      >
                        Start Preparing
                      </button>
                    )}
                    {o.status === 'PREPARING' && (
                      <button
                        type="button"
                        onClick={() => handleTransition(o.order_reference, 'READY_FOR_PICKUP')}
                        className="rounded-xl bg-[#FF6B2B] px-3 py-1.5 font-bold text-white cursor-pointer"
                      >
                        Mark Ready + Generate OTP
                      </button>
                    )}
                    {o.status === 'READY_FOR_PICKUP' && (
                      <button
                        type="button"
                        onClick={() => setOrderReference(o.order_reference)}
                        className="rounded-xl bg-[#1E1B18] px-3 py-1.5 font-bold text-white cursor-pointer"
                      >
                        Select for OTP Verify
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
