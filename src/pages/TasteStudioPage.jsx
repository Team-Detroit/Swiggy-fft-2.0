import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Check,
  Heart,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FOOD_ITEMS } from '../data/demoData';
import { discoverRestaurants } from '../services/swiggyMcp';
import { DietBadge, SpiceBadge } from '../components/DietBadge';

const CATEGORIES = ['All', 'Pizza', 'Burgers', 'Bowls', 'Snacks', 'Wraps', 'Drinks', 'Desserts'];

function buildInitialOptions(item) {
  const initial = {};
  item.customizationGroups.forEach((group) => {
    if (group.type === 'single' && group.options.length > 0) {
      initial[group.id] = [group.options[0].id];
    } else {
      initial[group.id] = [];
    }
  });
  return initial;
}

export default function TasteStudioPage() {
  const [searchParams] = useSearchParams();
  const { addToCart, saveFavoriteCombo, cartCount, cartTotal, setIsCartOpen, mcpStatus } = useApp();

  const [category, setCategory] = useState('All');
  const [dietFilter, setDietFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [restaurants, setRestaurants] = useState([]);

  const initialItemId = searchParams.get('item');
  const [selectedItem, setSelectedItem] = useState(
    () => FOOD_ITEMS.find((f) => f.id === initialItemId) || FOOD_ITEMS[0]
  );
  const [selectedOptions, setSelectedOptions] = useState(() => buildInitialOptions(selectedItem));

  useEffect(() => {
    discoverRestaurants().then((res) => setRestaurants(res.restaurants || []));
  }, []);

  const handleSelectItem = (item) => {
    setSelectedItem(item);
    setSelectedOptions(buildInitialOptions(item));
  };

  const toggleOption = (group, optionId) => {
    setSelectedOptions((prev) => {
      const current = prev[group.id] || [];
      if (group.type === 'single') {
        return { ...prev, [group.id]: [optionId] };
      }
      const exists = current.includes(optionId);
      return {
        ...prev,
        [group.id]: exists ? current.filter((id) => id !== optionId) : [...current, optionId],
      };
    });
  };

  const filteredItems = useMemo(() => {
    return FOOD_ITEMS.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesDiet = dietFilter === 'all' || item.diet === dietFilter;
      const matchesQuery =
        !query.trim() ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesDiet && matchesQuery;
    });
  }, [category, dietFilter, query]);

  const { addonsPrice, summaryText } = useMemo(() => {
    let extra = 0;
    const labels = [];
    selectedItem.customizationGroups.forEach((group) => {
      const chosenIds = selectedOptions[group.id] || [];
      chosenIds.forEach((id) => {
        const opt = group.options.find((o) => o.id === id);
        if (opt) {
          extra += opt.price;
          labels.push(opt.name);
        }
      });
    });
    return {
      addonsPrice: extra,
      summaryText: labels.length > 0 ? labels.join(', ') : 'Standard preparation',
    };
  }, [selectedItem, selectedOptions]);

  const dynamicTotalPrice = selectedItem.basePrice + addonsPrice;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#E85517]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Taste Studio · {mcpStatus.label}
          </span>
          <h1 className="mt-2 font-['Fraunces'] text-3xl font-bold text-stone-900 sm:text-4xl">
            Customize Every Craving
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Pick a dish, dial in your crusts, sauces, spice & add-ons, and watch the price update live.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="flex items-center gap-3 rounded-2xl border border-orange-200 bg-white px-4 py-3 shadow-xs transition hover:border-orange-300 cursor-pointer"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF6B2B] text-white">
            <ShoppingBag className="h-4 w-4" />
          </div>
          <div className="text-left">
            <p className="text-xs font-semibold text-stone-500">Cart Summary ({cartCount})</p>
            <p className="text-sm font-extrabold text-stone-900">₹{cartTotal} · View Cart</p>
          </div>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 rounded-3xl border border-orange-100 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                category === cat
                  ? 'bg-[#FF6B2B] text-white shadow-xs'
                  : 'bg-orange-50/70 text-stone-700 hover:bg-orange-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex rounded-full border border-stone-200 bg-stone-50 p-0.5 text-xs font-bold">
            {['all', 'veg', 'non-veg'].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDietFilter(d)}
                className={`rounded-full px-3 py-1 capitalize transition cursor-pointer ${
                  dietFilter === d ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-stone-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes..."
              className="rounded-full border border-stone-200 bg-stone-50 py-1.5 pr-4 pl-9 text-sm outline-none focus:border-[#FF6B2B] focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* Main Split Studio */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Dish Grid */}
        <div className="lg:col-span-7 space-y-4">
          {filteredItems.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-orange-200 bg-white p-12 text-center">
              <p className="text-base font-bold text-stone-800">No dishes match your filter</p>
              <p className="mt-1 text-sm text-stone-500">Try clearing the search or switching categories.</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredItems.map((item) => {
                const isSelected = selectedItem.id === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => handleSelectItem(item)}
                    className={`cursor-pointer overflow-hidden rounded-3xl border bg-white transition duration-150 ${
                      isSelected
                        ? 'border-[#FF6B2B] ring-2 ring-[#FF6B2B]/25 shadow-lg'
                        : 'border-orange-100 hover:border-orange-300 shadow-xs'
                    }`}
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute top-3 left-3">
                        <DietBadge diet={item.diet} />
                      </div>
                      <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-xs font-bold text-stone-900">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {item.rating}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                          {item.kitchen}
                        </span>
                        <SpiceBadge spiceLevel={item.spiceLevel} />
                      </div>
                      <h3 className="mt-1 text-base font-bold text-stone-900">{item.name}</h3>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-base font-extrabold text-stone-900">
                          ₹{item.basePrice} <span className="text-xs font-medium text-stone-400">base</span>
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            isSelected
                              ? 'bg-[#FF6B2B] text-white'
                              : 'bg-orange-50 text-[#E85517]'
                          }`}
                        >
                          {isSelected ? 'Customizing' : 'Customize'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Simulated Kitchens strip */}
          {restaurants.length > 0 && (
            <div className="rounded-2xl border border-orange-100 bg-white/80 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
                Simulated Campus Kitchens ({mcpStatus.mode})
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {restaurants.map((r) => (
                  <span
                    key={r.id}
                    className="rounded-xl bg-orange-50/70 px-3 py-1.5 text-xs font-semibold text-stone-700"
                  >
                    {r.name} · {r.eta}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Live Customizer Panel */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-orange-200/80 bg-white p-6 shadow-xl shadow-orange-900/5">
            <div className="flex items-start gap-4 border-b border-stone-100 pb-4">
              <img
                src={selectedItem.image}
                alt={selectedItem.name}
                className="h-20 w-20 rounded-2xl object-cover shrink-0"
              />
              <div>
                <div className="flex items-center gap-2">
                  <DietBadge diet={selectedItem.diet} />
                  <SpiceBadge spiceLevel={selectedItem.spiceLevel} />
                </div>
                <h2 className="mt-1.5 text-lg font-bold text-stone-900 leading-snug">
                  {selectedItem.name}
                </h2>
                <p className="mt-0.5 text-xs text-stone-500">
                  Base Price: <strong className="text-stone-900">₹{selectedItem.basePrice}</strong> ·{' '}
                  {selectedItem.prepTime}
                </p>
              </div>
            </div>

            <div className="mt-5 max-h-[420px] space-y-5 overflow-y-auto pr-1">
              {selectedItem.customizationGroups.map((group) => {
                const chosen = selectedOptions[group.id] || [];
                return (
                  <div key={group.id}>
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-stone-900">{group.label}</h3>
                      <span className="text-[11px] font-semibold text-stone-400">
                        {group.type === 'single' ? 'Pick 1' : 'Optional'}
                      </span>
                    </div>
                    <div className="mt-2.5 space-y-2">
                      {group.options.map((opt) => {
                        const active = chosen.includes(opt.id);
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => toggleOption(group, opt.id)}
                            className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left text-sm transition cursor-pointer ${
                              active
                                ? 'border-[#FF6B2B] bg-orange-50/80 font-semibold text-stone-900'
                                : 'border-stone-200 bg-white text-stone-700 hover:border-orange-200'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <span
                                className={`flex h-4 w-4 items-center justify-center rounded ${
                                  group.type === 'single' ? 'rounded-full' : 'rounded-md'
                                } border ${
                                  active
                                    ? 'border-[#FF6B2B] bg-[#FF6B2B] text-white'
                                    : 'border-stone-300'
                                }`}
                              >
                                {active && <Check className="h-3 w-3" />}
                              </span>
                              {opt.name}
                            </span>
                            <span className="text-xs font-bold text-stone-600">
                              {opt.price === 0 ? 'Included' : `+₹${opt.price}`}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Dynamic Total & Actions */}
            <div className="mt-6 border-t border-orange-100 pt-4">
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span>Base ₹{selectedItem.basePrice} + Add-ons ₹{addonsPrice}</span>
                <span className="font-bold text-[#E85517]">Live Total</span>
              </div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-2xl font-extrabold text-stone-900">₹{dynamicTotalPrice}</span>
                <span className="max-w-[200px] truncate text-xs text-stone-500">{summaryText}</span>
              </div>

              <div className="mt-4 flex gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    saveFavoriteCombo({
                      foodItem: selectedItem,
                      selectedOptions,
                      totalPrice: dynamicTotalPrice,
                      summary: summaryText,
                    })
                  }
                  className="flex items-center justify-center gap-1.5 rounded-2xl border border-orange-200 bg-orange-50/70 px-4 py-3 text-xs font-bold text-[#E85517] transition hover:bg-orange-100 cursor-pointer"
                >
                  <Heart className="h-4 w-4" />
                  Save Combo
                </button>
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      foodItem: selectedItem,
                      selectedOptions,
                      unitPrice: dynamicTotalPrice,
                      optionSummary: summaryText,
                    })
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF6B2B] to-[#F59E0B] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-105 active:scale-[0.99] cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  Add to Cart · ₹{dynamicTotalPrice}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
