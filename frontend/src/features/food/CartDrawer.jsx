import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Sparkles, Tag, Trash2, Users, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { OFFERS } from '../../data/foodCatalogData';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    couponDiscount,
    cartTotal,
    appliedCoupon,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    applyCoupon,
    removeCoupon,
    groupOrder,
    placeDemoOrder,
  } = useApp();

  const [couponCode, setCouponCode] = useState('');
  const [recentOrder, setRecentOrder] = useState(null);

  if (!isCartOpen) return null;

  const handleApply = (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    if (applyCoupon(couponCode)) setCouponCode('');
  };

  const handleCheckout = () => {
    const order = placeDemoOrder();
    if (order) setRecentOrder(order);
  };

  const close = () => {
    setRecentOrder(null);
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-stone-950/45 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-[#FFF8F0] shadow-2xl">
        <div className="flex items-center justify-between border-b border-orange-100 bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-[#FF6B2B]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900">Your Cravely Cart</h2>
              <p className="text-xs text-stone-500">{cartCount} item(s) · Order Preview</p>
            </div>
          </div>
          <button
            type="button"
            onClick={close}
            className="rounded-full p-2 text-stone-500 hover:bg-orange-50 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {recentOrder ? (
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h3 className="mt-3 text-lg font-bold text-stone-900">Order Summary Saved!</h3>
              <p className="mt-1 text-sm text-stone-600">
                Reference <strong>{recentOrder.id}</strong> ({recentOrder.type}) saved to your activity history. Live restaurant checkout requires partner integration.
              </p>
              <p className="mt-3 text-lg font-extrabold text-[#E85517]">₹{recentOrder.total}</p>
              <button
                type="button"
                onClick={close}
                className="mt-5 w-full rounded-2xl bg-[#FF6B2B] py-2.5 text-sm font-bold text-white cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag className="mx-auto h-12 w-12 text-orange-300" />
              <h3 className="mt-3 text-base font-bold text-stone-900">Your cart is empty</h3>
              <p className="mt-1 text-xs text-stone-500">
                Explore campus kitchens or launch the Smart Group Planner!
              </p>
            </div>
          ) : (
            <>
              {groupOrder && (
                <div className="rounded-2xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Users className="h-4 w-4 text-emerald-600" />
                    Group Order: {groupOrder.label}
                  </div>
                  <p className="mt-1 text-[11px] text-emerald-700">
                    Participants: {groupOrder.participants.join(', ')}
                  </p>
                </div>
              )}

              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3 rounded-2xl border border-orange-100 bg-white p-3.5 shadow-xs"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-stone-900 leading-snug">{item.name}</h4>
                        <p className="mt-0.5 text-[11px] text-stone-500">{item.summary}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        className="text-stone-400 hover:text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-stone-900">
                        ₹{item.unitPrice * item.qty}
                      </span>
                      <div className="flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-2 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.key, -1)}
                          className="p-0.5 text-stone-700 cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-xs font-bold">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.key, 1)}
                          className="p-0.5 text-stone-700 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Coupon box */}
              <div className="rounded-2xl border border-orange-100 bg-white p-4 space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-stone-500">
                  <Tag className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  Apply Coupon
                </div>
                <form onSubmit={handleApply} className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="e.g. CRAVELY100"
                    className="flex-1 rounded-xl border border-stone-200 px-3 py-2 text-xs font-bold uppercase outline-none focus:border-[#FF6B2B]"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
                <div className="flex flex-wrap gap-1.5">
                  {OFFERS.slice(0, 5).map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => applyCoupon(o.code)}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold cursor-pointer ${
                        appliedCoupon === o.code
                          ? 'bg-[#FF6B2B] text-white'
                          : 'bg-orange-50 text-[#E85517] hover:bg-orange-100'
                      }`}
                    >
                      {o.code}
                    </button>
                  ))}
                </div>
                {appliedCoupon && (
                  <div className="flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800">
                    <span>
                      {appliedCoupon} (-₹{couponDiscount})
                    </span>
                    <button type="button" onClick={removeCoupon} className="underline cursor-pointer">
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && !recentOrder && (
          <div className="border-t border-orange-100 bg-white p-5 space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>₹{cartSubtotal}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between font-bold text-emerald-600">
                  <span>Coupon Discount</span>
                  <span>-₹{couponDiscount}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-stone-100 pt-2 text-base font-extrabold text-stone-900">
                <span>Estimated Total</span>
                <span>₹{cartTotal}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              Save Order Summary · ₹{cartTotal}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
