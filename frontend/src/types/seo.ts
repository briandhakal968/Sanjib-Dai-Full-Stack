/**
 * SEO and structured data type definitions
 * @module Types/SEO
 * @description Interfaces for SEO metadata, breadcrumbs, and JSON-LD schemas
 */

import type { Address, ContactInfo, Price } from './common';
import type { ItineraryDay } from './trek';

/** Comprehensive SEO metadata for pages */
export interface SEOData {
  /** Meta title (50-60 characters recommended) */
  title: string;
  /** Meta description (150-160 characters recommended) */
  description: string;
  /** Array of target keywords */
  keywords: string[];
  /** Open Graph image URL for social sharing */
  ogImage?: string;
  /** Open Graph content type (e.g., website, article) */
  ogType?: string;
  /** Canonical URL to avoid duplicate content issues */
  canonicalUrl?: string;
  /** Whether to prevent search engine indexing */
  noIndex?: boolean;
  /** JSON-LD structured data object */
  schema?: Record<string, unknown>;
}

/** Breadcrumb trail item for navigation */
export interface BreadcrumbItem {
  /** Human-readable breadcrumb label */
  label: string;
  /** Optional URL for the breadcrumb segment */
  href?: string;
}

/** Organization schema.org structured data */
export interface OrganizationSchema {
  /** Organization name */
  name: string;
  /** Organization website URL */
  url: string;
  /** URL to organization logo image */
  logo: string;
  /** Brief description of the organization */
  description: string;
  /** Physical address */
  address: Address;
  /** Contact information */
  contactPoint: ContactInfo;
  /** Array of social media profile URLs */
  sameAs: string[];
}

/** Tour/Product schema.org structured data */
export interface TourSchema {
  /** Tour name */
  name: string;
  /** Tour description */
  description: string;
  /** ISO 8601 duration (e.g., "P3D" for 3 days) */
  duration: string;
  /** Tour pricing */
  price: Price;
  /** Array of tour image URLs */
  images: string[];
  /** Day-by-day itinerary */
  itinerary: ItineraryDay[];
}
