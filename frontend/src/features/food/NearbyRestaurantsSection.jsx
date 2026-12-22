import { Link } from 'react-router-dom';
import { Clock, MapPin, Star, Store } from 'lucide-react';
import { RESTAURANTS } from '../../data/foodCatalogData';
import { useApp } from '../../context/AppContext';

const DISTANCES = ['0.2 km', '0.3 km', '0.4 km', '0.5 km', '0.6 km', '0.7 km'];

export default function NearbyRestaurantsSection({ limit = 6 }) {
  const { currentUser } = useApp();
  const list = RESTAURANTS.slice(0, limit);

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85517]">
            <Store className="h-3.5 w-3.5" /> Nearby Restaurants
          </span>
          <h2 className="mt-1 font-['Fraunces'] text-2xl font-bold text-stone-900">
            Kitchens Near {currentUser.college.split(',')[0]}
          </h2>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-stone-500">
            <MapPin className="h-3.5 w-3.5 text-[#FF6B2B]" />
            Delivering to: <strong className="text-stone-800">{currentUser.hostel}</strong>
          </p>
        </div>
        <Link to="/app/food" className="text-xs font-bold text-[#E85517] hover:underline">
          View All {RESTAURANTS.length} Kitchens →
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((r, idx) => (
          <Link
            key={r.id}
            to="/app/food"
            className="group flex gap-3.5 overflow-hidden rounded-3xl border border-orange-100 bg-white p-3 shadow-xs transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md"
          >
            <img
              src={r.banner}
              alt={r.name}
              loading="lazy"
              className="h-20 w-20 rounded-2xl object-cover shrink-0 transition group-hover:scale-105"
            />
            <div className="flex flex-1 flex-col justify-between min-w-0">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate text-sm font-bold text-stone-900 group-hover:text-[#FF6B2B]">
                    {r.name}
                  </h3>
                  <span className="inline-flex items-center gap-0.5 text-xs font-bold text-amber-600 shrink-0">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {r.rating}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[11px] text-stone-500">{r.cuisine}</p>
              </div>
              <div className="flex items-center justify-between text-[11px] font-semibold text-stone-600">
                <span className="inline-flex items-center gap-1 text-[#E85517]">
                  <MapPin className="h-3 w-3" /> {DISTANCES[idx % DISTANCES.length]}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {r.deliveryEstimate}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
