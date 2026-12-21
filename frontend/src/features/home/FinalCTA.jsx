import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, UtensilsCrossed } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function FinalCTA() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#1E1B18] via-[#2C241E] to-[#1E1B18] p-8 sm:p-12 text-white shadow-xl">
      <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#FF6B2B]/30 blur-3xl" />
      <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-xl space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#FBBF24]">
            <Sparkles className="h-3.5 w-3.5" /> Sri Eshwar Campus Community
          </span>
          <h2 className="font-['Fraunces'] text-3xl font-bold sm:text-4xl">
            Your Next Favourite Meal Is Waiting.
          </h2>
          <p className="text-sm text-stone-300 sm:text-base">
            Join your campus food community. Discover new favourites. Find your people.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to={isAuthenticated ? '/app/communities' : '/signup'}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/30 hover:brightness-105"
          >
            Join Cravely <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/app/food"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/15"
          >
            <UtensilsCrossed className="h-4 w-4 text-[#FBBF24]" />
            Explore What&apos;s Cooking
          </Link>
        </div>
      </div>
    </section>
  );
}
