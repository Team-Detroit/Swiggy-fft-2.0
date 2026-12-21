import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { CheckCircle2, Info, Plus, RefreshCw, ShoppingBag, Sparkles, Trash2, Users, Wallet } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { FOOD_ITEMS } from '../../data/foodCatalogData';
import { generateGroupFoodPlan } from '../../utils/plannerAlgorithm';
import { DietBadge, SpiceBadge } from '../../components/DietBadge';

const CRAVINGS = ['Any', 'Pizza', 'Burgers', 'Biryani', 'Momos', 'Ramen', 'Wraps', 'Snacks', 'Bowls', 'Drinks', 'Desserts'];
const CHART_COLORS = ['#FF6B2B', '#FF5A5F', '#FBBF24', '#10B981', '#6366F1', '#F97316'];

function buildInitialGuests(count) {
  const presets = [
    { name: 'Aanya', diet: 'veg', spice: 'spicy', craving: 'Pizza', exclusions: '' },
    { name: 'Rohan', diet: 'non-veg', spice: 'spicy', craving: 'Biryani', exclusions: '' },
    { name: 'Meera', diet: 'veg', spice: 'medium', craving: 'Wraps', exclusions: '' },
    { name: 'Kabir', diet: 'non-veg', spice: 'mild', craving: 'Burgers', exclusions: '' },
  ];
  return Array.from({ length: count }, (_, idx) => {
    const base = presets[idx % presets.length];
    return {
      id: `g-${idx + 1}`,
      name: idx < 4 ? base.name : `Student ${idx + 1}`,
      diet: base.diet,
      spice: base.spice,
      craving: base.craving,
      exclusions: '',
    };
  });
}

