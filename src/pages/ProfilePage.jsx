import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Heart,
  MapPin,
  Receipt,
  Save,
  ShoppingBag,
  Trash2,
  User,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FOOD_ITEMS } from '../data/demoData';

export default function ProfilePage() {
  const {
    profile,
    updateProfile,
    favorites,
    removeFavoriteCombo,
    communities,
    events,
    orders,
    addToCart,
    setIsCartOpen,
  } = useApp();

  const [form, setForm] = useState(profile);
  const joinedCommunities = communities.filter((c) => c.isJoined);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile(form);
  };

  const handleReorderFavorite = (combo) => {
    const foodItem = FOOD_ITEMS.find((f) => f.id === combo.foodId);
    if (!foodItem) return;
    addToCart({
      foodItem,
      selectedOptions: combo.selectedOptions,
      unitPrice: combo.totalPrice,
      optionSummary: combo.summary,
    });
    setIsCartOpen(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      {/* Header Card */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-orange-100 bg-gradient-to-r from-[#FFF3E4] via-white to-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF6B2B] to-[#F59E0B] text-2xl font-extrabold text-white shadow-md">
            {profile.fullName.charAt(0)}
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#E85517]">
              Student Profile · Campus Bites
            </span>
            <h1 className="font-['Fraunces'] text-2xl font-bold text-stone-900 sm:text-3xl">
              {profile.fullName}
            </h1>
            <p className="text-sm text-stone-600">
              {profile.campus} · {profile.hostel} · {profile.year}
            </p>
          </div>
        </div>
        <div className="flex gap-3 text-center">
          <div className="rounded-2xl bg-white px-4 py-2 border border-orange-100">
            <p className="text-lg font-extrabold text-stone-900">{favorites.length}</p>
            <p className="text-[11px] font-semibold text-stone-500">Saved Combos</p>
          </div>
          <div className="rounded-2xl bg-white px-4 py-2 border border-orange-100">
            <p className="text-lg font-extrabold text-stone-900">{joinedCommunities.length}</p>
            <p className="text-[11px] font-semibold text-stone-500">Circles</p>
          </div>
          <div className="rounded-2xl bg-white px-4 py-2 border border-orange-100">
            <p className="text-lg font-extrabold text-stone-900">{orders.length}</p>
            <p className="text-[11px] font-semibold text-stone-500">Demo Orders</p>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Saved Preferences Form + Joined Circles */}
        <div className="lg:col-span-5 space-y-6">
          <form
            onSubmit={handleSaveProfile}
            className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xs space-y-4"
          >
            <h2 className="flex items-center gap-2 text-base font-bold text-stone-900">
              <User className="h-4 w-4 text-[#FF6B2B]" />
              Saved Student Preferences
            </h2>
            <div>
              <label className="text-xs font-bold text-stone-600">Full Name</label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-stone-600">Campus</label>
                <input
                  type="text"
                  value={form.campus}
                  onChange={(e) => setForm({ ...form, campus: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-600">Hostel / Wing</label>
                <input
                  type="text"
                  value={form.hostel}
                  onChange={(e) => setForm({ ...form, hostel: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-stone-600">Diet Preference</label>
                <select
                  value={form.dietPreference}
                  onChange={(e) => setForm({ ...form, dietPreference: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                >
                  <option value="veg">Vegetarian</option>
                  <option value="non-veg">Non-Vegetarian</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-stone-600">Default Spice Level</label>
                <select
                  value={form.spicePreference}
                  onChange={(e) => setForm({ ...form, spicePreference: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                >
                  <option value="mild">Mild</option>
                  <option value="medium">Medium</option>
                  <option value="spicy">Spicy</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-2xl bg-stone-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-stone-800 cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              Save Preferences
            </button>
          </form>

          {/* Joined Communities */}
          <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-bold text-stone-900">
                <Users className="h-4 w-4 text-[#FF6B2B]" />
                Joined Food Circles
              </h2>
              <Link to="/circles" className="text-xs font-bold text-[#E85517] hover:underline">
                Explore All
              </Link>
            </div>
            {joinedCommunities.length === 0 ? (
              <p className="text-sm text-stone-500">You haven't joined any Food Circles yet.</p>
            ) : (
              <div className="space-y-2">
                {joinedCommunities.map((c) => (
                  <Link
                    key={c.id}
                    to="/circles"
                    className="flex items-center justify-between rounded-2xl border border-stone-100 bg-[#FFFBF5] px-3.5 py-2.5 hover:border-orange-200"
                  >
                    <div>
                      <p className="text-sm font-bold text-stone-900">{c.name}</p>
                      <p className="text-xs text-stone-500">{c.memberCount} members</p>
                    </div>
                    <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold text-[#E85517]">
                      {c.category}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Favorites, Upcoming Events, Demo Orders */}
        <div className="lg:col-span-7 space-y-6">
          {/* Favourite Combos */}
          <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-bold text-stone-900">
                <Heart className="h-4 w-4 text-[#FF6B2B]" />
                Favourite Food Combinations
              </h2>
              <Link to="/taste-studio" className="text-xs font-bold text-[#E85517] hover:underline">
                + Create New
              </Link>
            </div>
            {favorites.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-orange-200 p-6 text-center text-sm text-stone-500">
                No saved combinations yet. Customize a dish in Taste Studio and click{' '}
                <strong>Save Combo</strong>!
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {favorites.map((combo) => (
                  <div
                    key={combo.id}
                    className="flex flex-col justify-between rounded-2xl border border-stone-100 bg-[#FFFBF5] p-3.5"
                  >
                    <div className="flex gap-3">
                      <img
                        src={combo.image}
                        alt={combo.name}
                        className="h-14 w-14 rounded-xl object-cover shrink-0"
                      />
                      <div>
                        <h3 className="text-sm font-bold text-stone-900 leading-snug">
                          {combo.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-stone-500 line-clamp-2">{combo.summary}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-orange-100 pt-2.5">
                      <span className="text-sm font-extrabold text-stone-900">
                        ₹{combo.totalPrice}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => removeFavoriteCombo(combo.id)}
                          className="text-stone-400 hover:text-rose-500 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleReorderFavorite(combo)}
                          className="inline-flex items-center gap-1 rounded-xl bg-[#FF6B2B] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#E85517] cursor-pointer"
                        >
                          <ShoppingBag className="h-3 w-3" /> Add
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upcoming Events */}
          <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-bold text-stone-900">
                <Calendar className="h-4 w-4 text-[#FF6B2B]" />
                Upcoming Campus Events
              </h2>
              <Link to="/celebrations" className="text-xs font-bold text-[#E85517] hover:underline">
                Manage Events
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {events.slice(0, 4).map((evt) => (
                <div
                  key={evt.id}
                  className="rounded-2xl border border-stone-100 bg-[#FFFBF5] p-3.5"
                >
                  <span className="text-[10px] font-bold uppercase text-[#E85517]">
                    {evt.eventType}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-stone-900">{evt.title}</h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-stone-500">
                    <MapPin className="h-3 w-3" /> {evt.location} · {evt.date}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Previous Demo Orders */}
          <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xs space-y-3">
            <h2 className="flex items-center gap-2 text-base font-bold text-stone-900">
              <Receipt className="h-4 w-4 text-[#FF6B2B]" />
              Previous Demo Orders
            </h2>
            <div className="space-y-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl border border-stone-100 bg-[#FFFBF5] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-sm font-extrabold text-stone-900">{order.id}</span>
                      <span className="ml-2 text-xs text-stone-500">{order.createdAt}</span>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                      {order.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#E85517]">{order.orderType}</p>
                  <ul className="mt-2 space-y-1 text-xs text-stone-600">
                    {order.items.map((item, idx) => (
                      <li key={idx}>
                        {item.qty}× {item.name} ({item.summary})
                      </li>
                    ))}
                  </ul>
                  <div className="mt-2.5 flex items-center justify-between border-t border-orange-100 pt-2 text-xs font-bold text-stone-900">
                    <span>
                      {order.couponCode ? `Coupon: ${order.couponCode} (-₹${order.discount})` : 'No coupon'}
                    </span>
                    <span>Total: ₹{order.total}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
