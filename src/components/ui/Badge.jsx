/**
 * Compact luminous pill badge for tech tags and sector telemetry.
 */
export function Badge({ children, tone = 'cyan', className = '' }) {
  const tones = {
    cyan: 'border-cyan-400/25 bg-cyan-950/35 text-cyan-200',
    blue: 'border-blue-400/25 bg-blue-950/35 text-blue-200',
    violet: 'border-violet-400/25 bg-violet-950/35 text-violet-200',
    slate: 'border-slate-500/25 bg-slate-900/50 text-slate-300',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${
        tones[tone] || tones.cyan
      } ${className}`}
    >
      {children}
    </span>
  );
}
