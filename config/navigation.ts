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
  /** Child navigation items (simple dropdown) */
  children?: NavLink[];
  /** Grouped child navigation items (mega menu with section titles) */
  groups?: NavGroup[];
  /** Whether this link has a custom mega menu (rendered by nav-menu) */
  hasMegaMenu?: boolean;
  /** Whether the link should open in a new tab */
  isExternal?: boolean;
  /** Required user role to see this link */
  requiredRole?: string;
}

/** Grouped section inside a mega menu (e.g., "Other Trips" → 3 category links) */
export interface NavGroup {
  /** Optional section heading rendered above the group's links */
  title?: string;
  /** Links in this group */
  links: NavLink[];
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
    label: 'Home',
    href: Routes.HOME,
  },
  {
    label: 'About',
    href: Routes.ABOUT,
    hasMegaMenu: true,
  },
  {
    label: 'Peak Climbing',
    href: Routes.PEAK_CLIMBING,
    children: [
      { label: 'Island Peak Climbing', href: Routes.PEAK_CLIMBING_DETAIL('island-peak-climbing') },
      { label: 'Mera Peak Climbing', href: Routes.PEAK_CLIMBING_DETAIL('mera-peak-climbing') },
      { label: 'Lobuche Peak Climbing', href: Routes.PEAK_CLIMBING_DETAIL('lobuche-peak-climbing') },
    ],
  },
  {
    label: 'Trekking',
    href: Routes.TREKKING,
    hasMegaMenu: true,
  },
  {
    label: 'Mountain Biking',
    href: Routes.MOUNTAIN_BIKING,
    children: [
      { label: 'Kathmandu Valley Mountain Biking', href: Routes.MOUNTAIN_BIKING_DETAIL('kathmandu-valley-mountain-biking') },
      { label: 'Annapurna Circuit Mountain Biking', href: Routes.MOUNTAIN_BIKING_DETAIL('annapurna-circuit-mountain-biking') },
      { label: 'Mustang Mountain Biking', href: Routes.MOUNTAIN_BIKING_DETAIL('mustang-mountain-biking') },
    ],
  },
  // {
  //   label: 'Other Trips',
  //   href: Routes.HELI_TOURS,
  //   hasMegaMenu: true,
  // },
  {
    label: 'Heli Experience',
    href: Routes.HELI_TOURS,
  },
  {
    label: 'Tibet',
    href: Routes.TIBET,
    hasMegaMenu: true,
    children: [
      { label: 'Kailash Mansarovar Overland Trip', href: Routes.TIBET_DETAIL('kailash-mansarovar-overland-trip') },
      { label: 'Lhasa – Everest Base Camp – Nepal Border Mountain Biking Trip', href: Routes.TIBET_DETAIL('lhasa-everest-base-camp-nepal-border-mountain-biking-trip') },
    ],
  },
  {
    label: 'Contact',
    href: Routes.CONTACT,
  },
];

/** Footer navigation grouped into columns */
const footerNavigation: NavSection[] = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: Routes.ABOUT },
      { label: 'Blog', href: Routes.BLOG },
      { label: 'Contact', href: Routes.CONTACT },
      { label: 'Privacy Policy', href: Routes.PRIVACY_POLICY },
      { label: 'Terms and Conditions', href: Routes.TERMS_OF_SERVICE },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Useful Info', href: Routes.USEFUL_INFO },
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
