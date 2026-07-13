/**
 * --------------------------------------------------------------------------
 * File Name: sitemap.ts
 * Description: Dynamic sitemap generator for Yakspirit Adventures.
 *              Generates sitemap.xml with static routes and dynamic routes
 *              for Trekkings and blog posts.
 * Author: AI Generated
 * Project: Yakspirit Adventures - Nepal Travel Platform
 * --------------------------------------------------------------------------
 */

import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { Routes } from '@/constants/routes';
/**
 * Hardcoded fallback slugs for dynamic Trekking routes.
 *
 * In a production deployment with a running CMS/API, this should be replaced
 * with a live fetch from trekService.getAll() to ensure the sitemap
 * stays current without requiring a rebuild.
 */
function getHeliTourSlugs(): string[] {
  return [
    'everest-base-camp-helicopter-tour',
    'annapurna-sanctuary',
    'langtang-valley-experience',
    'pokhara-valley-phewa-lake',
  ];
}

/**
 * Hardcoded fallback slugs for dynamic blog post routes.
 *
 * In a production deployment with a running CMS/API, this should be replaced
 * with a live fetch from blogService.getPosts() to keep the sitemap in sync.
 */
function getBlogSlugs(): string[] {
  return [
    'best-time-helicopter-tours-nepal',
    'everest-base-camp-aerial-vs-trekking',
    'safety-standards-himalayan-aviation',
  ];
}

/**
 * Generates the sitemap.xml entries for the Yakspirit Adventures website.
 *
 * Includes static marketing pages plus dynamic Trekking and blog
 * post routes.
 *
 * @returns Array of sitemap entries in Next.js MetadataRoute.Sitemap format
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}${Routes.HOME}`,
      lastModified,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}${Routes.TREKKING}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}${Routes.SEAT_SHARING}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}${Routes.CUSTOM_BOOKING}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}${Routes.BLOG}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}${Routes.ABOUT}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}${Routes.CONTACT}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}${Routes.FAQ}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}${Routes.PRIVACY_POLICY}`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}${Routes.TERMS_OF_SERVICE}`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];

  const [heliSlugs, blogSlugs] = await Promise.all([
    getHeliTourSlugs(),
    getBlogSlugs(),
  ]);

  const heliTourRoutes: MetadataRoute.Sitemap = heliSlugs.map((slug) => ({
    url: `${baseUrl}${Routes.TREKKING_DETAIL(slug)}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const blogPostRoutes: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${baseUrl}${Routes.BLOG_DETAIL(slug)}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...heliTourRoutes, ...blogPostRoutes];
}
