import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  MapPin,
  Menu,
  MessageCircle,
  Sparkles,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import CravelyLogo from '../../components/branding/CravelyLogo';
import AvatarDisplay from '../avatar/AvatarDisplay';
import CraveMapPreview from '../home/CraveMapPreview';
import { DietBadge } from '../../components/DietBadge';
import { useAuth } from '../../context/AuthContext';

const HERO_FOOD_CARDS = [
  {
    id: 'h-biriyani',
    title: 'Kongu Chicken Biriyani',
    tag: '₹219 · Campus Favourite',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    pos: 'top-4 left-4 sm:left-8',
    delay: 0,
    rotate: -4,
  },
  {
    id: 'h-pizza',
    title: 'Wood-Fired Pizza',
    tag: '🍕 Friday Splits',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80',
    pos: 'top-10 right-2 sm:right-6',
    delay: 0.35,
    rotate: 5,
  },
  {
    id: 'h-burger',
    title: 'Double Smash Burger',
    tag: '🍔 Hostel Craving',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80',
    pos: 'bottom-20 left-0 sm:left-2',
    delay: 0.7,
    rotate: -6,
  },
  {
    id: 'h-coffee',
    title: 'Filter Coffee & Boba',
    tag: '☕ Study Fuel',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80',
    pos: 'bottom-4 right-4 sm:right-10',
    delay: 1.0,
    rotate: 4,
  },
];

const SHOWCASE_FOODS = [
  {
    name: 'Kongu-Style Meals Thali',
    price: 139,
    diet: 'veg',
    tag: 'South Indian',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Kongu Chicken Biriyani',
    price: 219,
    diet: 'non-veg',
    tag: 'Biriyani',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Ghee Roast Dosa & Sambar',
    price: 99,
    diet: 'veg',
    tag: 'Tiffin',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Wood-Fired Paneer Pizza',
    price: 249,
    diet: 'veg',
    tag: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Double Smash Burger',
    price: 199,
    diet: 'non-veg',
    tag: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Coimbatore Filter Coffee',
    price: 45,
    diet: 'veg',
    tag: 'Beverages',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Belgian Waffle Sundae',
    price: 169,
    diet: 'veg',
    tag: 'Desserts',
    image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Peri-Peri Loaded Fries',
    price: 129,
    diet: 'veg',
    tag: 'Snacks',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80',
  },
];

const SOCIAL_CARDS = [
  {
    seed: 'stu-1',
    name: 'Arjun Kumar',
    type: 'Food Discovery',
    text: 'Just discovered an amazing Kongu biriyani combo near Main Gate!',
  },
  {
    seed: 'stu-2',
    name: 'Priya S',
    type: 'Evening Chai',
    text: 'Anyone up for filter coffee & samosas after 4 PM lab?',
  },
  {
    seed: 'stu-6',
    name: 'Meena R',
    type: 'Group Lunch Plan',
    text: "Let's plan a 12-person Kongu meals & juice lunch at Sunset Pavilion!",
  },
  {
    seed: 'stu-3',
    name: 'Karthik R',
    type: 'Community Recommendation',
    text: 'Pizza Fridays at Boys Hostel H3 Lounge — extra cheese burst is undefeated.',
  },
];

const TRIBES = [
  { icon: '🍛', name: 'Biriyani Lovers', desc: 'Kongu seeraga samba & spicy biriyani runs across campus.' },
  { icon: '🌴', name: 'Coimbatore Foodies', desc: 'Ghee roast, kothu parotta & local Tamil Nadu favourites.' },
  { icon: '🍕', name: 'Pizza Fridays', desc: 'Weekend sourdough splits and late-night slice drops.' },
  { icon: '☕', name: 'Evening Chai Gang', desc: '4 PM filter coffee, adrak chai & crispy samosa breaks.' },
  { icon: '🏠', name: 'Hostel Foodies', desc: 'Wing-wide group orders, birthday feasts & midnight snacks.' },
  { icon: '🧇', name: 'Sweet Tooth Society', desc: 'Waffles, gelato, brownies & post-exam sugar rushes.' },
];

