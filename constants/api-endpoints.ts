/**
 * API endpoint path constants
 * @module Constants/APIEndpoints
 * @description Centralized API endpoint paths grouped by domain module
 */

export const Treks = {
  /** Base endpoint for trekking CRUD */
  BASE: '/api/tours',
  /** List all treks (GET) */
  LIST: '/api/tours',
  /** Get single trek detail (GET) */
  DETAIL: (slug: string): string => `/api/tours/${slug}`,
  /** Book a trek (POST) */
  BOOK: '/api/tours/book',
} as const;

export const Booking = {
  /** Base endpoint for booking management CRUD */
  BASE: '/api/bookings',
  /** List user bookings (GET) */
  LIST: '/api/bookings',
  /** Create new booking (POST) */
  CREATE: '/api/bookings',
  /** Get single booking detail (GET) */
  DETAIL: (id: string): string => `/api/bookings/${id}`,
  /** Cancel a booking (PATCH) */
  CANCEL: (id: string): string => `/api/bookings/${id}/cancel`,
  /** Confirm a booking (PATCH) */
  CONFIRM: (id: string): string => `/api/bookings/${id}/confirm`,
  /** Get booking confirmation details (GET) */
  CONFIRMATION: (id: string): string => `/api/bookings/${id}/confirmation`,
} as const;

export const Auth = {
  /** User login (POST) */
  LOGIN: '/api/auth/login',
  /** Get current user profile (GET) */
  PROFILE: '/api/auth/profile',
  /** Update user profile (PATCH) */
  UPDATE_PROFILE: '/api/auth/profile',
  /** User logout (POST) */
  LOGOUT: '/api/auth/logout',
} as const;

export const Blog = {
  /** Base endpoint for blog CRUD */
  BASE: '/api/blog',
  /** List blog posts (GET) */
  LIST: '/api/blog/posts',
  /** Get single blog post (GET) */
  DETAIL: (slug: string): string => `/api/blog/posts/${slug}`,
  /** List blog categories (GET) */
  CATEGORIES: '/api/blog/categories',
  /** List blog tags (GET) */
  TAGS: '/api/blog/tags',
} as const;

export const CMS = {
  /** Base endpoint for CMS management CRUD */
  BASE: '/api/cms',
  /** Get published page by slug (GET) */
  PAGE: (slug: string): string => `/api/cms/pages/${slug}`,
  /** List CMS pages (GET) */
  PAGES: '/api/cms/pages',
  /** Get navigation menus (GET) */
  MENUS: '/api/cms/menus',
  /** Get specific menu by location (GET) */
  MENU: (location: string): string => `/api/cms/menus/${location}`,
} as const;

export const Admin = {
  /** Base endpoint for admin dashboard */
  DASHBOARD: '/api/admin/dashboard',
  /** Admin tours CRUD */
  TOURS: '/api/admin/tours',
  TOUR_DETAIL: (id: string): string => `/api/admin/tours/${id}`,
  /** Admin blog categories CRUD */
  BLOG_CATEGORIES: '/api/admin/blog-categories',
  BLOG_CATEGORY_DETAIL: (id: string): string => `/api/admin/blog-categories/${id}`,
  /** Admin blog posts CRUD */
  BLOG_POSTS: '/api/admin/blog-posts',
  BLOG_POST_DETAIL: (id: string): string => `/api/admin/blog-posts/${id}`,
  BLOG_POSTS_BULK_DELETE: '/api/admin/blog-posts/bulk-delete',
  /** Admin CMS pages CRUD */
  PAGES: '/api/admin/pages',
  PAGE_DETAIL: (id: string): string => `/api/admin/pages/${id}`,
  /** Admin bookings CRUD */
  BOOKINGS: '/api/admin/bookings',
  BOOKING_DETAIL: (id: string): string => `/api/admin/bookings/${id}`,
  /** Admin users CRUD */
  USERS: '/api/admin/users',
  USER_DETAIL: (id: string): string => `/api/admin/users/${id}`,
  /** Admin team members CRUD */
  TEAM: '/api/admin/team',
  TEAM_DETAIL: (id: string): string => `/api/admin/team/${id}`,
  /** Admin FAQ CRUD */
  FAQ: '/api/admin/faqs',
  FAQ_DETAIL: (id: string): string => `/api/admin/faqs/${id}`,
  /** Admin Plan Your Trip inquiries CRUD */
  PLAN_YOUR_TRIP: '/api/admin/plan-your-trip',
  PLAN_YOUR_TRIP_DETAIL: (id: string): string => `/api/admin/plan-your-trip/${id}`,
  /** Admin Contact submissions CRUD */
  CONTACT_SUBMISSIONS: '/api/admin/contact-submissions',
  CONTACT_SUBMISSION_DETAIL: (id: string): string => `/api/admin/contact-submissions/${id}`,
  /** Public FAQ */
  PUBLIC_FAQS: '/api/faqs',
  /** Admin Regions CRUD */
  REGIONS: '/api/admin/regions',
  REGION_DETAIL: (id: string | number): string => `/api/admin/regions/${id}`,
  /** Category listing page hero settings (trekking, peak-climbing, mountain-biking) */
  CATEGORY_PAGE_SETTINGS: '/api/admin/category-page-settings',
  CATEGORY_PAGE_SETTING_DETAIL: (category: string): string => `/api/admin/category-page-settings/${category}`,
} as const;

export const Public = {
  REGIONS: '/api/regions',
  REGION_DETAIL: (slug: string): string => `/api/regions/${slug}`,
  CATEGORY_PAGE_SETTINGS: '/api/category-page-settings',
} as const;

export const Endpoints = {
  /** Public endpoint to submit a Plan Your Trip inquiry */
  PLAN_YOUR_TRIP_PUBLIC: '/api/plan-your-trip',
  /** Public endpoint to submit the contact form */
  CONTACT: '/api/contact',
  /** Public endpoint to submit a fix departure booking */
  FIX_DEPARTURE: '/api/fix-departure',
} as const;
