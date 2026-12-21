export default function CravelyLogo({ size = 36, showWordmark = true, showTagline = false }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm"
        aria-label="Cravely logo"
      >
        <defs>
          <linearGradient id="cravelyMarkGrad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6B2B" />
            <stop offset="100%" stopColor="#FF5A5F" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="18" fill="url(#cravelyMarkGrad)" />
        <path
          d="M32 13C22.6 13 15 20.4 15 29.5C15 39.8 28.4 49.6 31.1 51.5C31.6 51.9 32.4 51.9 32.9 51.5C35.6 49.6 49 39.8 49 29.5C49 20.4 41.4 13 32 13Z"
          fill="#FFFFFF"
          fillOpacity="0.18"
        />
        <path d="M21 30C21 36.1 25.9 41 32 41C38.1 41 43 36.1 43 30H21Z" fill="#FFFFFF" />
        <path
          d="M32 16C29.5 19.2 28.8 22.1 30.6 24.4C31.5 25.5 31.7 26.7 31 27.8C33.8 26.8 35.6 24.1 34.7 21.1C34.2 19.3 33.1 17.5 32 16Z"
          fill="#FBBF24"
        />
        <circle cx="25.5" cy="24" r="2.2" fill="#FFFFFF" />
        <circle cx="38.5" cy="24" r="2.2" fill="#FFFFFF" />
      </svg>

      {showWordmark && (
        <div className="leading-none">
          <span className="font-['Fraunces'] text-xl font-bold tracking-tight text-[#1E1B18]">
            Cravely
          </span>
          {showTagline && (
            <span className="hidden text-[10px] font-semibold text-stone-500 sm:block mt-0.5">
              Find Your Food. Find Your People.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