export default function SmartPlannerPage() {
  const location = useLocation();
  const { addToCart, startGroupOrder, setIsCartOpen } = useApp();

  const initialCount = location.state?.guests || 20;
  const initialBudget = location.state?.budget || 4400;
  const eventTitle = location.state?.eventTitle || 'Department Party (20 Students)';

  const [participants, setParticipants] = useState(() => buildInitialGuests(initialCount));
  const [totalBudget, setTotalBudget] = useState(initialBudget);
  const [altOffset, setAltOffset] = useState(0);

  const handleCountChange = (val) => {
    const count = Math.max(1, Math.min(30, Number(val) || 1));
    setParticipants((prev) => {
      if (count === prev.length) return prev;
      if (count < prev.length) return prev.slice(0, count);
      const extra = Array.from({ length: count - prev.length }, (_, i) => ({
        id: `g-${Date.now()}-${i}`,
        name: `Student ${prev.length + i + 1}`,
        diet: i % 2 === 0 ? 'veg' : 'non-veg',
        spice: 'medium',
        craving: 'Any',
        exclusions: '',
      }));
      return [...prev, ...extra];
    });
  };

  const updateGuest = (id, field, value) => {
    setParticipants((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const plan = useMemo(
    () =>
      generateGroupFoodPlan({
        participants,
        totalBudget,
        foodItems: FOOD_ITEMS,
        altOffset,
      }),
    [participants, totalBudget, altOffset]
  );

  const handleAddAllToCart = () => {
    if (plan.recommendations.length === 0) return;
    startGroupOrder(
      eventTitle,
      participants.slice(0, 5).map((p) => p.name)
    );
    plan.recommendations.forEach(({ item, qty }) => {
      addToCart({
        foodItem: item,
        unitPrice: item.price,
        summary: 'Smart Group Planner Pick',
        qty,
      });
    });
    setIsCartOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-orange-100 bg-white p-6 shadow-xs">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#E85517]">
            <Sparkles className="h-3.5 w-3.5" /> Smart Group Food Planner
          </span>
          <h1 className="mt-2 font-['Fraunces'] text-3xl font-bold text-stone-900">
            {eventTitle}
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Transparent rule-based group meal optimizer using mock menu pricing.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAltOffset((v) => v + 1)}
          className="inline-flex items-center gap-1.5 rounded-2xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-xs font-bold text-[#E85517] hover:bg-orange-100 cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Alternative Combo
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Controls & Guest List */}
        <div className="lg:col-span-6 rounded-3xl border border-orange-100 bg-white p-5 shadow-xs space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-stone-700">
                <Users className="h-3.5 w-3.5 text-[#FF6B2B]" /> Participants
              </label>
              <input
                type="number"
                min={1}
                max={30}
                value={participants.length}
                onChange={(e) => handleCountChange(e.target.value)}
                className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm font-bold outline-none focus:border-[#FF6B2B]"
              />
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-xs font-bold text-stone-700">
                <Wallet className="h-3.5 w-3.5 text-[#FF6B2B]" /> Total Budget (₹)
              </label>
              <input
                type="number"
                min={150}
                step={50}
                value={totalBudget}
                onChange={(e) => setTotalBudget(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-xl border border-stone-200 px-3 py-2 text-sm font-bold outline-none focus:border-[#FF6B2B]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-stone-100 pt-3">
            <h2 className="text-xs font-extrabold uppercase text-stone-400">
              Individual Preferences ({participants.length})
            </h2>
            <button
              type="button"
              onClick={() => handleCountChange(participants.length + 1)}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#E85517] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Add Guest
            </button>
          </div>

          <div className="max-h-[460px] space-y-2 overflow-y-auto pr-1">
            {participants.map((p) => (
              <div
                key={p.id}
                className="grid grid-cols-12 items-center gap-1.5 rounded-2xl bg-[#FFF8F0] p-2.5 text-xs"
              >
                <input
                  type="text"
                  value={p.name}
                  onChange={(e) => updateGuest(p.id, 'name', e.target.value)}
                  className="col-span-3 rounded-lg border border-stone-200 bg-white px-2 py-1.5 font-semibold outline-none"
                />
                <select
                  value={p.diet}
                  onChange={(e) => updateGuest(p.id, 'diet', e.target.value)}
                  className="col-span-2 rounded-lg border border-stone-200 bg-white px-1.5 py-1.5 font-semibold outline-none"
                >
                  <option value="veg">Veg</option>
                  <option value="non-veg">Non-Veg</option>
                </select>
                <select
                  value={p.spice}
                  onChange={(e) => updateGuest(p.id, 'spice', e.target.value)}
                  className="col-span-2 rounded-lg border border-stone-200 bg-white px-1.5 py-1.5 font-semibold outline-none"
                >
                  <option value="mild">Mild</option>
                  <option value="medium">Med</option>
                  <option value="spicy">Spicy</option>
                </select>
                <select
                  value={p.craving}
                  onChange={(e) => updateGuest(p.id, 'craving', e.target.value)}
                  className="col-span-2 rounded-lg border border-stone-200 bg-white px-1.5 py-1.5 font-semibold outline-none"
                >
                  {CRAVINGS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <input
                  type="text"
                  value={p.exclusions}
                  onChange={(e) => updateGuest(p.id, 'exclusions', e.target.value)}
                  placeholder="Exclude..."
                  className="col-span-2 rounded-lg border border-stone-200 bg-white px-2 py-1.5 outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    participants.length > 1 &&
                    setParticipants((prev) => prev.filter((x) => x.id !== p.id))
                  }
                  className="col-span-1 flex justify-center text-stone-400 hover:text-rose-500 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Results, Chart & Explanations */}
        <div className="lg:col-span-6 space-y-5">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-3xl border border-orange-100 bg-white p-4">
              <p className="text-[11px] font-semibold text-stone-500">Per Person</p>
              <p className="text-2xl font-extrabold text-[#E85517]">₹{plan.perPerson}</p>
            </div>
            <div className="rounded-3xl border border-orange-100 bg-white p-4">
              <p className="text-[11px] font-semibold text-stone-500">Total Cost</p>
              <p className="text-2xl font-extrabold text-stone-900">₹{plan.totalCost}</p>
            </div>
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-[11px] font-semibold text-emerald-700">Remaining</p>
              <p className="text-2xl font-extrabold text-emerald-800">₹{plan.budgetRemaining}</p>
            </div>
          </div>

          {/* Transparent Algorithm + Chart */}
          <div className="grid gap-4 sm:grid-cols-12 rounded-3xl border border-orange-100 bg-white p-5">
            <div className="sm:col-span-7 space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-[#E85517]">
                <Info className="h-4 w-4" /> Rule-Based Breakdown
              </p>
              {plan.explanations.map((line, i) => (
                <p key={i} className="flex items-start gap-2 text-xs text-stone-700">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{line}</span>
                </p>
              ))}
            </div>
            <div className="sm:col-span-5 h-36">
              {plan.categoryBreakdown.length > 0 && (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={plan.categoryBreakdown}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={28}
                      outerRadius={54}
                      paddingAngle={3}
                    >
                      {plan.categoryBreakdown.map((_, idx) => (
                        <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => `₹${v}`} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Recommended Dishes */}
          <div className="rounded-3xl border border-orange-100 bg-white p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-stone-900">
                Recommended Combination ({plan.recommendations.length} dishes)
              </h2>
              <button
                type="button"
                onClick={handleAddAllToCart}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FF6B2B] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#E85517] cursor-pointer"
              >
                <ShoppingBag className="h-3.5 w-3.5" /> Add Plan to Cart
              </button>
            </div>

            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {plan.recommendations.map(({ item, qty, reasons }) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-2xl bg-[#FFF8F0] p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <DietBadge diet={item.diet} />
                      <SpiceBadge spiceLevel={item.spiceLevel} />
                    </div>
                    <h3 className="mt-1 truncate text-xs font-bold text-stone-900">
                      {qty}× {item.name}
                    </h3>
                    <p className="truncate text-[11px] text-stone-500">{reasons[0]}</p>
                  </div>
                  <span className="text-sm font-extrabold text-stone-900">
                    ₹{item.price * qty}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
