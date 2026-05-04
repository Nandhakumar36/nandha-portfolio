import { Suspense, lazy } from 'react';
import Navbar from '@/sections/Navbar';
import Hero from '@/sections/Hero';
import Footer from '@/sections/Footer';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { useThemeSync } from '@/hooks/useThemeSync';

// Lazy-load below-the-fold sections for code splitting + performance
const About = lazy(() => import('@/sections/About'));
const Skills = lazy(() => import('@/sections/Skills'));
const Experience = lazy(() => import('@/sections/Experience'));
const Projects = lazy(() => import('@/sections/Projects'));
const Contact = lazy(() => import('@/sections/Contact'));

/** Minimal placeholder shown while section chunks are loading */
const SectionFallback = () => (
  <div className="section-padding flex items-center justify-center" aria-hidden="true">
    <div className="h-8 w-8 rounded-full border-2 border-primary-500/40 border-t-primary-500 animate-spin" />
  </div>
);

/**
 * App root — wires together:
 * - Global hooks (scroll-spy, theme sync)
 * - Layout: sticky Navbar, lazy sections, Footer
 * - Suspense boundaries around lazy sections for granular loading
 */
function App() {
  // Activate global cross-cutting hooks
  useScrollSpy();
  useThemeSync();

  return (
    <div className="bg-base text-primary-token min-h-screen">
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        {/* Hero is eager-loaded — it's above the fold */}
        <Hero />

        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Skills />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Experience />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Projects />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;
