import { Flame } from 'lucide-react';

export function DietBadge({ diet }) {
  const isVeg = diet === 'veg';
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1 ${
        isVeg
          ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
          : 'bg-rose-50 text-rose-700 ring-rose-200'
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`} />
      {isVeg ? 'Veg' : 'Non-Veg'}
    </span>
  );
}

export function SpiceBadge({ spiceLevel }) {
  const styles = {
    mild: 'bg-amber-50 text-amber-700',
    medium: 'bg-orange-50 text-orange-700',
    spicy: 'bg-rose-50 text-rose-700',
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold capitalize ${
        styles[spiceLevel] || styles.medium
      }`}
    >
      <Flame className="h-3 w-3" />
      {spiceLevel}
    </span>
  );
}
