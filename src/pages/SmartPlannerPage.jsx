import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  CheckCircle2,
  Info,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Users,
  Wallet,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FOOD_ITEMS } from '../data/demoData';
import { generateSmartFoodPlan } from '../utils/plannerAlgorithm';
import { DietBadge, SpiceBadge } from '../components/DietBadge';

const CRAVINGS = ['Any', 'Pizza', 'Burgers', 'Bowls', 'Snacks', 'Wraps', 'Drinks', 'Desserts'];

const DEFAULT_PARTICIPANTS = [
  { id: 'p-1', name: 'Aanya', diet: 'veg', spice: 'spicy', craving: 'Pizza' },
  { id: 'p-2', name: 'Rohan', diet: 'non-veg', spice: 'spicy', craving: 'Bowls' },
  { id: 'p-3', name: 'Meera', diet: 'veg', spice: 'medium', craving: 'Snacks' },
  { id: 'p-4', name: 'Kabir', diet: 'non-veg', spice: 'mild', craving: 'Burgers' },
];

export default function SmartPlannerPage() {
  const location = useLocation();
  const { addToCart, initiateGroupOrder, setIsCartOpen } = useApp();

  const initialBudget = location.state?.budget || 1100;
  const [totalBudget, setTotalBudget] = useState(initialBudget);
  const [participants, setParticipants] = useState(DEFAULT_PARTICIPANTS);

  const handleCountChange = (nextCount) => {
    const count = Math.max(1, Math.min(20, Number(nextCount) || 1));
    setParticipants((prev) => {
      if (count === prev.length) return prev;
      if (count < prev.length) return prev.slice(0, count);
      const added = Array.from({ length: count - prev.length }, (_, idx) => ({
        id: `p-${Date.now()}-${idx}`,
        name: `Guest ${prev.length + idx + 1}`,
        diet: idx % 2 === 0 ? 'veg' : 'non-veg',
        spice: 'medium',
        craving: 'Any',
      }));
      return [...prev, ...added];
    });
  };

  const updateParticipant = (id, field, value) => {
    setParticipants((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const removeParticipant = (id) => {
    if (participants.length <= 1) return;
    setParticipants((prev) => prev.filter((p) => p.id !== id));
  };

  const plan = useMemo(
    () =>
      generateSmartFoodPlan({
        participants,
        totalBudget,
        foodItems: FOOD_ITEMS,
      }),
    [participants, totalBudget]
  );

  const handleAddPlanToCart = () => {
    if (plan.recommendations.length === 0) return;
    initiateGroupOrder(`Smart Plan (${participants.length} Guests)`);
    plan.recommendations.forEach(({ item, qty }) => {
      addToCart({
        foodItem: item,
        unitPrice: item.basePrice,
        qty,
        optionSummary: 'Smart Planner Group Pick',
      });
    });
    setIsCartOpen(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#E85517]">
            <Sparkles className="h-3.5 w-3.5" />
            Smart Food Planner · Transparent Algorithm
          </span>
          <h1 className="mt-2 font-['Fraunces'] text-3xl font-bold text-stone-900 sm:text-4xl">
            Zero-Drama Group Food Planning
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Enter your crew's dietary & spice preferences and total budget — we compute a balanced
            combo and explain every rupee.
          </p>
        </div>

        <div className="rounded-2xl border border-orange-200 bg-orange-50/70 px-4 py-2 text-xs font-semibold text-orange-900">
          Demo Pricing Only · Does not query live Swiggy restaurant availability
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Group Inputs */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xs space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-stone-700">
                  <Users className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  Number of Participants
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={participants.length}
                  onChange={(e) => handleCountChange(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm font-bold outline-none focus:border-[#FF6B2B]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-stone-700">
                  <Wallet className="h-3.5 w-3.5 text-[#FF6B2B]" />
                  Total Group Budget (₹)
                </label>
                <input
                  type="number"
                  min={150}
                  step={50}
                  value={totalBudget}
                  onChange={(e) => setTotalBudget(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm font-bold outline-none focus:border-[#FF6B2B]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-stone-100 pt-4">
              <h2 className="text-sm font-bold text-stone-900">
                Individual Preferences ({participants.length})
              </h2>
              <button
                type="button"
                onClick={() => handleCountChange(participants.length + 1)}
                className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-[#E85517] hover:bg-orange-100 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" /> Add Guest
              </button>
            </div>

            <div className="max-h-[430px] space-y-2.5 overflow-y-auto pr-1">
              {participants.map((p, index) => (
                <div
                  key={p.id}
                  className="grid grid-cols-12 items-center gap-2 rounded-2xl border border-stone-100 bg-[#FFFBF5] p-3"
                >
                  <input
                    type="text"
                    value={p.name}
                    onChange={(e) => updateParticipant(p.id, 'name', e.target.value)}
                    placeholder={`Guest ${index + 1}`}
                    className="col-span-3 rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-semibold outline-none focus:border-[#FF6B2B]"
                  />
                  <select
                    value={p.diet}
                    onChange={(e) => updateParticipant(p.id, 'diet', e.target.value)}
                    className="col-span-3 rounded-xl border border-stone-200 bg-white px-2 py-1.5 text-xs font-semibold outline-none focus:border-[#FF6B2B]"
                  >
                    <option value="veg">Veg</option>
                    <option value="non-veg">Non-Veg</option>
                  </select>
                  <select
                    value={p.spice}
                    onChange={(e) => updateParticipant(p.id, 'spice', e.target.value)}
                    className="col-span-2 rounded-xl border border-stone-200 bg-white px-2 py-1.5 text-xs font-semibold outline-none focus:border-[#FF6B2B]"
                  >
                    <option value="mild">Mild</option>
                    <option value="medium">Medium</option>
                    <option value="spicy">Spicy</option>
                  </select>
                  <select
                    value={p.craving}
                    onChange={(e) => updateParticipant(p.id, 'craving', e.target.value)}
                    className="col-span-3 rounded-xl border border-stone-200 bg-white px-2 py-1.5 text-xs font-semibold outline-none focus:border-[#FF6B2B]"
                  >
                    {CRAVINGS.map((c) => (
                      <option key={c} value={c}>
                        {c === 'Any' ? 'Any Food' : c}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => removeParticipant(p.id)}
                    disabled={participants.length <= 1}
                    aria-label="Remove guest"
                    className="col-span-1 flex justify-center text-stone-400 hover:text-rose-500 disabled:opacity-30 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Transparent Recommendations */}
        <div className="lg:col-span-6 space-y-5">
          {/* Metrics */}
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs">
              <p className="text-xs font-semibold text-stone-500">Est. Per Person</p>
              <p className="mt-1 text-2xl font-extrabold text-[#E85517]">₹{plan.costPerPerson}</p>
            </div>
            <div className="rounded-3xl border border-orange-100 bg-white p-4 shadow-xs">
              <p className="text-xs font-semibold text-stone-500">Plan Total</p>
              <p className="mt-1 text-2xl font-extrabold text-stone-900">₹{plan.totalCost}</p>
            </div>
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-4 shadow-xs">
              <p className="text-xs font-semibold text-emerald-700">Budget Remaining</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-800">
                ₹{plan.budgetRemaining}
              </p>
            </div>
          </div>

          {/* Transparent Explanation */}
          <div className="rounded-3xl border border-orange-200/80 bg-gradient-to-br from-[#FFF5EA] to-white p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E85517]">
              <Info className="h-4 w-4" />
              Why These Combinations Were Recommended
            </div>
            <ul className="mt-3 space-y-2">
              {plan.summaryExplanations.map((line, i) => (
                <li key={i} className="flex items-start gap-2 text-xs font-medium text-stone-700">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommended Dishes */}
          <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-stone-900">
                Recommended Group Combo ({plan.recommendations.length} dishes)
              </h2>
              {plan.recommendations.length > 0 && (
                <button
                  type="button"
                  onClick={handleAddPlanToCart}
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FF6B2B] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#E85517] cursor-pointer"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  Add Plan to Cart
                </button>
              )}
            </div>

            {plan.recommendations.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-orange-200 p-8 text-center text-sm text-stone-500">
                Increase the total budget to at least ₹150 to generate dish combinations.
              </div>
            ) : (
              <div className="space-y-3">
                {plan.recommendations.map(({ item, qty, reasons }) => (
                  <div
                    key={item.id}
                    className="flex gap-3.5 rounded-2xl border border-stone-100 bg-[#FFFBF5] p-3.5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <DietBadge diet={item.diet} />
                            <SpiceBadge spiceLevel={item.spiceLevel} />
                          </div>
                          <h3 className="mt-1 text-sm font-bold text-stone-900">
                            {qty}× {item.name}
                          </h3>
                        </div>
                        <span className="text-sm font-extrabold text-stone-900">
                          ₹{item.basePrice * qty}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-stone-500">
                        {reasons.slice(0, 2).join(' · ')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
