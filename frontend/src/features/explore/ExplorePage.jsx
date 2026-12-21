import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Compass, Search, ShoppingBag, Star, UserCheck, UserPlus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FOOD_ITEMS, RESTAURANTS } from '../../data/foodCatalogData';
import { DietBadge } from '../../components/DietBadge';
import AvatarDisplay from '../avatar/AvatarDisplay';

const TABS = ['All', 'People', 'Communities', 'Food', 'Events'];

export default function ExplorePage() {
  const {
    globalSearch,
    setGlobalSearch,
    students,
    connectedIds,
    toggleConnectStudent,
    communities,
    toggleJoinCommunity,
    events,
    updateRsvp,
    addToCart,
  } = useApp();

  const [tab, setTab] = useState('All');
  const q = globalSearch.trim().toLowerCase();

  const matchedStudents = useMemo(
    () =>
      students.filter(
        (s) =>
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.interests.some((i) => i.toLowerCase().includes(q))
      ),
    [students, q]
  );

  const matchedCommunities = useMemo(
    () =>
      communities.filter(
        (c) => !q || c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)
      ),
    [communities, q]
  );

  const matchedFood = useMemo(
    () =>
      FOOD_ITEMS.filter(
        (f) => !q || f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q)
      ),
    [q]
  );

  const matchedEvents = useMemo(
    () =>
      events.filter(
        (e) => !q || e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q)
      ),
    [events, q]
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xs space-y-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#E85517]">
            <Compass className="h-3.5 w-3.5" /> Explore Campus
          </span>
          <h1 className="mt-2 font-['Fraunces'] text-3xl font-bold text-stone-900">
            Discover People, Tribes & Cravings
          </h1>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute top-2.5 left-3.5 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Universal search across students, communities, dishes & events..."
              className="w-full rounded-full border border-stone-200 bg-[#FFF8F0] py-2 pr-4 pl-10 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                  tab === t ? 'bg-[#FF6B2B] text-white' : 'bg-orange-50 text-stone-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* People */}
      {(tab === 'All' || tab === 'People') && (
        <section className="space-y-3">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-stone-500">
            People on Campus ({matchedStudents.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {matchedStudents.slice(0, tab === 'All' ? 6 : 20).map((s) => {
              const connected = connectedIds.includes(s.id);
              return (
                <div
                  key={s.id}
                  className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <AvatarDisplay
                        avatar={s.avatar}
                        seed={s.id}
                        name={s.name}
                        size={48}
                        online={s.online}
                      />
                      <div>
                        <h3 className="text-sm font-bold text-stone-900">{s.name}</h3>
                        <p className="text-[11px] text-stone-500">{s.college}</p>
                        <p className="text-[11px] font-bold text-[#E85517]">{s.status}</p>
                      </div>
                    </div>
                    <p className="mt-2.5 text-xs text-stone-600 line-clamp-2">{s.bio}</p>
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {s.interests.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-[#E85517]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleConnectStudent(s.id)}
                    className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold cursor-pointer ${
                      connected
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-[#1E1B18] text-white hover:bg-[#FF6B2B]'
                    }`}
                  >
                    {connected ? (
                      <>
                        <UserCheck className="h-3.5 w-3.5" /> Connected
                      </>
                    ) : (
                      <>
                        <UserPlus className="h-3.5 w-3.5" /> Connect
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Communities */}
      {(tab === 'All' || tab === 'Communities') && (
        <section className="space-y-3">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-stone-500">
            Communities ({matchedCommunities.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {matchedCommunities.slice(0, tab === 'All' ? 3 : 12).map((c) => (
              <div
                key={c.id}
                className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{c.icon}</span>
                    <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold text-[#E85517]">
                      {c.memberCount} members
                    </span>
                  </div>
                  <Link
                    to={`/app/communities/${c.id}`}
                    className="mt-2 block text-base font-bold text-stone-900 hover:text-[#FF6B2B]"
                  >
                    {c.name}
                  </Link>
                  <p className="mt-1 text-xs text-stone-600 line-clamp-2">{c.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleJoinCommunity(c.id)}
                  className={`mt-4 w-full rounded-xl py-2 text-xs font-bold cursor-pointer ${
                    c.isJoined ? 'bg-emerald-50 text-emerald-700' : 'bg-[#FF6B2B] text-white'
                  }`}
                >
                  {c.isJoined ? 'Joined ✓' : 'Join Community'}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Food & Restaurants */}
      {(tab === 'All' || tab === 'Food') && (
        <section className="space-y-3">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-stone-500">
            Popular Dishes & Budget Picks ({matchedFood.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {matchedFood.slice(0, tab === 'All' ? 6 : 30).map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-xs flex flex-col justify-between"
              >
                <img src={item.image} alt={item.name} className="h-36 w-full object-cover" />
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <DietBadge diet={item.diet} />
                    <span className="flex items-center gap-1 text-xs font-bold text-stone-700">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {item.rating}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-stone-900">{item.name}</h3>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-base font-extrabold text-stone-900">₹{item.price}</span>
                    <button
                      type="button"
                      onClick={() => addToCart({ foodItem: item })}
                      className="inline-flex items-center gap-1 rounded-xl bg-stone-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-[#FF6B2B] cursor-pointer"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" /> Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {tab === 'Food' && (
            <div className="pt-2">
              <p className="text-xs font-bold uppercase text-stone-400 mb-2">
                Featured Kitchens ({RESTAURANTS.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {RESTAURANTS.map((r) => (
                  <Link
                    key={r.id}
                    to="/app/food"
                    className="rounded-full border border-orange-100 bg-white px-3.5 py-1.5 text-xs font-bold text-stone-800 hover:border-[#FF6B2B]"
                  >
                    {r.name} · ★ {r.rating}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Events */}
      {(tab === 'All' || tab === 'Events') && (
        <section className="space-y-3">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-stone-500">
            Upcoming Events ({matchedEvents.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {matchedEvents.slice(0, tab === 'All' ? 4 : 12).map((evt) => (
              <div
                key={evt.id}
                className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs flex items-center justify-between gap-3"
              >
                <div>
                  <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold text-[#E85517]">
                    {evt.eventType}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold text-stone-900">{evt.title}</h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-stone-500">
                    <Calendar className="h-3.5 w-3.5" /> {evt.date} · {evt.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => updateRsvp(evt.id, evt.rsvpStatus === 'going' ? 'none' : 'going')}
                  className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
                    evt.rsvpStatus === 'going'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#FF6B2B] text-white'
                  }`}
                >
                  {evt.rsvpStatus === 'going' ? 'Going ✓' : 'RSVP'}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
