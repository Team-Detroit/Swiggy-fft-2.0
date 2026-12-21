import { Link } from 'react-router-dom';
import { Calendar, MapPin, PartyPopper } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function CampusEventsSection() {
  const { events } = useApp();
  const previewEvents = events.slice(0, 4);

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85517]">
            <PartyPopper className="h-3.5 w-3.5" /> Celebrations & Meetups
          </span>
          <h2 className="mt-1 font-['Fraunces'] text-2xl font-bold text-stone-900 sm:text-3xl">
            Campus Food Events
          </h2>
        </div>
        <Link to="/app/events" className="text-xs font-bold text-[#E85517] hover:underline">
          Plan or RSVP →
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {previewEvents.map((evt) => (
          <Link
            key={evt.id}
            to="/app/events"
            className="group flex gap-3.5 overflow-hidden rounded-3xl border border-orange-100 bg-white p-3.5 shadow-xs transition hover:border-orange-300 hover:shadow-md"
          >
            <img
              src={evt.coverImage}
              alt={evt.title}
              loading="lazy"
              className="h-24 w-24 rounded-2xl object-cover shrink-0 transition group-hover:scale-105"
            />
            <div className="flex flex-col justify-between min-w-0">
              <div>
                <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold text-[#E85517]">
                  {evt.eventType}
                </span>
                <h3 className="mt-1 truncate text-sm font-bold text-stone-900 group-hover:text-[#FF6B2B]">
                  {evt.title}
                </h3>
              </div>
              <div className="space-y-0.5 text-[11px] text-stone-500">
                <p className="flex items-center gap-1">
                  <Calendar className="h-3 w-3 text-[#FF6B2B]" /> {evt.date} · {evt.time}
                </p>
                <p className="flex items-center gap-1 truncate">
                  <MapPin className="h-3 w-3 text-[#FF6B2B]" /> {evt.location}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
