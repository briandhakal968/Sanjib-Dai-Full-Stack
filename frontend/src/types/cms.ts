/**
 * CMS (Content Management System) type definitions
 * @module Types/CMS
 * @description Interfaces for dynamic pages, sections, and menus managed through the CMS
 */

import type { MediaItem } from './common';
import type { SEOData } from './blog';

/** Classifications for dynamic page sections */
export enum SectionType {
  HERO = 'hero',
  TEXT = 'text',
  IMAGE = 'image',
  GALLERY = 'gallery',
  FAQ = 'faq',
  CARDS = 'cards',
  FORM = 'form',
  CTA = 'cta',
  TESTIMONIALS = 'testimonials',
  PARTNERS = 'partners',
  CONTACT = 'contact',
}

/** A single content section within a dynamic page */
export interface PageSection {
  /** Unique section identifier */
  id: string;
  /** Section layout type */
  type: SectionType;
  /** Optional section heading */
  title?: string;
  /** Section body content (HTML or structured data) */
  content: string;
  /** Media assets associated with this section */
  media?: MediaItem[];
  /** Arbitrary settings key-value pairs for section configuration */
  settings?: Record<string, string>;
}

/** Banner image for a page (used in page hero/banner) */
export interface PageBannerImage {
  url: string;
  alt?: string;
  type?: string;
}

/** CMS-managed dynamic page */
export interface DynamicPage {
  /** Unique page identifier */
  id: string;
  /** Page display title */
  title: string;
  /** URL-friendly slug */
  slug: string;
  /** Array of content sections composing the page */
  content: PageSection[];
  /** Optional banner/hero image for the page */
  bannerImage?: PageBannerImage | null;
  /** SEO metadata for the page */
  seo: SEOData;
  /** Publication status */
  status: 'draft' | 'published';
  /** ISO 8601 publication timestamp */
  publishedAt?: string;
}

/** Available menu display locations */
export enum MenuLocation {
  HEADER = 'header',
  FOOTER = 'footer',
  MOBILE = 'mobile',
}

/** Single navigation menu item */
export interface MenuItem {
  /** Unique menu item identifier */
  id: string;
  /** Display label text */
  label: string;
  /** Navigation URL or path */
  url: string;
  /** Link target behavior */
  target?: '_self' | '_blank';
  /** Child menu items for dropdown menus */
  children?: MenuItem[];
  /** Optional icon identifier or class */
  icon?: string;
  /** Display order index (lower = first) */
  order: number;
}

/** CMS-managed navigation menu */
export interface DynamicMenu {
  /** Unique menu identifier */
  id: string;
  /** Menu display name */
  name: string;
  /** Where the menu is rendered */
  location: MenuLocation;
  /** Ordered array of menu items */
  items: MenuItem[];
  /** Whether the menu is currently active */
  status: 'active' | 'inactive';
}
