import { useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

// The demos under /demos/ share this site's storage, so the key names the portfolio.
// public/index.html reads the same key before the first paint; keep the two in step.
const STORAGE_KEY = 'portfolio-theme';

export default function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(
    () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'),
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked. The choice then lasts until the page is closed.
    }
  };

  return [theme, toggle];
}
