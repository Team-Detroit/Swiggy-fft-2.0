import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Flame,
  MapPin,
  PartyPopper,
  Sparkles,
  Star,
  Tag,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_OFFERS, FOOD_ITEMS } from '../data/demoData';
import { DietBadge, SpiceBadge } from '../components/DietBadge';

export default function LandingPage() {
  const { events, communities, addToCart, applyCouponCode, setIsCartOpen } = useApp();
  const trendingFoods = FOOD_ITEMS.filter((item) => item.trending);
  const featuredEvents = events.slice(0, 3);

  return (
    <div className="space-y-20 pb-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF3E4] via-[#FFFBF5] to-[#FFFBF5] pt-10 pb-14 sm:pt-16 sm:pb-20">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-orange-300/25 blur-3xl" />
        <div className="pointer-events-none absolute top-32 -left-24 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#E85517] shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Campus Bites · Independent Student Prototype
            </div>

            <h1 className="font-['Fraunces'] text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl lg:text-6xl leading-[1.08]">
              Crave it your way.{' '}
              <span className="bg-gradient-to-r from-[#FF6B2B] to-[#F59E0B] bg-clip-text text-transparent">
                Share it with your tribe.
              </span>
            </h1>

            <p className="text-lg font-semibold text-stone-800">
              Your Taste. Your Tribe. Your Moments.
            </p>

            <p className="max-w-xl text-base leading-relaxed text-stone-600">
              Cravely brings custom campus cravings, hostel food circles, celebration planning, and
              budget-smart group meals together in one joyful student platform.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/taste-studio"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#F59E0B] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-105 active:scale-[0.99]"
              >
                <UtensilsCrossed className="h-4 w-4" />
                Explore Food
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/circles"
                className="inline-flex items-center gap-2 rounded-2xl border border-orange-200 bg-white px-6 py-3.5 text-sm font-bold text-stone-800 shadow-xs transition hover:border-orange-300 hover:bg-orange-50/70"
              >
                <Users className="h-4 w-4 text-[#FF6B2B]" />
                Discover Communities
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-orange-200/60 max-w-md">
              <div>
                <p className="text-2xl font-extrabold text-stone-900">{FOOD_ITEMS.length}+</p>
                <p className="text-xs font-medium text-stone-500">Custom Dishes</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-stone-900">{communities.length}</p>
                <p className="text-xs font-medium text-stone-500">Food Circles</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[#E85517]">₹185</p>
                <p className="text-xs font-medium text-stone-500">Avg Group Meal</p>
              </div>
            </div>
          </div>

          {/* Right Food Collage */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="overflow-hidden rounded-3xl border border-orange-100 bg-white p-2 shadow-xl shadow-orange-900/5">
                  <img
                    src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
                    alt="Wood-fired pizza"
                    className="h-48 w-full rounded-2xl object-cover sm:h-56"
                  />
                </div>
                <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-md animate-float-slow">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-[#E85517]">
                      <Flame className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-stone-900">Spicy Food Lovers</p>
                      <p className="text-[11px] text-stone-500">342 students active tonight</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl border border-orange-100 bg-white p-4 shadow-md">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#E85517]">
                    Smart Planner
                  </p>
                  <p className="mt-1 text-sm font-bold text-stone-900">
                    12-Guest Birthday Split
                  </p>
                  <p className="mt-0.5 text-xs text-stone-500">₹245/person · 100% preferences matched</p>
                </div>
                <div className="overflow-hidden rounded-3xl border border-orange-100 bg-white p-2 shadow-xl shadow-orange-900/5">
                  <img
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
                    alt="Smash burger"
                    className="h-48 w-full rounded-2xl object-cover sm:h-56"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Food */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#E85517]">
              Campus Cravings
            </span>
            <h2 className="mt-1 font-['Fraunces'] text-3xl font-bold text-stone-900">
              Trending on Campus Tonight
            </h2>
          </div>
          <Link
            to="/taste-studio"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E85517] hover:underline"
          >
            Open Taste Studio <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trendingFoods.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-900/5"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <DietBadge diet={item.diet} />
                </div>
                <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-stone-900 shadow-xs">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {item.rating}
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                      {item.category}
                    </span>
                    <SpiceBadge spiceLevel={item.spiceLevel} />
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-stone-900 leading-snug">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-stone-500 line-clamp-2">{item.description}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-4">
                  <div>
                    <span className="text-[11px] text-stone-400 block">Base price</span>
                    <span className="text-lg font-extrabold text-stone-900">₹{item.basePrice}</span>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/taste-studio?item=${item.id}`}
                      className="rounded-xl border border-orange-200 bg-orange-50/70 px-3 py-2 text-xs font-bold text-[#E85517] hover:bg-orange-100"
                    >
                      Customize
                    </Link>
                    <button
                      type="button"
                      onClick={() => addToCart({ foodItem: item, unitPrice: item.basePrice })}
                      className="rounded-xl bg-stone-900 px-3 py-2 text-xs font-bold text-white hover:bg-stone-800 cursor-pointer"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Campus Events */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-orange-100 bg-gradient-to-br from-white via-[#FFF9F0] to-[#FFF2E2] p-6 sm:p-10 shadow-sm">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E85517]">
                <PartyPopper className="h-3.5 w-3.5" />
                Campus Celebrations
              </span>
              <h2 className="mt-1 font-['Fraunces'] text-3xl font-bold text-stone-900">
                Featured Campus Moments
              </h2>
            </div>
            <Link
              to="/celebrations"
              className="inline-flex items-center gap-1.5 rounded-full bg-stone-900 px-4 py-2 text-xs font-bold text-white hover:bg-stone-800"
            >
              Plan an Event <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {featuredEvents.map((evt) => (
              <Link
                key={evt.id}
                to="/celebrations"
                className="group rounded-2xl border border-orange-100 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="inline-block rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-bold text-[#E85517]">
                  {evt.eventType}
                </span>
                <h3 className="mt-3 text-base font-bold text-stone-900 group-hover:text-[#E85517]">
                  {evt.title}
                </h3>
                <div className="mt-3 space-y-1.5 text-xs text-stone-600">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#FF6B2B]" />
                    {evt.date}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#FF6B2B]" />
                    {evt.location}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-xs font-bold">
                  <span className="text-stone-700">{evt.guestCount} Guests</span>
                  <span className="text-[#E85517]">₹{evt.budgetPerPerson}/person</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Student-Exclusive Offers */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E85517]">
              <Tag className="h-3.5 w-3.5" />
              Demo Student Rewards
            </span>
            <h2 className="mt-1 font-['Fraunces'] text-3xl font-bold text-stone-900">
              Student-Exclusive Offers
            </h2>
          </div>
          <Link
            to="/offers"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#E85517] hover:underline"
          >
            View All Offers <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DEMO_OFFERS.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col justify-between rounded-3xl border border-orange-100 bg-white p-5 shadow-xs"
            >
              <div>
                <span className="inline-block rounded-full bg-orange-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#E85517]">
                  {offer.badge}
                </span>
                <h3 className="mt-3 text-base font-bold text-stone-900">{offer.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-500">
                  {offer.description}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-dashed border-orange-200 pt-3.5">
                <code className="rounded-lg bg-orange-50 px-2.5 py-1 text-xs font-extrabold text-[#E85517]">
                  {offer.code}
                </code>
                <button
                  type="button"
                  onClick={async () => {
                    await applyCouponCode(offer.code);
                    setIsCartOpen(true);
                  }}
                  className="text-xs font-bold text-stone-900 hover:text-[#FF6B2B] cursor-pointer"
                >
                  Apply Code →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
