import { memo } from 'react';
import { motion } from 'framer-motion';

interface TagProps {
  label: string;
  variant?: 'primary' | 'accent' | 'ghost';
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Reusable Tag / Badge component.
 * Variant-driven styling; memoised to prevent re-render on parent state changes.
 */
const Tag = memo(({ label, variant = 'ghost', size = 'sm', className = '' }: TagProps) => {
  const variantStyles = {
    primary: 'bg-primary-500/15 text-primary-300 border border-primary-500/30',
    accent: 'bg-accent-500/15 text-accent-400 border border-accent-500/30',
    ghost: 'bg-white/5 text-secondary-token border border-white/10',
  };

  const sizeStyles = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3.5 py-1 text-sm',
  };

  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={`
        inline-flex items-center rounded-full font-medium tracking-wide
        transition-colors duration-200
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
    >
      {label}
    </motion.span>
  );
});

Tag.displayName = 'Tag';
export default Tag;
