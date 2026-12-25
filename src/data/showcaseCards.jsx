/**
 * Bespoke dark-blue geometric SVG previews for Certificate & Workshop showcase cards.
 */
export function ShowcaseCardArtwork({ card, className = 'w-full h-full' }) {
  const isCert = card.type === 'Certificate';

  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bg-${card.id}`} x1="0" y1="0" x2="320" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#071229" />
          <stop offset="55%" stopColor="#0b1b3d" />
          <stop offset="100%" stopColor="#050b1a" />
        </linearGradient>
        <radialGradient id={`glow-${card.id}`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={card.accent} stopOpacity="0.32" />
          <stop offset="100%" stopColor={card.accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="320" height="200" rx="14" fill={`url(#bg-${card.id})`} />
      <rect width="320" height="200" rx="14" fill={`url(#glow-${card.id})`} />

      <path
        d="M0 50h320M0 100h320M0 150h320M80 0v200M160 0v200M240 0v200"
        stroke="rgba(148,163,184,0.08)"
        strokeWidth="1"
      />

      {isCert ? (
        <>
          <rect
            x="18"
            y="18"
            width="284"
            height="164"
            rx="10"
            stroke={card.accent}
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <rect
            x="26"
            y="26"
            width="268"
            height="148"
            rx="7"
            stroke="rgba(224,242,254,0.16)"
            strokeDasharray="4 4"
          />
          <rect x="44" y="46" width="94" height="8" rx="4" fill={card.accent} fillOpacity="0.7" />
          <rect x="44" y="66" width="160" height="12" rx="4" fill="#e2e8f0" fillOpacity="0.88" />
          <rect x="44" y="88" width="128" height="7" rx="3.5" fill="#94a3b8" fillOpacity="0.45" />
          <rect x="44" y="132" width="78" height="6" rx="3" fill="#64748b" fillOpacity="0.55" />

          <circle cx="246" cy="124" r="24" fill="#040b1c" stroke={card.accent} strokeWidth="2" />
          <circle cx="246" cy="124" r="15" stroke={card.accent} strokeOpacity="0.5" strokeDasharray="3 2" />
          <path
            d="M239 124l5 5 10-10"
            stroke="#e0f2fe"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <>
          <rect
            x="38"
            y="34"
            width="244"
            height="120"
            rx="12"
            fill="#040a18"
            stroke={card.accent}
            strokeOpacity="0.42"
            strokeWidth="1.5"
          />
          <path
            d="M58 112c24-34 48-34 72-8s48 26 72-12 40-26 60-6"
            stroke={card.accent}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="130" cy="104" r="5" fill="#e0f2fe" />
          <circle cx="202" cy="92" r="5" fill={card.accent} />
          <circle cx="76" cy="168" r="10" fill="#1e293b" stroke={card.accent} strokeOpacity="0.35" />
          <circle cx="118" cy="170" r="11" fill="#1e293b" stroke={card.accent} strokeOpacity="0.45" />
          <circle cx="160" cy="167" r="12" fill="#0f172a" stroke={card.accent} strokeOpacity="0.65" />
          <circle cx="202" cy="170" r="11" fill="#1e293b" stroke={card.accent} strokeOpacity="0.45" />
          <circle cx="244" cy="168" r="10" fill="#1e293b" stroke={card.accent} strokeOpacity="0.35" />
          <path
            d="M24 38V24h14M282 24h14v14M24 162v14h14M296 162v14h-14"
            stroke={card.accent}
            strokeOpacity="0.6"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}
