/**
 * Server-side CMS helpers
 * @module Lib/CMS
 * @description Helpers for fetching CMS-managed page data on the server
 * and merging it with static configuration defaults.
 */

import { cmsService } from '@/services/endpoints/cms';
import type { DynamicPage, PageBannerImage } from '@/types/cms';

/** Result of a banner lookup */
export interface BannerResult {
  /** Banner image data (URL, alt, etc.) if available */
  banner: PageBannerImage | null;
  /** The CMS page object, useful for richer integration */
  page: DynamicPage | null;
}

/**
 * Look up a CMS page by slug and extract its banner image, if any.
 * Returns `null` for both fields when the page is missing, a draft, or
 * the API cannot be reached. Designed to be safe to call from server
 * components during static rendering.
 */
export async function getPageBanner(slug: string): Promise<BannerResult> {
  try {
    const response = await cmsService.getPageBySlug(slug);
    const page = response.data;
    if (!page || page.status !== 'published') {
      return { banner: null, page: null };
    }
    return { banner: page.bannerImage ?? null, page };
  } catch {
    return { banner: null, page: null };
  }
}

/**
 * Resolve a banner image URL with fallback support. If the CMS has a banner,
 * return it; otherwise return the supplied fallback URL.
 */
export function resolveBannerUrl(banner: PageBannerImage | null, fallback: string | undefined): string {
  if (banner?.url) return banner.url;
  return fallback ?? '';
}
