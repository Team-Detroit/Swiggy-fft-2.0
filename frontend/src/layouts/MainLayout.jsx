import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  Calendar,
  Compass,
  Home,
  MapPin,
  Search,
  ShoppingBag,
  Sparkles,
  Tag,
  User,
  Users,
  UtensilsCrossed,
  ChevronDown,
  Check,
  UserPlus,
  LogOut,
  LogIn,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { CAMPUSES } from '../data/campusMapData';
import { FOOD_ITEMS } from '../data/foodCatalogData';
import CravelyLogo from '../components/branding/CravelyLogo';
import AvatarDisplay from '../features/avatar/AvatarDisplay';

const LEFT_NAV = [
  { to: '/app', label: 'Home', icon: Home },
  { to: '/app/cravemap', label: 'CraveMap', icon: MapPin, badge: 'Live' },
  { to: '/app/communities', label: 'Communities', icon: Users },
  { to: '/app/explore', label: 'Explore', icon: Compass },
  { to: '/app/events', label: 'Events', icon: Calendar },
  { to: '/app/food', label: 'Food', icon: UtensilsCrossed },
  { to: '/app/offers', label: 'Offers', icon: Tag },
  { to: '/app/profile', label: 'Profile', icon: User },
];

const MOBILE_NAV = [
  { to: '/app', label: 'Home', icon: Home },
  { to: '/app/cravemap', label: 'CraveMap', icon: MapPin },
  { to: '/app/communities', label: 'Tribes', icon: Users },
  { to: '/app/food', label: 'Food', icon: UtensilsCrossed },
  { to: '/app/profile', label: 'Profile', icon: User },
];

