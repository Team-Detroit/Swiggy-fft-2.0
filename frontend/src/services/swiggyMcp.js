import { DEMO_OFFERS, FOOD_ITEMS } from '../data/demoData';

/**
 * Swiggy Food MCP Integration Layer
 * ---------------------------------
 * Connects to a server-side Swiggy Food MCP bridge when VITE_SWIGGY_MCP_ENDPOINT
 * is configured. Credentials and tokens must NEVER live in frontend code.
 *
 * When MCP is unavailable, every method transparently returns a clearly labelled
 * `simulated-demo` response without inventing live restaurant availability or prices.
 */

const MCP_ENDPOINT = import.meta.env.VITE_SWIGGY_MCP_ENDPOINT || '';

export function getMcpStatus() {
  if (MCP_ENDPOINT) {
    return {
      connected: true,
      mode: 'live-mcp',
      label: 'Swiggy MCP Bridge Connected',
      endpointConfigured: true,
    };
  }
  return {
    connected: false,
    mode: 'simulated-demo',
    label: 'Simulated Demo Mode (Swiggy MCP Offline)',
    endpointConfigured: false,
  };
}

async function callMcpBridge(action, payload = {}) {
  if (!MCP_ENDPOINT) {
    return null;
  }
  try {
    const res = await fetch(`${MCP_ENDPOINT.replace(/\/$/, '')}/${action}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error(`MCP bridge HTTP ${res.status}`);
    }
    const data = await res.json();
    return { source: 'live-mcp', data };
  } catch (error) {
    console.warn(`[Swiggy MCP] Falling back to simulated demo for "${action}":`, error.message);
    return null;
  }
}

export async function discoverRestaurants(campusLocation = 'Main Campus Gate') {
  const live = await callMcpBridge('discover-restaurants', { location: campusLocation });
  if (live) return live;

  return {
    source: 'simulated-demo',
    note: 'Simulated campus kitchens for prototype demonstration. Not live Swiggy inventory.',
    restaurants: [
      { id: 'rest-1', name: 'Campus Oven & Crust (Demo)', cuisine: 'Pizzas, Italian', eta: '22-28 mins', rating: 4.6 },
      { id: 'rest-2', name: 'Hostel Smash Kitchen (Demo)', cuisine: 'Burgers, Wraps', eta: '18-24 mins', rating: 4.5 },
      { id: 'rest-3', name: 'Nawab Bowl House (Demo)', cuisine: 'Biryani, Bowls', eta: '25-32 mins', rating: 4.7 },
      { id: 'rest-4', name: 'Midnight Momo & Ramen Bar (Demo)', cuisine: 'Asian, Momos', eta: '20-26 mins', rating: 4.6 },
    ],
  };
}

export async function getMenu(category = 'All') {
  const live = await callMcpBridge('get-menu', { category });
  if (live) return live;

  const items =
    category === 'All'
      ? FOOD_ITEMS
      : FOOD_ITEMS.filter((item) => item.category.toLowerCase() === category.toLowerCase());

  return {
    source: 'simulated-demo',
    items,
  };
}

export async function getVariantsAndAddons(itemId) {
  const live = await callMcpBridge('get-variants-addons', { itemId });
  if (live) return live;

  const item = FOOD_ITEMS.find((entry) => entry.id === itemId);
  return {
    source: 'simulated-demo',
    itemId,
    customizationGroups: item ? item.customizationGroups : [],
  };
}

export async function syncCartOperation(operation, cartPayload) {
  const live = await callMcpBridge('cart-operation', { operation, ...cartPayload });
  if (live) return live;

  return {
    source: 'simulated-demo',
    operation,
    status: 'ok',
    timestamp: new Date().toISOString(),
  };
}

export async function validateAndApplyCoupon(code, subtotal, context = { isGroupOrder: false }) {
  const normalized = (code || '').trim().toUpperCase();
  const live = await callMcpBridge('apply-coupon', { code: normalized, subtotal, context });
  if (live) return live;

  const offer = DEMO_OFFERS.find((o) => o.code === normalized);
  if (!offer) {
    return {
      source: 'simulated-demo',
      valid: false,
      discount: 0,
      message: 'Coupon code not found in demo offers.',
    };
  }

  if (subtotal < offer.minOrder) {
    return {
      source: 'simulated-demo',
      valid: false,
      discount: 0,
      message: `Add ₹${offer.minOrder - subtotal} more to unlock ${offer.code} (min order ₹${offer.minOrder}).`,
    };
  }

  if (offer.requiresGroupOrder && !context.isGroupOrder) {
    return {
      source: 'simulated-demo',
      valid: false,
      discount: 0,
      message: `${offer.code} is valid on Group Orders or Campus Celebrations.`,
    };
  }

  let discount = 0;
  if (offer.discountType === 'percent') {
    discount = Math.round((subtotal * offer.discountValue) / 100);
    if (offer.maxDiscount) {
      discount = Math.min(discount, offer.maxDiscount);
    }
  } else {
    discount = offer.discountValue;
  }

  discount = Math.min(discount, subtotal);

  return {
    source: 'simulated-demo',
    valid: true,
    offer,
    discount,
    message: `${offer.code} applied! You save ₹${discount} (Demo Offer).`,
  };
}
