/**
 * --------------------------------------------------------------------------
 * File Name: not-found.tsx
 * Description: Global 404 page for unmatched routes.
 *              Server Component that provides a friendly error message,
 *              a link back home, and a search suggestion.
 * Author: AI Generated
 * Project: Yakspirit Adventures - Nepal Travel Platform
 * --------------------------------------------------------------------------
 */

import Link from 'next/link';
import { Routes } from '@/constants/routes';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/cn';
import { Compass, Search, Home } from 'lucide-react';

/**
 * Global not-found page component.
 *
 * Displays a 404 illustration, clear messaging, a back-to-home button, and
 * a search input to help users find what they are looking for.
 *
 * @returns The 404 page element
 */
export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center bg-gray-50 px-4 py-20 text-center">
      <div className="mx-auto max-w-lg">
        {/* Illustration */}
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white text-text">
          <Compass className="h-12 w-12" aria-hidden="true" />
        </div>

        <h1 className="mt-8 text-4xl font-bold tracking-tight text-navy sm:text-5xl">
          Page not found
        </h1>
        <p className="font-medium mt-4 text-gray-600">
          Sorry, we could not find the page you are looking for. It might have
          been moved, renamed, or does not exist.
        </p>

        {/* Search suggestion */}
        <form
          action={Routes.TREKKING}
          method="GET"
          className="mt-8 flex flex-col gap-3 sm:flex-row"
          role="search"
        >
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <input
              name="q"
              type="search"
              placeholder="Search tours, destinations..."
              className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 pl-10 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Search the site"
            />
          </div>
          <Button
            type="submit"
            variant="primary"
            leftIcon={<Search className="h-4 w-4" />}
          >
            Search
          </Button>
        </form>

        {/* Back to home */}
        <div className="mt-8">
          <Link
            href={Routes.HOME}
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'inline-flex')}
          >
            <Home className="mr-2 h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
        </div>

        <p className="font-medium mt-8 text-sm text-gray-500">
          Error code: <span className="font-mono">404</span>
        </p>
      </div>
    </div>
  );
}
