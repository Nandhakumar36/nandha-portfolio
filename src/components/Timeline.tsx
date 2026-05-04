import { memo } from 'react';
import { motion } from 'framer-motion';
import type { ExperienceItem } from '@/types';
import Tag from './Tag';

interface TimelineProps {
  items: ExperienceItem[];
}

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

/**
 * Timeline component renders experience items as a vertical timeline.
 * Each item animates in from the left when it enters the viewport.
 */
const Timeline = memo(({ items }: TimelineProps) => {
  return (
    <div className="relative pl-10">
      {/* Vertical line */}
      <div className="timeline-line" />

      {items.map((item, idx) => (
        <motion.div
          key={`${item.company}-${idx}`}
          variants={itemVariants}
          className="relative mb-10 last:mb-0"
        >
          {/* Dot on the timeline */}
          <div className="absolute -left-10 top-1.5 flex items-center justify-center">
            <div className="h-4 w-4 rounded-full border-2 border-primary-500 bg-bg-elevated glow-primary" />
          </div>

          <div className="glass-card p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
              <div>
                <h3 className="text-lg font-semibold text-primary-token">{item.role}</h3>
                <p className="text-primary-400 font-medium text-sm">{item.company}</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-medium text-accent-400 bg-accent-500/10 border border-accent-500/20 rounded-full px-3 py-1">
                  {item.duration}
                </span>
                {item.location && (
                  <p className="text-muted-token text-xs mt-1">{item.location}</p>
                )}
              </div>
            </div>

            <ul className="mt-3 space-y-1.5">
              {item.highlights.map((h, i) => (
                <li key={i} className="flex gap-2 text-secondary-token text-sm">
                  <span className="text-primary-400 mt-0.5 shrink-0">▸</span>
                  {h}
                </li>
              ))}
            </ul>

            {item.tech && (
              <div className="flex flex-wrap gap-1.5 mt-4">
                {item.tech.map((t) => (
                  <Tag key={t} label={t} variant="primary" />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
});

Timeline.displayName = 'Timeline';
export default Timeline;
