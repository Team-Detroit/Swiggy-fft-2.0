import { useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_OFFERS } from '../data/demoData';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    discountAmount,
    cartTotal,
    appliedCoupon,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    applyCouponCode,
    removeCoupon,
    placeDemoOrder,
    groupOrderSession,
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [recentOrder, setRecentOrder] = useState(null);

  if (!isCartOpen) return null;

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = await applyCouponCode(couponInput);
    if (res.valid) {
      setCouponInput('');
    }
  };

  const handleCheckout = () => {
    const order = placeDemoOrder();
    if (order) {
      setRecentOrder(order);
    }
  };

  const closeDrawer = () => {
    setRecentOrder(null);
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/45 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-[#FFFBF5] shadow-2xl animate-fade-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-orange-100 bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-[#E85517]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900">Your Cravely Cart</h2>
              <p className="text-xs text-stone-500">{cartCount} item(s) · Simulated Demo</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="rounded-full p-2 text-stone-500 hover:bg-orange-50 hover:text-stone-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {recentOrder ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h3 className="mt-3 text-lg font-bold text-stone-900">Demo Order Confirmed!</h3>
              <p className="mt-1 text-sm text-stone-600">
                Order <span className="font-bold text-stone-900">{recentOrder.id}</span> has been saved to your profile history.
              </p>
              <div className="mt-4 rounded-xl bg-white p-3 text-left text-xs text-stone-600 shadow-xs">
                <div className="flex justify-between">
                  <span>Type</span>
                  <span className="font-semibold text-stone-900">{recentOrder.orderType}</span>
                </div>
                <div className="mt-1 flex justify-between">
                  <span>Total Paid (Demo)</span>
                  <span className="font-bold text-[#E85517]">₹{recentOrder.total}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                className="mt-5 w-full rounded-xl bg-[#FF6B2B] py-2.5 text-sm font-bold text-white hover:bg-[#E85517] cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100/80 text-[#FF6B2B]">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-base font-bold text-stone-900">Your cart is empty</h3>
              <p className="mt-1 max-w-xs text-sm text-stone-500">
                Customize a dish in Taste Studio or build a group feast in the Smart Food Planner.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {groupOrderSession && (
                <div className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                  <Users className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    Group Order Active: <strong>{groupOrderSession.label}</strong> (Try{' '}
                    <code className="rounded bg-white px-1 py-0.5 font-bold">GROUP25</code>)
                  </span>
                </div>
              )}

              {cart.map((item) => (
                <div
                  key={item.signature}
                  className="flex gap-3 rounded-2xl border border-orange-100 bg-white p-3.5 shadow-xs"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-18 w-18 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-stone-900 leading-snug">
                          {item.name}
                        </h4>
                        <p className="mt-0.5 text-xs text-stone-500 line-clamp-2">{item.summary}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.signature)}
                        aria-label="Remove item"
                        className="text-stone-400 hover:text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-stone-900">
                        ₹{item.unitPrice * item.qty}
                      </span>
                      <div className="flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50/60 px-2 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.signature, -1)}
                          className="p-0.5 text-stone-700 hover:text-[#FF6B2B] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-4 text-center text-xs font-bold text-stone-900">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.signature, 1)}
                          className="p-0.5 text-stone-700 hover:text-[#FF6B2B] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Coupon box */}
              <div className="rounded-2xl border border-orange-100 bg-white p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-500">
                  <Tag className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  Apply Demo Coupon
                </div>
                <form onSubmit={handleApplyCoupon} className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="e.g. CAMPUS50"
                    className="flex-1 rounded-xl border border-stone-200 px-3 py-2 text-sm font-semibold uppercase outline-none focus:border-[#FF6B2B]"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-white hover:bg-stone-800 cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {DEMO_OFFERS.map((offer) => (
                    <button
                      key={offer.code}
                      type="button"
                      onClick={() => applyCouponCode(offer.code)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                        appliedCoupon === offer.code
                          ? 'bg-[#FF6B2B] text-white'
                          : 'bg-orange-50 text-[#E85517] hover:bg-orange-100'
                      }`}
                    >
                      {offer.code}
                    </button>
                  ))}
                </div>
                {appliedCoupon && (
                  <div className="mt-2.5 flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
                    <span>
                      Applied: <strong>{appliedCoupon}</strong> (-₹{discountAmount})
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-emerald-700 underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && !recentOrder && (
          <div className="border-t border-orange-100 bg-white p-5">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>₹{cartSubtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between font-semibold text-emerald-600">
                  <span>Demo Discount ({appliedCoupon})</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-stone-100 pt-2 text-base font-extrabold text-stone-900">
                <span>Total (Demo)</span>
                <span>₹{cartTotal}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#F59E0B] py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-105 active:scale-[0.99] cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              Place Demo Order · ₹{cartTotal}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
