import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Flame, Plus, Search, Users, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CAMPUS_LOCATIONS } from '../../data/campusMapData';

const CATEGORIES = [
  'All',
  'Joined',
  'Trending',
  'Comfort Food',
  'Spice & Heat',
  'Budget Hacks',
  'Dietary & Fresh',
  'Sweet Cravings',
  'Late Night',
  'Coffee & Chill',
  'Campus Life',
  'Global Flavours',
];

export default function CommunitiesPage() {
  const navigate = useNavigate();
  const { communities, toggleJoinCommunity, createCommunity, showToast } = useApp();

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [showCreate, setShowCreate] = useState(false);

  const [form, setForm] = useState({
    name: '',
    description: '',
    coverImage: '',
    category: 'Comfort Food',
    rules: 'Be respectful and share honest campus food reviews.',
    visibility: 'Public',
    campusLocation: CAMPUS_LOCATIONS[0].name,
    interests: 'Pizza, Late Night, Group Orders',
    icon: '🍽️',
  });

  const filtered = useMemo(() => {
    return communities.filter((c) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.interests.some((i) => i.toLowerCase().includes(q));
      const matchesCat =
        activeCategory === 'All'
          ? true
          : activeCategory === 'Joined'
          ? c.isJoined
          : activeCategory === 'Trending'
          ? c.trending
          : c.category === activeCategory;
      return matchesSearch && matchesCat;
    });
  }, [communities, search, activeCategory]);

  const handleCreate = (e) => {
    e.preventDefault();
    if (form.name.trim().length < 3 || form.description.trim().length < 8) {
      showToast('Please enter a community name (3+ chars) and description.', 'error');
      return;
    }
    const created = createCommunity(form);
    setShowCreate(false);
    navigate(`/app/communities/${created.id}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-orange-100 bg-white p-6 shadow-xs">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#E85517]">
            <Users className="h-3.5 w-3.5" /> Communities · The Heart of Cravely
          </span>
          <h1 className="mt-2 font-['Fraunces'] text-3xl font-bold text-stone-900">
            Campus Food Communities
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Discover your food tribes, join Discord-style rooms, and organize campus food meetups.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowCreate(true)}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/20 hover:brightness-105 cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Create Community
        </button>
      </div>

      {/* Search & Filter */}
      <div className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs space-y-3">
        <div className="relative">
          <Search className="absolute top-2.5 left-3.5 h-4 w-4 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search communities by name, food interest or vibe..."
            className="w-full rounded-full border border-stone-200 bg-[#FFF8F0] py-2 pr-4 pl-10 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#FF6B2B] text-white'
                  : 'bg-orange-50 text-stone-700 hover:bg-orange-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Community Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-orange-200 bg-white p-12 text-center">
          <p className="font-bold text-stone-900">No communities match your filter</p>
          <p className="mt-1 text-sm text-stone-500">Try another category or start your own!</p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {filtered.map((c) => (
            <div
              key={c.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-xs transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Link to={`/app/communities/${c.id}`} className="relative h-36 overflow-hidden block">
                <img
                  src={c.coverImage}
                  alt={c.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-transparent to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-stone-900">
                    {c.category}
                  </span>
                  {c.trending && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FF6B2B] px-2.5 py-0.5 text-[10px] font-bold text-white">
                      <Flame className="h-3 w-3" /> Trending
                    </span>
                  )}
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-2.5 text-white">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/95 text-xl shadow-md">
                    {c.icon}
                  </span>
                  <div>
                    <h2 className="text-base font-bold leading-tight">{c.name}</h2>
                    <p className="text-[11px] text-orange-100">
                      {c.memberCount} members · {c.activityLevel} Activity
                    </p>
                  </div>
                </div>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-4">
                <p className="text-xs leading-relaxed text-stone-600 line-clamp-2">{c.description}</p>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <Link
                    to={`/app/communities/${c.id}`}
                    className="rounded-xl bg-orange-50 px-3.5 py-2 text-xs font-bold text-[#E85517] hover:bg-orange-100"
                  >
                    Open Space →
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleJoinCommunity(c.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
                      c.isJoined
                        ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                        : 'bg-[#1E1B18] text-white hover:bg-[#FF6B2B]'
                    }`}
                  >
                    {c.isJoined ? 'Joined ✓' : 'Join Community'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Community Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-['Fraunces'] text-xl font-bold text-stone-900">
                Create Campus Food Community
              </h2>
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="space-y-3">
              <div className="grid grid-cols-4 gap-3">
                <div className="col-span-3">
                  <label className="text-xs font-bold text-stone-700">Community Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Hostel 4 Ramen Club"
                    className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-stone-700">Icon</label>
                  <input
                    type="text"
                    value={form.icon}
                    onChange={(e) => setForm({ ...form, icon: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-center text-sm outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="What brings your food tribe together?"
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-stone-700">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                  >
                    <option>Comfort Food</option>
                    <option>Spice & Heat</option>
                    <option>Budget Hacks</option>
                    <option>Dietary & Fresh</option>
                    <option>Sweet Cravings</option>
                    <option>Late Night</option>
                    <option>Coffee & Chill</option>
                    <option>Campus Life</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-stone-700">Visibility</label>
                  <select
                    value={form.visibility}
                    onChange={(e) => setForm({ ...form, visibility: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                  >
                    <option>Public</option>
                    <option>Private</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Campus Location</label>
                <select
                  value={form.campusLocation}
                  onChange={(e) => setForm({ ...form, campusLocation: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                >
                  {CAMPUS_LOCATIONS.map((l) => (
                    <option key={l.id}>{l.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Interests (comma-separated)</label>
                <input
                  type="text"
                  value={form.interests}
                  onChange={(e) => setForm({ ...form, interests: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Community Rules</label>
                <textarea
                  rows={2}
                  value={form.rules}
                  onChange={(e) => setForm({ ...form, rules: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-2xl bg-[#FF6B2B] py-3 text-sm font-bold text-white hover:bg-[#E85517] cursor-pointer"
              >
                Launch Community
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
