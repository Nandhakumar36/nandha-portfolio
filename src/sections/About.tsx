import { memo } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper, { SectionTitle } from '@/components/SectionWrapper';
import { profile } from '@/data/profile';

const statVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

const STATS = [
  { value: '5+', label: 'Years Experience' },
  { value: '5+', label: 'Domain Platforms Built' },
  { value: '100K+', label: 'Daily Kafka Events' },
  { value: '40%', label: 'Incidents Reduced' },
  {value: '55%', label: 'Latency Reduced' },
];

const SPECIALIZATIONS = [
  'Microservices',
  'Event-Driven Architecture',
  'Domain-Driven Design',
  'EV Charging (OCPP/OCPI)',
  'Stripe Connect',
  'Real-Time Systems',
  'Cloud-Native (AWS)',
];

const About = memo(() => {
  return (
    <SectionWrapper id="about" className="bg-surface/30">
      <SectionTitle
        title="About Me"
        subtitle="Senior Full Stack Engineer specialising in distributed systems, event-driven architecture, and cloud-native platforms"
      />

      <div className="grid md:grid-cols-5 gap-12 items-start">
        {/* Text Block */}
        <motion.div
          variants={{ hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }}
          className="md:col-span-3 space-y-4"
        >
          {profile.bio.split('\n').filter(Boolean).map((para, i) => (
            <p key={i} className="text-secondary-token text-base leading-relaxed">
              {para.trim()}
            </p>
          ))}

          {/* Specialization tags */}
          <div className="pt-2 flex flex-wrap gap-2">
            {SPECIALIZATIONS.map((s) => (
              <span
                key={s}
                className="px-3 py-1 text-xs font-medium rounded-full bg-primary-500/10 border border-primary-500/25 text-primary-300"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            {profile.socials.github && (
              <a
                id="about-github"
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border border-subtle text-secondary-token hover:text-primary-token hover:border-primary-500/50 glass-card transition-all duration-200"
              >
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                GitHub
              </a>
            )}
            {profile.socials.linkedin && (
              <a
                id="about-linkedin"
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-primary-500/10 text-primary-300 border border-primary-500/30 hover:bg-primary-500/20 transition-all duration-200"
              >
                LinkedIn ↗
              </a>
            )}
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={{ hidden: { opacity: 0, x: 30 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, staggerChildren: 0.1 } } }}
          className="md:col-span-2 grid grid-cols-2 gap-4"
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={statVariants}
              className="glass-card p-5 text-center hover:glow-primary transition-all duration-300"
            >
              <div className={`text-3xl font-extrabold ${stat.label == "Latency Reduced" ? "text-accent-400" : "gradient-text"}`}>{stat.value}</div>
              <div className="text-xs text-muted-token mt-1 font-medium leading-tight">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
});

About.displayName = 'About';
export default About;
