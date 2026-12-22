import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CreditCard, Loader2, ShieldCheck } from 'lucide-react';
import CravelyLogo from '../../components/branding/CravelyLogo';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { paymentService } from '../../services/paymentService';
import { demoOrderWorkflow } from '../../services/demoOrderWorkflow';
import DemoRazorpayModal from './DemoRazorpayModal';
import { MailCheck } from 'lucide-react';
import GroupPaymentDashboard from './GroupPaymentDashboard';
import StudentPickupOTP from '../pickup/StudentPickupOTP';
import {
  OrderPaymentStatus,
  PaymentFailure,
  PaymentPending,
  PaymentSuccess,
} from './PaymentStatusViews';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export default function PaymentSummaryPage() {
  const { orderRef } = useParams();
  const { user, profile } = useAuth();
  const { orders, showToast } = useApp();

  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [error, setError] = useState('');
  const [uiState, setUiState] = useState('summary'); // 'summary' | 'success' | 'failure' | 'pending'
  const [statusMessage, setStatusMessage] = useState('');
  const [verifiedPaymentId, setVerifiedPaymentId] = useState(null);
  const [demoModal, setDemoModal] = useState({ open: false, amount: 0, contributionId: null });
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');
  const [emailNotice, setEmailNotice] = useState({ sent: true, reason: '' });

  const loadOrder = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await paymentService.fetchOrderDetails(orderRef);
      setOrderData(data);
      const latestPay = data.payments?.[0];
      if (data.order?.status === 'PAID' || latestPay?.status === 'CAPTURED') {
        setUiState('success');
        setVerifiedPaymentId(latestPay?.razorpay_payment_id || null);
      } else if (latestPay?.status === 'PENDING' || latestPay?.status === 'AUTHORIZED') {
        setUiState('pending');
      } else if (latestPay?.status === 'FAILED') {
        setUiState('failure');
        setStatusMessage(latestPay?.failure_reason || '');
      } else {
        setUiState('summary');
      }
    } catch (err) {
      // Fallback to interactive simulated workflow when backend API is not configured
      const localMatch = orders.find((o) => o.id === orderRef);
      const existingSim = demoOrderWorkflow.getOrder(orderRef);
      const simRecord = existingSim || (localMatch ? demoOrderWorkflow.ensureFromLocalOrder(localMatch) : null);

      if (simRecord) {
        setOrderData(simRecord);
        const latestPay = simRecord.payments?.[0];
        if (
          ['PAID', 'READY_FOR_PICKUP', 'PICKED_UP'].includes(simRecord.order.status) ||
          latestPay?.status === 'CAPTURED'
        ) {
          setUiState('success');
          setVerifiedPaymentId(latestPay?.razorpay_payment_id || null);
        } else if (latestPay?.status === 'PENDING') {
          setUiState('pending');
        } else if (latestPay?.status === 'FAILED') {
          setUiState('failure');
          setStatusMessage(latestPay?.failure_reason || '');
        } else {
          setUiState('summary');
        }
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, [orderRef, orders]);

  useEffect(() => {
    loadOrder();
  }, [loadOrder]);

  const startRazorpayCheckout = async (contributionId = null) => {
    if (orderData?.order?.simulated) {
      const targetContrib = contributionId
        ? orderData.contributions.find((c) => c.id === contributionId)
        : null;
      setDemoModal({
        open: true,
        amount: targetContrib ? targetContrib.amount : orderData.order.total,
        contributionId,
      });
      return;
    }

    setPaying(true);
    setError('');
    try {
      const checkoutConfig = await paymentService.createRazorpayOrder({
        orderReference: orderRef,
        contributionId,
      });

      if (!window.Razorpay) {
        throw new Error('Razorpay Checkout SDK is still loading. Please try again in a moment.');
      }

      const options = {
        key: checkoutConfig.keyId,
        amount: checkoutConfig.amountPaise,
        currency: checkoutConfig.currency,
        name: 'Cravely',
        description: checkoutConfig.description,
        order_id: checkoutConfig.razorpayOrderId,
        prefill: {
          name: profile?.full_name || '',
          email: user?.email || '',
        },
        theme: {
          color: '#FF6B2B',
        },
        modal: {
          ondismiss: async () => {
            await paymentService.reportPaymentFailure({
              razorpayOrderId: checkoutConfig.razorpayOrderId,
              reason: 'checkout_dismissed',
            });
            setUiState('pending');
            setPaying(false);
          },
        },
        handler: async (response) => {
          try {
            const verifyRes = await paymentService.verifyRazorpayPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            if (verifyRes.verified) {
              setVerifiedPaymentId(response.razorpay_payment_id);
              setUiState('success');
              showToast('Your payment has been verified successfully.');
              await loadOrder();
            } else {
              setUiState('pending');
            }
          } catch (verifyErr) {
            setUiState('failure');
            setStatusMessage(verifyErr.message);
          } finally {
            setPaying(false);
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', async (resp) => {
        const desc = resp?.error?.description || 'Payment failed';
        await paymentService.reportPaymentFailure({
          razorpayOrderId: checkoutConfig.razorpayOrderId,
          reason: desc,
        });
        setStatusMessage(desc);
        setUiState('failure');
        setPaying(false);
      });
      rzp.open();
    } catch (err) {
      setError(err.message);
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[45vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#FF6B2B]" />
      </div>
    );
  }

  if (error && !orderData) {
    return (
      <div className="rounded-3xl border border-rose-200 bg-white p-8 text-center space-y-3">
        <p className="text-sm font-bold text-rose-700">{error}</p>
        <Link to="/app/food" className="inline-block text-xs font-bold text-[#E85517] underline">
          ← Back to Food Ordering
        </Link>
      </div>
    );
  }

  const { order, items, payments, contributions } = orderData;
  const latestPayment = payments?.[0];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        to="/app/food"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-600 hover:text-[#FF6B2B]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Food
      </Link>

      {uiState === 'success' && (
        <div className="space-y-4">
          <PaymentSuccess orderReference={order.order_reference} paymentId={verifiedPaymentId} />
          {order.status !== 'PICKED_UP' && (
            <div className="space-y-4">
              <div className="rounded-3xl border border-orange-200 bg-gradient-to-br from-[#FFF1E0] to-white p-5 space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#E85517]">
                  <MailCheck className="h-5 w-5" />
                  <span>6-Digit Pickup OTP Sent to Your Email</span>
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">
                  For your security, the Pickup OTP is not shown on the website. Check{' '}
                  <strong>{user?.email || 'your registered email'}</strong> and enter the 6-digit
                  code below to confirm your pickup.
                </p>
                {!emailNotice.sent && emailNotice.reason && (
                  <p className="rounded-xl bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-800">
                    Email notice: {emailNotice.reason}
                  </p>
                )}
              </div>

              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setOtpError('');
                  try {
                    if (API_BASE) {
                      const res = await fetch(`${API_BASE}/api/payments/qr-verify-otp`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          orderReference: order.order_reference,
                          otp: otpInput,
                        }),
                      });
                      const data = await res.json();
                      if (!res.ok) throw new Error(data.error || 'Invalid OTP.');
                    } else {
                      demoOrderWorkflow.verifyPickupOtp(order.order_reference, otpInput);
                    }
                    setOrderData((prev) => ({
                      ...prev,
                      order: { ...prev.order, status: 'PICKED_UP', pickup_status: 'VERIFIED' },
                    }));
                    setOtpInput('');
                    showToast(`Order ${order.order_reference} Pickup Confirmed!`);
                  } catch (err) {
                    setOtpError(err.message);
                  }
                }}
                className="rounded-3xl border border-orange-200 bg-white p-5 shadow-xs space-y-3"
              >
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#E85517]">
                  Enter Pickup OTP from Email to Confirm Collection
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
            </div>
          )}
          {order.status === 'PICKED_UP' && (
            <StudentPickupOTP order={order} otp={null} otpState="VERIFIED" />
          )}
        </div>
      )}
      {uiState === 'failure' && (
        <PaymentFailure message={statusMessage} onRetry={() => startRazorpayCheckout()} />
      )}
      {uiState === 'pending' && (
        <PaymentPending orderReference={order.order_reference} onRefresh={loadOrder} />
      )}

      {/* Order Summary Card */}
      <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 pb-4">
          <CravelyLogo size={34} showWordmark showTagline={false} />
          <OrderPaymentStatus
            paymentStatus={latestPayment?.status || 'CREATED'}
            orderStatus={order.status}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 rounded-2xl bg-[#FFF8F0] p-4 text-xs">
          <div>
            <span className="text-stone-500 block">Order Reference</span>
            <strong className="text-base font-extrabold text-stone-900">
              {order.order_reference}
            </strong>
          </div>
          <div>
            <span className="text-stone-500 block">Order Type</span>
            <strong className="text-stone-900 capitalize">
              {order.order_type} ({order.payment_mode} payment)
            </strong>
          </div>
          {order.event_name && (
            <div>
              <span className="text-stone-500 block">Event</span>
              <strong className="text-stone-900">{order.event_name}</strong>
            </div>
          )}
          <div>
            <span className="text-stone-500 block">Participants</span>
            <strong className="text-stone-900">{order.participant_count} Student(s)</strong>
          </div>
        </div>

        {/* Items */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
            Order Items
          </h3>
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-2xl border border-stone-100 px-4 py-3 text-xs"
            >
              <div>
                <p className="font-bold text-stone-900">
                  {item.quantity}× {item.food_name}
                </p>
                <p className="text-stone-500">
                  {item.selected_options?.summary || 'Standard preparation'}
                </p>
              </div>
              <span className="font-extrabold text-stone-900">
                ₹{Number(item.unit_price) * Number(item.quantity)}
              </span>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="border-t border-stone-100 pt-4 space-y-1.5 text-sm">
          <div className="flex justify-between text-stone-600">
            <span>Subtotal</span>
            <span>₹{order.subtotal}</span>
          </div>
          {Number(order.discount) > 0 && (
            <div className="flex justify-between font-bold text-emerald-600">
              <span>Discount</span>
              <span>-₹{order.discount}</span>
            </div>
          )}
          <div className="flex justify-between text-stone-600">
            <span>Platform &amp; Pickup Fee</span>
            <span>₹{order.delivery_fee || 0}</span>
          </div>
          <div className="flex justify-between border-t border-stone-100 pt-2 text-lg font-extrabold text-stone-900">
            <span>Total Payable</span>
            <span className="text-[#E85517]">₹{order.total}</span>
          </div>
        </div>

        {error && (
          <p className="rounded-2xl bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
            {error}
          </p>
        )}

        {order.simulated && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#FFF8F0] px-4 py-2.5 text-xs font-semibold text-stone-700 border border-orange-100">
            <span>Payment Mode</span>
            {order.status === 'PENDING_PAYMENT' && (
              <div className="flex gap-1.5">
                {['individual', 'organizer', 'split'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      const updated = demoOrderWorkflow.setPaymentMode(order.order_reference, m);
                      if (updated) setOrderData({ ...updated });
                    }}
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold capitalize cursor-pointer ${order.payment_mode === m
                        ? 'bg-[#FF6B2B] text-white'
                        : 'bg-white text-stone-700'
                      }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {order.status === 'PENDING_PAYMENT' && order.payment_mode !== 'split' && (
          <button
            type="button"
            disabled={paying}
            onClick={() => startRazorpayCheckout()}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 hover:brightness-105 disabled:opacity-50 cursor-pointer"
          >
            {paying ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <CreditCard className="h-4 w-4" />
            )}
            {paying ? 'Opening Checkout...' : `PROCEED TO PAYMENT · ₹${order.total}`}
          </button>
        )}

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
          Secured by Cravely Pay · Server-side verification
        </p>
      </div>

      {/* Group Split Dashboard */}
      <GroupPaymentDashboard
        order={order}
        contributions={contributions}
        currentUserId={order.simulated ? 'local-me' : user?.id}
        onPayContribution={(cid) => startRazorpayCheckout(cid)}
        onSimulatePeerPay={(cid) => {
          const res = demoOrderWorkflow.completePayment(order.order_reference, {
            outcome: 'success',
            contributionId: cid,
            method: 'upi',
          });
          if (res?.record) setOrderData({ ...res.record });
          if (res?.record?.order?.status === 'PAID') {
            setVerifiedPaymentId(res.paymentId);
            setUiState('success');
            showToast('All group shares collected! Order is now PAID.');
          }
        }}
        paying={paying}
      />

      <DemoRazorpayModal
        open={demoModal.open}
        orderReference={order.order_reference}
        amount={demoModal.amount}
        description={order.event_name || `Cravely Order ${order.order_reference}`}
        userEmail={user?.email || ''}
        userName={profile?.full_name || ''}
        onSuccess={(method, meta = {}) => {
          const res = demoOrderWorkflow.completePayment(order.order_reference, {
            outcome: 'success',
            contributionId: demoModal.contributionId,
            method,
          });
          setDemoModal({ open: false, amount: 0, contributionId: null });
          setEmailNotice({
            sent: meta.emailSent !== false,
            reason: meta.emailReason || '',
          });
          if (res?.record) setOrderData({ ...res.record });
          if (
            ['PAID', 'READY_FOR_PICKUP'].includes(res?.record?.order?.status)
          ) {
            setVerifiedPaymentId(res.paymentId);
            setUiState('success');
          }
          showToast('Payment confirmed! Check your email for the 6-digit Pickup OTP.');
        }}
        onFailure={() => {
          const res = demoOrderWorkflow.completePayment(order.order_reference, {
            outcome: 'failed',
            contributionId: demoModal.contributionId,
          });
          setDemoModal({ open: false, amount: 0, contributionId: null });
          if (res?.record) setOrderData({ ...res.record });
          setStatusMessage('Payment was unsuccessful. Please try again.');
          setUiState('failure');
        }}
        onDismiss={() => {
          const res = demoOrderWorkflow.completePayment(order.order_reference, {
            outcome: 'pending',
            contributionId: demoModal.contributionId,
          });
          setDemoModal({ open: false, amount: 0, contributionId: null });
          if (res?.record) setOrderData({ ...res.record });
          setUiState('pending');
        }}
      />
    </div>
  );
}
