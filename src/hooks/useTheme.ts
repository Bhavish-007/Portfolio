import { useCallback, useEffect, useState } from 'react';
import {
  resolveInitialTheme,
  toggleThemeMode,
  type ThemeMode,
} from '../utils/portfolioUtils';

const STORAGE_KEY = 'portfolio-theme';

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      return resolveInitialTheme(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage write errors in private contexts
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#080B14' : '#F5F7FC');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => toggleThemeMode(prev));
  }, []);

  return { theme, toggleTheme };
}
