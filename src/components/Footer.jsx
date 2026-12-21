import { Link } from 'react-router-dom';
import { Flame, ShieldCheck, Database, Cpu } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isSupabaseConfigured } from '../services/supabaseClient';

export default function Footer() {
  const { mcpStatus } = useApp();

  return (
    <footer className="border-t border-orange-100 bg-white/90 mt-16">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF6B2B] to-[#F59E0B] text-white">
                <Flame className="h-4 w-4" />
              </div>
              <span className="font-['Fraunces'] text-xl font-bold text-stone-900">
                cravely <span className="text-sm font-sans font-semibold text-[#E85517]">· Campus Bites</span>
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-600">
              Your Taste. Your Tribe. Your Moments. A campus-focused food personalization and social food experience built for college students.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-800 ring-1 ring-orange-200">
                <Cpu className="h-3.5 w-3.5" />
                {mcpStatus.label}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
                <Database className="h-3.5 w-3.5" />
                {isSupabaseConfigured ? 'Supabase Sync Active' : 'Local Demo Persistence'}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">Explore</h3>
            <ul className="mt-3 space-y-2 text-sm font-medium text-stone-600">
              <li><Link to="/taste-studio" className="hover:text-[#FF6B2B]">Taste Studio</Link></li>
              <li><Link to="/circles" className="hover:text-[#FF6B2B]">Food Circles</Link></li>
              <li><Link to="/celebrations" className="hover:text-[#FF6B2B]">Campus Celebrations</Link></li>
              <li><Link to="/planner" className="hover:text-[#FF6B2B]">Smart Food Planner</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">Student Hub</h3>
            <ul className="mt-3 space-y-2 text-sm font-medium text-stone-600">
              <li><Link to="/offers" className="hover:text-[#FF6B2B]">Offers & Rewards</Link></li>
              <li><Link to="/profile" className="hover:text-[#FF6B2B]">Student Profile</Link></li>
              <li><Link to="/profile" className="hover:text-[#FF6B2B]">Saved Combos</Link></li>
              <li><Link to="/profile" className="hover:text-[#FF6B2B]">Demo Orders</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-orange-100 pt-6 text-xs text-stone-500 sm:flex-row sm:items-center">
          <div className="flex items-center gap-1.5 font-medium text-stone-600">
            <ShieldCheck className="h-4 w-4 text-[#FF6B2B]" />
            Independent competition prototype concept — not an existing official Swiggy product.
          </div>
          <p>All menu items, prices, and offers shown are simulated demo data.</p>
        </div>
      </div>
    </footer>
  );
}
