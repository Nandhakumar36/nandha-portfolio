import { memo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import type { NavSection } from '@/types';

const NAV_LINKS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

/** Scroll to a section by id with smooth behavior */
const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// ─── Theme Toggle Button ──────────────────────────────────────────────────────
const ThemeToggle = memo(() => {
  const { theme, toggleTheme } = useAppStore();
  return (
    <motion.button
      id="theme-toggle"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      onClick={toggleTheme}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="
        relative h-8 w-16 rounded-full border border-subtle
        bg-elevated flex items-center px-1 cursor-pointer
        transition-colors duration-300
      "
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={`
          h-6 w-6 rounded-full flex items-center justify-center text-sm
          ${theme === 'dark' ? 'translate-x-0 bg-primary-500' : 'translate-x-8 bg-amber-400'}
        `}
      >
        {theme === 'dark' ? '🌙' : '☀️'}
      </motion.div>
    </motion.button>
  );
});

ThemeToggle.displayName = 'ThemeToggle';

// ─── Navbar ───────────────────────────────────────────────────────────────────
const Navbar = memo(() => {
  const { activeSection, isNavOpen, setNavOpen } = useAppStore();

  const handleNavClick = useCallback(
    (id: NavSection) => {
      scrollTo(id);
      setNavOpen(false);
    },
    [setNavOpen],
  );

  return (
    <>
      {/* Desktop Navbar */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="
          fixed top-0 left-0 right-0 z-50
          backdrop-blur-xl border-b border-subtle
          bg-base/70
        "
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollTo('home')}
              aria-label="Go to top"
              className="text-xl font-bold gradient-text cursor-pointer bg-transparent border-0 p-0"
            >
              NG
            </motion.button>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map(({ id, label }) => (
                <motion.button
                  key={id}
                  id={`nav-${id}`}
                  onClick={() => handleNavClick(id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-current={activeSection === id ? 'page' : undefined}
                  className={`
                    px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200
                    cursor-pointer border-0 bg-transparent
                    ${activeSection === id
                      ? 'text-primary-300 bg-primary-500/10'
                      : 'text-secondary-token hover:text-primary-token hover:bg-white/5'}
                  `}
                >
                  {label}
                  {activeSection === id && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-400 rounded-full"
                    />
                  )}
                </motion.button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              {/* Mobile hamburger */}
              <motion.button
                id="mobile-menu-toggle"
                aria-label="Toggle mobile menu"
                aria-expanded={isNavOpen}
                onClick={() => setNavOpen(!isNavOpen)}
                whileTap={{ scale: 0.9 }}
                className="md:hidden p-2 rounded-lg bg-transparent border-0 cursor-pointer text-secondary-token hover:text-primary-token"
              >
                <div className="flex flex-col gap-1.5 w-5">
                  <motion.span
                    animate={isNavOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                    className="block h-0.5 w-full bg-current rounded-full"
                  />
                  <motion.span
                    animate={isNavOpen ? { opacity: 0 } : { opacity: 1 }}
                    className="block h-0.5 w-full bg-current rounded-full"
                  />
                  <motion.span
                    animate={isNavOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                    className="block h-0.5 w-full bg-current rounded-full"
                  />
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isNavOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="
              fixed top-16 left-0 right-0 z-40
              bg-surface border-b border-subtle
              md:hidden shadow-2xl
            "
            role="menu"
            aria-label="Mobile navigation"
          >
            <div className="px-4 py-3 space-y-1">
              {NAV_LINKS.map(({ id, label }) => (
                <motion.button
                  key={id}
                  role="menuitem"
                  onClick={() => handleNavClick(id)}
                  whileTap={{ scale: 0.97 }}
                  className={`
                    block w-full text-left px-4 py-3 rounded-lg text-sm font-medium
                    cursor-pointer border-0 bg-transparent transition-colors
                    ${activeSection === id
                      ? 'text-primary-300 bg-primary-500/10'
                      : 'text-secondary-token hover:text-primary-token hover:bg-white/5'}
                  `}
                >
                  {label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

Navbar.displayName = 'Navbar';
export default Navbar;
