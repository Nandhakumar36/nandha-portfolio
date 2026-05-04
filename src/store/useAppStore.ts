import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AppState, Theme, NavSection, GithubRepo } from '@/types';

/**
 * Central Zustand store for all global UI state.
 * Using `persist` middleware to remember theme preference across sessions.
 * Each action is a fine-grained setter to avoid unnecessary re-renders.
 */
export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // ── State defaults ──────────────────────────────────────────────────
      theme: 'dark' as Theme,
      activeSection: 'home' as NavSection,
      isNavOpen: false,
      githubRepos: [] as GithubRepo[],
      isLoadingRepos: false,

      // ── Theme actions ───────────────────────────────────────────────────
      setTheme: (theme: Theme) => {
        // Sync the data-theme attribute on the root element
        document.documentElement.setAttribute('data-theme', theme);
        set({ theme });
      },

      toggleTheme: () => {
        const next: Theme = get().theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        set({ theme: next });
      },

      // ── Navigation state ────────────────────────────────────────────────
      setActiveSection: (section: NavSection) => set({ activeSection: section }),

      setNavOpen: (open: boolean) => set({ isNavOpen: open }),

      // ── GitHub API action ───────────────────────────────────────────────
      fetchGithubRepos: async (username: string) => {
        if (get().isLoadingRepos || get().githubRepos.length > 0) return;
        set({ isLoadingRepos: true });
        try {
          const res = await fetch(
            `https://api.github.com/users/${username}/repos?sort=stars&per_page=6`,
          );
          if (!res.ok) throw new Error('GitHub API error');
          const data: GithubRepo[] = await res.json();
          set({ githubRepos: data });
        } catch {
          // Silently fail — UI falls back to profile.projects
        } finally {
          set({ isLoadingRepos: false });
        }
      },
    }),
    {
      name: 'portfolio-store',
      // Only persist the theme preference, not transient UI state
      partialize: (state) => ({ theme: state.theme }),
    },
  ),
);
