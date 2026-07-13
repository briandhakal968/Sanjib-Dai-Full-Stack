/**
 * Frontend route path constants
 * @module Constants/Routes
 * @description Centralized frontend route paths with support for dynamic parameter functions
 */

export const Routes = {
  /** Home page */
  HOME: '/',
  /** Trekking listing page */
  TREKKING: '/trekking',
  /** Single trekking detail page */
  TREKKING_DETAIL: (slug: string): string => `/trekking/${slug}`,
  /** Trekking region page */
  TREKKING_REGION: (region: string): string => `/trekking/region/${region}`,
  /** Peak climbing listing page */
  PEAK_CLIMBING: '/peak-climbing',
  /** Single peak climbing detail page */
  PEAK_CLIMBING_DETAIL: (slug: string): string => `/peak-climbing/${slug}`,
  /** Mountain biking listing page */
  MOUNTAIN_BIKING: '/mountain-biking',
  /** Single mountain biking detail page */
  MOUNTAIN_BIKING_DETAIL: (slug: string): string => `/mountain-biking/${slug}`,
  /** Wellness Journey listing page */
  WELLNESS_JOURNEY: '/wellness-journey',
  /** Single wellness journey detail page */
  WELLNESS_JOURNEY_DETAIL: (slug: string): string => `/wellness-journey/${slug}`,
  /** Fast Packing Trips listing page */
  FAST_PACKING_TRIPS: '/fast-packing-trips',
  /** Single fast packing trip detail page */
  FAST_PACKING_TRIPS_DETAIL: (slug: string): string => `/fast-packing-trips/${slug}`,
  /** Heli Tours listing page */
  HELI_TOURS: '/heli-tours',
  /** Single heli tour detail page */
  HELI_TOURS_DETAIL: (slug: string): string => `/heli-tours/${slug}`,
  /** Tibet listing page (Tibet Trip — sub_category = tibet-trip) */
  TIBET: '/tibet',
  /** Single Tibet tour detail page */
  TIBET_DETAIL: (slug: string): string => `/tibet/${slug}`,
  /** Tibet Mountain Biking listing page (sub_category = tibet-mountain-biking) */
  TIBET_MOUNTAIN_BIKING: '/tibet/mountain-biking',
  /** Seat sharing / group joining page */
  SEAT_SHARING: '/seat-sharing',
  /** Plan your trip request page */
  PLAN_YOUR_TRIP: '/plan-your-trip',
  /** @deprecated Use PLAN_YOUR_TRIP instead */
  CUSTOM_BOOKING: '/plan-your-trip',
  /** Our Team page */
  OUR_TEAM: '/our-team',

  /** Tour category pages */
  PILGRIMAGE_TOURS: '/trekking?category=pilgrimage',
  HOLIDAY_TRIPS: '/trekking?category=holiday',

  /** Admin dashboard root */
  ADMIN: '/admin/dashboard',
  /** Admin - Manage trekking */
  ADMIN_TREKKING: '/admin/trekking',
  /** Admin - Manage peak climbing */
  ADMIN_PEAK_CLIMBING: '/admin/peak-climbing',
  /** Admin - Manage mountain biking */
  ADMIN_MOUNTAIN_BIKING: '/admin/mountain-biking',
  /** Admin - Manage bookings */
  ADMIN_BOOKINGS: '/admin/bookings',
  /** Admin - Manage admins */
  ADMIN_ADMINS: '/admin/admins',
  /** Admin - Manage content/CMS */
  ADMIN_CMS: '/admin/cms',
  /** Admin - Manage blog */
  ADMIN_BLOG: '/admin/blog',
  /** Admin - View analytics */
  ADMIN_ANALYTICS: '/admin/analytics',
  /** Admin - Manage settings */
  ADMIN_SETTINGS: '/admin/settings',

  /** Admin authentication page */
  ADMIN_LOGIN: '/manage-your-admin',

  /** Content pages */
  BLOG: '/blog',
  BLOG_DETAIL: (slug: string): string => `/blog/${slug}`,
  ABOUT: '/about',
  CONTACT: '/contact',
  FAQ: '/faq',
  USEFUL_INFO: '/useful-info',
  PRIVACY_POLICY: '/privacy-policy',
  TERMS_OF_SERVICE: '/terms-and-conditions',
} as const;
