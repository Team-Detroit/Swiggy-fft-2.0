export const SKIN_TONES = [
  { id: 'porcelain', label: 'Fair', hex: '#FDE2C8' },
  { id: 'warm-ivory', label: 'Warm', hex: '#F3C9A4' },
  { id: 'honey', label: 'Honey', hex: '#DDA97B' },
  { id: 'caramel', label: 'Caramel', hex: '#BD8154' },
  { id: 'espresso', label: 'Rich', hex: '#8B5434' },
  { id: 'deep', label: 'Deep', hex: '#5D3620' },
];

export const FACE_SHAPES = ['oval', 'round', 'square'];

export const HAIR_STYLES = [
  { id: 'short', label: 'Short Crop' },
  { id: 'curly', label: 'Curly Puff' },
  { id: 'long', label: 'Long Waves' },
  { id: 'bun', label: 'Top Bun' },
  { id: 'fade', label: 'Side Fade' },
  { id: 'bob', label: 'Classic Bob' },
];

export const HAIR_COLORS = [
  { id: 'jet', label: 'Jet Black', hex: '#1F1A17' },
  { id: 'espresso', label: 'Dark Brown', hex: '#432B1E' },
  { id: 'chestnut', label: 'Chestnut', hex: '#7A4528' },
  { id: 'auburn', label: 'Auburn', hex: '#A83F28' },
  { id: 'honey', label: 'Golden', hex: '#D49A42' },
  { id: 'coral', label: 'Cravely Coral', hex: '#FF5A5F' },
];

export const EXPRESSIONS = [
  { id: 'smile', label: 'Warm Smile' },
  { id: 'grin', label: 'Big Grin' },
  { id: 'wink', label: 'Playful Wink' },
  { id: 'chill', label: 'Chill Vibe' },
];

export const OUTFITS = [
  { id: 'hoodie', label: 'Campus Hoodie' },
  { id: 'tee', label: 'Crew Tee' },
  { id: 'jacket', label: 'Varsity Jacket' },
  { id: 'kurta', label: 'Festive Kurta' },
];

export const OUTFIT_COLORS = [
  { id: 'orange', label: 'Cravely Orange', hex: '#FF6B2B' },
  { id: 'charcoal', label: 'Charcoal', hex: '#272320' },
  { id: 'coral', label: 'Coral', hex: '#FF5A5F' },
  { id: 'mustard', label: 'Mustard', hex: '#F59E0B' },
  { id: 'teal', label: 'Mint Teal', hex: '#0D9488' },
  { id: 'indigo', label: 'Campus Blue', hex: '#4F46E5' },
];

export const ACCESSORIES = [
  { id: 'none', label: 'None' },
  { id: 'glasses', label: 'Round Glasses' },
  { id: 'shades', label: 'Cool Shades' },
  { id: 'cap', label: 'Orange Cap' },
  { id: 'headphones', label: 'Headphones' },
];

export const BG_COLORS = [
  '#FFE9DC',
  '#FEF3C7',
  '#E0F2FE',
  '#DCFCE7',
  '#FCE7F3',
  '#EDE9FE',
];

