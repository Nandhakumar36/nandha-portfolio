import { useEffect, useRef, useCallback } from 'react';
import { useAppStore } from '@/store/useAppStore';
import type { NavSection } from '@/types';

const SECTIONS: NavSection[] = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];

/**
 * Scroll-spy hook: watches Intersection Observer on each section element
 * and updates the active section in the global store.
 * Using rootMargin to trigger slightly before the element enters the viewport
 * so the navbar highlight feels snappy.
 */
export function useScrollSpy() {
  const setActiveSection = useAppStore((s) => s.setActiveSection);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const observe = useCallback(() => {
    const nodes = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!nodes.length) return;

    observerRef.current?.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        // Pick the entry with the largest intersection ratio that is intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          setActiveSection(visible[0].target.id as NavSection);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0, 0.1, 0.5] },
    );

    nodes.forEach((node) => observerRef.current!.observe(node));
  }, [setActiveSection]);

  useEffect(() => {
    // Small delay to let sections mount before observing
    const timer = setTimeout(observe, 300);
    return () => {
      clearTimeout(timer);
      observerRef.current?.disconnect();
    };
  }, [observe]);
}
