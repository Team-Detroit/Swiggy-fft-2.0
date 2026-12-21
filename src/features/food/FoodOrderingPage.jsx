import { useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Heart,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CUSTOMIZATION_OPTIONS, FOOD_ITEMS, RESTAURANTS } from '../../data/foodCatalogData';
import { DietBadge, SpiceBadge } from '../../components/DietBadge';

const CATEGORIES = ['All', 'Pizza', 'Burgers', 'Biryani', 'Momos', 'Ramen', 'Wraps', 'Snacks', 'Bowls', 'Drinks', 'Desserts'];

export default function FoodOrderingPage() {
  const { addToCart, saveCombo, startGroupOrder, setIsCartOpen, cartCount, cartTotal } = useApp();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [budgetOnly, setBudgetOnly] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  // Customization Modal state
  const [customItem, setCustomItem] = useState(null);
  const [cheese, setCheese] = useState(CUSTOMIZATION_OPTIONS.cheese[0]);
  const [toppings, setToppings] = useState([]);
  const [sauces, setSauces] = useState([]);
  const [addons, setAddons] = useState([]);
  const [spiceLevel, setSpiceLevel] = useState('Medium');
  const [qty, setQty] = useState(1);

  const openCustomizer = (item) => {
    setCustomItem(item);
    setCheese(CUSTOMIZATION_OPTIONS.cheese[0]);
    setToppings([]);
    setSauces([]);
    setAddons([]);
    setSpiceLevel(item.spiceLevel === 'spicy' ? 'Extra Spicy' : 'Medium');
    setQty(1);
  };

  const toggleMulti = (list, setList, opt) => {
    setList((prev) =>
      prev.some((x) => x.id === opt.id) ? prev.filter((x) => x.id !== opt.id) : [...prev, opt]
    );
  };

  const customUnitPrice = useMemo(() => {
    if (!customItem) return 0;
    const extra =
      (cheese?.price || 0) +
      toppings.reduce((s, t) => s + t.price, 0) +
      sauces.reduce((s, x) => s + x.price, 0) +
      addons.reduce((s, a) => s + a.price, 0);
    return customItem.price + extra;
  }, [customItem, cheese, toppings, sauces, addons]);

  const customSummary = useMemo(() => {
    const parts = [spiceLevel];
    if (cheese && cheese.price > 0) parts.push(cheese.name);
    toppings.forEach((t) => parts.push(t.name));
    sauces.forEach((s) => parts.push(s.name));
    addons.forEach((a) => parts.push(a.name));
    return parts.join(', ');
  }, [spiceLevel, cheese, toppings, sauces, addons]);

  const filteredFood = useMemo(() => {
    return FOOD_ITEMS.filter((item) => {
      if (selectedRestaurant && item.restaurantId !== selectedRestaurant.id) return false;
      if (category !== 'All' && item.category !== category) return false;
      if (budgetOnly && !item.budgetFriendly) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      }
      return true;
    });
  }, [selectedRestaurant, category, budgetOnly, search]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-orange-100 bg-white p-6 shadow-xs">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#E85517]">
            <UtensilsCrossed className="h-3.5 w-3.5" /> Campus Food Discovery & Ordering (Demo)
          </span>
          <h1 className="mt-2 font-['Fraunces'] text-3xl font-bold text-stone-900">
            Order Solo or With Your Hostel
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            10 simulated campus kitchens & 30 customizable dishes. No real payment or delivery required.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => startGroupOrder('Hostel Wing Group Cart')}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-xs font-bold text-[#E85517] hover:bg-orange-100 cursor-pointer"
          >
            <Users className="h-4 w-4" /> Start Group Order
          </button>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#1E1B18] px-4 py-2.5 text-xs font-bold text-white cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-[#FBBF24]" />
            Cart ({cartCount}) · ₹{cartTotal}
          </button>
        </div>
      </div>

      {/* Restaurants Strip / Selected Restaurant Banner */}
      {selectedRestaurant ? (
        <div className="overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-sm">
          <div className="relative h-44">
            <img
              src={selectedRestaurant.banner}
              alt={selectedRestaurant.name}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
              <div>
                <span className="rounded-full bg-[#FF6B2B] px-2.5 py-0.5 text-[10px] font-bold">
                  ★ {selectedRestaurant.rating} Demo Rating · {selectedRestaurant.deliveryEstimate}
                </span>
                <h2 className="mt-1 font-['Fraunces'] text-2xl font-bold">
                  {selectedRestaurant.name}
                </h2>
                <p className="text-xs text-orange-100">{selectedRestaurant.cuisine}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRestaurant(null)}
                className="rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-stone-900 cursor-pointer"
              >
                ← All Kitchens
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
            Campus Kitchens ({RESTAURANTS.length})
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {RESTAURANTS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRestaurant(r)}
                className="w-60 shrink-0 overflow-hidden rounded-3xl border border-orange-100 bg-white text-left shadow-xs transition hover:-translate-y-0.5 hover:shadow-md cursor-pointer"
              >
                <img src={r.banner} alt={r.name} className="h-28 w-full object-cover" />
                <div className="p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-stone-900 truncate">{r.name}</span>
                    <span className="flex items-center gap-0.5 font-bold text-amber-600 shrink-0">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {r.rating}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-stone-500 truncate">{r.cuisine}</p>
                  <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#E85517]">
                    <Clock className="h-3 w-3" /> {r.deliveryEstimate} · {r.budgetTag}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Search & Categories */}
      <div className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute top-2.5 left-3.5 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 30 campus dishes..."
              className="w-full rounded-full border border-stone-200 bg-[#FFF8F0] py-2 pr-4 pl-10 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
            />
          </div>
          <button
            type="button"
            onClick={() => setBudgetOnly((v) => !v)}
            className={`rounded-full px-4 py-2 text-xs font-bold cursor-pointer ${
              budgetOnly
                ? 'bg-emerald-600 text-white'
                : 'bg-orange-50 text-[#E85517] hover:bg-orange-100'
            }`}
          >
            💸 Budget Friendly (Under ₹170)
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                category === cat ? 'bg-[#FF6B2B] text-white' : 'bg-orange-50 text-stone-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Dish Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredFood.map((item) => {
          const kitchen = RESTAURANTS.find((r) => r.id === item.restaurantId);
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-xs transition hover:shadow-md"
            >
              <div>
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <DietBadge diet={item.diet} />
                  </div>
                  <div className="absolute top-3 right-3 rounded-full bg-white/95 px-2 py-0.5 text-xs font-bold text-stone-900">
                    ★ {item.rating}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-stone-400 truncate">
                      {kitchen?.name}
                    </span>
                    <SpiceBadge spiceLevel={item.spiceLevel} />
                  </div>
                  <h3 className="mt-1 text-base font-bold text-stone-900 leading-snug">
                    {item.name}
                  </h3>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-stone-100 px-4 py-3">
                <span className="text-lg font-extrabold text-stone-900">₹{item.price}</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => openCustomizer(item)}
                    className="rounded-xl border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#E85517] hover:bg-orange-100 cursor-pointer"
                  >
                    Customize
                  </button>
                  <button
                    type="button"
                    onClick={() => addToCart({ foodItem: item })}
                    className="rounded-xl bg-[#1E1B18] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#FF6B2B] cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Food Customization Modal */}
      {customItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-4">
              <div className="flex items-center gap-3">
                <img
                  src={customItem.image}
                  alt={customItem.name}
                  className="h-16 w-16 rounded-2xl object-cover"
                />
                <div>
                  <h2 className="text-lg font-bold text-stone-900">{customItem.name}</h2>
                  <p className="text-xs text-stone-500">Base Price: ₹{customItem.price}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCustomItem(null)}
                className="rounded-full p-1.5 text-stone-400 hover:bg-stone-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Spice Level */}
            <div>
              <h3 className="text-xs font-bold uppercase text-stone-500">Spice Level</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {CUSTOMIZATION_OPTIONS.spiceLevels.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSpiceLevel(lvl)}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold cursor-pointer ${
                      spiceLevel === lvl
                        ? 'bg-[#FF6B2B] text-white'
                        : 'bg-orange-50 text-stone-700'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Extra Cheese */}
            <div>
              <h3 className="text-xs font-bold uppercase text-stone-500">Cheese Option</h3>
              <div className="mt-2 space-y-1.5">
                {CUSTOMIZATION_OPTIONS.cheese.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCheese(opt)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                      cheese.id === opt.id
                        ? 'border-[#FF6B2B] bg-orange-50 text-stone-900'
                        : 'border-stone-200'
                    }`}
                  >
                    <span>{opt.name}</span>
                    <span>{opt.price === 0 ? 'Included' : `+₹${opt.price}`}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Toppings, Sauces & Add-ons */}
            {[
              { title: 'Extra Toppings', list: CUSTOMIZATION_OPTIONS.toppings, state: toppings, setter: setToppings },
              { title: 'Extra Sauces', list: CUSTOMIZATION_OPTIONS.sauces, state: sauces, setter: setSauces },
              { title: 'Add-ons & Sides', list: CUSTOMIZATION_OPTIONS.addons, state: addons, setter: setAddons },
            ].map((group) => (
              <div key={group.title}>
                <h3 className="text-xs font-bold uppercase text-stone-500">{group.title}</h3>
                <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {group.list.map((opt) => {
                    const active = group.state.some((x) => x.id === opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleMulti(group.state, group.setter, opt)}
                        className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-semibold cursor-pointer ${
                          active
                            ? 'border-[#FF6B2B] bg-orange-50 text-stone-900'
                            : 'border-stone-200 text-stone-700'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          {active && <Check className="h-3.5 w-3.5 text-[#FF6B2B]" />}
                          {opt.name}
                        </span>
                        <span>+₹{opt.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Quantity & Save/Add */}
            <div className="flex items-center justify-between border-t border-stone-100 pt-4">
              <div className="flex items-center gap-2 rounded-full border border-stone-200 px-3 py-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="text-sm font-bold cursor-pointer"
                >
                  −
                </button>
                <span className="text-sm font-extrabold px-2">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="text-sm font-bold cursor-pointer"
                >
                  +
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() =>
                    saveCombo({
                      foodId: customItem.id,
                      name: customItem.name,
                      summary: customSummary,
                      price: customUnitPrice,
                      image: customItem.image,
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-2xl border border-orange-200 bg-orange-50 px-3.5 py-2.5 text-xs font-bold text-[#E85517] cursor-pointer"
                >
                  <Heart className="h-3.5 w-3.5" /> Save
                </button>
                <button
                  type="button"
                  onClick={() => {
                    addToCart({
                      foodItem: customItem,
                      unitPrice: customUnitPrice,
                      summary: customSummary,
                      qty,
                    });
                    setCustomItem(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FF6B2B] px-5 py-2.5 text-xs font-bold text-white shadow-md cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Add · ₹{customUnitPrice * qty}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
