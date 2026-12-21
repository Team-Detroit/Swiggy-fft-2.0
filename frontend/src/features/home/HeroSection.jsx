import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin, Search, Sparkles, Users, UtensilsCrossed } from 'lucide-react';
import FloatingFoodElements from './FloatingFoodElements';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';

export default function HeroSection() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const { setGlobalSearch } = useApp();
  const { isAuthenticated } = useAuth();
  const [cravingQuery, setCravingQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    setGlobalSearch(cravingQuery);
    navigate('/app/explore');
  };

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-orange-200/70 bg-gradient-to-br from-[#FFF1E0] via-[#FFF8F0] to-white px-5 py-10 sm:px-10 sm:py-14 shadow-sm">
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#FF6B2B]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#FBBF24]/20 blur-3xl" />

      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7 space-y-5"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#E85517] shadow-xs">
            <MapPin className="h-3.5 w-3.5" />
            Sri Eshwar College of Engineering · Coimbatore
          </div>

          <h1 className="font-['Fraunces'] text-4xl font-bold tracking-tight text-[#1E1B18] sm:text-5xl lg:text-6xl leading-[1.06]">
            Your Campus.{' '}
            <span className="bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] bg-clip-text text-transparent">
              Your Cravings.
            </span>{' '}
            Your People.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
            Discover what&apos;s cooking around campus, find your food tribe, and make every meal a
            moment worth sharing.
          </p>

          {/* Food Discovery Search Bar */}
          <form onSubmit={handleSearch} className="max-w-lg">
            <div className="flex items-center rounded-2xl border border-orange-200 bg-white p-1.5 shadow-md shadow-orange-950/5 focus-within:border-[#FF6B2B]">
              <Search className="ml-3 h-4 w-4 text-stone-400 shrink-0" />
              <input
                type="text"
                value={cravingQuery}
                onChange={(e) => setCravingQuery(e.target.value)}
                placeholder="What are you craving today?"
                className="flex-1 bg-transparent px-3 py-2 text-sm font-medium text-stone-900 outline-none placeholder:text-stone-400"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#1E1B18] px-4 py-2 text-xs font-bold text-white hover:bg-[#FF6B2B] transition cursor-pointer"
              >
                Find Food
              </button>
            </div>
          </form>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#whats-cooking"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-105 active:scale-[0.99]"
            >
              <UtensilsCrossed className="h-4 w-4" />
              Explore Food
              <ArrowRight className="h-4 w-4" />
            </a>

            <Link
              to={isAuthenticated ? '/communities' : '/signup'}
              className="inline-flex items-center gap-2 rounded-2xl border border-orange-200 bg-white px-6 py-3.5 text-sm font-bold text-stone-900 shadow-xs transition hover:border-orange-300 hover:bg-orange-50"
            >
              <Users className="h-4 w-4 text-[#FF6B2B]" />
              Join the Community
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold text-stone-500">
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-[#FF6B2B]" /> Custom Cartoon Avatars
            </span>
            <span>·</span>
            <span>Interactive CraveMap</span>
            <span>·</span>
            <span>Smart Group Food Planner</span>
          </div>
        </motion.div>

        <div className="lg:col-span-5">
          <FloatingFoodElements />
        </div>
      </div>
    </section>
  );
}
