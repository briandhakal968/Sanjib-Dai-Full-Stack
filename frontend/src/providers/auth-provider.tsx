/**
 * AuthProvider that initializes authentication state on mount
 * @module Providers/AuthProvider
 * @description Checks for stored tokens and restores admin sessions on app startup.
 */

'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useAuthStore } from '@/store/auth-store';

interface AuthProviderProps {
  /** Application component tree */
  children: ReactNode;
}

/**
 * Initializes the authentication store on mount to restore admin sessions.
 *
 * @example
 * ```tsx
 * <AuthProvider>
 *   <App />
 * </AuthProvider>
 * ```
 */
export function AuthProvider({ children }: AuthProviderProps): ReactNode {
  const [initializing, setInitializing] = useState(true);
  const initialize = useAuthStore((state) => state.initialize);

  useEffect(() => {
    const init = async (): Promise<void> => {
      try {
        await initialize();
      } catch {
        // Initialization failures are non-fatal; user stays unauthenticated
      } finally {
        setInitializing(false);
      }
    };

    init();
  }, [initialize]);

  if (initializing) {
    return (
      <div className="flex h-screen items-center justify-center text-gray-500">
        Loading...
      </div>
    );
  }

  return <>{children}</>;
}
