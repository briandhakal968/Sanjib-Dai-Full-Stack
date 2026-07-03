/**
 * --------------------------------------------------------------------------
 * File Name: global-navigation.tsx
 * Description: Client wrapper that renders the global site header and footer
 *              on every page except auth and dashboard routes.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { type ReactNode, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Header } from '@/components/layout/header/header';
import { ShowcaseFooter } from '@/components/layout/footer/showcase-footer';

/** Routes that should not display the global marketing header/footer. */
const HIDDEN_ROUTE_PREFIXES = [
  '/admin',
  '/manage-your-admin',
];

interface GlobalNavigationProps {
  /** Page content rendered between header and footer. */
  children: ReactNode;
}

/**
 * Renders the global header and footer around page content, except on routes
 * that provide their own navigation (dashboard, admin, auth).
 *
 * Also resets the window scroll position to the top on every route change so
 * that opening a new page always starts at the top instead of preserving the
 * previous page's scroll offset.
 *
 * @param props - Component props.
 * @returns The layout with optional global navigation.
 */
export function GlobalNavigation({ children }: GlobalNavigationProps): ReactNode {
  const pathname = usePathname();
  const shouldHide = HIDDEN_ROUTE_PREFIXES.some((prefix) => pathname?.startsWith(prefix));

  // Scroll to the top on every route change so the new page opens from the
  // top instead of inheriting the previous page's scroll offset.
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname]);

  return (
    <>
      {!shouldHide && <Header />}
      <main className="flex-1">{children}</main>
      {!shouldHide && <ShowcaseFooter />}
    </>
  );
}
