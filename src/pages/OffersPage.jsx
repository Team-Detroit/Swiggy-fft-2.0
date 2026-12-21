import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, PartyPopper, ShoppingBag, Sparkles, Tag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CELEBRATION_PACKAGES, DEMO_OFFERS, FOOD_ITEMS } from '../data/demoData';

export default function OffersPage() {
  const {
    cartSubtotal,
    discountAmount,
    cartTotal,
    appliedCoupon,
    applyCouponCode,
    setIsCartOpen,
    addToCart,
    initiateGroupOrder,
  } = useApp();

  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1800);
  };

  const handleApplyAndPreview = async (code) => {
    const res = await applyCouponCode(code);
    if (res.valid) {
      setIsCartOpen(true);
    }
  };

  const handleAddPackage = (pkg) => {
    initiateGroupOrder(pkg.name);
    pkg.includedItems.forEach(({ foodId, qty }) => {
      const foodItem = FOOD_ITEMS.find((f) => f.id === foodId);
      if (foodItem) {
        addToCart({
          foodItem,
          unitPrice: foodItem.basePrice,
          qty,
          optionSummary: `${pkg.name} Package`,
        });
      }
    });
    setIsCartOpen(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#E85517]">
            <Tag className="h-3.5 w-3.5" />
            Demo Offers & Student Rewards
          </span>
          <h1 className="mt-2 font-['Fraunces'] text-3xl font-bold text-stone-900 sm:text-4xl">
            Student Deals & Group Perks
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            All offers below are clearly labelled prototype demo coupons with live cart discount calculation.
          </p>
        </div>

        <div className="rounded-2xl border border-orange-200 bg-white px-5 py-3 shadow-xs">
          <p className="text-xs font-semibold text-stone-500">Live Cart Calculation</p>
          <p className="text-sm font-extrabold text-stone-900">
            Subtotal ₹{cartSubtotal} {discountAmount > 0 ? `− ₹${discountAmount} = ₹${cartTotal}` : ''}
          </p>
        </div>
      </div>

      {/* Offer Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {DEMO_OFFERS.map((offer) => {
          const isApplied = appliedCoupon === offer.code;
          return (
            <div
              key={offer.id}
              className="relative overflow-hidden rounded-3xl border border-orange-100 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className={`h-1.5 w-24 rounded-full bg-gradient-to-r ${offer.accent}`} />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#E85517]">
                  {offer.badge}
                </span>
                <span className="text-xs font-semibold text-stone-500">
                  Min Order: ₹{offer.minOrder}
                </span>
              </div>

              <h2 className="mt-3 text-xl font-bold text-stone-900">{offer.title}</h2>
              <p className="mt-1.5 text-sm text-stone-600">{offer.description}</p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-orange-200 pt-4">
                <div className="flex items-center gap-2">
                  <code className="rounded-xl bg-orange-50 px-3 py-1.5 text-sm font-extrabold text-[#E85517] ring-1 ring-orange-200">
                    {offer.code}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy(offer.code)}
                    className="inline-flex items-center gap-1 rounded-xl border border-stone-200 px-2.5 py-1.5 text-xs font-semibold text-stone-600 hover:bg-stone-50 cursor-pointer"
                  >
                    {copiedCode === offer.code ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleApplyAndPreview(offer.code)}
                  className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    isApplied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-stone-900 text-white hover:bg-stone-800'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {isApplied ? 'Applied to Cart' : 'Apply to Cart'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Event Packages */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E85517]">
              <PartyPopper className="h-3.5 w-3.5" />
              Event Packages · Demo
            </span>
            <h2 className="mt-1 font-['Fraunces'] text-2xl font-bold text-stone-900">
              Bundled Celebration & Group Packs
            </h2>
          </div>
          <Link to="/celebrations" className="text-sm font-bold text-[#E85517] hover:underline">
            Plan a Custom Event →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {CELEBRATION_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="flex flex-col justify-between rounded-3xl border border-orange-100 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex flex-wrap gap-1.5">
                  {pkg.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold text-[#E85517]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="mt-3 text-lg font-bold text-stone-900">{pkg.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{pkg.description}</p>
              </div>

              <div className="mt-5 border-t border-stone-100 pt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-stone-500">
                    For {pkg.minGuests}–{pkg.maxGuests} students
                  </span>
                  <span className="text-base font-extrabold text-stone-900">
                    ₹{pkg.pricePerPerson}/person
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleAddPackage(pkg)}
                  className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-2xl bg-[#FF6B2B] py-2.5 text-xs font-bold text-white hover:bg-[#E85517] cursor-pointer"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Add Bundle & Unlock GROUP25
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
