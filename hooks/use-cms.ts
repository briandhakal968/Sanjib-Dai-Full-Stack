/**
 * CMS (Content Management System) React Query hooks
 * @module Hooks/useCMS
 * @description Provides query hooks for all CMS-managed content including dynamic pages,
 * navigation menus by location, FAQs, testimonials, partner companies, and aircraft fleet information.
 * All data is cached with appropriate stale times since CMS content changes infrequently.
 */

import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { cmsService } from '@/services/endpoints/cms';
import type { DynamicPage, DynamicMenu, MenuLocation } from '@/types/cms';
import type { Testimonial, Partner, FAQ } from '@/services/endpoints/cms';
import type { Aircraft } from '@/types/trek';

/** React Query key factory for CMS-related queries */
export const cmsKeys = {
  all: ['cms'] as const,
  page: (slug: string) => [...cmsKeys.all, 'page', slug] as const,
  menu: (location: MenuLocation) => [...cmsKeys.all, 'menu', location] as const,
  faqs: () => [...cmsKeys.all, 'faqs'] as const,
  testimonials: () => [...cmsKeys.all, 'testimonials'] as const,
  partners: () => [...cmsKeys.all, 'partners'] as const,
  fleet: () => [...cmsKeys.all, 'fleet'] as const,
};

/**
 * Query hook for fetching a published CMS page by its URL slug.
 * Used for rendering dynamic pages managed through the CMS.
 *
 * @param slug - The page's unique URL slug (e.g., 'about-us', 'contact')
 * @returns A query result containing the dynamic page with sections and SEO data
 *
 * @example
 * ```tsx
 * const { data: page } = useDynamicPage('about-us');
 * ```
 */
export function useDynamicPage(slug: string): UseQueryResult<DynamicPage, Error> {
  return useQuery({
    queryKey: cmsKeys.page(slug),
    queryFn: async (): Promise<DynamicPage> => {
      const response = await cmsService.getPageBySlug(slug);
      return response.data;
    },
    enabled: !!slug,
    staleTime: 30 * 60 * 1000,
  });
}

/**
 * Query hook for retrieving a navigation menu for a specific display location.
 *
 * @param location - The menu display location (MenuLocation.HEADER, .FOOTER, or .MOBILE)
 * @returns A query result containing the dynamic menu with nested items
 *
 * @example
 * ```tsx
 * const { data: headerMenu } = useMenu(MenuLocation.HEADER);
 * const { data: footerMenu } = useMenu(MenuLocation.FOOTER);
 * ```
 */
export function useMenu(location: MenuLocation): UseQueryResult<DynamicMenu, Error> {
  return useQuery({
    queryKey: cmsKeys.menu(location),
    queryFn: async (): Promise<DynamicMenu> => {
      const response = await cmsService.getMenu(location);
      return response.data;
    },
    staleTime: 30 * 60 * 1000,
  });
}

/**
 * Query hook for fetching all published FAQs.
 * FAQs are cached for 30 minutes since content changes infrequently.
 *
 * @returns A query result containing an array of FAQ entries with category grouping
 *
 * @example
 * ```tsx
 * const { data: faqs } = useFAQs();
 * ```
 */
export function useFAQs(): UseQueryResult<FAQ[], Error> {
  return useQuery({
    queryKey: cmsKeys.faqs(),
    queryFn: async (): Promise<FAQ[]> => {
      const response = await cmsService.getFAQs();
      return response.data;
    },
    staleTime: 30 * 60 * 1000,
  });
}

/**
 * Query hook for fetching customer testimonials for display on the site.
 * Testimonials are cached for 30 minutes.
 *
 * @returns A query result containing an array of testimonial entries
 *
 * @example
 * ```tsx
 * const { data: testimonials } = useTestimonials();
 * ```
 */
export function useTestimonials(): UseQueryResult<Testimonial[], Error> {
  return useQuery({
    queryKey: cmsKeys.testimonials(),
    queryFn: async (): Promise<Testimonial[]> => {
      const response = await cmsService.getTestimonials();
      return response.data;
    },
    staleTime: 30 * 60 * 1000,
  });
}

/**
 * Query hook for fetching the list of partner/affiliate companies.
 *
 * @returns A query result containing an array of partner entries with logos and website URLs
 *
 * @example
 * ```tsx
 * const { data: partners } = usePartners();
 * ```
 */
export function usePartners(): UseQueryResult<Partner[], Error> {
  return useQuery({
    queryKey: cmsKeys.partners(),
    queryFn: async (): Promise<Partner[]> => {
      const response = await cmsService.getPartners();
      return response.data;
    },
    staleTime: 30 * 60 * 1000,
  });
}

/**
 * Query hook for fetching the fleet of available aircraft.
 *
 * @returns A query result containing an array of aircraft with specifications and amenities
 *
 * @example
 * ```tsx
 * const { data: fleet } = useFleet();
 * ```
 */
export function useFleet(): UseQueryResult<Aircraft[], Error> {
  return useQuery({
    queryKey: cmsKeys.fleet(),
    queryFn: async (): Promise<Aircraft[]> => {
      const response = await cmsService.getFleet();
      return response.data;
    },
    staleTime: 30 * 60 * 1000,
  });
}
