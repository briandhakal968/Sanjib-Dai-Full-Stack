/**
 * Default SEO and structured data constants
 * @module Constants/SEO
 * @description Default SEO metadata, organization schema, and social media URLs
 */

import type { SEOData } from '@/types/seo';
import { placeholderImages } from '@/config/demo-images';

/** Default SEO metadata applied across all pages */
export const DEFAULT_SEO: SEOData = {
  title: 'Yakspirit Adventures - Premium Trekkings & Travel in Nepal',
  description:
    'Experience Nepal from the skies with Yakspirit Adventures. Premium Trekkings and seat sharing flights across Nepal.',
  keywords: [
    'Trekking Nepal',
    'yakspirit adventures',
    'Nepal travel',
    'helicopter ride',
    'Everest flight',
    'Nepal tourism',
    'seat sharing helicopter Nepal',
  ],
  ogImage: placeholderImages.ogDefault,
  ogType: 'website',
  canonicalUrl: 'https://yakspiritadventures.com',
  noIndex: false,
};

/** Default Open Graph metadata for social sharing */
export const DEFAULT_OG = {
  siteName: 'Yakspirit Adventures',
  locale: 'en_US',
  type: 'website',
} as const;

/** Organization structured data for JSON-LD */
export const   ORGANIZATION_SCHEMA = {
  name: 'Yakspirit Adventures Pvt. Ltd.',
  url: 'https://yakspiritadventures.com',
  logo: 'https://yakspiritadventures.com/images/logo.svg',
  description:
    'Premium Trekkings and seat sharing flights in Nepal.',
  address: {
    street: 'Kathmandu, Nepal',
    city: 'Kathmandu',
    state: 'Bagmati',
    country: 'Nepal',
    zipCode: '44600',
  },
  contactPoint: {
    phone: '+977-1-4XXXXXX',
    email: 'info@yakspiritadventures.com',
    website: 'https://yakspiritadventures.com',
  },
  sameAs: [
    'https://www.facebook.com/profile.php?id=61555656337573',
    'https://instagram.com/yakspiritadventures',
    'https://twitter.com/yakspiritadventures',
    'https://youtube.com/@yakspiritadventures',
  ],
} as const;

/** Social media profile URLs */
export const SOCIAL_LINKS = {
  FACEBOOK: 'https://www.facebook.com/profile.php?id=61555656337573',
  INSTAGRAM: 'https://instagram.com/yakspiritadventures',
  TWITTER: 'https://twitter.com/yakspiritadventures',
  YOUTUBE: 'https://youtube.com/@yakspiritadventures',
  TIKTOK: 'https://tiktok.com/@yakspiritadventures',
  LINKEDIN: 'https://linkedin.com/company/yakspiritadventures',
} as const;

/** Default page metadata values */
export const PAGE_SEO: Record<string, Partial<SEOData>> = {
  home: {
    title: 'Yakspirit Adventures - Premium Trekkings & Travel in Nepal',
    description:
      'Book premium Trekkings and seat sharing flights in Nepal. Experience the Himalayas like never before.',
  },
  heliTours: {
    title: 'Trekkings in Nepal | Yakspirit Adventures',
    description:
      'Explore Nepal from the skies. Choose from Everest base camp Trekking, Annapurna, Langtang, and more scenic helicopter packages.',
  },
  blog: {
    title: 'Travel Blog Nepal | Yakspirit Adventures',
    description:
      'Read about Nepal travel guides, Trekking experiences, tips, and destination insights.',
  },
  about: {
    title: 'About Yakspirit Adventures | Nepal Travel Company',
    description:
      'Learn about Yakspirit Adventures - Nepal premier Trekking and travel company. Our mission, team, and values.',
  },
  contact: {
    title: 'Contact Yakspirit Adventures | Get in Touch',
    description:
      'Contact Yakspirit Adventures for bookings, inquiries, and custom travel solutions in Nepal.',
  },
} as const;
