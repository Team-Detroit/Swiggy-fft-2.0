import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2, RefreshCw } from 'lucide-react';
import { pickupService } from '../../services/pickupService';
import { demoOrderWorkflow } from '../../services/demoOrderWorkflow';
import { useApp } from '../../context/AppContext';
import StudentPickupOTP from './StudentPickupOTP';

const STEPS = ['PENDING_PAYMENT', 'PAID', 'PREPARING', 'READY_FOR_PICKUP', 'PICKED_UP'];

export default function PickupStatusPage() {
  const { orderRef } = useParams();
  const { showToast } = useApp();

  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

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

  const handleDemoTransition = async (nextStatus) => {
    try {
      demoOrderWorkflow.transitionStatus(orderRef, nextStatus);
      showToast(`Simulated Kitchen: ${orderRef} -> ${nextStatus.replace(/_/g, ' ')}`);
      await loadStatus();
    } catch (err) {
      showToast(err.message, 'error');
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
        <div className="grid grid-cols-5 gap-1.5 text-center">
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

      {data.order.simulated && (
        <div className="rounded-3xl border border-amber-200 bg-amber-50/80 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900">
              Demo Kitchen &amp; Staff Simulator
            </p>
            <Link
              to="/app/staff/pickup"
              className="text-xs font-bold text-[#E85517] underline"
            >
              Open Staff Verification Counter →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.order.status === 'PAID' && (
              <button
                type="button"
                onClick={() => handleDemoTransition('PREPARING')}
                className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Simulate: Start Preparing
              </button>
            )}
            {data.order.status === 'PREPARING' && (
              <button
                type="button"
                onClick={() => handleDemoTransition('READY_FOR_PICKUP')}
                className="rounded-xl bg-[#FF6B2B] px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Simulate: Mark Ready + Generate 6-Digit OTP
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