function hashSeed(seedStr) {
  const str = String(seedStr || 'cravely-default');
  let hash = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

/**
 * Deterministically generates a consistent cartoon avatar configuration
 * from a user/student ID. Same ID always produces the exact same avatar.
 */
export function generateAvatarFromSeed(seed) {
  const h = hashSeed(seed);
  return {
    skinTone: SKIN_TONES[h % SKIN_TONES.length].hex,
    faceShape: FACE_SHAPES[(h >> 3) % FACE_SHAPES.length],
    hairStyle: HAIR_STYLES[(h >> 5) % HAIR_STYLES.length].id,
    hairColor: HAIR_COLORS[(h >> 7) % HAIR_COLORS.length].hex,
    expression: EXPRESSIONS[(h >> 9) % EXPRESSIONS.length].id,
    outfit: OUTFITS[(h >> 11) % OUTFITS.length].id,
    outfitColor: OUTFIT_COLORS[(h >> 13) % OUTFIT_COLORS.length].hex,
    accessory: ACCESSORIES[(h >> 15) % ACCESSORIES.length].id,
    bgColor: BG_COLORS[(h >> 17) % BG_COLORS.length],
  };
}

export function resolveAvatarConfig(avatarData, fallbackSeed = 'cravely') {
  if (!avatarData) return generateAvatarFromSeed(fallbackSeed);
  if (typeof avatarData === 'object') {
    return { ...generateAvatarFromSeed(fallbackSeed), ...avatarData };
  }
  if (typeof avatarData === 'string' && avatarData.startsWith('avatar://')) {
    try {
      const parsed = JSON.parse(avatarData.slice('avatar://'.length));
      return { ...generateAvatarFromSeed(fallbackSeed), ...parsed };
    } catch {
      return generateAvatarFromSeed(fallbackSeed);
    }
  }
  return generateAvatarFromSeed(fallbackSeed);
}

export function serializeAvatarConfig(config) {
  return `avatar://${JSON.stringify(config)}`;
}

/**
 * Renders a self-contained SVG string for use inside Leaflet divIcon markers.
 */
export function renderAvatarSvgString(avatarData, fallbackSeed = 'cravely', size = 40) {
  const c = resolveAvatarConfig(avatarData, fallbackSeed);
  const rx = c.faceShape === 'round' ? 18 : c.faceShape === 'square' ? 11 : 15;
  const mouth =
    c.expression === 'grin'
      ? '<path d="M25 41 Q32 48 39 41 Z" fill="#FFFFFF" stroke="#1E1B18" stroke-width="1.5"/>'
      : c.expression === 'chill'
      ? '<path d="M27 42 Q32 44 37 42" stroke="#1E1B18" stroke-width="2" stroke-linecap="round" fill="none"/>'
      : '<path d="M26 40 Q32 46 38 40" stroke="#1E1B18" stroke-width="2.2" stroke-linecap="round" fill="none"/>';

  const eyes =
    c.expression === 'wink'
      ? '<circle cx="26" cy="32" r="2.2" fill="#1E1B18"/><path d="M35 32 Q38 30 41 32" stroke="#1E1B18" stroke-width="2" stroke-linecap="round" fill="none"/>'
      : '<circle cx="26" cy="32" r="2.2" fill="#1E1B18"/><circle cx="38" cy="32" r="2.2" fill="#1E1B18"/>';

  const glasses =
    c.accessory === 'glasses'
      ? '<circle cx="26" cy="32" r="5" fill="none" stroke="#1E1B18" stroke-width="1.8"/><circle cx="38" cy="32" r="5" fill="none" stroke="#1E1B18" stroke-width="1.8"/><line x1="31" y1="32" x2="33" y2="32" stroke="#1E1B18" stroke-width="1.8"/>'
      : c.accessory === 'shades'
      ? '<rect x="20" y="28" width="11" height="7" rx="2.5" fill="#1E1B18"/><rect x="33" y="28" width="11" height="7" rx="2.5" fill="#1E1B18"/><line x1="31" y1="31" x2="33" y2="31" stroke="#1E1B18" stroke-width="2"/>'
      : '';

  const cap =
    c.accessory === 'cap'
      ? '<path d="M17 24 C17 14 47 14 47 24 Z" fill="#FF6B2B"/><rect x="15" y="22" width="34" height="4" rx="2" fill="#E85517"/>'
      : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="32" fill="${c.bgColor}"/>
    <path d="M12 64 C14 50 50 50 52 64 Z" fill="${c.outfitColor}"/>
    <rect x="27" y="42" width="10" height="10" rx="4" fill="${c.skinTone}"/>
    <ellipse cx="32" cy="21" rx="18" ry="12" fill="${c.hairColor}"/>
    <rect x="17" y="18" width="30" height="30" rx="${rx}" fill="${c.skinTone}"/>
    <path d="M17 25 C20 14 44 14 47 25 C42 20 22 20 17 25 Z" fill="${c.hairColor}"/>
    ${eyes}${mouth}${glasses}${cap}
  </svg>`;
}
