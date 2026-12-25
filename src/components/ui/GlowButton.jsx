import { motion } from 'framer-motion';

const VARIANTS = {
  primary:
    'bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-slate-950 font-semibold shadow-[0_0_26px_rgba(34,211,238,0.34)] hover:shadow-[0_0_34px_rgba(34,211,238,0.52)]',
  secondary:
    'glass-surface text-slate-100 border border-cyan-400/25 hover:border-cyan-300/60 hover:bg-sky-950/40',
  ghost:
    'text-slate-300 hover:text-cyan-300 hover:bg-white/5 border border-transparent hover:border-white/10',
};

/**
 * Accessible futuristic button or anchor with Framer Motion micro-interactions.
 */
export function GlowButton({
  children,
  variant = 'primary',
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClass = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm tracking-wide transition-all duration-200 cursor-pointer select-none ${
    VARIANTS[variant] || VARIANTS.primary
  } ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className={baseClass}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={baseClass}
      {...props}
    >
      {children}
    </motion.button>
  );
}
