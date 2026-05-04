import { memo, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionWrapper, { SectionTitle } from '@/components/SectionWrapper';
import Card from '@/components/Card';
import Tag from '@/components/Tag';
import { profile } from '@/data/profile';
import type { Project } from '@/types';

// ─── ProjectCard ─────────────────────────────────────────────────────────────
const ProjectCard = memo(({ project }: { project: Project }) => (
  <Card className="flex flex-col h-full">
    <div className="flex items-start justify-between mb-3">
      <div className="flex items-center gap-2">
        {/* Folder icon */}
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="text-primary-400" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
        </svg>
        {project.featured && (
          <span className="text-xs font-semibold text-accent-400 bg-accent-500/10 border border-accent-500/20 rounded-full px-2 py-0.5">
            Featured
          </span>
        )}
      </div>

      {/* External links */}
      <div className="flex gap-2">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} on GitHub`}
            className="text-muted-token hover:text-primary-token transition-colors"
          >
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} live demo`}
            className="text-muted-token hover:text-accent-400 transition-colors"
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        )}
      </div>
    </div>

    <h3 className="text-lg font-semibold text-primary-token mb-2">{project.name}</h3>
    <p className="text-secondary-token text-sm leading-relaxed flex-1">{project.description}</p>

    <div className="flex flex-wrap gap-1.5 mt-4">
      {project.tech.map((t) => (
        <Tag key={t} label={t} variant="primary" />
      ))}
    </div>
  </Card>
));

ProjectCard.displayName = 'ProjectCard';

// ─── Projects Section ─────────────────────────────────────────────────────────
const Projects = memo(() => {
  const [showAll, setShowAll] = useState(false);

  const displayedProjects = useMemo(
    () => (showAll ? profile.projects : profile.projects.filter((p) => p.featured)),
    [showAll],
  );

  return (
    <SectionWrapper id="projects">
      <SectionTitle
        title="Projects"
        subtitle="A selection of work I'm proud of"
      />

      <AnimatePresence mode="popLayout">
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {displayedProjects.map((project) => (
            <motion.div
              key={project.name}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {!showAll && profile.projects.length > 3 && (
        <div className="mt-10 text-center">
          <motion.button
            id="show-all-projects"
            onClick={() => setShowAll(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="
              px-7 py-3 rounded-xl text-sm font-semibold
              glass-card border border-subtle text-secondary-token
              hover:text-primary-token hover:border-primary-500/50
              transition-all duration-200 cursor-pointer
            "
          >
            View All Projects →
          </motion.button>
        </div>
      )}
    </SectionWrapper>
  );
});

Projects.displayName = 'Projects';
export default Projects;
