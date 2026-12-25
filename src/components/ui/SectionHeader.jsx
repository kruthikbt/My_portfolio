/**
 * Consistent sector header establishing visual rhythm across the connected universe.
 */
export function SectionHeader({ sectorCode, sectorLabel, title, description, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-3 max-w-2xl ${alignClass}`}>
      <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-950/30 px-3.5 py-1 text-xs font-mono-tech uppercase tracking-[0.2em] text-cyan-300">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
        <span>Sector {sectorCode}</span>
        <span className="text-slate-500">//</span>
        <span className="text-slate-200">{sectorLabel}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-50">
        {title}
      </h2>
      {description && (
        <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed">{description}</p>
      )}
    </div>
  );
}
