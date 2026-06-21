/**
 * Site-wide configuration
 * @module Config/Site
 * @description Central site configuration including business info, contact details, and social links
 */

import type { Address, ContactInfo } from '@/types/common';
import { placeholderImages } from '@/config/demo-images';

/** Complete site configuration shape */
export interface SiteConfig {
  /** Name of the business/platform */
  name: string;
  /** Tagline shown in headers and meta */
  tagline: string;
  /** Short description of the business */
  description: string;
  /** Canonical website URL */
  url: string;
  /** Default Open Graph image path */
  ogImage: string;
  /** URL to site logo */
  logo: string;
  /** URL to favicon/icon */
  favicon: string;
  /** Primary contact phone */
  phone: string;
  /** Primary contact email */
  email: string;
  /** Physical business address */
  address: Address;
  /** Contact information object */
  contactInfo: ContactInfo;
  /** Social media profile URLs */
  socialLinks: {
    facebook: string;
    instagram: string;
    twitter: string;
    youtube: string;
    tiktok?: string;
    linkedin?: string;
  };
  /** Operating hours description */
  businessHours: string;
  /** Supported languages (ISO codes) */
  languages: string[];
  /** Default currency (ISO 4217) */
  currency: string;
  /** Whether the site is under maintenance */
  isUnderMaintenance: boolean;
}

/** Populated site configuration */
export const siteConfig: SiteConfig = {
  name: 'Yakspirit Adventures',
  tagline: 'Trekkings in Nepal',
  description:
    'Explore Nepal in comfort with Yakspirit Adventures. Book premium Trekkings, seat sharing flights, and holiday trips across the Himalayas.',
  url: 'https://yakspiritadventures.com',
  ogImage: placeholderImages.ogDefault,
  logo: '/images/logo.svg',
  favicon: '/favicon.ico',

  phone: '+977-01-4567890',
  mobile: '+977-9801234567',
  whatsapp: '+977-9851234567',
  email: 'info@yakspiritadventures.com',
  address: {
    street: 'Thamel',
    city: 'Kathmandu',
    state: 'Bagmati',
    country: 'Nepal',
    zipCode: '44600',
  },
  contactInfo: {
    phone: '+977-01-4567890',
    mobile: '+977-9801234567',
    whatsapp: '+977-9851234567',
    email: 'info@yakspiritadventures.com',
    website: 'https://yakspiritadventures.com',
  },
  socialLinks: {
    facebook: 'https://facebook.com/yakspiritadventures',
    instagram: 'https://instagram.com/yakspiritadventures',
    twitter: 'https://twitter.com/yakspiritadventures',
    youtube: 'https://youtube.com/@yakspiritadventures',
    tiktok: 'https://tiktok.com/@yakspiritadventures',
    linkedin: 'https://linkedin.com/company/yakspiritadventures',
  },

  businessHours: '9:00 AM – 6:00 PM (NPT)',
  languages: ['en', 'ne'],
  currency: 'USD',
  isUnderMaintenance: false,
} as const;
