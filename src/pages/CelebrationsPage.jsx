import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  PackageCheck,
  PartyPopper,
  Plus,
  ShoppingBag,
  Sparkles,
  UserPlus,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CELEBRATION_PACKAGES, FOOD_ITEMS } from '../data/demoData';
import { DietBadge, SpiceBadge } from '../components/DietBadge';

const EVENT_TYPES = ['Birthday Party', 'Hostel Gathering', 'Department Event', 'Club Meetup'];

export default function CelebrationsPage() {
  const navigate = useNavigate();
  const { events, createEvent, addGuestToEvent, addToCart, initiateGroupOrder } = useApp();

  const [selectedEventId, setSelectedEventId] = useState(() => events[0]?.id || null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const [eventForm, setEventForm] = useState({
    title: '',
    eventType: 'Birthday Party',
    date: '2026-12-31',
    location: '',
    guestCount: 10,
    budgetPerPerson: 220,
  });
  const [formError, setFormError] = useState('');

  const [guestForm, setGuestForm] = useState({
    name: '',
    diet: 'veg',
    spice: 'medium',
    note: '',
  });
  const [guestError, setGuestError] = useState('');

  const activeEvent = events.find((e) => e.id === selectedEventId) || events[0] || null;

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (eventForm.title.trim().length < 3 || eventForm.location.trim().length < 3) {
      setFormError('Please provide an event title and campus location.');
      return;
    }
    if (Number(eventForm.guestCount) < 2 || Number(eventForm.budgetPerPerson) < 100) {
      setFormError('Guest count must be at least 2 and per-person budget at least ₹100.');
      return;
    }
    const created = createEvent({
      ...eventForm,
      guestCount: Number(eventForm.guestCount),
      budgetPerPerson: Number(eventForm.budgetPerPerson),
    });
    setSelectedEventId(created.id);
    setShowCreateForm(false);
    setFormError('');
    setEventForm({
      title: '',
      eventType: 'Birthday Party',
      date: '2026-12-31',
      location: '',
      guestCount: 10,
      budgetPerPerson: 220,
    });
  };

  const handleInviteGuest = (e) => {
    e.preventDefault();
    if (!activeEvent) return;
    if (!guestForm.name.trim()) {
      setGuestError('Enter the guest name to record their preferences.');
      return;
    }
    addGuestToEvent(activeEvent.id, guestForm);
    setGuestForm({ name: '', diet: 'veg', spice: 'medium', note: '' });
    setGuestError('');
  };

  const suitablePackages = useMemo(() => {
    if (!activeEvent) return CELEBRATION_PACKAGES;
    return CELEBRATION_PACKAGES.map((pkg) => {
      const withinBudget = pkg.pricePerPerson <= activeEvent.budgetPerPerson + 30;
      const fitsSize =
        activeEvent.guestCount >= pkg.minGuests - 2 &&
        activeEvent.guestCount <= pkg.maxGuests + 6;
      return { ...pkg, recommended: withinBudget && fitsSize };
    }).sort((a, b) => Number(b.recommended) - Number(a.recommended));
  }, [activeEvent]);

  const handleAddPackage = (pkg) => {
    initiateGroupOrder(activeEvent ? activeEvent.title : pkg.name);
    pkg.includedItems.forEach(({ foodId, qty }) => {
      const foodItem = FOOD_ITEMS.find((f) => f.id === foodId);
      if (foodItem) {
        addToCart({
          foodItem,
          unitPrice: foodItem.basePrice,
          qty,
          optionSummary: `${pkg.name} Package`,
        });
      }
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#E85517]">
            <PartyPopper className="h-3.5 w-3.5" />
            Campus Celebrations
          </span>
          <h1 className="mt-2 font-['Fraunces'] text-3xl font-bold text-stone-900 sm:text-4xl">
            Host Unforgettable Campus Moments
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Organize birthdays, hostel nights, and club meetups — collect everyone's cravings in one place.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateForm((v) => !v)}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#F59E0B] px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/20 hover:brightness-105 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          {showCreateForm ? 'Close Event Form' : 'Create Celebration'}
        </button>
      </div>

      {/* Create Event Form */}
      {showCreateForm && (
        <form
          onSubmit={handleCreateEvent}
          className="rounded-3xl border border-orange-200 bg-white p-6 shadow-lg animate-fade-slide-up space-y-4"
        >
          <h2 className="font-['Fraunces'] text-xl font-bold text-stone-900">
            New Campus Celebration
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="text-xs font-bold text-stone-700">Event Type</label>
              <select
                value={eventForm.eventType}
                onChange={(e) => setEventForm({ ...eventForm, eventType: e.target.value })}
                className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
              >
                {EVENT_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-stone-700">Event Title</label>
              <input
                type="text"
                value={eventForm.title}
                onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                placeholder="e.g. Hostel 2 Midnight Birthday"
                className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-stone-700">Date</label>
              <input
                type="date"
                value={eventForm.date}
                onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-stone-700">Campus Location</label>
              <input
                type="text"
                value={eventForm.location}
                onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                placeholder="e.g. Main Lawn / Hostel Wing C"
                className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-stone-700">Number of Guests</label>
              <input
                type="number"
                min={2}
                max={100}
                value={eventForm.guestCount}
                onChange={(e) => setEventForm({ ...eventForm, guestCount: e.target.value })}
                className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-stone-700">Budget Per Person (₹)</label>
              <input
                type="number"
                min={100}
                step={10}
                value={eventForm.budgetPerPerson}
                onChange={(e) => setEventForm({ ...eventForm, budgetPerPerson: e.target.value })}
                className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
              />
            </div>
          </div>
          {formError && <p className="text-xs font-semibold text-rose-600">{formError}</p>}
          <button
            type="submit"
            className="rounded-2xl bg-stone-900 px-6 py-2.5 text-sm font-bold text-white hover:bg-stone-800 cursor-pointer"
          >
            Save Celebration
          </button>
        </form>
      )}

      {/* Events List + Active Event Workspace */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left List */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-stone-400">
            Your Campus Events ({events.length})
          </h2>
          {events.map((evt) => {
            const active = activeEvent?.id === evt.id;
            return (
              <div
                key={evt.id}
                onClick={() => setSelectedEventId(evt.id)}
                className={`cursor-pointer rounded-3xl border bg-white p-4 transition ${
                  active
                    ? 'border-[#FF6B2B] ring-2 ring-[#FF6B2B]/20 shadow-md'
                    : 'border-orange-100 hover:border-orange-300 shadow-xs'
                }`}
              >
                <span className="inline-block rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#E85517]">
                  {evt.eventType}
                </span>
                <h3 className="mt-2 text-base font-bold text-stone-900">{evt.title}</h3>
                <div className="mt-2 space-y-1 text-xs text-stone-500">
                  <p className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#FF6B2B]" /> {evt.date}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#FF6B2B]" /> {evt.location}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-2.5 text-xs font-bold">
                  <span className="text-stone-700">{evt.guestCount} Guests</span>
                  <span className="text-[#E85517]">
                    Total Budget: ₹{evt.guestCount * evt.budgetPerPerson}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Details */}
        {activeEvent && (
          <div className="lg:col-span-8 space-y-6">
            {/* Summary Banner */}
            <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#E85517]">
                    {activeEvent.eventType}
                  </span>
                  <h2 className="mt-2 font-['Fraunces'] text-2xl font-bold text-stone-900">
                    {activeEvent.title}
                  </h2>
                  <p className="mt-1 text-sm text-stone-600">
                    {activeEvent.date} · {activeEvent.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigate('/planner', {
                      state: {
                        guests: activeEvent.guestCount,
                        budget: activeEvent.guestCount * activeEvent.budgetPerPerson,
                      },
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-stone-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-stone-800 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4 text-orange-400" />
                  Open in Smart Planner
                </button>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-4 rounded-2xl bg-[#FFFBF5] p-4 border border-orange-100">
                <div>
                  <p className="text-xs text-stone-500">Target Guests</p>
                  <p className="text-xl font-extrabold text-stone-900">{activeEvent.guestCount}</p>
                </div>
                <div>
                  <p className="text-xs text-stone-500">Per Person</p>
                  <p className="text-xl font-extrabold text-[#E85517]">
                    ₹{activeEvent.budgetPerPerson}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-stone-500">Total Event Budget</p>
                  <p className="text-xl font-extrabold text-stone-900">
                    ₹{activeEvent.guestCount * activeEvent.budgetPerPerson}
                  </p>
                </div>
              </div>
            </div>

            {/* Invite & Preferences */}
            <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-base font-bold text-stone-900">
                  <UserPlus className="h-4 w-4 text-[#FF6B2B]" />
                  Guest Invites & Food Preferences ({activeEvent.guests.length} recorded)
                </h3>
              </div>

              <form onSubmit={handleInviteGuest} className="grid gap-2.5 sm:grid-cols-12">
                <input
                  type="text"
                  value={guestForm.name}
                  onChange={(e) => setGuestForm({ ...guestForm, name: e.target.value })}
                  placeholder="Guest name"
                  className="sm:col-span-3 rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                />
                <select
                  value={guestForm.diet}
                  onChange={(e) => setGuestForm({ ...guestForm, diet: e.target.value })}
                  className="sm:col-span-2 rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                >
                  <option value="veg">Veg</option>
                  <option value="non-veg">Non-Veg</option>
                </select>
                <select
                  value={guestForm.spice}
                  onChange={(e) => setGuestForm({ ...guestForm, spice: e.target.value })}
                  className="sm:col-span-2 rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                >
                  <option value="mild">Mild</option>
                  <option value="medium">Medium</option>
                  <option value="spicy">Spicy</option>
                </select>
                <input
                  type="text"
                  value={guestForm.note}
                  onChange={(e) => setGuestForm({ ...guestForm, note: e.target.value })}
                  placeholder="Craving / allergy note"
                  className="sm:col-span-3 rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 rounded-xl bg-[#FF6B2B] px-3 py-2 text-xs font-bold text-white hover:bg-[#E85517] cursor-pointer"
                >
                  + Invite
                </button>
              </form>
              {guestError && <p className="text-xs font-semibold text-rose-600">{guestError}</p>}

              <div className="grid gap-2.5 sm:grid-cols-2">
                {activeEvent.guests.map((g) => (
                  <div
                    key={g.id}
                    className="flex items-center justify-between rounded-2xl border border-stone-100 bg-stone-50/70 px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-sm font-bold text-stone-900">{g.name}</p>
                      <p className="text-xs text-stone-500">{g.note || 'No extra notes'}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <DietBadge diet={g.diet} />
                      <SpiceBadge spiceLevel={g.spice} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Suitable Food Packages */}
            <div className="space-y-3">
              <h3 className="flex items-center gap-2 text-base font-bold text-stone-900">
                <PackageCheck className="h-4 w-4 text-[#FF6B2B]" />
                Suitable Campus Food Packages (Demo)
              </h3>
              <div className="grid gap-4 md:grid-cols-3">
                {suitablePackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`flex flex-col justify-between rounded-3xl border bg-white p-5 shadow-xs ${
                      pkg.recommended ? 'border-[#FF6B2B] ring-1 ring-[#FF6B2B]/30' : 'border-orange-100'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap gap-1.5">
                        {pkg.recommended && (
                          <span className="rounded-full bg-[#FF6B2B] px-2.5 py-0.5 text-[10px] font-bold text-white">
                            Best Match
                          </span>
                        )}
                        {pkg.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold text-[#E85517]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h4 className="mt-3 text-base font-bold text-stone-900">{pkg.name}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-stone-500">
                        {pkg.description}
                      </p>
                    </div>

                    <div className="mt-4 border-t border-stone-100 pt-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1 text-stone-500">
                          <Users className="h-3.5 w-3.5" /> {pkg.minGuests}–{pkg.maxGuests} guests
                        </span>
                        <span className="text-sm font-extrabold text-stone-900">
                          ₹{pkg.pricePerPerson}/person
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleAddPackage(pkg)}
                        className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-stone-900 py-2.5 text-xs font-bold text-white hover:bg-stone-800 cursor-pointer"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        Add Package to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
