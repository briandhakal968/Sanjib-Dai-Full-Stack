/**
 * Provider composition and re-exports
 * @module Providers
 * @description Re-exports all providers and provides a CombinedProviders
 * component that nests all application providers in the correct order.
 */

import { type ReactNode } from 'react';
import { QueryProvider } from './query-provider';
import { ThemeProvider } from './theme-provider';
import { AuthProvider } from './auth-provider';
import { ToastProvider } from './toast-provider';

export { QueryProvider } from './query-provider';
export { ThemeProvider, useTheme } from './theme-provider';
export type { Theme } from './theme-provider';
export { AuthProvider } from './auth-provider';
export { ToastProvider, useToast } from './toast-provider';

interface CombinedProvidersProps {
  /** Application component tree */
  children: ReactNode;
}

/**
 * Composes all application providers in dependency order.
 * Inner providers may depend on outer providers:
 *   QueryProvider > ThemeProvider > AuthProvider > ToastProvider
 *
 * @example
 * ```tsx
 * <CombinedProviders>
 *   <App />
 * </CombinedProviders>
 * ```
 */
export function CombinedProviders({
  children,
}: CombinedProvidersProps): ReactNode {
  return (
    <QueryProvider>
      <ThemeProvider>
        <AuthProvider>
          <ToastProvider>{children}</ToastProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}
