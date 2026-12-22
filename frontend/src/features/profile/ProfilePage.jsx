import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Building2, Calendar, DoorOpen, Edit3, Heart, Receipt, Save, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FOOD_ITEMS } from '../../data/foodCatalogData';
import AvatarDisplay from '../avatar/AvatarDisplay';
import AvatarCustomizer from '../avatar/AvatarCustomizer';
import { serializeAvatarConfig } from '../avatar/avatarConfig';
import NearbyRestaurantsSection from '../food/NearbyRestaurantsSection';

const PROFILE_TABS = ['Posts', 'Communities', 'Saved', 'Activity'];

export default function ProfilePage() {
  const {
    currentUser,
    updateUserProfile,
    posts,
    communities,
    savedCombos,
    events,
    orders,
    connectedIds,
    addToCart,
    setIsCartOpen,
  } = useApp();

  const [tab, setTab] = useState('Posts');
  const [editing, setEditing] = useState(false);
  const [customizingAvatar, setCustomizingAvatar] = useState(false);
  const [form, setForm] = useState({
    name: currentUser.name,
    college: currentUser.college,
    hostel: currentUser.hostel,
    bio: currentUser.bio,
    interests: currentUser.interests.join(', '),
    favoriteCuisines: currentUser.favoriteCuisines.join(', '),
  });

  const joinedCommunities = communities.filter((c) => c.isJoined);
  const myPosts = posts.filter((p) => p.authorId === currentUser.id);
  const savedPosts = posts.filter((p) => p.isSaved);
  const goingEvents = events.filter((e) => e.rsvpStatus === 'going');

  const handleSave = (e) => {
    e.preventDefault();
    updateUserProfile({
      name: form.name.trim() || currentUser.name,
      college: form.college.trim() || currentUser.college,
      hostel: form.hostel.trim() || currentUser.hostel,
      bio: form.bio.trim(),
      interests: form.interests
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      favoriteCuisines: form.favoriteCuisines
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setEditing(false);
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <AvatarDisplay
                avatar={currentUser.avatar}
                seed={currentUser.id}
                name={currentUser.name}
                size={80}
                online
              />
              <button
                type="button"
                onClick={() => setCustomizingAvatar(true)}
                title="Customize Avatar"
                className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#FF6B2B] text-white shadow-md hover:bg-[#E85517] cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
              </button>
            </div>
            <div>
              <h1 className="font-['Fraunces'] text-2xl font-bold text-stone-900">
                {currentUser.name}
              </h1>
              <p className="text-xs font-semibold text-stone-500">
                {currentUser.handle}
              </p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold text-stone-700">
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFF8F0] px-3 py-1.5 ring-1 ring-orange-100">
                  <Building2 className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  {currentUser.college}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFF8F0] px-3 py-1.5 ring-1 ring-orange-100">
                  <DoorOpen className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  {currentUser.hostel}
                </span>
              </div>
              <p className="mt-2 max-w-xl text-sm text-stone-700">{currentUser.bio}</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {currentUser.interests.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold text-[#E85517]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setCustomizingAvatar(true)}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FF6B2B] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#E85517] cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" /> Customize Avatar
            </button>
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-orange-200 bg-[#FFF8F0] px-4 py-2 text-xs font-bold text-stone-800 hover:bg-orange-100 cursor-pointer"
            >
              <Edit3 className="h-3.5 w-3.5 text-[#FF6B2B]" /> Edit Profile
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-5 grid grid-cols-4 gap-3 border-t border-stone-100 pt-4 text-center">
          <div>
            <p className="text-lg font-extrabold text-stone-900">{connectedIds.length}</p>
            <p className="text-[11px] text-stone-500">Connections</p>
          </div>
          <div>
            <p className="text-lg font-extrabold text-stone-900">{joinedCommunities.length}</p>
            <p className="text-[11px] text-stone-500">Communities</p>
          </div>
          <div>
            <p className="text-lg font-extrabold text-stone-900">{goingEvents.length}</p>
            <p className="text-[11px] text-stone-500">Events Going</p>
          </div>
          <div>
            <p className="text-lg font-extrabold text-stone-900">{savedCombos.length}</p>
            <p className="text-[11px] text-stone-500">Saved Combos</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-5 flex gap-2 border-t border-stone-100 pt-3">
          {PROFILE_TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer ${
                tab === t ? 'bg-[#1E1B18] text-white' : 'bg-orange-50 text-stone-700'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Body */}
      {tab === 'Posts' && (
        <div className="grid gap-4 sm:grid-cols-2">
          {(myPosts.length > 0 ? myPosts : posts.slice(0, 2)).map((p) => (
            <div key={p.id} className="overflow-hidden rounded-3xl border border-orange-100 bg-white">
              <img src={p.image} alt={p.caption} className="h-44 w-full object-cover" />
              <div className="p-4">
                <p className="text-xs font-bold text-[#E85517]">{p.communityName}</p>
                <p className="mt-1 text-sm text-stone-800">{p.caption}</p>
                <p className="mt-2 flex items-center gap-1 text-xs font-bold text-stone-500">
                  <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" /> {p.likes} likes
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'Communities' && (
        <div className="grid gap-4 sm:grid-cols-2">
          {joinedCommunities.map((c) => (
            <Link
              key={c.id}
              to={`/app/communities/${c.id}`}
              className="flex items-center gap-3 rounded-3xl border border-orange-100 bg-white p-4 hover:border-[#FF6B2B]"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-2xl">
                {c.icon}
              </span>
              <div>
                <h3 className="text-sm font-bold text-stone-900">{c.name}</h3>
                <p className="text-xs text-stone-500">{c.memberCount} members · {c.category}</p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {tab === 'Saved' && (
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase text-stone-400">
            <Bookmark className="h-4 w-4 text-[#FF6B2B]" /> Saved Food Combinations
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {savedCombos.map((combo) => (
              <div
                key={combo.id}
                className="flex items-center justify-between gap-3 rounded-3xl border border-orange-100 bg-white p-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={combo.image}
                    alt={combo.name}
                    className="h-14 w-14 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-stone-900">{combo.name}</h4>
                    <p className="text-xs text-stone-500 line-clamp-1">{combo.summary}</p>
                    <p className="text-xs font-extrabold text-[#E85517] mt-0.5">₹{combo.price}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const item = FOOD_ITEMS.find((f) => f.id === combo.foodId) || FOOD_ITEMS[0];
                    addToCart({ foodItem: item, unitPrice: combo.price, summary: combo.summary });
                    setIsCartOpen(true);
                  }}
                  className="rounded-xl bg-[#FF6B2B] px-3 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {savedPosts.length > 0 && (
            <>
              <h3 className="text-xs font-extrabold uppercase text-stone-400 pt-2">Saved Posts</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {savedPosts.map((p) => (
                  <div key={p.id} className="rounded-3xl border border-orange-100 bg-white p-4">
                    <p className="text-xs font-bold text-stone-900">{p.authorName}</p>
                    <p className="mt-1 text-xs text-stone-600">{p.caption}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {tab === 'Activity' && (
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl border border-orange-100 bg-white p-5 space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-stone-900">
              <Calendar className="h-4 w-4 text-[#FF6B2B]" /> Events Attending ({goingEvents.length})
            </h3>
            {goingEvents.map((e) => (
              <div key={e.id} className="rounded-2xl bg-[#FFF8F0] p-3 text-xs">
                <p className="font-bold text-stone-900">{e.title}</p>
                <p className="text-stone-500">
                  {e.date} · {e.location}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-orange-100 bg-white p-5 space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-stone-900">
              <Receipt className="h-4 w-4 text-[#FF6B2B]" /> Order Summaries ({orders.length})
            </h3>
            {orders.map((o) => (
              <div key={o.id} className="rounded-2xl bg-[#FFF8F0] p-3 text-xs space-y-2">
                <div className="flex justify-between font-bold">
                  <span>{o.id}</span>
                  <span className="text-[#E85517]">₹{o.total}</span>
                </div>
                <p className="text-stone-500">
                  {o.type} · {o.date}
                </p>
                <div className="flex gap-2">
                  <Link
                    to={`/app/orders/${o.id}/pay`}
                    className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#E85517] ring-1 ring-orange-200 hover:bg-orange-50"
                  >
                    Payment
                  </Link>
                  <Link
                    to={`/app/orders/${o.id}/pickup`}
                    className="rounded-lg bg-[#1E1B18] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#FF6B2B]"
                  >
                    Pickup OTP
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Nearby Restaurants Around Institution */}
      <NearbyRestaurantsSection limit={6} />

      {/* Avatar Customizer Modal */}
      {customizingAvatar && (
        <AvatarCustomizer
          initialAvatar={currentUser.avatar}
          seed={currentUser.id}
          onClose={() => setCustomizingAvatar(false)}
          onSave={(config) => {
            updateUserProfile({
              avatar: config,
              avatar_url: serializeAvatarConfig(config),
            });
            setCustomizingAvatar(false);
          }}
        />
      )}

      {/* Edit Profile Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-['Fraunces'] text-xl font-bold text-stone-900">Edit Profile</h2>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-stone-700">Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Institution</label>
                <input
                  type="text"
                  value={form.college}
                  onChange={(e) => setForm({ ...form, college: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Hostel &amp; Room Number</label>
                <input
                  type="text"
                  value={form.hostel}
                  onChange={(e) => setForm({ ...form, hostel: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Bio</label>
                <textarea
                  rows={2}
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Food Interests</label>
                <input
                  type="text"
                  value={form.interests}
                  onChange={(e) => setForm({ ...form, interests: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl bg-[#FF6B2B] py-3 text-sm font-bold text-white cursor-pointer"
              >
                <Save className="h-4 w-4" /> Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
