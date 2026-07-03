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

/** Maximum time to wait for the CMS API before falling back to defaults */
const CMS_BANNER_TIMEOUT_MS = 10000;

/**
 * Wraps a promise with a timeout. Resolves with the fallback if the
 * promise does not resolve within the given number of milliseconds.
 */
function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((resolve) => setTimeout(() => resolve(fallback), ms)),
  ]);
}

/**
 * Look up a CMS page by slug and extract its banner image, if any.
 * Returns `null` for both fields when the page is missing, a draft, or
 * the API cannot be reached within CMS_BANNER_TIMEOUT_MS. Designed to
 * be safe to call from server components during static rendering.
 */
export async function getPageBanner(slug: string): Promise<BannerResult> {
  const fallback: BannerResult = { banner: null, page: null };
  try {
    const response = await withTimeout(
      cmsService.getPageBySlug(slug),
      CMS_BANNER_TIMEOUT_MS,
      { success: false, message: 'timeout', data: null } as unknown as Awaited<ReturnType<typeof cmsService.getPageBySlug>>,
    );
    const page = response?.data;
    if (!page || page.status !== 'published') {
      return fallback;
    }
    return { banner: page.bannerImage ?? null, page };
  } catch {
    return fallback;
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
