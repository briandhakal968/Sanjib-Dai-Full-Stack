/**
 * --------------------------------------------------------------------------
 * File Name: demo-images.ts
 * Description: Centralized demo image URLs for Yakspirit Adventures.
 *              All website images are now served from the local media library
 *              under /storage/media/images.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

const MEDIA_BASE = '/storage/media/images';

/** Real helicopter / Himalayan destination images from the local media library. */
export const tourImages = {
  everestBaseCamp: `${MEDIA_BASE}/tour-tour-ebc-001-0.jpg`,
  annapurnaSanctuary: `${MEDIA_BASE}/tour-tour-abc-002-0.jpg`,
  langtangValley: `${MEDIA_BASE}/tour-tour-ltg-003-0.jpg`,
  muktinathTemple: `${MEDIA_BASE}/tour-tour-muk-004-0.jpg`,
  gosaikunda: `${MEDIA_BASE}/tour-tour-gos-005-0.jpg`,
  manaslu: `${MEDIA_BASE}/tour-tour-man-006-0.jpg`,
} as const;

/** Hero background images keyed by page identifier. */
export const heroImages = {
  home: `${MEDIA_BASE}/hero-home.jpg`,
  heliTours: `${MEDIA_BASE}/hero-heli-tours.jpg`,
  seatSharing: `${MEDIA_BASE}/hero-seat-sharing.jpg`,
  customBooking: `${MEDIA_BASE}/hero-custom.jpg`,
  blog: `${MEDIA_BASE}/hero-blog.jpg`,
  about: tourImages.everestBaseCamp,
  contact: `${MEDIA_BASE}/hero-contact.jpg`,
  faq: `${MEDIA_BASE}/hero-faq.jpg`,
  terms: `${MEDIA_BASE}/hero-terms.jpg`,
  privacy: `${MEDIA_BASE}/hero-privacy.jpg`,
} as const;

/** Per-tour gallery image URLs from the local media library. */
export const tourGalleryImages = {
  everestBaseCamp: [
    `${MEDIA_BASE}/tour-tour-ebc-001-0.jpg`,
    `${MEDIA_BASE}/tour-tour-ebc-001-1.jpg`,
    `${MEDIA_BASE}/tour-tour-ebc-001-2.jpg`,
    `${MEDIA_BASE}/tour-tour-ebc-001-3.jpg`,
  ],
  annapurnaSanctuary: [
    `${MEDIA_BASE}/tour-tour-abc-002-0.jpg`,
    `${MEDIA_BASE}/tour-tour-abc-002-1.jpg`,
    `${MEDIA_BASE}/tour-tour-abc-002-2.jpg`,
    `${MEDIA_BASE}/tour-tour-abc-002-3.jpg`,
  ],
  langtangValley: [
    `${MEDIA_BASE}/tour-tour-ltg-003-0.jpg`,
    `${MEDIA_BASE}/tour-tour-ltg-003-1.jpg`,
    `${MEDIA_BASE}/tour-tour-ltg-003-2.jpg`,
    `${MEDIA_BASE}/tour-tour-ltg-003-3.jpg`,
  ],
  muktinathTemple: [
    `${MEDIA_BASE}/tour-tour-muk-004-0.jpg`,
    `${MEDIA_BASE}/tour-tour-muk-004-1.jpg`,
    `${MEDIA_BASE}/tour-tour-muk-004-2.jpg`,
    `${MEDIA_BASE}/tour-tour-muk-004-3.jpg`,
  ],
  gosaikunda: [
    `${MEDIA_BASE}/tour-tour-gos-005-0.jpg`,
    `${MEDIA_BASE}/tour-tour-gos-005-1.jpg`,
    `${MEDIA_BASE}/tour-tour-gos-005-2.jpg`,
    `${MEDIA_BASE}/tour-tour-gos-005-3.jpg`,
  ],
  manaslu: [
    `${MEDIA_BASE}/tour-tour-man-006-0.jpg`,
    `${MEDIA_BASE}/tour-tour-man-006-1.jpg`,
    `${MEDIA_BASE}/tour-tour-man-006-2.jpg`,
    `${MEDIA_BASE}/tour-tour-man-006-3.jpg`,
  ],
} as const;

/** Blog post cover images from the local media library. */
export const blogImages = {
  everestHelicopterGuide: `${MEDIA_BASE}/blog-everest-helicopter-guide.jpg`,
  bestTimeVisitNepal: `${MEDIA_BASE}/blog-best-time-visit-nepal.jpg`,
  langtangTrekTips: `${MEDIA_BASE}/blog-langtang-trek-tips.jpg`,
  topAerialViews: `${MEDIA_BASE}/blog-top-aerial-views.jpg`,
} as const;

/** Team member avatar images. */
export const teamImages = {
  rajan: `${MEDIA_BASE}/hero-about.jpg`,
  sunita: `${MEDIA_BASE}/hero-contact.jpg`,
  prakash: `${MEDIA_BASE}/hero-flights.jpg`,
} as const;

/** Generic placeholder images from the local media library. */
export const placeholderImages = {
  tour: `${MEDIA_BASE}/hero-home.jpg`,
  destination: `${MEDIA_BASE}/hero-heli-tours.jpg`,
  blog: `${MEDIA_BASE}/hero-blog.jpg`,
  ogDefault: `${MEDIA_BASE}/hero-home.jpg`,
} as const;

/** Payment provider icon URLs. */
export const paymentIcons = {
  visa: 'https://cdn.simpleicons.org/visa/1A1F71',
  mastercard: 'https://cdn.simpleicons.org/mastercard/EB001B',
  esewa: 'https://cdn.simpleicons.org/esewa/60BB46',
  khalti: 'https://cdn.simpleicons.org/khalti/5B2E91',
} as const;

/** Airline logo URLs. */
export const airlineLogos = {
  yeti: 'https://cdn.simpleicons.org/yeti/005EB8',
  buddha: 'https://cdn.simpleicons.org/buddhaair/D32F2F',
  sita: 'https://cdn.simpleicons.org/sitaair/FF6F00',
  shree: 'https://cdn.simpleicons.org/shreeairlines/2E7D32',
} as const;

/** Logo and brand images. */
export const brandImages = {
  logo: '/images/logo.svg',
} as const;
