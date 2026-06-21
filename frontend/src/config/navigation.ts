/**
 * Navigation configuration
 * @module Config/Navigation
 * @description Main navigation, footer links, and utility navigation definitions
 */

import { Routes } from '@/constants/routes';

/** Single navigation link item */
export interface NavLink {
  /** Display label for the link */
  label: string;
  /** Navigation URL or path */
  href: string;
  /** Optional icon identifier */
  icon?: string;
  /** Child navigation items (dropdown) */
  children?: NavLink[];
  /** Whether the link should open in a new tab */
  isExternal?: boolean;
  /** Required user role to see this link */
  requiredRole?: string;
}

/** Navigation section/group */
export interface NavSection {
  /** Optional section heading */
  title?: string;
  /** Links in this section */
  links: NavLink[];
}

/** Complete navigation configuration */
export interface NavigationConfig {
  /** Main header navigation links */
  main: NavLink[];
  /** Footer navigation grouped by column */
  footer: NavSection[];
  /** Utility links (account, auth, etc.) */
  utility: NavLink[];
}

/** Main navigation items for the header with dropdown support */
const mainNavigation: NavLink[] = [
  {
    label: 'About Us',
    href: Routes.ABOUT,
    children: [
      { label: 'Our Team', href: Routes.OUR_TEAM },
      { label: 'Blog', href: Routes.BLOG },
      { label: 'FAQ', href: Routes.FAQ },
    ],
  },
  {
    label: 'Trekking',
    href: Routes.TREKKING,
  },
  {
    label: 'Peak Climbing',
    href: Routes.PEAK_CLIMBING,
  },
  {
    label: 'Mountain Biking',
    href: Routes.MOUNTAIN_BIKING,
  },
  {
    label: 'Contact Us',
    href: Routes.CONTACT,
  },
];

/** Footer navigation grouped into columns */
const footerNavigation: NavSection[] = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: Routes.ABOUT },
      { label: 'Blog', href: Routes.BLOG },
      { label: 'Contact Us', href: Routes.CONTACT },
      { label: 'Privacy Policy', href: Routes.PRIVACY_POLICY },
      { label: 'Terms of Service', href: Routes.TERMS_OF_SERVICE },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', href: '/help' },
      { label: 'Cancellation Policy', href: '/cancellation-policy' },
      { label: 'Refund Policy', href: '/refund-policy' },
      { label: 'Safety Guidelines', href: '/safety' },
      { label: 'Travel Insurance', href: '/travel-insurance' },
    ],
  },
];

/** Utility links for user account and authentication */
const utilityNavigation: NavLink[] = [];

/** Consolidated navigation configuration */
export const navigationConfig: NavigationConfig = {
  main: mainNavigation,
  footer: footerNavigation,
  utility: utilityNavigation,
} as const;
