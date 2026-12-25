import { useRef } from 'react';

/**
 * Reusable glassmorphic container with subtle cyan/violet edge refraction
 * and classic cursor-tracking radial spotlight sheen when interactive.
 */
export function GlassPanel({
  children,
  className = '',
  interactive = false,
  as: Component = 'div',
  ...props
}) {
  const panelRef = useRef(null);

  const handlePointerMove = (event) => {
    if (!interactive || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    panelRef.current.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    panelRef.current.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={panelRef}
      onPointerMove={interactive ? handlePointerMove : undefined}
      className={`glass-surface group rounded-2xl relative overflow-hidden ${
        interactive ? 'glass-surface-interactive' : ''
      } ${className}`}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent"
      />
      {interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(56, 189, 248, 0.11), transparent 65%)',
          }}
        />
      )}
      {children}
    </Component>
  );
}
