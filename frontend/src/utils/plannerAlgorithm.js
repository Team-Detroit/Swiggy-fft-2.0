/**
 * Transparent Rule-Based Smart Group Food Planner
 * -----------------------------------------------
 * Aggregates participant preferences (diet, spice, exclusions, cravings, budget)
 * and builds a balanced group order from mock menu data, with alternative suggestions.
 */

export function generateGroupFoodPlan({ participants, totalBudget, foodItems, altOffset = 0 }) {
  const count = Math.max(1, participants.length);
  const budget = Math.max(150, Number(totalBudget) || 0);

  const vegCount = participants.filter((p) => p.diet === 'veg').length;
  const nonVegCount = count - vegCount;
  const spicyCount = participants.filter((p) => p.spice === 'spicy').length;
  const mildCount = participants.filter((p) => p.spice === 'mild').length;
  const mediumCount = count - spicyCount - mildCount;

  const exclusions = new Set(
    participants
      .flatMap((p) => (p.exclusions || '').split(','))
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean)
  );

  // Score each dish transparently
  const scored = foodItems
    .map((item) => {
      const nameLower = item.name.toLowerCase();
      const catLower = item.category.toLowerCase();
      for (const ex of exclusions) {
        if (nameLower.includes(ex) || catLower.includes(ex)) {
          return { item, score: -999, reasons: [`Excluded by group (${ex})`] };
        }
      }

      let score = 10;
      const reasons = [];

      if (item.diet === 'veg') {
        score += 18 + vegCount * 3;
        if (vegCount > 0) reasons.push(`Inclusive for ${vegCount} vegetarian guest(s)`);
      } else if (nonVegCount > 0) {
        score += 15 + nonVegCount * 4;
        reasons.push(`Matches ${nonVegCount} non-veg preference(s)`);
      } else {
        return { item, score: -999, reasons: ['Non-veg excluded for 100% veg group'] };
      }

      if (item.spiceLevel === 'spicy' && spicyCount > 0) {
        score += spicyCount * 3;
        reasons.push(`Fits ${spicyCount} spicy-food fan(s)`);
      } else if (item.spiceLevel === 'mild' && mildCount > 0) {
        score += mildCount * 3;
        reasons.push(`Mild profile for ${mildCount} guest(s)`);
      } else if (item.spiceLevel === 'medium') {
        score += 8;
        reasons.push('Crowd-friendly medium spice');
      }

      const cravingHits = participants.filter(
        (p) => p.craving && p.craving !== 'Any' && item.category.toLowerCase() === p.craving.toLowerCase()
      ).length;
      if (cravingHits > 0) {
        score += cravingHits * 12;
        reasons.push(`Matches ${cravingHits} guest craving(s) for ${item.category}`);
      }

      return { item, score, reasons };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  // Rotate slightly when user clicks "Show Alternative Combo"
  const rotated =
    altOffset > 0 && scored.length > 4
      ? [...scored.slice(altOffset % 4), ...scored.slice(0, altOffset % 4)]
      : scored;

  const selected = new Map();
  let spent = 0;

  const addUnit = (entry, qty = 1) => {
    if (!entry) return false;
    if (spent + entry.item.price * qty > budget) return false;
    const prev = selected.get(entry.item.id);
    if (prev) {
      prev.qty += qty;
    } else {
      selected.set(entry.item.id, { item: entry.item, qty, reasons: entry.reasons });
    }
    spent += entry.item.price * qty;
    return true;
  };

  // Ensure veg & non-veg representation first
  const vegMain = rotated.find((e) => e.item.diet === 'veg' && e.item.category !== 'Drinks' && e.item.category !== 'Desserts');
  const nonVegMain = rotated.find((e) => e.item.diet === 'non-veg');

  if (vegCount > 0 && vegMain) addUnit(vegMain, Math.min(Math.ceil(vegCount / 3), 3));
  if (nonVegCount > 0 && nonVegMain) addUnit(nonVegMain, Math.min(Math.ceil(nonVegCount / 3), 3));

  const targetUnits = Math.max(count, Math.ceil(count * 1.15));
  let guard = 0;
  while (guard < 30) {
    guard += 1;
    let added = false;
    for (const entry of rotated) {
      const totalUnits = Array.from(selected.values()).reduce((s, r) => s + r.qty, 0);
      if (totalUnits >= targetUnits) break;
      const currentQty = selected.get(entry.item.id)?.qty || 0;
      const maxPerDish = Math.max(2, Math.ceil(count / 3));
      if (currentQty < maxPerDish && addUnit(entry, 1)) {
        added = true;
      }
    }
    const totalUnits = Array.from(selected.values()).reduce((s, r) => s + r.qty, 0);
    if (!added || totalUnits >= targetUnits) break;
  }

  const recommendations = Array.from(selected.values());
  const totalCost = recommendations.reduce((sum, r) => sum + r.item.price * r.qty, 0);
  const perPerson = Math.round(totalCost / count);
  const budgetRemaining = Math.max(0, budget - totalCost);

  const categoryBreakdown = Object.entries(
    recommendations.reduce((acc, r) => {
      acc[r.item.category] = (acc[r.item.category] || 0) + r.item.price * r.qty;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  return {
    recommendations,
    totalCost,
    perPerson,
    budgetRemaining,
    categoryBreakdown,
    stats: { count, vegCount, nonVegCount, spicyCount, mediumCount, mildCount },
    explanations: [
      `Dietary Split: ${vegCount} Veg & ${nonVegCount} Non-Veg across ${count} participants.`,
      `Spice Mix: ${spicyCount} Spicy, ${mediumCount} Medium, ${mildCount} Mild.`,
      exclusions.size > 0
        ? `Exclusions Applied: ${Array.from(exclusions).join(', ')}.`
        : 'No dietary exclusions specified.',
      `Budget Fit: ₹${totalCost} allocated out of ₹${budget} (₹${perPerson}/person, ₹${budgetRemaining} remaining).`,
    ],
  };
}
