import { useState } from 'react';
import { Check, Copy, Sparkles, Tag } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { OFFERS } from '../../data/foodCatalogData';

const OFFER_TYPES = [
  'All',
  'Community Exclusive',
  'Group Order',
  'Birthday Offer',
  'First Order',
  'Meetup Reward',
  'Restaurant Sponsored',
];

export default function OffersPage() {
  const { applyCoupon, appliedCoupon, cartSubtotal, couponDiscount, cartTotal, setIsCartOpen } = useApp();
  const [filter, setFilter] = useState('All');
  const [copied, setCopied] = useState(null);

  const visibleOffers = OFFERS.filter((o) => filter === 'All' || o.category === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-orange-100 bg-white p-6 shadow-xs">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#E85517]">
            <Tag className="h-3.5 w-3.5" /> Student Offers & Rewards (Demo)
          </span>
          <h1 className="mt-2 font-['Fraunces'] text-3xl font-bold text-stone-900">
            Campus Deals & Meetup Perks
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            12 demo coupons across communities, group orders, birthdays & campus kitchens.
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFF8F0] px-4 py-3 border border-orange-100 text-xs">
          <p className="text-stone-500 font-semibold">Current Demo Cart</p>
          <p className="text-sm font-extrabold text-stone-900">
            Subtotal ₹{cartSubtotal} {couponDiscount > 0 ? `− ₹${couponDiscount} = ₹${cartTotal}` : ''}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {OFFER_TYPES.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilter(t)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
              filter === t
                ? 'bg-[#1E1B18] text-white'
                : 'bg-white text-stone-700 border border-orange-100'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleOffers.map((offer) => {
          const isApplied = appliedCoupon === offer.code;
          return (
            <div
              key={offer.id}
              className="flex flex-col justify-between rounded-3xl border border-orange-100 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold text-[#E85517]">
                    {offer.category}
                  </span>
                  <span className="text-[11px] font-semibold text-stone-400">
                    Exp: {offer.expiry}
                  </span>
                </div>
                <h2 className="mt-3 text-base font-bold text-stone-900">{offer.title}</h2>
                <p className="mt-1 text-xs text-stone-500">{offer.condition}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-dashed border-orange-200 pt-3.5">
                <div className="flex items-center gap-1.5">
                  <code className="rounded-lg bg-orange-50 px-2.5 py-1 text-xs font-extrabold text-[#E85517]">
                    {offer.code}
                  </code>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(offer.code);
                      setCopied(offer.code);
                      setTimeout(() => setCopied(null), 1500);
                    }}
                    className="rounded-lg border border-stone-200 p-1.5 text-stone-500 hover:bg-stone-50 cursor-pointer"
                  >
                    {copied === offer.code ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (applyCoupon(offer.code)) setIsCartOpen(true);
                  }}
                  className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    isApplied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#1E1B18] text-white hover:bg-[#FF6B2B]'
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  {isApplied ? 'Applied' : 'Apply'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
