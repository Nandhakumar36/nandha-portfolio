import { memo } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  /** Optional click handler for keyboard/mouse accessibility */
  onClick?: () => void;
}

/**
 * Reusable glassmorphism Card component.
 * Wraps content in a motion div with enter animation + optional hover lift.
 * Uses CSS variables from the design system for theme-agnostic styling.
 */
const Card = memo(({ children, className = '', hover = true, onClick }: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
      className={`glass-card p-6 transition-shadow duration-300 ${hover ? 'hover:glow-primary cursor-pointer' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
});

Card.displayName = 'Card';
export default Card;
