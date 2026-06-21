/**
 * ThemeProvider using CSS class toggle on the document root element
 * @module Providers/ThemeProvider
 * @description Manages 'light', 'dark', or 'system' theme preference.
 * Persists to localStorage and listens for system preference changes.
 */

'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';

/** Supported visual themes */
export type Theme = 'light' | 'dark' | 'system';

/** Storage key for persisting theme preference */
const STORAGE_KEY = 'sc_theme';

/** CSS class name toggled on the root <html> element */
const DARK_CLASS = 'dark';

interface ThemeContextValue {
  /** Current resolved theme (always 'light' or 'dark', never 'system') */
  theme: 'light' | 'dark';
  /** User's stored preference (may be 'system') */
  preference: Theme;
  /** Sets the user's theme preference */
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * Resolves the effective theme based on user preference and system settings.
 */
function resolveTheme(preference: Theme): 'light' | 'dark' {
  if (preference === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }
  return preference;
}

/**
 * Updates the <html> element's class list to reflect the resolved theme.
 */
function applyTheme(resolved: 'light' | 'dark'): void {
  const root = document.documentElement;
  if (resolved === 'dark') {
    root.classList.add(DARK_CLASS);
  } else {
    root.classList.remove(DARK_CLASS);
  }
}

interface ThemeProviderProps {
  /** Application component tree */
  children: ReactNode;
}

/**
 * Provides theme context to the component tree.
 * Persists preference to localStorage and listens to system preference changes.
 *
 * @example
 * ```tsx
 * <ThemeProvider>
 *   <App />
 * </ThemeProvider>
 * ```
 */
export function ThemeProvider({ children }: ThemeProviderProps): ReactNode {
  const [preference, setPreference] = useState<Theme>('system');
  const [theme, setThemeState] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  // Initialize from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
      const initial: Theme = stored ?? 'system';
      setPreference(initial);
      setThemeState(resolveTheme(initial));
    } catch {
      setPreference('system');
      setThemeState(resolveTheme('system'));
    }
    setMounted(true);
  }, []);

  // Apply the theme class whenever the resolved theme changes
  useEffect(() => {
    if (!mounted) return;
    applyTheme(theme);
  }, [theme, mounted]);

  // Listen for system preference changes when in 'system' mode
  useEffect(() => {
    if (preference !== 'system') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (event: MediaQueryListEvent): void => {
      const resolved: 'light' | 'dark' = event.matches ? 'dark' : 'light';
      setThemeState(resolved);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [preference]);

  const setTheme = useCallback((newTheme: Theme): void => {
    try {
      localStorage.setItem(STORAGE_KEY, newTheme);
    } catch {
      // localStorage may be unavailable (private browsing, quota exceeded)
    }
    setPreference(newTheme);
    setThemeState(resolveTheme(newTheme));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, preference, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Hook to access the current theme and preference controls.
 *
 * @returns The current resolved theme, user preference, and setter.
 * @throws If used outside of ThemeProvider.
 *
 * @example
 * ```tsx
 * const { theme, setTheme } = useTheme();
 * ```
 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
