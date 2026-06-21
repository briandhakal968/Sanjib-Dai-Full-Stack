/**
 * Footer link group component
 * @module Components/Layout/FooterLinks
 * @description Displays a title with a vertical list of links for use in the
 * footer column layout.
 */

'use client';

import { type ReactNode } from 'react';
import Link from 'next/link';

/** Single footer link definition */
export interface FooterLink {
  /** Display label */
  label: string;
  /** URL or path */
  href: string;
  /** Whether the link opens in a new tab */
  isExternal?: boolean;
}

interface FooterLinksProps {
  /** Column heading */
  title: string;
  /** Array of links to display */
  links: FooterLink[];
}

/**
 * Renders a titled column of footer links.
 *
 * @example
 * ```tsx
 * <FooterLinks
 *   title="Quick Links"
 *   links={[
 *     { label: 'Home', href: '/' },
 *     { label: 'About', href: '/about' },
 *   ]}
 * />
 * ```
 */
export function FooterLinks({ title, links }: FooterLinksProps): ReactNode {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
        {title}
      </h3>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm leading-tight text-gray-400 transition-colors hover:text-white"
              {...(link.isExternal
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
