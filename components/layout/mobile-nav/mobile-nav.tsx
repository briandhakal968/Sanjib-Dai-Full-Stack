/**
 * Mobile navigation drawer
 * @module Components/Layout/MobileNav
 * @description Full-height slide-in drawer from the left with navigation links,
 * auth buttons, and social links. Includes backdrop overlay and close-on-navigation.
 */

'use client';

import { type ReactNode, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { siteConfig } from '@/config/site';
import { Routes } from '@/constants/routes';
import { navigationConfig } from '@/config/navigation';
import { trekService } from '@/services/endpoints/trekking';
import type { NavLink } from '@/config/navigation';

import { cn } from '@/lib/cn';
import {
  X,
  ExternalLink,
  ChevronDown,
  Loader2,
} from 'lucide-react';

interface MobileNavProps {
  /** Whether the drawer is visible */
  open: boolean;
  /** Callback to close the drawer */
  onClose: () => void;
}

function FacebookIcon({ className }: { className?: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
    </svg>
  );
}

type TrekCategory = 'trekking' | 'peak-climbing' | 'mountain-biking' | 'wellness-journey' | 'fast-packing-trips' | 'heli-tours' | 'tibet';

/** Categories that should fetch tours dynamically instead of using hardcoded children */
const DYNAMIC_CATEGORIES: Record<string, { category: TrekCategory; routeFn: (slug: string) => string }> = {
  Trekking: { category: 'trekking', routeFn: Routes.TREKKING_DETAIL },
  'Mountain Biking': { category: 'mountain-biking', routeFn: Routes.MOUNTAIN_BIKING_DETAIL },
};

/** Social link configuration with icons */
const socialLinks = [
  { label: 'Facebook', href: siteConfig.socialLinks.facebook, icon: FacebookIcon },
  { label: 'Instagram', href: siteConfig.socialLinks.instagram, icon: InstagramIcon },
  { label: 'Twitter', href: siteConfig.socialLinks.twitter, icon: TwitterIcon },
  { label: 'Youtube', href: siteConfig.socialLinks.youtube, icon: YoutubeIcon },
];

/** Drawer animation variants */
const drawerVariants = {
  closed: {
    x: '-100%',
    transition: { type: 'spring' as const, damping: 30, stiffness: 300 },
  },
  open: {
    x: 0,
    transition: { type: 'spring' as const, damping: 30, stiffness: 300 },
  },
} as const;

/** Backdrop animation */
const backdropVariants = {
  closed: { opacity: 0, transition: { duration: 0.2 } },
  open: { opacity: 1, transition: { duration: 0.2 } },
} as const;

/**
 * Full-height mobile navigation drawer that slides in from the left.
 * Includes the Yakspirit Adventures navigation links, authentication buttons,
 * and social media links with a dismissible backdrop overlay.
 *
 * @example
 * ```tsx
 * <MobileNav open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
 * ```
 */
export function MobileNav({ open, onClose }: MobileNavProps): ReactNode {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [dynamicChildren, setDynamicChildren] = useState<Record<string, NavLink[]>>({});
  const [loadingChildren, setLoadingChildren] = useState<Record<string, boolean>>({});

  // Fetch tours dynamically for categories like Trekking and Mountain Biking
  useEffect(() => {
    let cancelled = false;
    Object.entries(DYNAMIC_CATEGORIES).forEach(([label, config]) => {
      setLoadingChildren((prev) => ({ ...prev, [label]: true }));
      trekService
        .getAll({ category: config.category, limit: 99, page: 1 })
        .then((res) => {
          if (cancelled) return;
          const tours = res.data?.tours ?? [];
          const links: NavLink[] = tours.map((t) => ({
            label: t.title,
            href: config.routeFn(t.slug),
          }));
          setDynamicChildren((prev) => ({ ...prev, [label]: links }));
        })
        .catch(() => {
          // Silently fail; sub-menu simply won't appear
        })
        .finally(() => {
          if (!cancelled) {
            setLoadingChildren((prev) => ({ ...prev, [label]: false }));
          }
        });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Close on route change
  useEffect(() => {
    if (open) {
      onClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const toggleExpanded = (label: string): void => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(label)) {
        next.delete(label);
      } else {
        next.add(label);
      }
      return next;
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="mobile-nav-backdrop"
            variants={backdropVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-40 bg-black/50"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.nav
            key="mobile-nav-drawer"
            variants={drawerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-y-0 left-0 z-50 flex w-80 flex-col bg-white shadow-xl"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200 px-4 py-4">
              <Link
                href={Routes.HOME}
                className="text-lg font-bold text-gray-900"
                onClick={onClose}
              >
                {siteConfig.name}
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md p-1 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Navigation links */}
            <div className="flex-1 overflow-y-auto px-3 py-4">
              <ul className="space-y-1">
                {navigationConfig.main.map((item) => {
                  const isActive = pathname === item.href;
                  const staticChildren = item.children ?? [];
                  const dynamicLabel = DYNAMIC_CATEGORIES[item.label]
                    ? item.label
                    : null;
                  const dynamicLinks = dynamicLabel
                    ? dynamicChildren[dynamicLabel] ?? []
                    : [];
                  const isLoadingDynamic =
                    dynamicLabel && loadingChildren[dynamicLabel];
                  const hasChildren =
                    staticChildren.length > 0 || dynamicLinks.length > 0;
                  const children = dynamicLinks.length > 0 ? dynamicLinks : staticChildren;
                  const isExpanded = expandedItems.has(item.label);

                  return (
                    <li key={item.label}>
                      <div className="flex items-center">
                        <Link
                          href={item.href}
                          className={cn(
                            'flex flex-1 items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                            isActive
                              ? 'bg-gray-100 text-gray-900'
                              : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900',
                          )}
                          onClick={onClose}
                          {...(item.isExternal
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                        >
                          {item.label}
                          {item.isExternal && (
                            <ExternalLink
                              className="ml-1.5 h-3 w-3 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                        {(hasChildren || isLoadingDynamic) && (
                          <button
                            type="button"
                            onClick={() => toggleExpanded(item.label)}
                            className="ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
                            aria-label={isExpanded ? `Collapse ${item.label}` : `Expand ${item.label}`}
                            aria-expanded={isExpanded}
                          >
                            {isLoadingDynamic ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <ChevronDown
                                className={cn(
                                  'h-4 w-4 transition-transform duration-200',
                                  isExpanded && 'rotate-180',
                                )}
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        )}
                      </div>

                      {/* Child links — only shown when expanded */}
                      {hasChildren && (
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.ul
                              key={`submenu-${item.label}`}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2, ease: 'easeInOut' }}
                              className="overflow-hidden"
                            >
                              <ul className="ml-3 mt-1 space-y-1 border-l border-gray-200 pl-3">
                                {children.map((child) => {
                                  const isChildActive = pathname === child.href;
                                  return (
                                    <li key={child.label}>
                                      <Link
                                        href={child.href}
                                        className={cn(
                                          'block rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                                          isChildActive
                                            ? 'text-gray-900'
                                            : 'text-gray-600 hover:text-gray-900',
                                        )}
                                        onClick={onClose}
                                      >
                                        {child.label}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Social links */}
            <Separator />
            <div className="px-4 py-4">
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-gray-400">
                Follow Us
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank" rel="noopener noreferrer"
                      className="rounded-full p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                      aria-label={social.label}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
