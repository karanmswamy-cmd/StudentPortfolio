import { useEffect, useState, type ReactNode } from 'react';
import type { PortfolioConfig, ThemeMode } from '../types/portfolio';
import { ThemeContext } from './useTheme';

const THEME_STORAGE_KEY = 'student-portfolio-theme';

function hexToRgba(hex: string, alpha: number): string | null {
  const sanitized = hex.replace('#', '').trim();
  const fullHex =
    sanitized.length === 3
      ? sanitized
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : sanitized;

  if (!/^[0-9a-fA-F]{6}$/.test(fullHex)) {
    return null;
  }

  const r = parseInt(fullHex.slice(0, 2), 16);
  const g = parseInt(fullHex.slice(2, 4), 16);
  const b = parseInt(fullHex.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

interface ThemeProviderProps {
  config: PortfolioConfig;
  children: ReactNode;
}

export function ThemeProvider({ config, children }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return config.appearance.defaultTheme ?? 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute(
        'content',
        theme === 'dark' ? '#0A0A0B' : '#FAFAF9'
      );
    }
  }, [theme]);

  useEffect(() => {
    const { accentColor } = config.appearance;
    if (!accentColor) return;

    const root = document.documentElement;
    root.style.setProperty('--accent', accentColor);
    const soft = hexToRgba(accentColor, theme === 'dark' ? 0.14 : 0.1);
    if (soft) {
      root.style.setProperty('--accent-soft', soft);
    }
  }, [config.appearance, theme]);

  useEffect(() => {
    document.title = config.seo.title;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    updateMeta('meta[name="description"]', config.seo.description);
    updateMeta('meta[property="og:title"]', config.seo.title);
    updateMeta('meta[property="og:description"]', config.seo.description);
  }, [config.seo.title, config.seo.description]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (nextTheme: ThemeMode) => {
    setThemeState(nextTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
