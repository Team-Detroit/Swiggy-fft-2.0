import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Flame,
  Menu,
  ShoppingBag,
  Sparkles,
  Tag,
  User,
  Users,
  UtensilsCrossed,
  PartyPopper,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_LINKS = [
  { to: '/taste-studio', label: 'Taste Studio', icon: UtensilsCrossed },
  { to: '/circles', label: 'Food Circles', icon: Users },
  { to: '/celebrations', label: 'Celebrations', icon: PartyPopper },
  { to: '/planner', label: 'Smart Planner', icon: Sparkles },
  { to: '/offers', label: 'Offers', icon: Tag },
];

export default function Navbar() {
  const { cartCount, setIsCartOpen, profile, groupOrderSession } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-orange-100/80 bg-[#FFFBF5]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF6B2B] to-[#F59E0B] text-white shadow-md shadow-orange-500/25 transition-transform duration-200 group-hover:scale-105">
            <Flame className="h-5 w-5 fill-white/20" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="font-['Fraunces'] text-xl font-bold tracking-tight text-stone-900">
                cravely
              </span>
              <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E85517]">
                Campus Bites
              </span>
            </div>
            <p className="hidden text-[11px] font-medium text-stone-500 sm:block">
              Your Taste. Your Tribe. Your Moments.
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-[#FF6B2B] text-white shadow-sm shadow-orange-500/25'
                    : 'text-stone-700 hover:bg-orange-50 hover:text-[#E85517]'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {groupOrderSession && (
            <span className="hidden items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 xl:inline-flex">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Group Order Active
            </span>
          )}

          <Link
            to="/profile"
            className="hidden items-center gap-2 rounded-full border border-orange-200/80 bg-white px-3 py-1.5 text-sm font-semibold text-stone-800 shadow-xs transition hover:border-orange-300 hover:bg-orange-50/50 sm:flex"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-xs font-bold text-[#E85517]">
              {profile.fullName.charAt(0)}
            </div>
            <span className="max-w-[90px] truncate">{profile.fullName.split(' ')[0]}</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open cart"
            className="relative flex items-center gap-2 rounded-full bg-stone-900 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-stone-800 active:scale-95 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-orange-400" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF6B2B] px-1.5 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-200 bg-white text-stone-700 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-orange-100 bg-white px-4 py-4 shadow-lg lg:hidden animate-fade-slide-up">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    isActive
                      ? 'bg-[#FF6B2B] text-white'
                      : 'text-stone-700 hover:bg-orange-50'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
            <NavLink
              to="/profile"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                  isActive ? 'bg-[#FF6B2B] text-white' : 'text-stone-700 hover:bg-orange-50'
                }`
              }
            >
              <User className="h-4 w-4" />
              Profile ({profile.fullName.split(' ')[0]})
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
