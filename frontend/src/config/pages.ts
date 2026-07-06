/**
 * Page-specific configuration
 * @module Config/Pages
 * @description Per-page hero content, metadata defaults, and page-level configurations
 */

import type { SEOData } from '@/types/seo';
import { heroImages } from '@/config/demo-images';

/** Hero section content for a page */
export interface PageHero {
  /** Hero section title */
  title: string;
  /** Hero section subtitle or description */
  subtitle: string;
  /** Background image URL */
  backgroundImage?: string;
  /** Call-to-action button label */
  ctaLabel?: string;
  /** Call-to-action button URL */
  ctaHref?: string;
  /** Secondary CTA label */
  secondaryCtaLabel?: string;
  /** Secondary CTA URL */
  secondaryCtaHref?: string;
}

/** Complete page configuration */
export interface PageConfig {
  /** Hero section content */
  hero: PageHero;
  /** Default SEO metadata for the page */
  seo: Partial<SEOData>;
  /** Whether the page requires authentication */
  requiresAuth?: boolean;
  /** Allowed user roles (undefined means all) */
  allowedRoles?: string[];
}

/** All page configurations keyed by route identifier */
export const pageConfigs: Record<string, PageConfig> = {
  home: {
    hero: {
      title: 'Experience Nepal from the Skies',
      subtitle:
        'Premium Trekkings, seat sharing flights, and travel services across Nepal. Your journey begins here.',
      backgroundImage: heroImages.home,
      ctaLabel: 'Explore Tours',
      ctaHref: '/trekking',
      secondaryCtaLabel: 'Contact Us',
      secondaryCtaHref: '/contact',
    },
    seo: {
      title: 'Yakspirt Adventures - From Trails To Summit - Adventures for Every Explorer',
      description:
        'Yak Spirit Adventures offers a complete range of Himalayan experiences—from gentle trails to the highest summits—making adventure accessible to every explorer.',
    },
  },
  heliTours: {
    hero: {
      title: 'Trekkings in Nepal',
      subtitle:
        'Discover breathtaking aerial views of the Himalayas. From Everest to Annapurna, choose your adventure.',
      backgroundImage: heroImages.heliTours,
      ctaLabel: 'View All Tours',
      ctaHref: '/trekking',
    },
    seo: {
      title: 'Trekkings in Nepal | Yakspirit Adventures',
      description:
        'Explore Nepal from the skies. Choose from Everest base camp Trekking, Annapurna, Langtang, and more.',
    },
  },
  seatSharing: {
    hero: {
      title: 'Seat Sharing Flights',
      subtitle:
        'Join group Trekkings and share the experience. Affordable rates, unforgettable views.',
      backgroundImage: heroImages.seatSharing,
      ctaLabel: 'View Available Seats',
      ctaHref: '/seat-sharing',
    },
    seo: {
      title: 'Seat Sharing Trekkings Nepal | Yakspirit Adventures',
      description:
        'Book affordable seat-sharing Trekkings in Nepal. Share the experience and the cost.',
    },
  },
  planYourTrip: {
    hero: {
      title: 'Plan Your Trip',
      subtitle:
        'Tell us your travel style, dates, and destinations and we will craft a tailored Nepal adventure for you.',
      backgroundImage: heroImages.customBooking,
      ctaLabel: 'Start Planning',
      ctaHref: '/plan-your-trip',
    },
    seo: {
      title: 'Plan Your Trip to Nepal | Yakspirit Adventures',
      description:
        'Tell us your preferences and we will create a personalized trekking, peak climbing, or mountain biking itinerary in Nepal.',
    },
  },
  blog: {
    hero: {
      title: 'Travel Blog',
      subtitle:
        'Insights, guides, and stories from Nepal. Discover travel tips, destination guides, and more.',
      backgroundImage: heroImages.blog,
    },
    seo: {
      title: 'Travel Blog Nepal | Yakspirit Adventures',
      description:
        'Read about Nepal travel guides, Trekking experiences, tips, and destination insights.',
    },
  },
  about: {
    hero: {
      title: 'About Yakspirit Adventures',
      subtitle:
        'Your trusted partner for Himalayan adventures. Learn about our mission, team, and values.',
      backgroundImage: heroImages.about,
      ctaLabel: 'Contact Us',
      ctaHref: '/contact',
    },
    seo: {
      title: 'About Yakspirit Adventures | Nepal Travel Company',
      description:
        'Learn about Yakspirit Adventures - Nepal premier Trekking and travel company. Our mission, team, and values.',
    },
  },
  contact: {
    hero: {
      title: 'Get in Touch',
      subtitle:
        'Have questions or ready to book? Contact our team and we will get back to you promptly.',
      backgroundImage: heroImages.contact,
      ctaLabel: 'Send Message',
      ctaHref: '/contact',
    },
    seo: {
      title: 'Contact Yakspirit Adventures | Get in Touch',
      description:
        'Contact Yakspirit Adventures for bookings, inquiries, and custom travel solutions in Nepal.',
    },
  },
  faq: {
    hero: {
      title: 'Frequently Asked Questions',
      subtitle:
        'Find answers to common questions about our services, booking process, and travel in Nepal.',
      backgroundImage: heroImages.faq,
    },
    seo: {
      title: 'FAQ | Yakspirit Adventures',
      description:
        'Find answers to common questions about Trekkings, seat sharing flights, and travel with Yakspirit Adventures in Nepal.',
    },
  },
} as const;
