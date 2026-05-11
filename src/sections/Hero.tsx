import { memo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '@/data/profile';

const TYPING_ROLES = [
  profile.role,
  'Node.js & TypeScript Engineer',
  'Kafka & Event-Driven Architect',
  'React & Next.js Developer',
  'Distributed Systems Engineer',
];

const TECH_BADGES = [
  'Node.js', 'TypeScript', 'Kafka', 'Redis', 'React.js',
  'NestJS', 'PostgreSQL', 'AWS', 'Docker', 'Next.js',
];

const STATS = [
  { value: '5+', label: 'Years Experience' },
  { value: '100K+', label: 'Daily Events (Kafka)' },
  { value: '10000+', label: 'Charge Points' },
  { value: '55%', label: 'Latency Reduced' },
];

/** Typewriter effect — cycles through role strings */
function useTypewriter(strings: string[], speed = 60, pause = 2000) {
  const [displayText, setDisplayText] = useState('');
  const [stringIdx, setStringIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = strings[stringIdx];
    const delay = isDeleting ? speed / 2 : charIdx === current.length ? pause : speed;

    const t = setTimeout(() => {
      if (!isDeleting && charIdx === current.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIdx === 0) {
        setIsDeleting(false);
        setStringIdx((i) => (i + 1) % strings.length);
      } else {
        setCharIdx((i) => i + (isDeleting ? -1 : 1));
        setDisplayText(current.slice(0, charIdx + (isDeleting ? -1 : 1)));
      }
    }, delay);

    return () => clearTimeout(t);
  }, [charIdx, isDeleting, stringIdx, strings, speed, pause]);

  return displayText;
}

const Hero = memo(() => {
  const role = useTypewriter(TYPING_ROLES);

  return (
    <section id="home" aria-label="Hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background ambient blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary-600/20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-accent-500/15 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-primary-900/20 blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(var(--border-subtle) 1px, transparent 1px),
                            linear-gradient(90deg, var(--border-subtle) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Avatar */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 150 }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <img
              src={profile.avatar}
              alt={`${profile.name} avatar`}
              className="h-28 w-28 rounded-full border-2 border-primary-500/50 glow-primary"
            />
            <div className="absolute bottom-1 right-1 h-4 w-4 rounded-full bg-accent-400 border-2 border-bg-base" />
          </div>
        </motion.div>

        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-accent-400 font-medium tracking-widest uppercase text-sm mb-2"
        >
          — Hello, I&apos;m
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-5xl md:text-7xl font-extrabold mb-4 text-primary-token leading-tight"
        >
          {profile.name}
        </motion.h1>

        {/* Typewriter role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl font-semibold text-secondary-token mb-2 min-h-[2rem]"
          aria-label={`Role: ${profile.role}`}
        >
          <span className="gradient-text">{role}</span>
          <span className="ml-0.5 animate-pulse text-primary-400">|</span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="text-secondary-token text-base md:text-lg max-w-xl mx-auto mb-8"
        >
          {profile.tagline}
        </motion.p>

        {/* Tech badge strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
          aria-label="Core technologies"
        >
          {TECH_BADGES.map((badge, i) => (
            <motion.span
              key={badge}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.05 }}
              whileHover={{ scale: 1.1, y: -2 }}
              className="px-3 py-1 text-xs font-medium rounded-full bg-primary-500/10 border border-primary-500/25 text-primary-300 cursor-default"
            >
              {badge}
            </motion.span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <motion.a
            id="hero-view-work"
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(99,102,241,0.5)' }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3 rounded-xl font-semibold text-sm bg-primary-500 text-white hover:bg-primary-400 transition-colors duration-200"
          >
            View My Work
          </motion.a>

          {profile.resumeUrl && (
            <motion.a
              id="hero-download-resume"
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3 rounded-xl font-semibold text-sm border border-subtle text-primary-token glass-card hover:border-primary-500/50 transition-colors duration-200"
            >
              Download Resume ↗
            </motion.a>
          )}
        </motion.div>

        {/* Metrics stat cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 max-w-2xl mx-auto"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.05 + i * 0.08 }}
              whileHover={{ scale: 1.04 }}
              className="glass-card p-4 text-center hover:glow-primary transition-all duration-300"
            >
              <div className="text-2xl font-extrabold gradient-text">{stat.value}</div>
              <div className="text-xs text-muted-token mt-1 leading-tight">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="flex justify-center gap-6"
        >
          {profile.socials.github && (
            <a
              id="hero-github"
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-muted-token hover:text-primary-token transition-colors text-xl"
            >
              <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
          )}
          {profile.socials.linkedin && (
            <a
              id="hero-linkedin"
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-muted-token hover:text-primary-token transition-colors"
            >
              <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          )}
          {profile.socials.email && (
            <a
              id="hero-email"
              href={`mailto:${profile.socials.email}`}
              aria-label="Send email"
              className="text-muted-token hover:text-primary-token transition-colors"
            >
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          )}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-1 text-muted-token"
          >
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';
export default Hero;
