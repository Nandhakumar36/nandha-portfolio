import { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';

/**
 * Syncs the persisted theme to the DOM data-theme attribute on first render.
 * Zustand persist only restores JS state; we need to reflect it in HTML.
 */
export function useThemeSync() {
  const theme = useAppStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
}
