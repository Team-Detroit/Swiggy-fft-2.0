import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CreditCard, Loader2, ShieldCheck } from 'lucide-react';
import CravelyLogo from '../../components/branding/CravelyLogo';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { paymentService } from '../../services/paymentService';
import GroupPaymentDashboard from './GroupPaymentDashboard';
import {
  OrderPaymentStatus,
  PaymentFailure,
  PaymentPending,
  PaymentSuccess,
} from './PaymentStatusViews';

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
      // Fallback preview if order was created locally without backend URL configured
      const localMatch = orders.find((o) => o.id === orderRef);
      if (localMatch) {
        setOrderData({
          order: {
            order_reference: localMatch.id,
            order_type: localMatch.type?.toLowerCase().includes('group') ? 'group' : 'solo',
            payment_mode: 'individual',
            event_name: localMatch.eventName || null,
            participant_count: localMatch.participantCount || 1,
            subtotal: localMatch.subtotal || localMatch.total,
            discount: localMatch.discount || 0,
            delivery_fee: 0,
            total: localMatch.total,
            status: 'PENDING_PAYMENT',
            localOnly: true,
          },
          items: (localMatch.items || []).map((i, idx) => ({
            id: `li-${idx}`,
            food_name: i.name,
            quantity: i.qty,
            unit_price: i.unitPrice,
            selected_options: { summary: i.summary || 'Standard' },
          })),
          payments: [],
          contributions: [],
        });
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
        <PaymentSuccess orderReference={order.order_reference} paymentId={verifiedPaymentId} />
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

        {order.localOnly && (
          <p className="rounded-2xl bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-800">
            Backend API (`VITE_API_URL`) is not connected yet. Connect your Render backend &amp;
            Razorpay TEST keys to complete online checkout.
          </p>
        )}

        {order.status === 'PENDING_PAYMENT' && order.payment_mode !== 'split' && (
          <button
            type="button"
            disabled={paying || order.localOnly}
            onClick={() => startRazorpayCheckout()}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 hover:brightness-105 disabled:opacity-50 cursor-pointer"
          >
            {paying ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <CreditCard className="h-4 w-4" />
            )}
            {paying ? 'Opening Razorpay Test Checkout...' : `PROCEED TO PAYMENT · ₹${order.total}`}
          </button>
        )}

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
          Secured by Razorpay Test Mode · Server-side HMAC-SHA256 verification
        </p>
      </div>

      {/* Group Split Dashboard */}
      <GroupPaymentDashboard
        order={order}
        contributions={contributions}
        currentUserId={user?.id}
        onPayContribution={(cid) => startRazorpayCheckout(cid)}
        paying={paying}
      />
    </div>
  );
}
