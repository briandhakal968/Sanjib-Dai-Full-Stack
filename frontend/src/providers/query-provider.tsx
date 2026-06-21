/**
 * QueryClientProvider wrapper for TanStack React Query
 * @module Providers/QueryProvider
 * @description Configures QueryClient with default stale times, retry policies,
 * and error handling. Provides a shared QueryClient to the component tree.
 */

'use client';

import { type ReactNode } from 'react';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';

/** Default stale time for general data (5 minutes in ms) */
const DEFAULT_STALE_TIME = 5 * 60 * 1000;

/** Stale time for reference/lookup data (30 minutes in ms) */
export const REFERENCE_STALE_TIME = 30 * 60 * 1000;

/** Maximum number of retry attempts before failing */
const MAX_RETRIES = 3;

/**
 * Creates and configures the QueryClient with application-wide defaults.
 */
function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: DEFAULT_STALE_TIME,
        retry: MAX_RETRIES,
        refetchOnWindowFocus: false,
      },
      mutations: {
        retry: 1,
      },
    },
  });
}

/**
 * Optional callback invoked on query/mutation errors for observability.
 * Logs error details without throwing.
 */
function globalOnError(error: unknown): void {
  if (error instanceof Error) {
    console.error('[QueryClient] Unhandled error:', {
      name: error.name,
      message: error.message,
      stack: error.stack,
    });
  } else {
    console.error('[QueryClient] Unhandled error:', error);
  }
}

interface QueryProviderProps {
  /** Application component tree */
  children: ReactNode;
}

/**
 * Wraps the application with React Query's QueryClientProvider.
 *
 * @example
 * ```tsx
 * <QueryProvider>
 *   <App />
 * </QueryProvider>
 * ```
 */
export function QueryProvider({ children }: QueryProviderProps): ReactNode {
  const queryClient = createQueryClient();

  queryClient.getQueryCache().config.onError = globalOnError;
  queryClient.getMutationCache().config.onError = globalOnError;

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
