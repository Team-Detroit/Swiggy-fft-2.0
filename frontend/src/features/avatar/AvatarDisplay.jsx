import { resolveAvatarConfig } from './avatarConfig';

export default function AvatarDisplay({
  avatar,
  seed = 'cravely',
  name = 'Student',
  size = 40,
  online = false,
  className = '',
}) {
  const c = resolveAvatarConfig(avatar, seed);
  const faceRx = c.faceShape === 'round' ? 17 : c.faceShape === 'square' ? 10 : 14;

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${className}`}
      style={{ width: size, height: size }}
      title={name}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="rounded-full overflow-hidden shadow-xs"
        aria-label={`${name} avatar`}
      >
        <circle cx="32" cy="32" r="32" fill={c.bgColor} />

        {/* Back hair for long/bob styles */}
        {(c.hairStyle === 'long' || c.hairStyle === 'bob') && (
          <path
            d={
              c.hairStyle === 'long'
                ? 'M14 26 C14 10 50 10 50 26 L52 52 L12 52 Z'
                : 'M15 26 C15 11 49 11 49 26 L49 42 L15 42 Z'
            }
            fill={c.hairColor}
          />
        )}

        {/* Top Bun */}
        {c.hairStyle === 'bun' && <circle cx="32" cy="10" r="7" fill={c.hairColor} />}

        {/* Curly Puff */}
        {c.hairStyle === 'curly' && (
          <g fill={c.hairColor}>
            <circle cx="20" cy="18" r="7" />
            <circle cx="32" cy="14" r="8" />
            <circle cx="44" cy="18" r="7" />
          </g>
        )}

        {/* Outfit */}
        <path d="M10 64 C13 48 51 48 54 64 Z" fill={c.outfitColor} />
        {c.outfit === 'hoodie' && (
          <path d="M22 51 Q32 58 42 51" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.65" fill="none" />
        )}
        {c.outfit === 'jacket' && (
          <path d="M26 50 L26 64 M38 50 L38 64" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.7" />
        )}
        {c.outfit === 'kurta' && (
          <path d="M32 50 L32 61" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
        )}

        {/* Neck & Ears */}
        <rect x="27" y="42" width="10" height="10" rx="4" fill={c.skinTone} />
        <circle cx="16.5" cy="33" r="3.5" fill={c.skinTone} />
        <circle cx="47.5" cy="33" r="3.5" fill={c.skinTone} />

        {/* Face */}
        <rect x="17" y="18" width="30" height="30" rx={faceRx} fill={c.skinTone} />

        {/* Cheeks */}
        <circle cx="22.5" cy="37" r="2.3" fill="#FB7185" fillOpacity="0.3" />
        <circle cx="41.5" cy="37" r="2.3" fill="#FB7185" fillOpacity="0.3" />

        {/* Front Hair */}
        {c.hairStyle === 'fade' ? (
          <path d="M17 24 C19 13 45 13 47 24 C40 19 24 20 17 24 Z" fill={c.hairColor} />
        ) : (
          <path d="M16 26 C18 13 46 13 48 26 C42 19 22 19 16 26 Z" fill={c.hairColor} />
        )}

        {/* Eyes */}
        {c.expression === 'wink' ? (
          <>
            <circle cx="26" cy="32" r="2.2" fill="#1E1B18" />
            <path d="M35 32 Q38 29.5 41 32" stroke="#1E1B18" strokeWidth="2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="26" cy="32" r="2.2" fill="#1E1B18" />
            <circle cx="38" cy="32" r="2.2" fill="#1E1B18" />
            <circle cx="26.7" cy="31.2" r="0.7" fill="#FFFFFF" />
            <circle cx="38.7" cy="31.2" r="0.7" fill="#FFFFFF" />
          </>
        )}

        {/* Mouth */}
        {c.expression === 'grin' && (
          <path d="M25 40 Q32 47 39 40 Z" fill="#FFFFFF" stroke="#1E1B18" strokeWidth="1.5" />
        )}
        {c.expression === 'chill' && (
          <path d="M27 42 Q32 44 37 41.5" stroke="#1E1B18" strokeWidth="2" strokeLinecap="round" />
        )}
        {(c.expression === 'smile' || c.expression === 'wink') && (
          <path d="M26 40 Q32 45.5 38 40" stroke="#1E1B18" strokeWidth="2.1" strokeLinecap="round" />
        )}

        {/* Accessories */}
        {c.accessory === 'glasses' && (
          <g stroke="#1E1B18" strokeWidth="1.8" fill="none">
            <circle cx="26" cy="32" r="4.8" />
            <circle cx="38" cy="32" r="4.8" />
            <line x1="30.8" y1="32" x2="33.2" y2="32" />
          </g>
        )}
        {c.accessory === 'shades' && (
          <g fill="#1E1B18">
            <rect x="20" y="28" width="11" height="7" rx="2.5" />
            <rect x="33" y="28" width="11" height="7" rx="2.5" />
            <line x1="31" y1="31" x2="33" y2="31" stroke="#1E1B18" strokeWidth="2" />
          </g>
        )}
        {c.accessory === 'cap' && (
          <g>
            <path d="M16 23 C16 12 48 12 48 23 Z" fill="#FF6B2B" />
            <rect x="14" y="21" width="36" height="4" rx="2" fill="#E85517" />
          </g>
        )}
        {c.accessory === 'headphones' && (
          <g>
            <path d="M15 32 C15 16 49 16 49 32" stroke="#1E1B18" strokeWidth="3.2" fill="none" />
            <rect x="12" y="28" width="5" height="10" rx="2.5" fill="#FF6B2B" />
            <rect x="47" y="28" width="5" height="10" rx="2.5" fill="#FF6B2B" />
          </g>
        )}
      </svg>

      {online && (
        <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
      )}
    </div>
  );
}
