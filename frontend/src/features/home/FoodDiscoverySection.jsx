import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FOOD_ITEMS, RESTAURANTS } from '../../data/foodCatalogData';
import { DietBadge } from '../../components/DietBadge';

const CATEGORIES = [
  'All',
  'Biriyani',
  'Pizza',
  'Burgers',
  'South Indian',
  'Chinese',
  'Snacks',
  'Desserts',
  'Beverages',
];

export default function FoodDiscoverySection() {
  const { addToCart, saveCombo, savedCombos } = useApp();
  const [activeCategory, setActiveCategory] = useState('All');

  const items = useMemo(() => {
    const filtered =
      activeCategory === 'All'
        ? FOOD_ITEMS
        : FOOD_ITEMS.filter((f) => f.category === activeCategory);
    return filtered.slice(0, 8);
  }, [activeCategory]);

  return (
    <section id="whats-cooking" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#E85517]">
            Campus Food Discovery
          </span>
          <h2 className="mt-1 font-['Fraunces'] text-2xl font-bold text-stone-900 sm:text-3xl">
            What&apos;s Cooking Around Campus?
          </h2>
        </div>
        <Link to="/app/food" className="text-xs font-bold text-[#E85517] hover:underline">
          View All 30+ Dishes →
        </Link>
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
              activeCategory === cat
                ? 'bg-[#FF6B2B] text-white shadow-sm'
                : 'bg-white text-stone-700 border border-orange-100 hover:bg-orange-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Food Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const restaurant = RESTAURANTS.find((r) => r.id === item.restaurantId);
          const isFav = savedCombos.some((c) => c.foodId === item.id);

          return (
            <motion.div
              key={item.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-xs hover:shadow-lg"
            >
              <div>
                <div className="relative h-40 overflow-hidden bg-stone-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <DietBadge diet={item.diet} />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      saveCombo({
                        foodId: item.id,
                        name: item.name,
                        summary: 'Campus Favourite',
                        price: item.price,
                        image: item.image,
                      })
                    }
                    aria-label="Save to favourites"
                    className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-stone-700 shadow-xs hover:text-rose-500 cursor-pointer"
                  >
                    <Heart className={`h-4 w-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="truncate font-semibold text-stone-500">
                      {restaurant?.name || 'Campus Kitchen'}
                    </span>
                    {typeof item.rating === 'number' && (
                      <span className="flex items-center gap-0.5 font-bold text-stone-800 shrink-0">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {item.rating}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-stone-900 leading-snug line-clamp-2">
                    {item.name}
                  </h3>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-stone-100 px-4 py-3">
                <span className="text-base font-extrabold text-stone-900">₹{item.price}</span>
                <button
                  type="button"
                  onClick={() => addToCart({ foodItem: item })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E1B18] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#FF6B2B] transition cursor-pointer"
                >
                  <ShoppingBag className="h-3.5 w-3.5" /> Add
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
