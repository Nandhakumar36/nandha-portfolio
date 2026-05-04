import { memo } from 'react';
import { motion } from 'framer-motion';

interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

/**
 * SectionWrapper provides:
 * 1. Correct `id` for scroll-spy targeting
 * 2. Shared section-padding utility class
 * 3. Staggered children animation via Framer Motion variants
 * All sections must use this wrapper for consistent layout & a11y.
 */
const SectionWrapper = memo(({ id, children, className = '' }: SectionWrapperProps) => {
  return (
    <motion.section
      id={id}
      aria-label={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={containerVariants}
      className={`section-padding relative z-10 ${className}`}
    >
      <div className="max-w-6xl mx-auto">
        {children}
      </div>
    </motion.section>
  );
});

SectionWrapper.displayName = 'SectionWrapper';

/** Shared heading component for section titles */
export const SectionTitle = memo(({ title, subtitle }: { title: string; subtitle?: string }) => (
  <motion.div
    variants={{ hidden: { opacity: 0, y: -10 }, visible: { opacity: 1, y: 0 } }}
    className="mb-12 text-center"
  >
    <h2 className="text-3xl md:text-4xl font-bold text-primary-token mb-3">
      {title}
    </h2>
    {subtitle && (
      <p className="text-secondary-token max-w-2xl mx-auto">{subtitle}</p>
    )}
    <div className="mt-4 mx-auto h-1 w-16 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
  </motion.div>
));

SectionTitle.displayName = 'SectionTitle';

export default SectionWrapper;
