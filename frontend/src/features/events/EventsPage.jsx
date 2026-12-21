import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MessageSquare,
  PartyPopper,
  Plus,
  Send,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CAMPUS_LOCATIONS } from '../../data/campusMapData';

const EVENT_CATEGORIES = [
  'All',
  'Birthday Party',
  'Hostel Gathering',
  'Department Celebration',
  'Club Meetup',
  'Farewell Party',
  'Food Festival',
  'Community Gathering',
];

export default function EventsPage() {
  const navigate = useNavigate();
  const {
    events,
    createEvent,
    updateRsvp,
    addEventDiscussion,
    students,
    showToast,
  } = useApp();

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedEventId, setSelectedEventId] = useState(() => events[0]?.id || null);
  const [showCreate, setShowCreate] = useState(false);
  const [discussionInput, setDiscussionInput] = useState('');
  const [inviteStudentId, setInviteStudentId] = useState(students[0]?.id || '');

  const [form, setForm] = useState({
    title: '',
    description: '',
    eventType: 'Birthday Party',
    date: '2026-12-30',
    time: '8:00 PM',
    location: CAMPUS_LOCATIONS[0].name,
    guestCount: 15,
    budgetPerPerson: 220,
    foodPreferences: 'Pizza, Biryani, Boba',
    visibility: 'Public',
  });

  const filteredEvents = events.filter(
    (e) => categoryFilter === 'All' || e.eventType === categoryFilter
  );
  const activeEvent = events.find((e) => e.id === selectedEventId) || filteredEvents[0] || null;

  const handleCreate = (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3 || form.description.trim().length < 5) {
      showToast('Please enter an event name and description.', 'error');
      return;
    }
    const loc = CAMPUS_LOCATIONS.find((l) => l.name === form.location);
    const created = createEvent({ ...form, coords: loc?.coords || [10.8279, 77.0605] });
    setSelectedEventId(created.id);
    setShowCreate(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-orange-100 bg-white p-6 shadow-xs">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#E85517]">
            <PartyPopper className="h-3.5 w-3.5" /> Campus Events & Celebrations
          </span>
          <h1 className="mt-2 font-['Fraunces'] text-3xl font-bold text-stone-900">
            Celebrate Together on Campus
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Host birthdays, department feasts, club meetups & food festivals — connected directly to the Smart Group Planner.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate(true)}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#FF5A5F] px-5 py-3 text-sm font-bold text-white shadow-md cursor-pointer"
        >
          <Plus className="h-4 w-4" /> Create Event
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-1.5">
        {EVENT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
              categoryFilter === cat
                ? 'bg-[#1E1B18] text-white'
                : 'bg-white text-stone-700 border border-orange-100 hover:bg-orange-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Split View */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-3">
          {filteredEvents.map((evt) => {
            const active = activeEvent?.id === evt.id;
            return (
              <div
                key={evt.id}
                onClick={() => setSelectedEventId(evt.id)}
                className={`cursor-pointer overflow-hidden rounded-3xl border bg-white transition ${
                  active
                    ? 'border-[#FF6B2B] ring-2 ring-[#FF6B2B]/20 shadow-md'
                    : 'border-orange-100 hover:border-orange-300 shadow-xs'
                }`}
              >
                <div className="flex">
                  <img
                    src={evt.coverImage}
                    alt={evt.title}
                    className="h-28 w-28 object-cover shrink-0"
                  />
                  <div className="p-3.5 flex-1">
                    <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold text-[#E85517]">
                      {evt.eventType}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-stone-900 line-clamp-1">{evt.title}</h3>
                    <p className="mt-1 text-[11px] text-stone-500">
                      {evt.date} · {evt.time}
                    </p>
                    <p className="text-[11px] font-bold text-stone-700 mt-1">
                      {evt.guestCount} guests · ₹{evt.budgetPerPerson}/person
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Event Detail */}
        {activeEvent && (
          <div className="lg:col-span-7 space-y-5">
            <div className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm">
              <div className="relative h-48">
                <img
                  src={activeEvent.coverImage}
                  alt={activeEvent.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <span className="rounded-full bg-[#FF6B2B] px-2.5 py-0.5 text-[10px] font-bold uppercase">
                    {activeEvent.eventType} · {activeEvent.visibility}
                  </span>
                  <h2 className="mt-1 font-['Fraunces'] text-2xl font-bold">{activeEvent.title}</h2>
                  <p className="text-xs text-orange-100">Organized by {activeEvent.organizer}</p>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <p className="text-sm text-stone-600">{activeEvent.description}</p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 rounded-2xl bg-[#FFF8F0] p-3.5 text-xs">
                  <div>
                    <span className="text-stone-400 block">Date & Time</span>
                    <strong className="text-stone-900">
                      {activeEvent.date} · {activeEvent.time}
                    </strong>
                  </div>
                  <div>
                    <span className="text-stone-400 block">Location</span>
                    <strong className="text-stone-900">{activeEvent.location}</strong>
                  </div>
                  <div>
                    <span className="text-stone-400 block">Total Budget</span>
                    <strong className="text-[#E85517]">
                      ₹{activeEvent.guestCount * activeEvent.budgetPerPerson} ({activeEvent.guestCount} guests)
                    </strong>
                  </div>
                </div>

                {/* RSVP & Smart Planner */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => updateRsvp(activeEvent.id, 'going')}
                      className={`rounded-xl px-4 py-2 text-xs font-bold cursor-pointer ${
                        activeEvent.rsvpStatus === 'going'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#FF6B2B] text-white'
                      }`}
                    >
                      {activeEvent.rsvpStatus === 'going' ? 'Going ✓' : 'Accept & RSVP'}
                    </button>
                    <button
                      type="button"
                      onClick={() => updateRsvp(activeEvent.id, 'declined')}
                      className={`rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
                        activeEvent.rsvpStatus === 'declined'
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-stone-100 text-stone-700'
                      }`}
                    >
                      Decline
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      navigate('/app/planner', {
                        state: {
                          guests: activeEvent.guestCount,
                          budget: activeEvent.guestCount * activeEvent.budgetPerPerson,
                          eventTitle: activeEvent.title,
                        },
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E1B18] px-4 py-2 text-xs font-bold text-white hover:bg-stone-800 cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#FBBF24]" />
                    Plan Food in Group Planner
                  </button>
                </div>

                {/* Invite Friends */}
                <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4">
                  <UserPlus className="h-4 w-4 text-[#FF6B2B]" />
                  <select
                    value={inviteStudentId}
                    onChange={(e) => setInviteStudentId(e.target.value)}
                    className="flex-1 rounded-xl border border-stone-200 px-3 py-1.5 text-xs font-semibold outline-none"
                  >
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.college})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => {
                      const stu = students.find((s) => s.id === inviteStudentId);
                      showToast(`Invitation sent to ${stu?.name}!`);
                    }}
                    className="rounded-xl bg-orange-50 px-3.5 py-1.5 text-xs font-bold text-[#E85517] hover:bg-orange-100 cursor-pointer"
                  >
                    Invite Friend
                  </button>
                </div>

                {/* Event Discussion */}
                <div className="border-t border-stone-100 pt-4 space-y-2.5">
                  <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase text-stone-400">
                    <MessageSquare className="h-3.5 w-3.5" /> Event Discussion
                  </h4>
                  {(activeEvent.discussions || []).map((d) => (
                    <div key={d.id} className="rounded-xl bg-[#FFF8F0] px-3 py-2 text-xs">
                      <strong className="text-[#E85517] mr-1.5">{d.author}:</strong>
                      <span className="text-stone-700">{d.text}</span>
                    </div>
                  ))}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      addEventDiscussion(activeEvent.id, discussionInput);
                      setDiscussionInput('');
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={discussionInput}
                      onChange={(e) => setDiscussionInput(e.target.value)}
                      placeholder="Coordinate meetup details..."
                      className="flex-1 rounded-xl border border-stone-200 px-3 py-2 text-xs outline-none focus:border-[#FF6B2B]"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-stone-900 px-3.5 py-2 text-white cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Create Event Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-['Fraunces'] text-xl font-bold text-stone-900">
                Create Campus Event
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
              <div>
                <label className="text-xs font-bold text-stone-700">Event Name</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Hostel 4 Farewell Feast"
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-[#FF6B2B]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-stone-700">Event Type</label>
                  <select
                    value={form.eventType}
                    onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                  >
                    {EVENT_CATEGORIES.slice(1).map((c) => (
                      <option key={c}>{c}</option>
                    ))}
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
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-stone-700">Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-stone-700">Time</label>
                  <input
                    type="text"
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-stone-700">Campus Location</label>
                <select
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                >
                  {CAMPUS_LOCATIONS.map((l) => (
                    <option key={l.id}>{l.name}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-stone-700">Guest Count</label>
                  <input
                    type="number"
                    min={2}
                    value={form.guestCount}
                    onChange={(e) => setForm({ ...form, guestCount: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-stone-700">Budget / Person (₹)</label>
                  <input
                    type="number"
                    min={100}
                    value={form.budgetPerPerson}
                    onChange={(e) => setForm({ ...form, budgetPerPerson: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full rounded-2xl bg-[#FF6B2B] py-3 text-sm font-bold text-white cursor-pointer"
              >
                Publish Event
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
