/**
 * Content Management System (CMS) API service
 * @module Services/Endpoints/CMS
 */

import { apiClient } from '@/services/api/api-client';
import type { ApiResponse } from '@/types/common';
import type { DynamicPage, DynamicMenu, MenuLocation } from '@/types/cms';
import type { Aircraft } from '@/types/trek';
import { CMS } from '@/constants/api-endpoints';

/** Testimonial display entry */
export interface Testimonial {
  /** Unique testimonial identifier */
  id: string;
  /** Customer display name */
  name: string;
  /** Customer title or location */
  title?: string;
  /** Customer avatar URL */
  avatar?: string;
  /** Testimonial content */
  content: string;
  /** Numeric rating (1-5) */
  rating: number;
  /** Service type the testimonial refers to */
  serviceType?: string;
}

/** Partner / affiliate company entry */
export interface Partner {
  /** Unique partner identifier */
  id: string;
  /** Partner company name */
  name: string;
  /** Partner logo URL */
  logo: string;
  /** Partner website URL */
  website?: string;
  /** Display order */
  order: number;
}

/** Frequently asked question entry */
export interface FAQ {
  /** Unique FAQ identifier */
  id: string;
  /** The question */
  question: string;
  /** The answer (may contain HTML) */
  answer: string;
  /** Category grouping */
  category?: string;
  /** Display order */
  order: number;
}

/**
 * Service class for CMS-managed content including pages, menus, FAQs,
 * testimonials, partners, and fleet information.
 * Provides typed methods for all content-related API interactions.
 */
export class CMSService {
  /**
   * Fetches a published CMS page by its URL slug.
   * @param slug - The page's unique URL slug
   * @returns Promise resolving to the dynamic page with sections
   */
  async getPageBySlug(slug: string): Promise<ApiResponse<DynamicPage>> {
    return apiClient.get<DynamicPage>(CMS.PAGE(slug));
  }

  /**
   * Retrieves a navigation menu for a specific display location.
   * @param location - The menu location (header, footer, or mobile)
   * @returns Promise resolving to the dynamic menu with items
   */
  async getMenu(location: MenuLocation): Promise<ApiResponse<DynamicMenu>> {
    return apiClient.get<DynamicMenu>(CMS.MENU(location));
  }

  /**
   * Retrieves all published FAQs grouped by category.
   * @returns Promise resolving to an array of FAQ entries
   */
  async getFAQs(): Promise<ApiResponse<FAQ[]>> {
    return apiClient.get<FAQ[]>(`${CMS.BASE}/faqs`);
  }

  /**
   * Retrieves customer testimonials for display on the site.
   * @returns Promise resolving to an array of testimonials
   */
  async getTestimonials(): Promise<ApiResponse<Testimonial[]>> {
    return apiClient.get<Testimonial[]>(`${CMS.BASE}/testimonials`);
  }

  /**
   * Retrieves the list of partner / affiliate companies.
   * @returns Promise resolving to an array of partners
   */
  async getPartners(): Promise<ApiResponse<Partner[]>> {
    return apiClient.get<Partner[]>(`${CMS.BASE}/partners`);
  }

  /**
   * Retrieves the fleet of available aircraft for showcase.
   * @returns Promise resolving to an array of aircraft
   */
  async getFleet(): Promise<ApiResponse<Aircraft[]>> {
    return apiClient.get<Aircraft[]>(`${CMS.BASE}/fleet`);
  }
}

/** Singleton CMS service instance */
export const cmsService = new CMSService();
