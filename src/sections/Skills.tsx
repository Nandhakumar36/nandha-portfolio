import { memo, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionWrapper, { SectionTitle } from '@/components/SectionWrapper';
import { profile } from '@/data/profile';

/** Animated skill bar */
const SkillBar = memo(({ name, level }: { name: string; level?: number }) => (
  <motion.div
    variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}
    className="group"
  >
    <div className="flex justify-between mb-1.5">
      <span className="text-sm text-secondary-token font-medium group-hover:text-primary-token transition-colors">
        {name}
      </span>
      {level !== undefined && (
        <span className="text-xs text-muted-token tabular-nums">{level}%</span>
      )}
    </div>
    {level !== undefined && (
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
        />
      </div>
    )}
  </motion.div>
));

SkillBar.displayName = 'SkillBar';

const Skills = memo(() => {
  const categories = profile.skillCategories;
  const [activeCategory, setActiveCategory] = useState(categories[0].label);

  const activeItems = useMemo(
    () => categories.find((c) => c.label === activeCategory)?.items ?? [],
    [activeCategory, categories],
  );

  const allSkills = useMemo(() => {
    const rawList = Object.values(profile.skills).flat();
    return Array.from(new Map(rawList.map((s) => [s.name, s])).values());
  }, []);


  return (
    <SectionWrapper id="skills">
      <SectionTitle
        title="Skills & Expertise"
        subtitle="8 categories covering the full distributed systems stack — from frontend to event streaming"
      />

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Skill categories">
        {categories.map((cat) => (
          <motion.button
            key={cat.label}
            id={`skill-tab-${cat.label.toLowerCase()}`}
            role="tab"
            aria-selected={activeCategory === cat.label}
            onClick={() => setActiveCategory(cat.label)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className={`
              px-4 py-2 rounded-full text-sm font-medium cursor-pointer border-0
              transition-all duration-200 flex items-center gap-2
              ${activeCategory === cat.label
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                : 'glass-card text-secondary-token hover:text-primary-token'}
            `}
          >
            <span role="img" aria-label={cat.label}>{cat.icon}</span>
            {cat.label}
          </motion.button>
        ))}
      </div>

      {/* Skills Panel */}
      <div
        role="tabpanel"
        aria-label={`${activeCategory} skills`}
        className="max-w-2xl mx-auto glass-card p-6 md:p-8"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            {activeItems.map((skill) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* All skills raw tags for mobile/overview */}
      <div className="mt-10 text-center">
        <p className="text-muted-token text-xs uppercase tracking-widest mb-4">All Technologies</p>
        <div className="flex flex-wrap justify-center gap-2">
          {allSkills.map((s) => (
            <motion.span
              key={s.name}
              whileHover={{ scale: 1.08 }}
              className="px-3 py-1 text-xs rounded-full bg-white/5 border border-subtle text-secondary-token"
            >
              {s.name}
            </motion.span>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
});

Skills.displayName = 'Skills';
export default Skills;
