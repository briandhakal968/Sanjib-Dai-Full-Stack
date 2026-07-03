/**
 * --------------------------------------------------------------------------
 * File Name: error.tsx
 * Description: Global error boundary for the Yakspirit Adventures application.
 *              Client Component that catches unexpected runtime errors and
 *              displays a user-friendly error UI with a retry action.
 * Author: AI Generated
 * Project: Yakspirit Adventures - Nepal Travel Platform
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Routes } from '@/constants/routes';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

/** Props for the global error boundary component */
interface ErrorProps {
  /** The error instance caught by the boundary */
  error: Error & { digest?: string };
  /** Next.js retry callback to re-render the failed segment */
  unstable_retry: () => void;
}

/**
 * Global error boundary component.
 *
 * Logs error details to the console and renders a fallback UI with retry
 * and back-to-home actions.
 *
 * @param error - The caught error object
 * @param unstable_retry - Function to retry rendering the failed segment
 * @returns The error fallback UI element
 */
export default function Error({ error, unstable_retry }: ErrorProps) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center bg-gray-50 px-4 py-20 text-center">
      <div className="mx-auto max-w-lg">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-100 text-red-600">
          <AlertTriangle className="h-10 w-10" aria-hidden="true" />
        </div>

        <h1 className="mt-8 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Something went wrong
        </h1>
        <p className="font-medium mt-4 text-gray-600">
          We apologize for the inconvenience. An unexpected error occurred while
          loading this page.
        </p>

        {error.digest && (
          <p className="font-medium mt-2 text-xs text-gray-500">
            Error ID: <span className="font-mono">{error.digest}</span>
          </p>
        )}

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            variant="primary"
            size="lg"
            onClick={unstable_retry}
            leftIcon={<RefreshCw className="h-4 w-4" />}
          >
            Try Again
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href={Routes.HOME}>
              <Home className="mr-2 h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