export default function LandingPage() {
  const { isAuthenticated, loading } = useAuth();
  const shouldReduceMotion = useReducedMotion();
  const [mobileMenu, setMobileMenu] = useState(false);

  if (!loading && isAuthenticated) {
    return <Navigate to="/app" replace />;
  }

  return (
    <div className="min-h-screen bg-[#FFF8F0] text-[#1E1B18]">
      {/* Public Marketing Navbar */}
      <header className="sticky top-0 z-50 border-b border-orange-100/80 bg-[#FFF8F0]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0">
            <CravelyLogo size={38} showWordmark showTagline />
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-bold text-stone-700 md:flex">
            <a href="#discover-food" className="hover:text-[#FF6B2B] transition">Discover Food</a>
            <a href="#find-people" className="hover:text-[#FF6B2B] transition">Find Your People</a>
            <a href="#cravemap-preview" className="hover:text-[#FF6B2B] transition">CraveMap</a>
            <a href="#plan-together" className="hover:text-[#FF6B2B] transition">Group Planner</a>
            <a href="#communities-preview" className="hover:text-[#FF6B2B] transition">Communities</a>
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <Link
              to="/login"
              className="rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-bold text-stone-800 hover:bg-orange-50 transition"
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="rounded-full bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] px-5 py-2 text-xs font-bold text-white shadow-md shadow-orange-500/20 hover:brightness-105 transition"
            >
              Join Cravely
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenu((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-200 bg-white md:hidden cursor-pointer"
          >
            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenu && (
          <div className="border-t border-orange-100 bg-white px-4 py-4 space-y-3 md:hidden">
            <div className="flex flex-col gap-2 text-sm font-bold text-stone-700">
              <a href="#discover-food" onClick={() => setMobileMenu(false)}>Discover Food</a>
              <a href="#find-people" onClick={() => setMobileMenu(false)}>Find Your People</a>
              <a href="#cravemap-preview" onClick={() => setMobileMenu(false)}>CraveMap</a>
              <a href="#plan-together" onClick={() => setMobileMenu(false)}>Group Planner</a>
              <a href="#communities-preview" onClick={() => setMobileMenu(false)}>Communities</a>
            </div>
            <div className="flex gap-2 pt-2">
              <Link to="/login" className="flex-1 rounded-xl border border-orange-200 py-2.5 text-center text-xs font-bold">
                Sign In
              </Link>
              <Link to="/signup" className="flex-1 rounded-xl bg-[#FF6B2B] py-2.5 text-center text-xs font-bold text-white">
                Join Cravely
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
          <div className="pointer-events-none absolute -top-28 -right-28 h-96 w-96 rounded-full bg-[#FF6B2B]/15 blur-3xl" />
          <div className="pointer-events-none absolute top-40 -left-24 h-80 w-80 rounded-full bg-[#FBBF24]/20 blur-3xl" />

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-1.5 text-xs font-bold text-[#E85517] shadow-xs">
                <MapPin className="h-3.5 w-3.5" />
                Launching at Sri Eshwar College of Engineering, Coimbatore
              </div>

              <h1 className="font-['Fraunces'] text-4xl font-bold tracking-tight text-[#1E1B18] sm:text-5xl lg:text-6xl leading-[1.06]">
                Campus Life Tastes Better With{' '}
                <span className="bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] bg-clip-text text-transparent">
                  Cravely.
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
                Discover your next favourite meal, meet your food people, and turn everyday campus
                cravings into unforgettable moments.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-orange-500/25 transition hover:brightness-105 active:scale-[0.99]"
                >
                  Join the Community <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#discover-food"
                  className="inline-flex items-center gap-2 rounded-2xl border border-orange-200 bg-white px-7 py-4 text-sm font-bold text-stone-900 shadow-xs transition hover:border-orange-300 hover:bg-orange-50"
                >
                  <Compass className="h-4 w-4 text-[#FF6B2B]" />
                  Explore Cravely
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-3 text-xs font-bold text-stone-500">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-[#FF6B2B]" /> Find Your Food. Find Your People.
                </span>
                <span>·</span>
                <span>Custom Cartoon Avatars</span>
                <span>·</span>
                <span>Interactive CraveMap</span>
              </div>
            </motion.div>

            {/* Right Animated Food Composition */}
            <div className="relative h-[400px] sm:h-[470px] lg:col-span-6 select-none">
              {/* Center Dish */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65 }}
                className="mx-auto mt-14 h-64 w-64 sm:h-80 sm:w-80 overflow-hidden rounded-[2.5rem] border-4 border-white bg-white shadow-2xl shadow-orange-950/15"
              >
                <img
                  src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80"
                  alt="Ghee Roast Dosa"
                  className="h-full w-full object-cover"
                />
              </motion.div>

              {HERO_FOOD_CARDS.map((card) => (
                <motion.div
                  key={card.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          y: [0, -9, 0],
                          rotate: [card.rotate, card.rotate + 2, card.rotate],
                        }
                  }
                  transition={{
                    opacity: { duration: 0.5, delay: card.delay * 0.25 },
                    y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: card.delay },
                    rotate: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: card.delay },
                  }}
                  whileHover={{ scale: 1.07 }}
                  className={`absolute ${card.pos} z-10 flex items-center gap-2.5 rounded-2xl border border-orange-100 bg-white/95 p-2 pr-3.5 shadow-xl shadow-orange-950/10 backdrop-blur-xs`}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-xs font-extrabold text-stone-900">{card.title}</p>
                    <p className="text-[10px] font-bold text-[#E85517]">{card.tag}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION A: DISCOVER FOOD */}
        <section id="discover-food" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#E85517]">
                Discover Food
              </span>
              <h2 className="mt-1 font-['Fraunces'] text-3xl font-bold text-[#1E1B18] sm:text-4xl">
                Your Next Favourite Bite Is Just Around the Corner.
              </h2>
            </div>
            <Link to="/signup" className="text-sm font-bold text-[#E85517] hover:underline">
              Explore Full Menu →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SHOWCASE_FOODS.map((food) => (
              <motion.div
                key={food.name}
                whileHover={{ y: -5 }}
                className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-xs hover:shadow-xl transition"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={food.image}
                    alt={food.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <DietBadge diet={food.diet} />
                  </div>
                  <span className="absolute top-3 right-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-stone-800">
                    {food.tag}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4">
                  <h3 className="text-sm font-bold text-stone-900">{food.name}</h3>
                  <span className="text-base font-extrabold text-[#E85517]">₹{food.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION B: FIND YOUR PEOPLE */}
        <section id="find-people" className="bg-white/75 border-y border-orange-100 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#E85517]">
                  Find Your People
                </span>
                <h2 className="mt-1 font-['Fraunces'] text-3xl font-bold text-[#1E1B18] sm:text-4xl">
                  Good Food. Better Company.
                </h2>
                <p className="mt-1 text-sm text-stone-600">
                  Custom cartoon avatars, food discussions, group lunch plans, and campus discoveries.
                </p>
              </div>
              <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-stone-600">
                Illustrative campus preview
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SOCIAL_CARDS.map((card) => (
                <motion.div
                  key={card.name}
                  whileHover={{ y: -4 }}
                  className="rounded-3xl border border-orange-100 bg-white p-5 shadow-xs space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <AvatarDisplay seed={card.seed} name={card.name} size={46} online />
                    <div>
                      <h3 className="text-sm font-bold text-stone-900">{card.name}</h3>
                      <span className="text-[11px] font-bold text-[#E85517]">{card.type}</span>
                    </div>
                  </div>
                  <p className="text-sm text-stone-700 leading-relaxed">&ldquo;{card.text}&rdquo;</p>
                  <Link
                    to="/signup"
                    className="inline-flex items-center gap-1 text-xs font-bold text-stone-500 hover:text-[#FF6B2B]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> Join the tribe
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION C: EXPLORE YOUR CAMPUS (CRAVEMAP PREVIEW) */}
        <section id="cravemap-preview" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-4">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#E85517]">
              CraveMap
            </span>
            <h2 className="mt-1 font-['Fraunces'] text-3xl font-bold text-[#1E1B18] sm:text-4xl">
              Your Campus Has a Whole Food Scene.
            </h2>
          </div>
          <CraveMapPreview />
        </section>

        {/* SECTION D: PLAN TOGETHER (GROUP FOOD PLANNER PREVIEW) */}
        <section id="plan-together" className="bg-white/75 border-y border-orange-100 py-16">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#E85517]">
                <UtensilsCrossed className="h-3.5 w-3.5" /> Smart Group Food Planner
              </span>
              <h2 className="font-['Fraunces'] text-3xl font-bold text-[#1E1B18] sm:text-4xl">
                Can&apos;t Decide What Everyone Wants?
              </h2>
              <p className="text-base text-stone-600 leading-relaxed">
                Collect everyone&apos;s cuisine, spice, dietary, and budget preferences in one place
                and get balanced group meal combinations with transparent per-person splits.
              </p>
              <ul className="space-y-2.5 text-sm font-semibold text-stone-700">
                {[
                  'Balances Veg, Non-Veg & spice tolerances automatically',
                  'Fits your total group budget in INR with remaining buffer',
                  'Perfect for department parties, hostel nights & club meetups',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#1E1B18] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#FF6B2B] transition"
              >
                Try the Group Planner <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[2rem] border border-orange-200/80 bg-white p-6 shadow-xl shadow-orange-950/5 space-y-4">
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <div>
                    <p className="text-xs font-bold uppercase text-[#E85517]">Sample Group Split</p>
                    <h3 className="text-lg font-bold text-stone-900">12-Student Hostel Lunch</h3>
                  </div>
                  <span className="rounded-2xl bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-700">
                    ₹215 / person
                  </span>
                </div>
                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between rounded-2xl bg-[#FFF8F0] p-3 font-bold">
                    <span>4× Kongu-Style Chicken Biriyani</span>
                    <span>₹876</span>
                  </div>
                  <div className="flex justify-between rounded-2xl bg-[#FFF8F0] p-3 font-bold">
                    <span>4× Ghee Roast Dosa &amp; Sambar</span>
                    <span>₹396</span>
                  </div>
                  <div className="flex justify-between rounded-2xl bg-[#FFF8F0] p-3 font-bold">
                    <span>3× Wood-Fired Paneer Pizza</span>
                    <span>₹747</span>
                  </div>
                  <div className="flex justify-between rounded-2xl bg-[#FFF8F0] p-3 font-bold">
                    <span>12× Coimbatore Filter Coffee</span>
                    <span>₹540</span>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-stone-100 pt-3 text-sm font-extrabold">
                  <span className="text-stone-500">Illustrative Total (12 Guests)</span>
                  <span className="text-[#E85517]">₹2,559</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION E: CAMPUS COMMUNITIES */}
        <section id="communities-preview" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85517]">
                <Users className="h-3.5 w-3.5" /> Campus Communities
              </span>
              <h2 className="mt-1 font-['Fraunces'] text-3xl font-bold text-[#1E1B18] sm:text-4xl">
                Find Your Food Tribe.
              </h2>
            </div>
            <Link to="/signup" className="text-sm font-bold text-[#E85517] hover:underline">
              Join a Tribe →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TRIBES.map((t, idx) => (
              <motion.div
                key={t.name}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-3xl border border-orange-100 bg-white p-6 shadow-xs"
              >
                <div>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-2xl">
                    {t.icon}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-stone-900">{t.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600">{t.desc}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((n) => (
                      <div key={n} className="rounded-full ring-2 ring-white">
                        <AvatarDisplay seed={`stu-${idx + n}`} size={28} />
                      </div>
                    ))}
                  </div>
                  <Link to="/signup" className="text-xs font-bold text-[#E85517] hover:underline">
                    Explore Tribe →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FINAL CONVERSION SECTION */}
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#1E1B18] via-[#2C231D] to-[#1E1B18] p-8 sm:p-14 text-white shadow-2xl">
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FF6B2B]/35 blur-3xl" />
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl space-y-3">
                <h2 className="font-['Fraunces'] text-3xl font-bold sm:text-5xl leading-tight">
                  Your Campus. Your Cravings. Your People.
                </h2>
                <p className="text-sm text-stone-300 sm:text-base">
                  Your next favourite food spot and your next favourite people are waiting.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-orange-500/30 hover:brightness-105"
                >
                  Join Cravely <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-7 py-4 text-sm font-bold text-white hover:bg-white/15"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* LANDING FOOTER */}
      <footer className="border-t border-orange-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <CravelyLogo size={34} showWordmark showTagline />
              <p className="text-xs text-stone-500 leading-relaxed">
                Campus food discovery, tribes, celebrations, and group meal planning.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">Platform</h3>
              <ul className="mt-3 space-y-2 text-xs font-semibold text-stone-600">
                <li><a href="#discover-food" className="hover:text-[#FF6B2B]">Explore</a></li>
                <li><a href="#communities-preview" className="hover:text-[#FF6B2B]">Communities</a></li>
                <li><a href="#cravemap-preview" className="hover:text-[#FF6B2B]">CraveMap</a></li>
                <li><a href="#plan-together" className="hover:text-[#FF6B2B]">Group Planner</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">Company</h3>
              <ul className="mt-3 space-y-2 text-xs font-semibold text-stone-600">
                <li><a href="#find-people" className="hover:text-[#FF6B2B]">About</a></li>
                <li><Link to="/signup" className="hover:text-[#FF6B2B]">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">Legal</h3>
              <ul className="mt-3 space-y-2 text-xs font-semibold text-stone-600">
                <li><Link to="/login" className="hover:text-[#FF6B2B]">Privacy</Link></li>
                <li><Link to="/signup" className="hover:text-[#FF6B2B]">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-orange-100 pt-6 text-xs text-stone-500">
            <span>© 2026 Cravely · Find Your Food. Find Your People.</span>
            <span>Sri Eshwar College of Engineering, Coimbatore</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