export default function MainLayout({ children }) {
  const navigate = useNavigate();
  const { isAuthenticated, profile: authProfile, signOut } = useAuth();
  const isStaff = !import.meta.env.VITE_API_URL || (authProfile && ['staff', 'admin'].includes(authProfile.role));
  const {
    selectedCampus,
    setSelectedCampus,
    currentUser,
    cartCount,
    setIsCartOpen,
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    globalSearch,
    setGlobalSearch,
    communities,
    toggleJoinCommunity,
    students,
    connectedIds,
    toggleConnectStudent,
    events,
  } = useApp();

  const [notifOpen, setNotifOpen] = useState(false);
  const [campusOpen, setCampusOpen] = useState(false);

  const trendingCommunities = communities.filter((c) => c.trending).slice(0, 3);
  const suggestedPeople = students.filter((s) => !connectedIds.includes(s.id)).slice(0, 3);
  const upcomingEvents = events.slice(0, 2);
  const trendingFood = FOOD_ITEMS.filter((f) => f.trending).slice(0, 3);

  const handleGlobalSearchSubmit = (e) => {
    e.preventDefault();
    if (globalSearch.trim()) {
      navigate('/app/explore');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0] text-[#1E1B18] flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-orange-100/90 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Logo + Campus Selector */}
          <div className="flex items-center gap-3">
            <Link to="/app" className="flex items-center group shrink-0">
              <CravelyLogo size={36} showWordmark showTagline />
            </Link>

            {/* Campus Selector */}
            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setCampusOpen((v) => !v)}
                className="flex items-center gap-1.5 rounded-full border border-orange-200/80 bg-[#FFF8F0] px-3 py-1.5 text-xs font-bold text-stone-700 hover:border-[#FF6B2B] cursor-pointer"
              >
                <MapPin className="h-3.5 w-3.5 text-[#FF6B2B]" />
                <span>{selectedCampus.short}</span>
                <ChevronDown className="h-3.5 w-3.5 text-stone-400" />
              </button>
              {campusOpen && (
                <div className="absolute left-0 mt-2 w-60 rounded-2xl border border-orange-100 bg-white p-1.5 shadow-xl z-50">
                  {CAMPUSES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setSelectedCampus(c);
                        setCampusOpen(false);
                      }}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold hover:bg-orange-50 cursor-pointer"
                    >
                      <span>{c.name}</span>
                      {selectedCampus.id === c.id && <Check className="h-3.5 w-3.5 text-[#FF6B2B]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Global Search */}
          <form onSubmit={handleGlobalSearchSubmit} className="hidden flex-1 max-w-md sm:block">
            <div className="relative">
              <Search className="absolute top-2.5 left-3.5 h-4 w-4 text-stone-400" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search students, communities, food or events..."
                className="w-full rounded-full border border-orange-100 bg-[#FFF8F0] py-2 pr-4 pl-10 text-xs font-medium outline-none transition focus:border-[#FF6B2B] focus:bg-white"
              />
            </div>
          </form>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
            <Link
              to="/app/planner"
              className="hidden items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#E85517] hover:bg-orange-100 lg:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Group Planner
            </Link>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                aria-label="Notifications"
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-orange-100 bg-[#FFF8F0] text-stone-700 hover:border-orange-300 cursor-pointer"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF5A5F] px-1 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-3xl border border-orange-100 bg-white p-3 shadow-2xl z-50">
                  <div className="flex items-center justify-between border-b border-stone-100 pb-2 px-1">
                    <span className="text-xs font-bold text-stone-900">Notifications</span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-bold text-[#FF6B2B] hover:underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="mt-2 max-h-72 space-y-1.5 overflow-y-auto">
                    {notifications.map((n) => (
                      <Link
                        key={n.id}
                        to={n.link}
                        onClick={() => {
                          markNotificationRead(n.id);
                          setNotifOpen(false);
                        }}
                        className={`block rounded-2xl p-2.5 text-xs transition ${
                          n.read ? 'bg-white hover:bg-stone-50' : 'bg-orange-50/70 hover:bg-orange-100/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-stone-900">{n.title}</span>
                          <span className="text-[10px] text-stone-400 shrink-0">{n.time}</span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-stone-600">{n.description}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Cart */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open Cart"
              className="relative flex items-center gap-1.5 rounded-full bg-[#1E1B18] px-3 py-1.5 text-xs font-bold text-white hover:bg-stone-800 cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#FBBF24]" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF6B2B] px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Auth Controls */}
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Link to="/app/profile" className="shrink-0">
                  <AvatarDisplay
                    avatar={currentUser.avatar}
                    seed={currentUser.id}
                    name={currentUser.name}
                    size={36}
                    online
                  />
                </Link>
                <button
                  type="button"
                  onClick={async () => {
                    await signOut();
                    navigate('/login');
                  }}
                  title="Sign out"
                  aria-label="Sign out"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-orange-100 bg-[#FFF8F0] text-stone-600 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-white px-3 py-1.5 text-xs font-bold text-stone-800 hover:bg-orange-50"
                >
                  <LogIn className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  <span className="hidden sm:inline">Sign In</span>
                </Link>
                <Link
                  to="/signup"
                  className="hidden sm:inline-flex items-center rounded-full bg-[#FF6B2B] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#E85517]"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 3-Column App Shell */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-6 px-3 py-5 sm:px-6 pb-24 lg:pb-8">
        {/* Left Sidebar */}
        <aside className="hidden w-56 shrink-0 lg:block">
          <div className="sticky top-20 space-y-4">
            <nav className="rounded-3xl border border-orange-100 bg-white p-2.5 shadow-xs space-y-1">
              {LEFT_NAV.map(({ to, label, icon: Icon, badge }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/app'}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-bold transition ${
                      isActive
                        ? 'bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] text-white shadow-sm shadow-orange-500/25'
                        : 'text-stone-700 hover:bg-orange-50 hover:text-[#E85517]'
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    {label}
                  </span>
                  {badge && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">
                      {badge}
                    </span>
                  )}
                </NavLink>
              ))}
              {isStaff && (
                <NavLink
                  to="/app/staff/pickup"
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-bold transition ${
                      isActive
                        ? 'bg-[#1E1B18] text-white'
                        : 'text-stone-700 hover:bg-orange-50 hover:text-[#E85517]'
                    }`
                  }
                >
                  <span>Staff Pickup Counter</span>
                </NavLink>
              )}
            </nav>

            <div className="rounded-3xl border border-orange-100 bg-gradient-to-br from-[#FF6B2B] to-[#FF5A5F] p-4 text-white shadow-md">
              <p className="text-[11px] font-bold uppercase tracking-wider text-orange-100">
                Smart Group Planner
              </p>
              <p className="mt-1 text-sm font-bold leading-snug">
                Planning a hostel feast or department party?
              </p>
              <Link
                to="/app/planner"
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-[#E85517] hover:bg-orange-50"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Launch Planner
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1">{children}</main>

        {/* Right Sidebar */}
        <aside className="hidden w-76 shrink-0 xl:block">
          <div className="sticky top-20 space-y-5">
            {/* Trending Communities */}
            <div className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
                  Trending Communities
                </h3>
                <Link to="/app/communities" className="text-xs font-bold text-[#FF6B2B] hover:underline">
                  See all
                </Link>
              </div>
              <div className="mt-3 space-y-2.5">
                {trendingCommunities.map((c) => (
                  <div key={c.id} className="flex items-center justify-between gap-2">
                    <Link to={`/app/communities/${c.id}`} className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-base">
                        {c.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-stone-900 hover:text-[#FF6B2B]">
                          {c.name}
                        </p>
                        <p className="text-[11px] text-stone-500">{c.memberCount} members</p>
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleJoinCommunity(c.id)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                        c.isJoined
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-stone-900 text-white hover:bg-[#FF6B2B]'
                      }`}
                    >
                      {c.isJoined ? 'Joined' : 'Join'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggested People */}
            <div className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
                  Suggested Foodies
                </h3>
                <Link to="/app/explore" className="text-xs font-bold text-[#FF6B2B] hover:underline">
                  Explore
                </Link>
              </div>
              <div className="mt-3 space-y-2.5">
                {suggestedPeople.map((s) => (
                  <div key={s.id} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <AvatarDisplay
                        avatar={s.avatar}
                        seed={s.id}
                        name={s.name}
                        size={36}
                        online={s.online}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-stone-900">{s.name}</p>
                        <p className="truncate text-[11px] text-stone-500">{s.interests.slice(0, 2).join(' · ')}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleConnectStudent(s.id)}
                      className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-[11px] font-bold text-[#E85517] hover:bg-orange-100 cursor-pointer"
                    >
                      <UserPlus className="h-3 w-3" />
                      Connect
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
                  Upcoming Events
                </h3>
                <Link to="/app/events" className="text-xs font-bold text-[#FF6B2B] hover:underline">
                  All
                </Link>
              </div>
              <div className="mt-3 space-y-2.5">
                {upcomingEvents.map((e) => (
                  <Link
                    key={e.id}
                    to="/app/events"
                    className="block rounded-2xl bg-[#FFF8F0] p-2.5 hover:bg-orange-50"
                  >
                    <p className="text-xs font-bold text-stone-900 line-clamp-1">{e.title}</p>
                    <p className="mt-0.5 text-[11px] text-stone-500">
                      {e.date} · {e.guestCount} guests
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Trending Food */}
            <div className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
                  Trending Food
                </h3>
                <Link to="/app/food" className="text-xs font-bold text-[#FF6B2B] hover:underline">
                  Order
                </Link>
              </div>
              <div className="mt-3 space-y-2.5">
                {trendingFood.map((f) => (
                  <Link
                    key={f.id}
                    to="/app/food"
                    className="flex items-center gap-2.5 rounded-2xl p-1 hover:bg-orange-50/70"
                  >
                    <img
                      src={f.image}
                      alt={f.name}
                      className="h-10 w-10 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-stone-900">{f.name}</p>
                      <p className="text-[11px] font-bold text-[#E85517]">₹{f.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed right-0 bottom-0 left-0 z-40 flex items-center justify-around border-t border-orange-100 bg-white/95 px-2 py-2 backdrop-blur-md lg:hidden">
        {MOBILE_NAV.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/app'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[11px] font-bold ${
                isActive ? 'text-[#FF6B2B]' : 'text-stone-500'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
