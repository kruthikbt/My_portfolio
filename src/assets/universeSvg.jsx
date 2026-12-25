/**
 * Futuristic SVG visual marks and telemetry reticles used in HUD overlays and emblems.
 */
export function BrandEmblem({ className = 'w-9 h-9' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="brandOrbit" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <circle
        cx="32"
        cy="32"
        r="27"
        stroke="url(#brandOrbit)"
        strokeWidth="1.3"
        strokeDasharray="5 4"
        opacity="0.7"
      />
      <polygon
        points="32,10 51,21 51,43 32,54 13,43 13,21"
        stroke="url(#brandOrbit)"
        strokeWidth="1.75"
        fill="rgba(7, 17, 38, 0.85)"
      />
      <path
        d="M25 22v20M25 32l11-10M28 30l9 12"
        stroke="#e0f2fe"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="45" cy="19" r="2.3" fill="#22d3ee" />
    </svg>
  );
}

export function OrbitalReticle({ className = 'w-40 h-40' }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <circle cx="100" cy="100" r="88" stroke="rgba(34,211,238,0.18)" strokeDasharray="3 6" />
      <circle cx="100" cy="100" r="64" stroke="rgba(59,130,246,0.22)" />
      <path d="M100 4v14M100 182v14M4 100h14M182 100h14" stroke="rgba(34,211,238,0.35)" strokeWidth="1.5" />
    </svg>
  );
}
